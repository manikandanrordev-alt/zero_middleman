const rateLimit = require('express-rate-limit');
const { NODE_ENV } = require('../config/env');

function createAuthRateLimiter(options = {}) {
  const isTest = NODE_ENV === 'test' && !options.forceInTest;

  return rateLimit({
    windowMs: options.windowMs || 15 * 60 * 1000,
    max: isTest ? 10000 : options.max || 20,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => isTest,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        message: 'Too many authentication requests, please try again later.',
        errors: [],
      });
    },
  });
}

module.exports = {
  createAuthRateLimiter,
};
