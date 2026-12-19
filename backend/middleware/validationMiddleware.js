const Joi = require('joi');
const mongoose = require('mongoose');
const { AppError } = require('../utils/errorHandler');

function validateBody(schema) {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      return next(error);
    }
    req.body = value;
    return next();
  };
}

function validateQuery(schema) {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req.query, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      return next(error);
    }
    req.query = value;
    return next();
  };
}

function validateObjectId(paramName = 'id') {
  return (req, _res, next) => {
    const val = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(val)) {
      return next(new AppError(`Invalid ${paramName} format`, 400, [{ field: paramName, message: 'Must be a valid ObjectId' }]));
    }
    return next();
  };
}

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email().required(),
  phone: Joi.string().trim().max(20).allow('', null),
  password: Joi.string().min(8).max(128).required(),
  role: Joi.string().valid('buyer', 'seller').default('buyer'),
  shopName: Joi.string().trim().max(150).allow('', null),
  isAdultDeclared: Joi.boolean().valid(true).required().messages({
    'any.only': 'You must declare that you are 18+ years old',
  }),
  dpdpConsent: Joi.boolean().valid(true).required().messages({
    'any.only': 'DPDP Act 2023 consent is required',
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
});

module.exports = {
  validateBody,
  validateQuery,
  validateObjectId,
  registerSchema,
  loginSchema,
};
