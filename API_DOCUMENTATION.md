# EduSupport API - Complete Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 1. AUTHENTICATION ENDPOINTS

### Register User
**Endpoint:** `POST /auth/register`
**Authentication:** No
**Description:** Register a new user account

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

---

### Login User
**Endpoint:** `POST /auth/login`
**Authentication:** No
**Description:** Login and get JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "avatar": null
  }
}
```

---

### Get Current User
**Endpoint:** `GET /auth/me`
**Authentication:** Required
**Description:** Get currently authenticated user details

**Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "avatar": null,
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

---

## 2. VIDEO ENDPOINTS

### Get All Videos
**Endpoint:** `GET /videos`
**Authentication:** No
**Query Parameters:**
- `subject` (optional): Filter by subject (Mathematics, Science, English, History, Geography, ICT, Other)
- `teacher` (optional): Filter by teacher ID

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "videos": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "title": "Introduction to Algebra",
      "description": "Learn the basics of algebra",
      "subject": "Mathematics",
      "videoUrl": "https://youtube.com/watch?v=...",
      "thumbnail": "https://example.com/thumb.jpg",
      "teacher": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "Mrs. Smith",
        "email": "smith@example.com"
      },
      "views": 150,
      "duration": 1200,
      "createdAt": "2024-03-20T08:00:00Z"
    }
  ]
}
```

---

### Get Single Video
**Endpoint:** `GET /videos/:id`
**Authentication:** No
**Description:** Get video by ID and increment view count

**Response (200):**
```json
{
  "success": true,
  "video": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Introduction to Algebra",
    "description": "Learn the basics of algebra",
    "subject": "Mathematics",
    "videoUrl": "https://youtube.com/watch?v=...",
    "thumbnail": "https://example.com/thumb.jpg",
    "teacher": {
      "_id": "507f1f77bcf86cd799439010",
      "name": "Mrs. Smith",
      "email": "smith@example.com"
    },
    "views": 151,
    "duration": 1200,
    "createdAt": "2024-03-20T08:00:00Z"
  }
}
```

---

### Create Video
**Endpoint:** `POST /videos`
**Authentication:** Required
**Role:** Teacher, Admin
**Description:** Create a new video

