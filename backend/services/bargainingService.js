const ChatSession = require('../models/ChatSession');
const Message = require('../models/Message');
const Offer = require('../models/Offer');
const Product = require('../models/Product');
const { AppError } = require('../utils/errorHandler');

const PHONE_OR_EMAIL_REGEX = /(\+?91[\s-]?)?[6-9]\d{9}|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi;
const MAX_COUNTER_ROUNDS = 5;
const OFFER_TTL_MS = 24 * 60 * 60 * 1000;

function maskContacts(text) {
  return String(text).replace(PHONE_OR_EMAIL_REGEX, '[CONTACT MASKED BY ZERO POLICY]');
}

async function listSessions(user, query = {}) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;

  const filter = {};
  if (user.role === 'buyer') {
    filter.buyerId = user._id;
  } else if (user.role === 'seller') {
    filter.sellerId = user._id;
  }
  if (query.status) {
    filter.status = query.status;
  }

  const [items, total] = await Promise.all([
    ChatSession.find(filter).sort({ lastMessageAt: -1 }).skip(skip).limit(limit),
    ChatSession.countDocuments(filter),
  ]);

  return {
    data: items.map((doc) => doc.toJSON()),
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

async function startOrResumeSession(user, productId) {
  const product = await Product.findOne({ _id: productId, isActive: true });
  if (!product) {
    throw new AppError('Product not found or inactive', 404);
  }

  if (String(product.sellerId) === String(user._id)) {
    throw new AppError('Sellers cannot start a buyer negotiation on their own product', 403);
  }

  let session = await ChatSession.findOne({
    buyerId: user._id,
    productId: product._id,
    status: 'active',
  });

  if (!session) {
    session = await ChatSession.create({
      productId: product._id,
      shopId: product.shopId,
      buyerId: user._id,
      sellerId: product.sellerId,
      status: 'active',
      counterRoundCount: 0,
    });

    await Message.create({
      sessionId: session._id,
      senderId: null,
      senderRole: 'system',
      type: 'system',
      content: `Negotiation session started for ${product.name}.`,
    });
  }

  return session.toJSON();
}

async function assertSessionParticipant(sessionId, user) {
  const session = await ChatSession.findById(sessionId);
  if (!session) {
    throw new AppError('Negotiation session not found', 404);
  }

  const isBuyer = String(session.buyerId) === String(user._id);
  const isSeller = String(session.sellerId) === String(user._id);
  if (user.role !== 'admin' && !isBuyer && !isSeller) {
    throw new AppError('You are not a participant in this negotiation session', 403);
  }

  return { session, participantRole: isBuyer ? 'buyer' : isSeller ? 'seller' : 'admin' };
}

async function getSessionMessages(sessionId, user) {
  await assertSessionParticipant(sessionId, user);
  const messages = await Message.find({ sessionId }).sort({ createdAt: 1 }).populate('offerId');
  return messages.map((m) => {
    const obj = m.toJSON();
    if (obj.offerId && typeof obj.offerId === 'object') {
      obj.offer = obj.offerId;
      delete obj.offerId;
    }
    return obj;
  });
}

async function sendTextMessage(sessionId, user, content) {
  const { session, participantRole } = await assertSessionParticipant(sessionId, user);
  if (participantRole === 'admin') {
    throw new AppError('Admins cannot send negotiation messages', 403);
  }

  const sanitized = maskContacts(content.trim());
  const msg = await Message.create({
    sessionId: session._id,
    senderId: user._id,
    senderRole: participantRole,
    type: 'text',
    content: sanitized,
  });

  session.lastMessageAt = new Date();
  await session.save();

  return msg.toJSON();
}

async function proposeOffer(sessionId, user, { unitPricePaise, quantity }) {
  const { session, participantRole } = await assertSessionParticipant(sessionId, user);
  if (participantRole === 'admin') {
    throw new AppError('Admins cannot propose offers', 403);
  }
  if (session.status !== 'active') {
    throw new AppError(`Cannot propose offer in a ${session.status} session`, 400);
  }

  const product = await Product.findById(session.productId);
  if (!product || !product.isActive) {
    throw new AppError('Product is no longer available', 404);
  }

  const minAllowedPaise = Math.floor(product.basePricePaise * 0.5);
  if (unitPricePaise < minAllowedPaise) {
    throw new AppError(`Lowball Guard: Offer cannot be below 50% of listed price (${minAllowedPaise} paise)`, 400);
  }
  if (unitPricePaise > product.basePricePaise) {
    throw new AppError('No Pointless Offers: Offer cannot exceed listed price', 400);
  }
  if (quantity < product.minOrderQty) {
    throw new AppError(`Quantity must be at least MOQ (${product.minOrderQty})`, 400);
  }
  if (quantity > product.stock) {
    throw new AppError(`Requested quantity exceeds available stock (${product.stock})`, 400);
  }

  const existingPending = await Offer.findOne({ sessionId: session._id, status: 'pending' });
  if (existingPending) {
    throw new AppError('An active pending offer already exists in this session', 409);
  }

  const recipientId = participantRole === 'buyer' ? session.sellerId : session.buyerId;
  const recipientRole = participantRole === 'buyer' ? 'seller' : 'buyer';
  const totalPaise = unitPricePaise * quantity;

  const offer = await Offer.create({
    sessionId: session._id,
    productId: product._id,
    proposerId: user._id,
    recipientId,
    proposerRole: participantRole,
    recipientRole,
    unitPricePaise,
    quantity,
    totalPaise,
    status: 'pending',
    expiresAt: new Date(Date.now() + OFFER_TTL_MS),
  });

  await Message.create({
    sessionId: session._id,
    senderId: user._id,
    senderRole: participantRole,
    type: 'offer',
    content: `Proposed ${unitPricePaise} paise/${product.unit} x ${quantity}`,
    offerId: offer._id,
  });

  session.lastMessageAt = new Date();
  await session.save();

  return offer.toJSON();
}

async function respondToOffer(offerId, user, { action, unitPricePaise, quantity }) {
  const offer = await Offer.findById(offerId);
  if (!offer) {
    throw new AppError('Offer not found', 404);
  }
  if (offer.status !== 'pending') {
    throw new AppError(`Offer is already ${offer.status}`, 400);
  }
  if (String(offer.recipientId) !== String(user._id)) {
    throw new AppError('Only the recipient of the offer may accept, reject, or counter it', 403);
  }

  const session = await ChatSession.findById(offer.sessionId);
  if (!session || session.status !== 'active') {
    throw new AppError('Negotiation session is no longer active', 400);
  }

  if (action === 'accept') {
    offer.status = 'accepted';
    await offer.save();
    session.status = 'agreed';
    session.lastMessageAt = new Date();
    await session.save();

    await Message.create({
      sessionId: session._id,
      senderId: null,
      senderRole: 'system',
      type: 'system',
      content: `Offer accepted. Session agreed at ${offer.unitPricePaise} paise x ${offer.quantity}.`,
    });

    return { offer: offer.toJSON(), session: session.toJSON() };
  }

  if (action === 'reject') {
    offer.status = 'rejected';
    await offer.save();
    session.status = 'rejected';
    session.lastMessageAt = new Date();
    await session.save();

    await Message.create({
      sessionId: session._id,
      senderId: null,
      senderRole: 'system',
      type: 'system',
      content: 'Offer was rejected.',
    });

    return { offer: offer.toJSON(), session: session.toJSON() };
  }

  if (action === 'counter') {
    if (session.counterRoundCount >= MAX_COUNTER_ROUNDS) {
      throw new AppError('Maximum counter-offer round limit reached', 400);
    }

    const product = await Product.findById(offer.productId);
    const minAllowedPaise = Math.floor(product.basePricePaise * 0.5);
    if (unitPricePaise < minAllowedPaise || unitPricePaise > product.basePricePaise) {
      throw new AppError('Counter-offer price must be between 50% and 100% of listed price', 400);
    }

    offer.status = 'countered';
    await offer.save();

    const counterQty = quantity || offer.quantity;
    const counterOffer = await Offer.create({
      sessionId: session._id,
      productId: offer.productId,
      proposerId: user._id,
      recipientId: offer.proposerId,
      proposerRole: offer.recipientRole,
      recipientRole: offer.proposerRole,
      unitPricePaise,
      quantity: counterQty,
      totalPaise: unitPricePaise * counterQty,
      status: 'pending',
      parentOfferId: offer._id,
      expiresAt: new Date(Date.now() + OFFER_TTL_MS),
    });

    session.counterRoundCount += 1;
    session.lastMessageAt = new Date();
    await session.save();

    await Message.create({
      sessionId: session._id,
      senderId: user._id,
      senderRole: offer.recipientRole,
      type: 'offer',
      content: `Counter-offer: ${unitPricePaise} paise x ${counterQty}`,
      offerId: counterOffer._id,
    });

    return { offer: counterOffer.toJSON(), session: session.toJSON() };
  }

  throw new AppError('Invalid offer response action', 400);
}

async function withdrawOffer(offerId, user) {
  const offer = await Offer.findById(offerId);
  if (!offer) {
    throw new AppError('Offer not found', 404);
  }
  if (offer.status !== 'pending') {
    throw new AppError(`Cannot withdraw an offer that is ${offer.status}`, 400);
  }
  if (String(offer.proposerId) !== String(user._id)) {
    throw new AppError('Only the proposer may withdraw a pending offer', 403);
  }

  offer.status = 'withdrawn';
  await offer.save();

  const session = await ChatSession.findById(offer.sessionId);
  if (session) {
    session.lastMessageAt = new Date();
    await session.save();

    await Message.create({
      sessionId: session._id,
      senderId: null,
      senderRole: 'system',
      type: 'system',
      content: 'Proposer withdrew the pending offer.',
    });
  }

  return offer.toJSON();
}

module.exports = {
  listSessions,
  startOrResumeSession,
  getSessionMessages,
  sendTextMessage,
  proposeOffer,
  respondToOffer,
  withdrawOffer,
  maskContacts,
};
