const express = require('express');
const {
  getTeachers,
  getTeacher,
  createTeacherProfile,
  sendMessageToTeacher,
} = require('../controllers/teacherController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { body } = require('express-validator');

const router = express.Router();

// Get all teachers (public)
router.get('/', getTeachers);

// Get single teacher (public)
router.get('/:id', getTeacher);

// Create teacher profile (authenticated users only)
router.post(
  '/profile',
  authMiddleware,
  [
    body('subject')
      .isIn(['Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'])
      .withMessage('Invalid subject'),
    body('bio').optional().trim(),
    body('officeHours').optional().trim(),
    body('phone').optional().trim(),
  ],
  createTeacherProfile
);

// Send message to teacher
router.post(
  '/message',
  authMiddleware,
  [
    body('teacherId').notEmpty().withMessage('Teacher ID is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
  ],
  sendMessageToTeacher
);

module.exports = router;
