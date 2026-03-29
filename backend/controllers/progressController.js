const Progress = require('../models/Progress');

// Get Student Progress
const getProgress = async (req, res, next) => {
  try {
    const studentId = req.user.id;

    const progress = await Progress.findOne({ studentId })
      .populate('watchedVideos.videoId', 'title subject duration')
      .populate('downloadedNotes.noteId', 'title subject fileType');

    if (!progress) {
      return res.status(200).json({
        success: true,
        message: 'No progress found',
        progress: {
          watchedVideosCount: 0,
          downloadedNotesCount: 0,
          watchedVideos: [],
          downloadedNotes: [],
        },
      });
    }

    res.status(200).json({
      success: true,
      progress: {
        watchedVideosCount: progress.watchedVideos.length,
        downloadedNotesCount: progress.downloadedNotes.length,
        watchedVideos: progress.watchedVideos,
        downloadedNotes: progress.downloadedNotes,
        createdAt: progress.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProgress,
};