**Request Body:**
```json
{
  "title": "Introduction to Algebra",
  "description": "Learn the basics of algebra",
  "subject": "Mathematics",
  "videoUrl": "https://youtube.com/watch?v=...",
  "thumbnail": "https://example.com/thumb.jpg",
  "duration": 1200
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Video created successfully",
  "video": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Introduction to Algebra",
    "description": "Learn the basics of algebra",
    "subject": "Mathematics",
    "videoUrl": "https://youtube.com/watch?v=...",
    "thumbnail": "https://example.com/thumb.jpg",
    "teacher": "507f1f77bcf86cd799439010",
    "views": 0,
    "duration": 1200,
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

---

### Update Video
**Endpoint:** `PUT /videos/:id`
**Authentication:** Required
**Role:** Teacher (owner), Admin
**Description:** Update video details

**Request Body:**
```json
{
  "title": "Advanced Algebra",
  "description": "Learn advanced algebra concepts",
  "duration": 1500
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Video updated successfully",
  "video": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Advanced Algebra",
    "description": "Learn advanced algebra concepts",
    "subject": "Mathematics",
    "videoUrl": "https://youtube.com/watch?v=...",
    "thumbnail": "https://example.com/thumb.jpg",
    "teacher": "507f1f77bcf86cd799439010",
    "views": 150,
    "duration": 1500,
    "createdAt": "2024-03-20T08:00:00Z"
  }
}
```

---

### Delete Video
**Endpoint:** `DELETE /videos/:id`
**Authentication:** Required
**Role:** Teacher (owner), Admin
**Description:** Delete a video

**Response (200):**
```json
{
  "success": true,
  "message": "Video deleted successfully"
}
```

---

### Mark Video as Watched
**Endpoint:** `POST /videos/:id/watch`
**Authentication:** Required
**Role:** Student
**Description:** Mark a video as watched and track in progress

**Response (200):**
```json
{
  "success": true,
  "message": "Video marked as watched",
  "progress": {
    "_id": "507f1f77bcf86cd799439013",
    "studentId": "507f1f77bcf86cd799439011",
    "watchedVideos": [
      {
        "videoId": "507f1f77bcf86cd799439012",
        "watchedAt": "2024-03-25T10:35:00Z"
      }
    ],
    "downloadedNotes": [],
    "createdAt": "2024-03-25T10:35:00Z",
    "updatedAt": "2024-03-25T10:35:00Z"
  }
}
```

---

## 3. NOTE ENDPOINTS

### Get All Notes
**Endpoint:** `GET /notes`
**Authentication:** No
**Query Parameters:**
- `subject` (optional): Filter by subject

**Response (200):**
```json
{
  "success": true,
  "count": 1,
  "notes": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "title": "Algebra Formulas Cheat Sheet",
      "subject": "Mathematics",
      "fileUrl": "/uploads/note-123456.pdf",
      "fileType": "pdf",
      "uploadedBy": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "Mrs. Smith",
        "email": "smith@example.com"
      },
      "downloads": 25,
      "createdAt": "2024-03-20T08:00:00Z"
    }
  ]
}
```

---

### Get Single Note
**Endpoint:** `GET /notes/:id`
**Authentication:** No
**Description:** Get note by ID

**Response (200):**
```json
{
  "success": true,
  "note": {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Algebra Formulas Cheat Sheet",
    "subject": "Mathematics",
    "fileUrl": "/uploads/note-123456.pdf",
    "fileType": "pdf",
    "uploadedBy": {
      "_id": "507f1f77bcf86cd799439010",
      "name": "Mrs. Smith",
      "email": "smith@example.com"
    },
    "downloads": 25,
    "createdAt": "2024-03-20T08:00:00Z"
  }
}
```

---

### Create/Upload Note
**Endpoint:** `POST /notes`
**Authentication:** Required
**Role:** Teacher, Admin
**Description:** Upload a new note
**Content-Type:** multipart/form-data

**Form Fields:**
- `title` (string, required): Note title
- `subject` (string, required): Subject category
- `file` (file, required): The note file (pdf, doc, docx, txt, jpeg, png, jpg)

**Response (201):**
```json
{
  "success": true,
  "message": "Note created successfully",
  "note": {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Algebra Formulas Cheat Sheet",
    "subject": "Mathematics",
    "fileUrl": "/uploads/note-1711353000000-123456789.pdf",
    "fileType": "pdf",
    "uploadedBy": "507f1f77bcf86cd799439010",
    "downloads": 0,
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

---

### Delete Note
**Endpoint:** `DELETE /notes/:id`
**Authentication:** Required
**Role:** Teacher (uploader), Admin
**Description:** Delete a note

**Response (200):**
```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

---

### Download Note
**Endpoint:** `GET /notes/:id/download`
**Authentication:** Required
**Role:** Student
**Description:** Download note and track in progress

**Response (200):**
```json
{
  "success": true,
  "message": "Note download recorded",
  "noteUrl": "/uploads/note-1711353000000-123456789.pdf",
  "note": {
    "_id": "507f1f77bcf86cd799439014",
    "title": "Algebra Formulas Cheat Sheet",
    "subject": "Mathematics",
    "fileUrl": "/uploads/note-1711353000000-123456789.pdf",
    "fileType": "pdf",
    "uploadedBy": "507f1f77bcf86cd799439010",
    "downloads": 26,
    "createdAt": "2024-03-20T08:00:00Z"
  }
}
```

---

## 4. CHAT/CHATBOT ENDPOINTS

### Send Chat Message
**Endpoint:** `POST /chat/message`
**Authentication:** Required
**Role:** Student
**Description:** Send message to EduBot and receive AI-powered response

**Request Body:**
```json
{
  "message": "How do I solve quadratic equations?"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "reply": "To solve quadratic equations, you can use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a, where your equation is in the form ax² + bx + c = 0. Let me explain each step...",
  "chat": {
    "_id": "507f1f77bcf86cd799439015",
    "studentId": "507f1f77bcf86cd799439011",
    "messages": [
      {
        "role": "user",
        "content": "How do I solve quadratic equations?",
        "timestamp": "2024-03-25T10:30:00Z"
      },
      {
        "role": "assistant",
        "content": "To solve quadratic equations, you can use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a...",
        "timestamp": "2024-03-25T10:30:05Z"
      }
    ],
    "createdAt": "2024-03-25T10:30:00Z",
    "updatedAt": "2024-03-25T10:30:05Z"
  }
}
```

---

### Get Chat History
**Endpoint:** `GET /chat/history`
**Authentication:** Required
**Role:** Student
**Description:** Get entire chat history with EduBot

**Response (200):**
```json
{
  "success": true,
  "chat": {
    "_id": "507f1f77bcf86cd799439015",
    "studentId": "507f1f77bcf86cd799439011",
    "messages": [
      {
        "role": "user",
        "content": "How do I solve quadratic equations?",
        "timestamp": "2024-03-25T10:30:00Z"
      },
      {
        "role": "assistant",
        "content": "To solve quadratic equations...",
        "timestamp": "2024-03-25T10:30:05Z"
      },
      {
        "role": "user",
        "content": "Can you give me a specific example?",
        "timestamp": "2024-03-25T10:31:00Z"
      }
    ],
    "createdAt": "2024-03-25T10:30:00Z",
    "updatedAt": "2024-03-25T10:31:05Z"
  }
}
```

---

### Clear Chat History
**Endpoint:** `DELETE /chat/clear`
**Authentication:** Required
**Role:** Student
**Description:** Delete all chat messages

**Response (200):**
```json
{
  "success": true,
  "message": "Chat history cleared successfully"
}
```

---

## 5. TEACHER ENDPOINTS

### Get All Teachers
**Endpoint:** `GET /teachers`
**Authentication:** No
**Description:** Get list of all teachers

**Response (200):**
```json
{
  "success": true,
  "count": 1,
  "teachers": [
    {
      "_id": "507f1f77bcf86cd799439016",
      "userId": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "Mrs. Smith",
        "email": "smith@example.com",
        "avatar": null
      },
      "subject": "Mathematics",
      "bio": "Experienced mathematics teacher with 10 years of experience",
      "email": "smith@school.com",
      "officeHours": "Monday 2-4 PM, Wednesday 3-5 PM",
      "phone": "+1234567890",
      "avatar": null,
      "createdAt": "2024-03-20T08:00:00Z"
    }
  ]
}
```

---

### Get Single Teacher
**Endpoint:** `GET /teachers/:id`
**Authentication:** No
**Description:** Get teacher details by ID

**Response (200):**
```json
{
  "success": true,
  "teacher": {
    "_id": "507f1f77bcf86cd799439016",
    "userId": {
      "_id": "507f1f77bcf86cd799439010",
      "name": "Mrs. Smith",
      "email": "smith@example.com",
      "avatar": null
    },
    "subject": "Mathematics",
    "bio": "Experienced mathematics teacher with 10 years of experience",
    "email": "smith@school.com",
    "officeHours": "Monday 2-4 PM, Wednesday 3-5 PM",
    "phone": "+1234567890",
    "avatar": null,
    "createdAt": "2024-03-20T08:00:00Z"
  }
}
```

---

### Create Teacher Profile
**Endpoint:** `POST /teachers/profile`
**Authentication:** Required
**Description:** Create teacher profile for authenticated user

**Request Body:**
```json
{
  "subject": "Mathematics",
  "bio": "Experienced mathematics teacher",
  "email": "smith@school.com",
  "officeHours": "Monday 2-4 PM, Wednesday 3-5 PM",
  "phone": "+1234567890"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Teacher profile created successfully",
  "teacher": {
    "_id": "507f1f77bcf86cd799439016",
    "userId": "507f1f77bcf86cd799439010",
    "subject": "Mathematics",
    "bio": "Experienced mathematics teacher",
    "email": "smith@school.com",
    "officeHours": "Monday 2-4 PM, Wednesday 3-5 PM",
    "phone": "+1234567890",
    "avatar": null,
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

---

### Send Message to Teacher
**Endpoint:** `POST /teachers/message`
**Authentication:** Required
**Role:** Student
**Description:** Send message to specific teacher

**Request Body:**
```json
{
  "teacherId": "507f1f77bcf86cd799439016",
  "message": "Can I schedule a meeting to discuss my progress?"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Message sent to teacher successfully",
  "recipient": {
    "name": "Mrs. Smith",
    "email": "smith@school.com"
  }
}
```

---

## 6. ANNOUNCEMENT ENDPOINTS

### Get All Announcements
**Endpoint:** `GET /announcements`
**Authentication:** No
**Query Parameters:**
- `subject` (optional): Filter by subject

**Response (200):**
```json
{
  "success": true,
  "count": 1,
  "announcements": [
    {
      "_id": "507f1f77bcf86cd799439017",
      "title": "Midterm Exam Schedule",
      "content": "The midterm exams will be held from April 10-15. Please review all materials.",
      "subject": "General",
      "postedBy": {
        "_id": "507f1f77bcf86cd799439010",
        "name": "Mrs. Smith",
        "email": "smith@example.com",
        "role": "teacher"
      },
      "createdAt": "2024-03-25T09:00:00Z"
    }
  ]
}
```

---

### Create Announcement
**Endpoint:** `POST /announcements`
**Authentication:** Required
**Role:** Teacher, Admin
**Description:** Create new announcement

**Request Body:**
```json
{
  "title": "Midterm Exam Schedule",
  "content": "The midterm exams will be held from April 10-15. Please review all materials.",
  "subject": "General"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Announcement created successfully",
  "announcement": {
    "_id": "507f1f77bcf86cd799439017",
    "title": "Midterm Exam Schedule",
    "content": "The midterm exams will be held from April 10-15. Please review all materials.",
    "subject": "General",
    "postedBy": {
      "_id": "507f1f77bcf86cd799439010",
      "name": "Mrs. Smith",
      "email": "smith@example.com",
      "role": "teacher"
    },
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

---

### Delete Announcement
**Endpoint:** `DELETE /announcements/:id`
**Authentication:** Required
**Role:** Teacher (poster), Admin
**Description:** Delete announcement

**Response (200):**
```json
{
  "success": true,
  "message": "Announcement deleted successfully"
}
```

---

## 7. PROGRESS ENDPOINTS

### Get Student Progress
**Endpoint:** `GET /progress`
**Authentication:** Required
**Role:** Student
**Description:** Get student's learning progress and stats

**Response (200):**
```json
{
  "success": true,
  "progress": {
    "watchedVideosCount": 5,
    "downloadedNotesCount": 3,
    "watchedVideos": [
      {
        "videoId": {
          "_id": "507f1f77bcf86cd799439012",
          "title": "Introduction to Algebra",
          "subject": "Mathematics",
          "duration": 1200
        },
        "watchedAt": "2024-03-25T10:35:00Z"
      }
    ],
    "downloadedNotes": [
      {
        "noteId": {
          "_id": "507f1f77bcf86cd799439014",
          "title": "Algebra Formulas Cheat Sheet",
          "subject": "Mathematics",
          "fileType": "pdf"
        },
        "downloadedAt": "2024-03-25T10:40:00Z"
      }
    ],
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided. Authorization denied."
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied. Required role: teacher or admin"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Video not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Subject Categories

Valid subject values:
- Mathematics
- Science
- English
- History
- Geography
- ICT
- Other (for videos/notes)
- General (for announcements)

---

## User Roles

- `student`: Can view content, download notes, watch videos, chat with bot
- `teacher`: Can create/manage content, post announcements
- `admin`: Full access to all resources

---

## Notes

1. All timestamps are in ISO 8601 format
2. File uploads are limited to 50MB
3. JWT tokens expire in 7 days by default
4. Password hashing uses bcryptjs with 10 salt rounds
5. OpenAI API errors are handled gracefully with fallback messages
