const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { contactLimiter } = require('../middleware/rateLimitMiddleware');
const {
  submitMessage,
  listMessages,
  markMessageRead,
  deleteMessage,
} = require('../controllers/messageController');

const router = express.Router();

router.post('/', contactLimiter, submitMessage);
router.get('/', protect, listMessages);
router.patch('/:id/read', protect, markMessageRead);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
