const Teacher = require('../models/Teacher');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// Get All Teachers
const getTeachers = async (req, res, next) => {
  try {
    const teachers = await Teacher.find()
      .populate('userId', 'name email avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: teachers.length,
      teachers,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Teacher
const getTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate(
      'userId',
      'name email avatar'
    );

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found',
      });
    }

    res.status(200).json({
      success: true,
      teacher,
    });
  } catch (error) {
    next(error);
  }
};

// Create Teacher Profile (After user registration)
const createTeacherProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    // Check if teacher profile already exists
    let teacher = await Teacher.findOne({ userId: req.user.id });
    if (teacher) {
      return res.status(400).json({
        success: false,
        message: 'Teacher profile already exists',
      });
    }

    const { subject, bio, email, officeHours, phone } = req.body;

    teacher = new Teacher({
      userId: req.user.id,
      subject,
      bio,
      email: email || '',
      officeHours,
      phone,
    });

    await teacher.save();

    res.status(201).json({
      success: true,
      message: 'Teacher profile created successfully',
      teacher,
    });
  } catch (error) {
    next(error);
  }
};

// Send Message to Teacher
const sendMessageToTeacher = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { teacherId, message } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a message',
      });
    }

    // Check if teacher exists
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found',
      });
    }

    // Get teacher details
    const teacherUser = await User.findById(teacher.userId);

    // In a real application, you would save this message to a Messages collection
    // and send an email notification to the teacher
    // For now, just return success

    res.status(200).json({
      success: true,
      message: 'Message sent to teacher successfully',
      recipient: {
        name: teacherUser.name,
        email: teacherUser.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeachers,
  getTeacher,
  createTeacherProfile,
  sendMessageToTeacher,
};
