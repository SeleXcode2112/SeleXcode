const Message = require('../models/Message');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { sendContactNotification } = require('../services/emailService');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const submitMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, service, budget, message, website } = req.body;

  // Honeypot anti-spam check: bots often populate hidden "website" fields
  if (website && String(website).trim().length > 0) {
    throw new ApiError(400, 'Submission rejected by spam protection');
  }

  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    throw new ApiError(400, 'Name, email, subject, and message are required');
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    throw new ApiError(400, 'Please enter a valid email address');
  }

  if (message.trim().length < 10) {
    throw new ApiError(400, 'Message must be at least 10 characters long');
  }

  const created = await Message.create({
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    service: service?.trim() || 'General Inquiry',
    budget: budget?.trim() || '',
    message: message.trim(),
  });

  try {
    await sendContactNotification({
      name: created.name,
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

const listMessages = asyncHandler(async (_req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json({ success: true, data: messages });
});

const markMessageRead = asyncHandler(async (req, res) => {
  const updated = await Message.findByIdAndUpdate(
    req.params.id,
    { isRead: Boolean(req.body.isRead ?? true) },
    { new: true }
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
  markMessageRead,
  deleteMessage,
};
