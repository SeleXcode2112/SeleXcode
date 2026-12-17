const mongoose = require('mongoose');
const env = require('./env');

/**
 * Connect to MongoDB using Mongoose.
 */
async function connectDB() {
  const conn = await mongoose.connect(env.mongoUri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  return conn;
}

module.exports = connectDB;
