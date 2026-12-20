const env = require('../config/env');
const ApiError = require('../utils/ApiError');

function notFound(_req, _res, next) {
  next(new ApiError(404, 'The requested endpoint could not be found.'));
}

function formatMongooseError(err) {
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    return { statusCode: 400, message: details[0] || 'Please check your input and try again.', details };
  }
  if (err.name === 'CastError') {
    return { statusCode: 400, message: 'The requested item identifier is invalid.' };
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return { statusCode: 409, message: `An entry with this ${field} already exists.` };
  }
  if (err.type === 'entity.too.large') {
    return { statusCode: 413, message: 'Uploaded file or content is too large (maximum 10 MB).' };
  }
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return { statusCode: 413, message: 'PDF file must be 6 MB or smaller.' };
    }
    return { statusCode: 400, message: 'Invalid file upload. Please choose a valid PDF file.' };
  }
  return null;
}

function errorHandler(err, _req, res, _next) {
  const mapped = formatMongooseError(err);
  const statusCode = mapped?.statusCode || err.statusCode || 500;
  const isUnexpectedServerError = statusCode >= 500 && !(err instanceof ApiError);

  if (statusCode >= 500) {
    console.error('[API Error]', err.message || err);
  }

  const safeMessage = isUnexpectedServerError
    ? 'Something went wrong on our side. Please try again shortly.'
    : mapped?.message || err.message || 'Unable to complete your request.';

  const payload = {
    success: false,
    message: safeMessage,
  };

  const details = mapped?.details || err.details;
  if (details && !isUnexpectedServerError) {
    payload.details = details;
  }

  if (env.nodeEnv === 'development' && err.stack && !isUnexpectedServerError) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
}

module.exports = { notFound, errorHandler };
