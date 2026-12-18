const express = require('express');
const { protect, requireAdmin } = require('../middleware/authMiddleware');
const { contactLimiter } = require('../middleware/rateLimitMiddleware');
const {
  submitMessage,
  listMessages,
  updateMessage,
  markMessageRead,
  deleteMessage,
} = require('../controllers/messageController');

const router = express.Router();

router.post('/', protect, contactLimiter, submitMessage);
router.get('/', protect, requireAdmin, listMessages);
router.patch('/:id', protect, requireAdmin, updateMessage);
router.patch('/:id/read', protect, requireAdmin, markMessageRead);
router.delete('/:id', protect, requireAdmin, deleteMessage);

module.exports = router;
