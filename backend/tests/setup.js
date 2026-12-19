const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('../config/db');

let mongoServer;

async function setupTestDB() {
  process.env.NODE_ENV = 'test';
  mongoServer = await MongoMemoryServer.create({
    binary: { version: '7.0.14' },
  });
  const uri = mongoServer.getUri();
  await connectDB(uri);
  await Promise.all(
    Object.values(mongoose.connection.models).map((model) => model.createIndexes())
  );
}

async function clearTestDB() {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
}

async function teardownTestDB() {
  await disconnectDB();
  if (mongoServer) {
    await mongoServer.stop();
  }
}

module.exports = {
  setupTestDB,
  clearTestDB,
  teardownTestDB,
};
