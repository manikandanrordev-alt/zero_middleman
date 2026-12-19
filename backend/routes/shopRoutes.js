const express = require('express');
const Joi = require('joi');
const shopController = require('../controllers/shopController');
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const { validateBody, validateQuery, validateObjectId } = require('../middleware/validationMiddleware');

const router = express.Router();

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  q: Joi.string().trim().max(100),
  search: Joi.string().trim().max(100),
  category: Joi.string().trim().max(100),
  district: Joi.string().trim().max(100),
  maxDistance: Joi.number().min(0).max(500),
  sortBy: Joi.string().valid('createdAt', 'name', 'rating', 'distanceKm', 'dealsCount'),
  sortOrder: Joi.string().valid('asc', 'desc'),
});

const createShopSchema = Joi.object({
  name: Joi.string().trim().min(2).max(150).required(),
  category: Joi.string().trim().required(),
  district: Joi.string().trim().required(),
  state: Joi.string().trim().required(),
  ward: Joi.string().trim().allow(''),
  distanceKm: Joi.number().min(0).max(500),
  badge: Joi.string().trim().max(100),
  banner: Joi.string().trim().allow(''),
  description: Joi.string().trim().min(5).max(1000).required(),
  sellerName: Joi.string().trim().allow(''),
  sellerTitle: Joi.string().trim().allow(''),
  operatingHours: Joi.string().trim().allow(''),
  certifications: Joi.array().items(Joi.string().trim()),
});

const updateShopSchema = createShopSchema.fork(
  ['name', 'category', 'district', 'state', 'description'],
  (schema) => schema.optional()
);

router.get('/', validateQuery(listQuerySchema), shopController.list);
router.get('/:id', validateObjectId('id'), shopController.getById);
router.post('/', authenticate, requireRole('seller', 'admin'), validateBody(createShopSchema), shopController.create);
router.put('/:id', authenticate, requireRole('seller', 'admin'), validateObjectId('id'), validateBody(updateShopSchema), shopController.update);

module.exports = router;
