const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const { sendPasswordResetEmail } = require('../services/emailService');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 80;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const RESET_EXPIRY_MINUTES = 15;

function hashResetToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

function resolveResetBaseUrl(req) {
  const configured = String(env.clientUrl || '')
    .split(',')
    .map((u) => u.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  let reqOrigin = req.get('origin') || '';
  if (!reqOrigin && req.get('referer')) {
    try {
      reqOrigin = new URL(req.get('referer')).origin;
    } catch {
      reqOrigin = '';
    }
  }
  reqOrigin = reqOrigin.replace(/\/+$/, '');

  if (reqOrigin && configured.includes(reqOrigin)) {
    return reqOrigin;
  }
  const prodConfigured = configured.find((u) => !u.includes('localhost') && !u.includes('127.0.0.1'));
  if (prodConfigured) {
    return prodConfigured;
  }
  if (reqOrigin && /^https?:\/\//i.test(reqOrigin)) {
    return reqOrigin;
  }
  return configured[0] || 'http://localhost:5173';
}

function signToken(user) {
  return jwt.sign(
    { id: user._id, tv: user.tokenVersion ?? 0 },
    env.jwtSecret,
    { algorithm: 'HS256', expiresIn: env.jwtExpiresIn }
  );
}

function serializeUser(user) {
  return {
    id: user._id,
    f_name: user.f_name,
    l_name: user.l_name,
    email: user.email,
    role: user.role,
    created: user.created,
  };
}

function readStringField(value) {
  return typeof value === 'string' ? value : '';
}

const register = asyncHandler(async (req, res) => {
  const fName = readStringField(req.body.f_name || req.body.firstName).trim();
  const lName = readStringField(req.body.l_name || req.body.lastName).trim();
  const email = readStringField(req.body.email).trim().toLowerCase();
  const password = readStringField(req.body.password);

  if (!fName || !lName || !email || !password) {
    throw new ApiError(400, 'First name, last name, email, and password are required');
  }

  if (fName.length > MAX_NAME_LENGTH || lName.length > MAX_NAME_LENGTH) {
    throw new ApiError(400, `Names cannot exceed ${MAX_NAME_LENGTH} characters`);
  }

  if (!EMAIL_PATTERN.test(email)) {
    throw new ApiError(400, 'Please enter a valid email address');
  }

  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    throw new ApiError(
      400,
      `Password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters`
    );
  }

  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  // Public registration always assigns standard 'user' role to prevent privilege escalation
  const user = await User.create({
    f_name: fName,
    l_name: lName,
    email,
    password,
    role: 'user',
  });

  const token = signToken(user);
  res.status(201).json({
    success: true,
    token,
    user: serializeUser(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const email = readStringField(req.body.email).trim().toLowerCase();
  const password = readStringField(req.body.password);

  if (!email || !password || !EMAIL_PATTERN.test(email) || password.length > MAX_PASSWORD_LENGTH) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = signToken(user);
  res.json({
    success: true,
    token,
    user: serializeUser(user),
  });
});

const getMe = asyncHandler(async (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ success: true, user: serializeUser(req.user) });
});

const updateProfile = asyncHandler(async (req, res) => {
  const fName = readStringField(req.body.f_name || req.body.firstName).trim();
  const lName = readStringField(req.body.l_name || req.body.lastName).trim();

  if (!fName || !lName) {
    throw new ApiError(400, 'First name and last name are required');
  }

  if (fName.length > MAX_NAME_LENGTH || lName.length > MAX_NAME_LENGTH) {
    throw new ApiError(400, `Names cannot exceed ${MAX_NAME_LENGTH} characters`);
  }

  const updated = await User.findByIdAndUpdate(
    req.user._id,
    { f_name: fName, l_name: lName },
    { new: true, runValidators: true }
  );

  res.json({
    success: true,
    message: 'Profile updated successfully',
    user: serializeUser(updated),
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const currentPassword = readStringField(req.body.currentPassword);
  const newPassword = readStringField(req.body.newPassword);

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current password and new password are required');
  }

  if (newPassword.length < MIN_PASSWORD_LENGTH || newPassword.length > MAX_PASSWORD_LENGTH) {
    throw new ApiError(
      400,
      `New password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters`
    );
  }

  if (currentPassword === newPassword) {
    throw new ApiError(400, 'New password must differ from current password');
  }

  const user = await User.findById(req.user._id).select('+password');
  if (!user || !(await user.comparePassword(currentPassword))) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  user.password = newPassword;
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  user.passwordChangedAt = new Date();
  await user.save();

  const token = signToken(user);
  res.json({
    success: true,
    message: 'Password updated successfully',
    token,
  });
});

const logout = asyncHandler(async (req, res) => {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    try {
      const decoded = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
      await User.findByIdAndUpdate(decoded.id, { $inc: { tokenVersion: 1 } });
    } catch {
      // Ignore expired/invalid tokens on logout
    }
  }
  res.json({ success: true, message: 'Signed out successfully' });
});

const forgotPassword = asyncHandler(async (req, res) => {
  const email = readStringField(req.body.email).trim().toLowerCase();

  if (!email || !EMAIL_PATTERN.test(email)) {
    throw new ApiError(400, 'Please enter a valid email address');
  }

  const genericMessage = 'If an account matches that email, a password reset link has been sent.';
  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ success: true, message: genericMessage });
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordTokenHash = hashResetToken(rawToken);
  user.resetPasswordExpiresAt = new Date(Date.now() + RESET_EXPIRY_MINUTES * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  const baseUrl = resolveResetBaseUrl(req);
  const resetUrl = `${baseUrl}/reset-password?token=${encodeURIComponent(rawToken)}`;

  try {
    const result = await sendPasswordResetEmail({
      to: user.email,
      name: user.f_name,
      resetUrl,
      publicBaseUrl: baseUrl,
      expiresMinutes: RESET_EXPIRY_MINUTES,
    });

    if (!result.sent) {
      if (env.nodeEnv !== 'production') {
        console.log(`[DEV ONLY] Password reset link for ${user.email}: ${resetUrl}`);
      } else {
        user.resetPasswordTokenHash = null;
        user.resetPasswordExpiresAt = null;
        await user.save({ validateBeforeSave: false });
      }
      console.warn('Password reset email skipped: SMTP settings are not configured.');
      throw new ApiError(
        503,
        'Password reset email is temporarily unavailable. Please contact support or try again shortly.'
      );
    }
  } catch (err) {
    if (err instanceof ApiError) throw err;
    user.resetPasswordTokenHash = null;
    user.resetPasswordExpiresAt = null;
    await user.save({ validateBeforeSave: false });
    throw new ApiError(503, 'Unable to send reset email right now. Please try again later.');
  }

  return res.json({ success: true, message: genericMessage });
});

const resetPassword = asyncHandler(async (req, res) => {
  const rawToken = readStringField(req.body.token).trim();
  const password = readStringField(req.body.password);

  if (!rawToken) {
    throw new ApiError(400, 'Reset token is required');
  }

  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    throw new ApiError(
      400,
      `Password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters`
    );
  }

  const user = await User.findOne({
    resetPasswordTokenHash: hashResetToken(rawToken),
    resetPasswordExpiresAt: { $gt: new Date() },
  }).select('+password +resetPasswordTokenHash +resetPasswordExpiresAt');

  if (!user) {
    throw new ApiError(400, 'Reset link is invalid or has expired. Please request a new one.');
  }

  user.password = password;
  user.tokenVersion = (user.tokenVersion ?? 0) + 1;
  user.passwordChangedAt = new Date();
  user.resetPasswordTokenHash = null;
  user.resetPasswordExpiresAt = null;
  await user.save();

  res.json({
    success: true,
    message: 'Password reset successfully. You can now sign in with your new password.',
  });
});

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  logout,
  forgotPassword,
  resetPassword,
};
