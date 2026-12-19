const dashboardService = require('../services/dashboardService');

async function getStats(req, res, next) {
  try {
    const stats = await dashboardService.getSellerDashboardStats(req.user._id);
    res.status(200).json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getStats,
};
