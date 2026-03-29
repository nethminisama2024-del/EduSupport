const express = require('express');
const {
  sendMessage,
  getChatHistory,
  clearChat,
} = require('../controllers/chatController');
const authMiddleware = require('../middleware/authMiddleware');
const { body } = require('express-validator');

const router = express.Router();

// Send message and get AI reply
router.post(
  '/message',
  authMiddleware,
  [
    body('message').trim().notEmpty().withMessage('Message is required'),
  ],
  sendMessage
);

// Get chat history
router.get('/history', authMiddleware, getChatHistory);

// Clear chat history
router.delete('/clear', authMiddleware, clearChat);

module.exports = router;
