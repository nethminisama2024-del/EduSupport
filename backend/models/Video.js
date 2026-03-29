const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
  },
  subject: {
    type: String,
    required: [true, 'Please provide a subject'],
    enum: ['Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'],
  },
  videoUrl: {
    type: String,
    required: [true, 'Please provide a video URL'],
  },
  thumbnail: {
    type: String,
    default: null,
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Video must be associated with a teacher'],
  },
  views: {
    type: Number,
    default: 0,
  },
  duration: {
    type: Number,
    default: 0, // in seconds
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Video', videoSchema);
