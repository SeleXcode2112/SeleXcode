const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 80;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;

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

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  logout,
};
