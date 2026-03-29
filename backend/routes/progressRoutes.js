const express = require('express');
const { getProgress } = require('../controllers/progressController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Get student progress (students only)
router.get('/', authMiddleware, roleMiddleware(['student']), getProgress);

module.exports = router;
