const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signToken(userId) {
  return jwt.sign({ id: userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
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

const register = asyncHandler(async (req, res) => {
  const fName = String(req.body.f_name || req.body.firstName || '').trim();
  const lName = String(req.body.l_name || req.body.lastName || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!fName || !lName || !email || !password) {
    throw new ApiError(400, 'First name, last name, email, and password are required');
  }

  if (!EMAIL_PATTERN.test(email)) {
    throw new ApiError(400, 'Please enter a valid email address');
  }

  if (password.length < 8) {
    throw new ApiError(400, 'Password must be at least 8 characters long');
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

  const token = signToken(user._id);
  res.status(201).json({
    success: true,
    token,
    user: serializeUser(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = signToken(user._id);
  res.json({
    success: true,
    token,
    user: serializeUser(user),
  });
});

const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: serializeUser(req.user) });
});

const updateProfile = asyncHandler(async (req, res) => {
  const fName = String(req.body.f_name || req.body.firstName || '').trim();
  const lName = String(req.body.l_name || req.body.lastName || '').trim();

  if (!fName || !lName) {
    throw new ApiError(400, 'First name and last name are required');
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
  const currentPassword = String(req.body.currentPassword || '');
  const newPassword = String(req.body.newPassword || '');

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current password and new password are required');
  }

  if (newPassword.length < 8) {
    throw new ApiError(400, 'New password must be at least 8 characters long');
  }

  const user = await User.findById(req.user._id).select('+password');
  if (!user || !(await user.comparePassword(currentPassword))) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.json({ success: true, message: 'Password updated successfully' });
});

const logout = asyncHandler(async (_req, res) => {
  res.json({ success: true, message: 'Signed out successfully' });
});

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  logout,
};
