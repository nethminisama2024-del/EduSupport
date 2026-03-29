const Video = require('../models/Video');
const Progress = require('../models/Progress');
const { validationResult } = require('express-validator');

// Get All Videos
const getVideos = async (req, res, next) => {
  try {
    const { subject, teacher } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;
    if (teacher) filter.teacher = teacher;

    const videos = await Video.find(filter)
      .populate('teacher', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: videos.length,
      videos,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Video
const getVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id).populate('teacher', 'name email');

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found',
      });
    }

    // Increment views
    video.views += 1;
    await video.save();

    res.status(200).json({
      success: true,
      video,
    });
  } catch (error) {
    next(error);
  }
};

// Create Video (Teacher/Admin only)
const createVideo = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { title, description, subject, videoUrl, thumbnail, duration } = req.body;

    const video = new Video({
      title,
      description,
      subject,
      videoUrl,
      thumbnail,
      teacher: req.user.id,
      duration: duration || 0,
    });

    await video.save();

    res.status(201).json({
      success: true,
      message: 'Video created successfully',
      video,
    });
  } catch (error) {
    next(error);
  }
};

// Update Video (Teacher/Admin only)
const updateVideo = async (req, res, next) => {
  try {
    let video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found',
      });
    }

    // Check if user is the teacher or admin
    if (video.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this video',
      });
    }

    const { title, description, subject, videoUrl, thumbnail, duration } = req.body;

    if (title) video.title = title;
    if (description) video.description = description;
    if (subject) video.subject = subject;
    if (videoUrl) video.videoUrl = videoUrl;
    if (thumbnail) video.thumbnail = thumbnail;
    if (duration) video.duration = duration;

    await video.save();

    res.status(200).json({
      success: true,
      message: 'Video updated successfully',
      video,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Video (Teacher/Admin only)
const deleteVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found',
      });
    }

    // Check if user is the teacher or admin
    if (video.teacher.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this video',
      });
    }

    await Video.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Video deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Mark Video as Watched
const markVideoAsWatched = async (req, res, next) => {
  try {
    const videoId = req.params.id;
    const studentId = req.user.id;

    // Check if video exists
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found',
      });
    }

    // Find or create progress record
    let progress = await Progress.findOne({ studentId });

    if (!progress) {
      progress = new Progress({
        studentId,
        watchedVideos: [{ videoId }],
      });
    } else {
      // Check if video is already watched
      const alreadyWatched = progress.watchedVideos.some(
        (item) => item.videoId.toString() === videoId
      );

      if (!alreadyWatched) {
        progress.watchedVideos.push({ videoId });
      }
    }

    await progress.save();

    res.status(200).json({
      success: true,
      message: 'Video marked as watched',
      progress,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getVideos,
  getVideo,
  createVideo,
  updateVideo,
  deleteVideo,
  markVideoAsWatched,
};
