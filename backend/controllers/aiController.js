const ragPricingService = require('../services/ragPricingService');

async function suggestPrice(req, res, next) {
  try {
    const result = await ragPricingService.suggestPrice(req.user, req.body);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  suggestPrice,
};
