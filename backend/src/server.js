const mongoose = require('mongoose');
const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');

let server = null;

async function shutdown(signal) {
  console.log(`${signal} received. Closing SeleXcode API...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.connection.close().catch(() => {});
  process.exit(0);
}

async function startServer() {
  try {
    await connectDB();
    server = app.listen(env.port, () => {
      console.log(`SeleXcode API listening on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Promise Rejection:', reason);
});

startServer();
