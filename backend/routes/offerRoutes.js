const express = require('express');
const Joi = require('joi');
const bargainingController = require('../controllers/bargainingController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateBody, validateObjectId } = require('../middleware/validationMiddleware');

const router = express.Router();

const respondSchema = Joi.object({
  action: Joi.string().valid('accept', 'reject', 'counter').required(),
  unitPricePaise: Joi.when('action', {
    is: 'counter',
    then: Joi.number().integer().min(1).required(),
    otherwise: Joi.forbidden(),
  }),
  quantity: Joi.number().integer().min(1),
});

router.use(authenticate);

router.patch('/:id/respond', validateObjectId('id'), validateBody(respondSchema), bargainingController.respondOffer);
router.patch('/:id/withdraw', validateObjectId('id'), bargainingController.withdrawOffer);

module.exports = router;
