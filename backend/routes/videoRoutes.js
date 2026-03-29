const express = require('express');
const {
  getVideos,
  getVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  markVideoAsWatched,
} = require('../controllers/videoController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { body } = require('express-validator');

const router = express.Router();

// Get all videos (public)
router.get('/', getVideos);

// Get single video (public)
router.get('/:id', getVideo);

// Create video (teacher/admin only)
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['teacher', 'admin']),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('subject')
      .isIn(['Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'])
      .withMessage('Invalid subject'),
    body('videoUrl').notEmpty().withMessage('Video URL is required'),
  ],
  createVideo
);

// Update video (teacher/admin only)
router.put(
  '/:id',
  authMiddleware,
  roleMiddleware(['teacher', 'admin']),
  [body('subject').optional().isIn(['Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'])],
  updateVideo
);

// Delete video (teacher/admin only)
router.delete('/:id', authMiddleware, roleMiddleware(['teacher', 'admin']), deleteVideo);

// Mark video as watched
router.post('/:id/watch', authMiddleware, markVideoAsWatched);

module.exports = router;
