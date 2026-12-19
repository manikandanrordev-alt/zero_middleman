const express = require('express');
const Joi = require('joi');
const aiController = require('../controllers/aiController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateBody } = require('../middleware/validationMiddleware');

const router = express.Router();

const suggestPriceSchema = Joi.object({
  productId: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).default(1),
});

router.post('/suggest-price', authenticate, validateBody(suggestPriceSchema), aiController.suggestPrice);

module.exports = router;
