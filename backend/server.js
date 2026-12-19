const { PORT, NODE_ENV } = require('./config/env');
const { connectDB, disconnectDB } = require('./config/db');
const createApp = require('./app');

let server;

async function startServer() {
  try {
    await connectDB();
    const app = createApp();
    server = app.listen(PORT, () => {
      if (NODE_ENV !== 'test') {
        console.log(`Zero backend listening on port ${PORT} (${NODE_ENV})`);
      }
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  } else {
    await disconnectDB();
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
  shutdown('unhandledRejection');
});

if (require.main === module) {
  startServer();
}

module.exports = { startServer, shutdown };
