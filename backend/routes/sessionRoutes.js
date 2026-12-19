const express = require('express');
const Joi = require('joi');
const bargainingController = require('../controllers/bargainingController');
const { authenticate, requireRole } = require('../middleware/authMiddleware');
const { validateBody, validateQuery, validateObjectId } = require('../middleware/validationMiddleware');

const router = express.Router();

const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  status: Joi.string().valid('active', 'agreed', 'rejected', 'expired', 'withdrawn', 'closed'),
});

const startSessionSchema = Joi.object({
  productId: Joi.string().hex().length(24).required(),
});

const messageSchema = Joi.object({
  content: Joi.string().trim().min(1).max(1000).required(),
});

const offerSchema = Joi.object({
  unitPricePaise: Joi.number().integer().min(1).required(),
  quantity: Joi.number().integer().min(1).required(),
});

router.use(authenticate);

router.get('/', validateQuery(listQuerySchema), bargainingController.listSessions);
router.post('/', requireRole('buyer'), validateBody(startSessionSchema), bargainingController.startSession);
router.get('/:id/messages', validateObjectId('id'), bargainingController.getMessages);
router.post('/:id/messages', validateObjectId('id'), validateBody(messageSchema), bargainingController.sendMessage);
router.post('/:id/offers', validateObjectId('id'), validateBody(offerSchema), bargainingController.proposeOffer);

module.exports = router;
