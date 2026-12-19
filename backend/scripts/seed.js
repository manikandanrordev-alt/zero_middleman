const bcrypt = require('bcryptjs');
const { NODE_ENV } = require('../config/env');
const { connectDB, disconnectDB } = require('../config/db');
const User = require('../models/User');
const Shop = require('../models/Shop');
const Product = require('../models/Product');
const ChatSession = require('../models/ChatSession');
const Message = require('../models/Message');
const Offer = require('../models/Offer');

async function seed() {
  if (NODE_ENV === 'production') {
    throw new Error('Refusing to run seed script in production environment.');
  }

  await connectDB();

  const passwordHash = await bcrypt.hash('ZeroDemo@1234', 10);

  // Upsert development users (1 admin, 1 seller, 1 buyer)
  const admin = await User.findOneAndUpdate(
    { email: 'admin@zero.local' },
    {
      name: 'Zero Admin',
      email: 'admin@zero.local',
      passwordHash,
      role: 'admin',
      isAdultDeclared: true,
      dpdpConsent: true,
      isActive: true,
    },
    { upsert: true, new: true }
  );

  const seller = await User.findOneAndUpdate(
    { email: 'seller@zero.local' },
    {
      name: 'K. Lakshmi',
      email: 'seller@zero.local',
      passwordHash,
      role: 'seller',
      shopName: 'Sri Lakshmi Organics',
      isAdultDeclared: true,
      dpdpConsent: true,
      isActive: true,
    },
    { upsert: true, new: true }
  );

  const buyer = await User.findOneAndUpdate(
    { email: 'buyer@zero.local' },
    {
      name: 'Selvam R.',
      email: 'buyer@zero.local',
      passwordHash,
      role: 'buyer',
      isAdultDeclared: true,
      dpdpConsent: true,
      isActive: true,
    },
    { upsert: true, new: true }
  );

  // Upsert shop
  const shop = await Shop.findOneAndUpdate(
    { sellerId: seller._id, name: 'Sri Lakshmi Organics' },
    {
      sellerId: seller._id,
      name: 'Sri Lakshmi Organics',
      category: 'Vegetables & Fruits',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      ward: 'Ward 12, Thondamuthur Road',
      distanceKm: 2.4,
      rating: 4.9,
      reviewsCount: 38,
      dealsCount: 142,
      badge: 'FPO Certified Farmer',
      description: 'Farm-fresh native produce grown with zero chemical pesticides. Direct from Siruvani valley foothills.',
      sellerName: 'K. Lakshmi & Family',
      sellerTitle: 'Organic Farmer & FPO Member',
      operatingHours: '6:00 AM - 1:00 PM',
      certifications: ['TNOCD', 'PGS-India Green'],
      status: 'active',
    },
    { upsert: true, new: true }
  );

  // Upsert products
  const tomato = await Product.findOneAndUpdate(
    { shopId: shop._id, name: 'Native Country Tomatoes' },
    {
      shopId: shop._id,
      sellerId: seller._id,
      shopName: shop.name,
      name: 'Native Country Tomatoes',
      category: 'vegetables',
      unit: 'kg',
      basePricePaise: 4000,
      floorPricePaise: 3000,
      minOrderQty: 2,
      stock: 80,
      distanceKm: 2.4,
      description: 'Fresh morning harvest. High tanginess native variety rich in natural lycopene.',
      isActive: true,
    },
    { upsert: true, new: true }
  );

  // Upsert sample session & offer
  const session = await ChatSession.findOneAndUpdate(
    { buyerId: buyer._id, productId: tomato._id, status: 'active' },
    {
      productId: tomato._id,
      shopId: shop._id,
      buyerId: buyer._id,
      sellerId: seller._id,
      status: 'active',
      counterRoundCount: 0,
      lastMessageAt: new Date(),
    },
    { upsert: true, new: true }
  );

  const existingOffer = await Offer.findOne({ sessionId: session._id });
  if (!existingOffer) {
    const offer = await Offer.create({
      sessionId: session._id,
      productId: tomato._id,
      proposerId: buyer._id,
      recipientId: seller._id,
      proposerRole: 'buyer',
      recipientRole: 'seller',
      unitPricePaise: 3500,
      quantity: 10,
      totalPaise: 35000,
      status: 'pending',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    await Message.create({
      sessionId: session._id,
      senderId: buyer._id,
      senderRole: 'buyer',
      type: 'offer',
      content: 'Proposed 3500 paise/kg x 10',
      offerId: offer._id,
    });
  }

  console.log('Seed completed:', {
    admin: admin.email,
    seller: seller.email,
    buyer: buyer.email,
    shop: shop.name,
    product: tomato.name,
  });

  await disconnectDB();
}

if (require.main === module) {
  seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}

module.exports = seed;
