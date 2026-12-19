const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { CORS_ORIGIN } = require('./config/env');
const { createAuthRateLimiter } = require('./middleware/rateLimiter');
const { notFoundHandler, errorHandler } = require('./utils/errorHandler');

const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const shopRoutes = require('./routes/shopRoutes');
const productRoutes = require('./routes/productRoutes');
const sessionRoutes = require('./routes/sessionRoutes');
const offerRoutes = require('./routes/offerRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const aiRoutes = require('./routes/aiRoutes');
const adminRoutes = require('./routes/adminRoutes');

/**
 * Recursively strips MongoDB query operators ($-prefixed keys and dotted keys)
 * from objects/arrays to prevent NoSQL operator injection.
 * Compatible with Express 4 and Express 5 (where req.query is read-only).
 */
function sanitizeObject(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.')) {
      delete obj[key];
    } else if (typeof obj[key] === 'object' && obj[key] !== null) {
      sanitizeObject(obj[key]);
    }
  }
  return obj;
}

function mongoSanitizeMiddleware(req, _res, next) {
  if (req.body) sanitizeObject(req.body);
  if (req.params) sanitizeObject(req.params);
  if (req.query) sanitizeObject(req.query);
  next();
}

function createApp(options = {}) {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: CORS_ORIGIN,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '100kb' }));
  app.use(mongoSanitizeMiddleware);

  const authLimiter = createAuthRateLimiter(options.rateLimitOptions);
  app.use('/api/auth', authLimiter, authRoutes);
  app.use('/api/health', healthRoutes);
  app.use('/api/shops', shopRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/sessions', sessionRoutes);
  app.use('/api/offers', offerRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/ai', aiRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
