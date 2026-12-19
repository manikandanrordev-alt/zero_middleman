const express = require('express');
const Joi = require('joi');
const User = require('../models/User');
const Shop = require('../models/Shop');
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const { validateBody, validateObjectId } = require('../middleware/validationMiddleware');
const { AppError } = require('../utils/errorHandler');

const router = express.Router();

const userStatusSchema = Joi.object({
  isActive: Joi.boolean().required(),
});

const shopStatusSchema = Joi.object({
  status: Joi.string().valid('active', 'suspended').required(),
});

router.use(authenticate, requireRole('admin'));

router.patch('/users/:id/status', validateObjectId('id'), validateBody(userStatusSchema), async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: req.body.isActive }, { new: true });
    if (!user) throw new AppError('User not found', 404);
    res.status(200).json({ success: true, data: user.toJSON() });
  } catch (err) {
    next(err);
  }
});

router.patch('/shops/:id/status', validateObjectId('id'), validateBody(shopStatusSchema), async (req, res, next) => {
  try {
    const shop = await Shop.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!shop) throw new AppError('Shop not found', 404);
    res.status(200).json({ success: true, data: shop.toJSON() });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
