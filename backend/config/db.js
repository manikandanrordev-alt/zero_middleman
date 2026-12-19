const mongoose = require('mongoose');
const { MONGO_URI, NODE_ENV } = require('./env');

/**
 * Connect to MongoDB.
 * In test mode, callers must pass an explicit in-memory URI;
 * never connect to a real/development/production database in tests.
 */
async function connectDB(overrideUri) {
  const uri = overrideUri || MONGO_URI;
  if (NODE_ENV === 'test' && !overrideUri) {
    throw new Error('FATAL: Test environment must explicitly provide an in-memory MongoDB URI.');
  }
  if (!uri) {
    throw new Error('FATAL: No MongoDB URI provided.');
  }

  await mongoose.connect(uri);
  if (NODE_ENV !== 'test') {
    console.log('MongoDB connected successfully');
  }
  return mongoose.connection;
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = {
  connectDB,
  disconnectDB,
};
