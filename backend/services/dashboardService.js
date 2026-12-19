const Product = require('../models/Product');
const ChatSession = require('../models/ChatSession');
const Offer = require('../models/Offer');

async function getSellerDashboardStats(sellerId) {
  const [productsCount, sessions, acceptedOffers] = await Promise.all([
    Product.countDocuments({ sellerId, isActive: true }),
    ChatSession.find({ sellerId }),
    Offer.find({
      status: 'accepted',
      $or: [{ proposerId: sellerId }, { recipientId: sellerId }],
    }),
  ]);

  const totalInquiries = sessions.length;
  const terminalSessions = sessions.filter((s) =>
    ['agreed', 'rejected', 'expired', 'closed'].includes(s.status)
  );
  const agreedSessions = sessions.filter((s) => s.status === 'agreed');

  const acceptanceRate =
    terminalSessions.length > 0
      ? Number(((agreedSessions.length / terminalSessions.length) * 100).toFixed(1))
      : 0;

  const settledVolumePaise = acceptedOffers.reduce((sum, off) => sum + off.totalPaise, 0);

  return {
    totalInquiries,
    acceptanceRate,
    productsListed: productsCount,
    settledVolumePaise,
    label: 'Settled Volume (Non-Revenue)',
  };
}

module.exports = {
  getSellerDashboardStats,
};
