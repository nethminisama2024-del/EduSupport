const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Progress must be associated with a student'],
    unique: true,
  },
  watchedVideos: [
    {
      videoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Video',
      },
      watchedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  downloadedNotes: [
    {
      noteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Note',
      },
      downloadedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
progressSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Progress', progressSchema);
