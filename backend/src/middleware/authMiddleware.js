const jwt = require('jsonwebtoken');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Protect endpoints with HS256 Bearer JWT verification and token-version check.
 */
const protect = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new ApiError(401, 'Authentication required');
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new ApiError(401, 'Authentication required');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new ApiError(401, 'Invalid or expired token');
  }

  const user = await User.findById(decoded.id).select('-password');
  if (!user) {
    throw new ApiError(401, 'Authenticated user no longer exists');
  }

  const tokenVersion = decoded.tv ?? 0;
  const currentVersion = user.tokenVersion ?? 0;
  if (tokenVersion !== currentVersion) {
    throw new ApiError(401, 'Session has been invalidated. Please sign in again.');
  }

  if (user.passwordChangedAt && decoded.iat) {
    const changedAtSec = Math.floor(user.passwordChangedAt.getTime() / 1000);
    if (decoded.iat < changedAtSec) {
      throw new ApiError(401, 'Password was changed recently. Please sign in again.');
    }
  }

  req.user = user;
  next();
});

/**
 * Restrict access to authenticated admin accounts only.
 */
function requireAdmin(req, _res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return next(new ApiError(403, 'Admin privileges are required'));
  }
  return next();
}

module.exports = { protect, requireAdmin };
