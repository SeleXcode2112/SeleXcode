const env = require('../config/env');
const ApiError = require('../utils/ApiError');

function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
}

function formatMongooseError(err) {
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    return { statusCode: 400, message: details[0] || 'Validation failed', details };
  }
  if (err.name === 'CastError') {
    return { statusCode: 400, message: `Invalid ${err.path || 'identifier'}` };
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return { statusCode: 409, message: `Duplicate value for ${field}` };
  }
  if (err.type === 'entity.too.large') {
    return { statusCode: 413, message: 'Uploaded payload is too large (max 10MB)' };
  }
  return null;
}

function errorHandler(err, _req, res, _next) {
  const mapped = formatMongooseError(err);
  const statusCode = mapped?.statusCode || err.statusCode || 500;
  const payload = {
    success: false,
    message: mapped?.message || err.message || 'Internal Server Error',
  };

  const details = mapped?.details || err.details;
  if (details) {
    payload.details = details;
  }

  if (env.nodeEnv === 'development' && err.stack) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
}

module.exports = { notFound, errorHandler };
