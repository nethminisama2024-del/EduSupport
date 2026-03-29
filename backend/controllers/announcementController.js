const Announcement = require('../models/Announcement');
const { validationResult } = require('express-validator');

// Get All Announcements
const getAnnouncements = async (req, res, next) => {
  try {
    const { subject } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;

    const announcements = await Announcement.find(filter)
      .populate('postedBy', 'name email role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: announcements.length,
      announcements,
    });
  } catch (error) {
    next(error);
  }
};

// Create Announcement (Teacher/Admin only)
const createAnnouncement = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { title, content, subject } = req.body;

    const announcement = new Announcement({
      title,
      content,
      subject,
      postedBy: req.user.id,
    });

    await announcement.save();
    await announcement.populate('postedBy', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      announcement,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Announcement (Teacher/Admin who posted it, or admin)
const deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found',
      });
    }

    // Check if user is the one who posted or admin
    if (announcement.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this announcement',
      });
    }

    await Announcement.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
};
