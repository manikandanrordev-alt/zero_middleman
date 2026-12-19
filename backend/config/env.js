const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const NODE_ENV = process.env.NODE_ENV || 'development';
const PORT = parseInt(process.env.PORT, 10) || 5000;
const MONGO_URI = process.env.MONGO_URI || '';
const JWT_SECRET = process.env.JWT_SECRET || (NODE_ENV === 'test' ? 'test-jwt-secret-for-jest-only' : '');
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

if (NODE_ENV !== 'test') {
  if (!MONGO_URI) {
    throw new Error('FATAL: MONGO_URI environment variable is required.');
  }
  if (!JWT_SECRET) {
    throw new Error('FATAL: JWT_SECRET environment variable is required.');
  }
}

module.exports = {
  NODE_ENV,
  PORT,
  MONGO_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  CORS_ORIGIN,
};
