const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const apiRoutes = require('./routes');
const ApiError = require('./utils/ApiError');
const gzipCompression = require('./middleware/compressionMiddleware');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
app.set('trust proxy', 1);

const allowedOrigins = String(env.clientUrl || '')
  .split(',')
  .map((item) => item.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new ApiError(403, 'Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(gzipCompression);
app.use(express.json({ limit: '10mb' }));

app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'selexcode-api',
    health: '/api/health',
  });
});

app.use('/api', apiRoutes);
// Fallback mount in case a reverse proxy / Phusion Passenger strips the /api base path
app.use('/', apiRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
