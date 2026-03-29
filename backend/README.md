# EduSupport REST API

A complete REST API for the EduSupport Student Support System built with Node.js, Express.js, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control (Student, Teacher, Admin)
- **User Management**: Secure user registration and login with bcryptjs password hashing
- **Video Management**: Upload, manage, and view educational videos with tracking
- **Notes & Study Materials**: Share and download study notes with version control
- **AI Chatbot**: OpenAI-powered chatbot for student support and learning assistance
- **Teacher Management**: Teacher profiles with contact information and specializations
- **Announcements**: Important announcements for different subjects
- **Progress Tracking**: Track student learning progress and engagement
- **File Uploads**: Multer integration for secure file uploads
- **Input Validation**: Express-validator for comprehensive input validation
- **Error Handling**: Global error handler middleware with detailed error responses
- **CORS Support**: Cross-origin resource sharing enabled

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenAI API key
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
MONGODB_URI=mongodb+srv://itpproject:itpproject@edusupport.mongodb.net/edusupport?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_change_in_production
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
NODE_ENV=development
```

## Running the Server

### Development Mode:
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Videos
- `GET /api/videos` - Get all videos (with filters)
- `GET /api/videos/:id` - Get single video
- `POST /api/videos` - Create video (teacher/admin only)
- `PUT /api/videos/:id` - Update video (teacher/admin only)
- `DELETE /api/videos/:id` - Delete video (teacher/admin only)
- `POST /api/videos/:id/watch` - Mark video as watched

### Notes
- `GET /api/notes` - Get all notes (with filters)
- `GET /api/notes/:id` - Get single note
- `POST /api/notes` - Upload note (teacher/admin only)
- `DELETE /api/notes/:id` - Delete note (teacher/admin only)
- `GET /api/notes/:id/download` - Download note

### Chat
- `POST /api/chat/message` - Send message and get AI reply
- `GET /api/chat/history` - Get chat history
- `DELETE /api/chat/clear` - Clear chat history

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get single teacher
- `POST /api/teachers/profile` - Create teacher profile
- `POST /api/teachers/message` - Send message to teacher

### Announcements
- `GET /api/announcements` - Get all announcements
- `POST /api/announcements` - Create announcement (teacher/admin only)
- `DELETE /api/announcements/:id` - Delete announcement (teacher/admin only)

### Progress
- `GET /api/progress` - Get student progress (students only)

## Database Models

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: String (student/teacher/admin)
- avatar: String
- createdAt: Date

### Video
- title: String
- description: String
- subject: String
- videoUrl: String
- thumbnail: String
- teacher: ObjectId (ref: User)
- views: Number
- duration: Number
- createdAt: Date

### Note
- title: String
- subject: String
- fileUrl: String
- fileType: String
- uploadedBy: ObjectId (ref: User)
- downloads: Number
- createdAt: Date

### Chat
- studentId: ObjectId (ref: User)
- messages: Array
  - role: String (user/assistant)
  - content: String
  - timestamp: Date
- createdAt: Date
- updatedAt: Date

### Teacher
- userId: ObjectId (ref: User)
- subject: String
- bio: String
- email: String
- officeHours: String
- phone: String
- avatar: String
- createdAt: Date

### Announcement
- title: String
- content: String
- subject: String
- postedBy: ObjectId (ref: User)
- createdAt: Date

### Progress
- studentId: ObjectId (ref: User)
- watchedVideos: Array (with timestamps)
- downloadedNotes: Array (with timestamps)
- createdAt: Date
- updatedAt: Date

## Middleware

### authMiddleware
Verifies JWT token and attaches user info to request

### roleMiddleware
Checks user role and provides access control

### errorHandler
Global error handling middleware for all errors

## Technologies Used

- **Express.js**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Multer**: File uploads
- **OpenAI**: AI chatbot
- **express-validator**: Input validation
- **CORS**: Cross-origin support
- **dotenv**: Environment configuration

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Role-based access control
- Input validation and sanitization
- CORS protection
- Error handling without exposing sensitive info
- File upload restrictions

## Project Structure

```
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── videoController.js
│   ├── noteController.js
│   ├── chatController.js
│   ├── teacherController.js
│   ├── announcementController.js
│   └── progressController.js
├── models/
│   ├── User.js
│   ├── Video.js
│   ├── Note.js
│   ├── Chat.js
│   ├── Teacher.js
│   ├── Announcement.js
│   └── Progress.js
├── routes/
│   ├── authRoutes.js
│   ├── videoRoutes.js
│   ├── noteRoutes.js
│   ├── chatRoutes.js
│   ├── teacherRoutes.js
│   ├── announcementRoutes.js
│   └── progressRoutes.js
├── middleware/
│   ├── authMiddleware.js
│   ├── roleMiddleware.js
│   └── errorHandler.js
├── uploads/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Example API Usage

### Register User:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "student"
  }'
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Videos:
```bash
curl -X GET http://localhost:5000/api/videos?subject=Mathematics
```

### Send Chat Message:
```bash
curl -X POST http://localhost:5000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "message": "How do I solve quadratic equations?"
  }'
```

## License

ISC

## Author

Senior Backend Developer

---

## Support

For support, please contact the development team or create an issue in the repository.
