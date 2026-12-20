const Message = require('../models/Message');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { sendContactNotification } = require('../services/emailService');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_STATUSES = ['new', 'read', 'replied', 'archived'];

const submitMessage = asyncHandler(async (req, res) => {
  const body = req.body || {};
  const authenticatedName = req.user
    ? `${req.user.f_name || ''} ${req.user.l_name || ''}`.trim()
    : '';
  const fullName =
    typeof (body.full_name ?? body.name) === 'string'
      ? (body.full_name ?? body.name).trim()
      : authenticatedName;
  const senderEmail =
    typeof body.email === 'string' ? body.email.trim() : req.user?.email || '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  // Honeypot anti-spam check: bots often populate hidden "website" fields
  if (website.length > 0) {
    throw new ApiError(400, 'Submission rejected by spam protection');
  }

  if (!fullName || !senderEmail || !subject || !message) {
    throw new ApiError(400, 'Full name, email, subject, and message are required');
  }

  if (!EMAIL_PATTERN.test(senderEmail)) {
    throw new ApiError(400, 'Please enter a valid email address');
  }

  if (message.length < 10) {
    throw new ApiError(400, 'Message must be at least 10 characters long');
  }

  const created = await Message.create({
    user_id: req.user._id,
    full_name: fullName,
    email: senderEmail,
    subject,
    service: service || 'General Inquiry',
    budget,
    message,
    status: 'new',
  });

  try {
    await sendContactNotification({
      name: created.full_name,
      email: created.email,
      subject: created.subject,
      service: created.service,
      budget: created.budget,
      message: created.message,
    });
  } catch (err) {
    // Email failure should not fail message persistence
    console.warn('Email notification failed:', err.message);
  }

  res.status(201).json({
    success: true,
    message: 'Message received. Thank you for reaching out!',
    data: { id: created._id },
  });
});

const listMessages = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && VALID_STATUSES.includes(req.query.status)) {
    filter.status = req.query.status;
  }
  const messages = await Message.find(filter).sort({ created_at: -1 }).lean();
  res.json({ success: true, data: messages });
});

const updateMessage = asyncHandler(async (req, res) => {
  const updates = {};

  if (req.body.status !== undefined) {
    if (!VALID_STATUSES.includes(req.body.status)) {
      throw new ApiError(400, 'Invalid message status');
    }
    updates.status = req.body.status;
    if (req.body.status === 'replied') {
      updates.replied_at = req.body.replied_at ? new Date(req.body.replied_at) : new Date();
    }
  }

  if (req.body?.admin_notes !== undefined) {
    if (typeof req.body.admin_notes !== 'string') {
      throw new ApiError(400, 'Admin notes must be text');
    }
    updates.admin_notes = req.body.admin_notes.trim();
  }

  const updated = await Message.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!updated) {
    throw new ApiError(404, 'Message not found');
  }
  res.json({ success: true, data: updated });
});

const markMessageRead = asyncHandler(async (req, res) => {
  const isRead = Boolean(req.body.isRead ?? true);
  const updated = await Message.findByIdAndUpdate(
    req.params.id,
    { status: isRead ? 'read' : 'new' },
    { new: true, runValidators: true }
  );
  if (!updated) {
    throw new ApiError(404, 'Message not found');
  }
  res.json({ success: true, data: updated });
});

const deleteMessage = asyncHandler(async (req, res) => {
  const deleted = await Message.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, 'Message not found');
  }
  res.json({ success: true, message: 'Message deleted' });
});

module.exports = {
  submitMessage,
  listMessages,
  updateMessage,
  markMessageRead,
  deleteMessage,
};
