const Note = require('../models/Note');
const Progress = require('../models/Progress');
const { validationResult } = require('express-validator');

// Get All Notes
const getNotes = async (req, res, next) => {
  try {
    const { subject } = req.query;
    const filter = {};

    if (subject) filter.subject = subject;

    const notes = await Note.find(filter)
      .populate('uploadedBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Note
const getNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id).populate('uploadedBy', 'name email');

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found',
      });
    }

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    next(error);
  }
};

// Create Note (Upload - Teacher/Admin only)
const createNote = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file',
      });
    }

    const { title, subject } = req.body;
    const fileUrl = `/uploads/${req.file.filename}`;
    const fileType = req.file.originalname.split('.').pop().toLowerCase();

    const note = new Note({
      title,
      subject,
      fileUrl,
      fileType,
      uploadedBy: req.user.id,
    });

    await note.save();

    res.status(201).json({
      success: true,
      message: 'Note created successfully',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Note (Teacher/Admin only)
const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found',
      });
    }

    // Check if user is the uploader or admin
    if (note.uploadedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this note',
      });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Note deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Download Note
const downloadNote = async (req, res, next) => {
  try {
    const noteId = req.params.id;
    const studentId = req.user.id;

    // Find note
    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found',
      });
    }

    // Increment downloads
    note.downloads += 1;
    await note.save();

    // Find or create progress record
    let progress = await Progress.findOne({ studentId });

    if (!progress) {
      progress = new Progress({
        studentId,
        downloadedNotes: [{ noteId }],
      });
    } else {
      // Check if note is already downloaded
      const alreadyDownloaded = progress.downloadedNotes.some(
        (item) => item.noteId.toString() === noteId
      );

      if (!alreadyDownloaded) {
        progress.downloadedNotes.push({ noteId });
      }
    }

    await progress.save();

    res.status(200).json({
      success: true,
      message: 'Note download recorded',
      noteUrl: note.fileUrl,
      note,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotes,
  getNote,
  createNote,
  deleteNote,
  downloadNote,
};
