const Message = require('../models/Message');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { sendContactNotification } = require('../services/emailService');

const submitMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    throw new ApiError(400, 'Name, email, subject, and message are required');
  }

  const created = await Message.create({ name, email, subject, message });

  try {
    await sendContactNotification({ name, email, subject, message });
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
