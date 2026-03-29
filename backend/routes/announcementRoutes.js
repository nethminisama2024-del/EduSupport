const express = require('express');
const {
  getAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
} = require('../controllers/announcementController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { body } = require('express-validator');

const router = express.Router();

// Get all announcements (public)
router.get('/', getAnnouncements);

// Create announcement (teacher/admin only)
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['teacher', 'admin']),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('subject')
      .isIn(['Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'General'])
      .withMessage('Invalid subject'),
  ],
  createAnnouncement
);

// Delete announcement (teacher/admin who posted it, or admin)
router.delete('/:id', authMiddleware, roleMiddleware(['teacher', 'admin']), deleteAnnouncement);

module.exports = router;
