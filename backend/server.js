require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/authRoutes');
const videoRoutes = require('./routes/videoRoutes');
const noteRoutes = require('./routes/noteRoutes');
const chatRoutes = require('./routes/chatRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const progressRoutes = require('./routes/progressRoutes');

// Initialize express app
const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cors());

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/progress', progressRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'EduSupport API is running',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Global error handler
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;
const MAX_PORT_RETRIES = 10;

const listenWithRetry = (startPort) =>
  new Promise((resolve, reject) => {
    let currentPort = startPort;
    let attempts = 0;

    const tryListen = () => {
      const server = app.listen(currentPort, () => {
        console.log(`Server running on port ${currentPort}`);
        console.log(`Environment: ${process.env.NODE_ENV}`);
        resolve(server);
      });

      server.on('error', (error) => {
        const isDev = process.env.NODE_ENV !== 'production';

        if (isDev && error.code === 'EADDRINUSE' && attempts < MAX_PORT_RETRIES) {
          attempts += 1;
          currentPort += 1;
          console.warn(`Port ${currentPort - 1} is in use. Retrying on port ${currentPort}...`);
          tryListen();
          return;
        }

        reject(error);
      });
    };

    tryListen();
  });

const startServer = async () => {
  try {
    await connectDB();
    await listenWithRetry(PORT);
  } catch (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(
        `No free port found after ${MAX_PORT_RETRIES + 1} attempts starting from ${PORT}. ` +
          'Stop existing processes or change PORT in backend/.env.'
      );
    } else {
      console.error('Failed to start server:', error.message);
    }
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
