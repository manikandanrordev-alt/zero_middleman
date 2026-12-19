const shopService = require('../services/shopService');

async function list(req, res, next) {
  try {
    const result = await shopService.listShops(req.query);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const shop = await shopService.getShopById(req.params.id);
    res.status(200).json({ success: true, data: shop });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const shop = await shopService.createShop(req.user._id, req.body);
    res.status(201).json({ success: true, data: shop });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const shop = await shopService.updateShop(req.params.id, req.user, req.body);
    res.status(200).json({ success: true, data: shop });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  list,
  getById,
  create,
  update,
};
