const express = require('express');
const Joi = require('joi');
const productController = require('../controllers/productController');
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const { validateBody, validateQuery, validateObjectId } = require('../middleware/validationMiddleware');

const router = express.Router();

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  q: Joi.string().trim().max(100),
  search: Joi.string().trim().max(100),
  category: Joi.string().valid('all', 'vegetables', 'groceries', 'handicrafts', 'textiles', 'home', 'specialty'),
  shopId: Joi.string().hex().length(24),
  maxDistance: Joi.number().min(0).max(500),
  sortBy: Joi.string().valid('createdAt', 'name', 'basePricePaise', 'distanceKm', 'visitCount'),
  sortOrder: Joi.string().valid('asc', 'desc'),
});

const createProductSchema = Joi.object({
  shopId: Joi.string().hex().length(24).required(),
  name: Joi.string().trim().min(2).max(200).required(),
  category: Joi.string().valid('vegetables', 'groceries', 'handicrafts', 'textiles', 'home', 'specialty').required(),
  unit: Joi.string().trim().min(1).max(30).required(),
  basePricePaise: Joi.number().integer().min(1).required(),
  floorPricePaise: Joi.number().integer().min(0).allow(null),
  minOrderQty: Joi.number().integer().min(1).default(1),
  stock: Joi.number().integer().min(0).default(0),
  distanceKm: Joi.number().min(0).max(500),
  image: Joi.string().trim().allow(''),
  description: Joi.string().trim().min(5).max(1000).required(),
});

const updateProductSchema = createProductSchema
  .fork(['shopId', 'name', 'category', 'unit', 'basePricePaise', 'description'], (s) => s.optional())
  .keys({ shopId: Joi.forbidden() });

router.get('/', validateQuery(listQuerySchema), productController.list);
router.get('/:id', validateObjectId('id'), productController.getById);
router.post('/', authenticate, requireRole('seller', 'admin'), validateBody(createProductSchema), productController.create);
router.put('/:id', authenticate, requireRole('seller', 'admin'), validateObjectId('id'), validateBody(updateProductSchema), productController.update);
router.delete('/:id', authenticate, requireRole('seller', 'admin'), validateObjectId('id'), productController.remove);

module.exports = router;
