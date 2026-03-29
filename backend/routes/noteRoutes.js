const express = require('express');
const {
  getNotes,
  getNote,
  createNote,
  deleteNote,
  downloadNote,
} = require('../controllers/noteController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const multer = require('multer');
const path = require('path');
const { body } = require('express-validator');

const router = express.Router();

// Multer configuration for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: process.env.MAX_FILE_SIZE || 52428800, // 50MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx|txt/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only documents and images are allowed'));
    }
  },
});

// Get all notes (public)
router.get('/', getNotes);

// Get single note (public)
router.get('/:id', getNote);

// Create note (teacher/admin only)
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['teacher', 'admin']),
  upload.single('file'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('subject')
      .isIn(['Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'])
      .withMessage('Invalid subject'),
  ],
  createNote
);

// Delete note (teacher/admin only)
router.delete('/:id', authMiddleware, roleMiddleware(['teacher', 'admin']), deleteNote);

// Download note
router.get('/:id/download', authMiddleware, downloadNote);

module.exports = router;
