const app = require('./app');
const env = require('./config/env');
const connectDB = require('./config/db');

async function startServer() {
  try {
    await connectDB();
    app.listen(env.port, () => {
      console.log(`SeleXcode API listening on http://localhost:${env.port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();
