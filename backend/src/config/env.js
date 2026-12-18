const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const rawSecret = process.env.JWT_SECRET || '';
const DEV_FALLBACK_SECRET = 'dev_secret_change_in_production';

if (
  nodeEnv === 'production' &&
  (!rawSecret || rawSecret === DEV_FALLBACK_SECRET || rawSecret.length < 32)
) {
  throw new Error(
    'JWT_SECRET must be set to a strong secret (>= 32 characters) in production.'
  );
}

const env = {
  nodeEnv,
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/selexcode_portfolio',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret: rawSecret || DEV_FALLBACK_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    receiverEmail: process.env.CONTACT_RECEIVER_EMAIL || '',
  },
};

module.exports = env;
