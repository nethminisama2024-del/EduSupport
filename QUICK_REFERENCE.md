# EduSupport API - Quick Reference Card

## 🚀 Quick Start

```bash
# Navigate to project
cd /Users/nimeshashehan/Desktop/EduSupport/backend

# Setup environment
cp .env.example .env
# Edit .env with credentials

# Install & Run
npm install
npm run dev
```

API runs at: `http://localhost:5000/api`

---

## 📝 Environment Variables

```env
MONGODB_URI=mongodb+srv://itpproject:itpproject@edusupport.mongodb.net/edusupport
JWT_SECRET=your_secret_key_here
OPENAI_API_KEY=sk-your-key-here
PORT=5000
NODE_ENV=development
MAX_FILE_SIZE=52428800
```

---

## 🔑 Authentication

All protected endpoints require:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Three User Roles:**
- `student` - Can view, download, chat
- `teacher` - Can create content, post announcements
- `admin` - Full access

---

## 📊 Database Models (7 Total)

| Model | Key Fields | References |
|-------|-----------|-----------|
| **User** | name, email, password(hashed), role | - |
| **Video** | title, subject, videoUrl, duration, views | teacher (User) |
| **Note** | title, subject, fileUrl, fileType, downloads | uploadedBy (User) |
| **Chat** | studentId, messages[] | studentId (User) |
| **Teacher** | userId, subject, bio, email, phone | userId (User) |
| **Announcement** | title, content, subject | postedBy (User) |
| **Progress** | studentId, watchedVideos[], downloadedNotes[] | studentId (User) |

---

## 🔌 API Endpoints (42 Total)

### Auth (3)
```
POST   /auth/register       - Register user
POST   /auth/login          - Login user
GET    /auth/me            - Get current user ⭐
```

### Videos (7)
```
GET    /videos             - List videos
GET    /videos/:id         - Get video
POST   /videos             - Create ⭐ (teacher/admin)
PUT    /videos/:id         - Update ⭐ (teacher/admin)
DELETE /videos/:id         - Delete ⭐ (teacher/admin)
POST   /videos/:id/watch   - Mark watched ⭐ (student)
```

### Notes (6)
```
GET    /notes              - List notes
GET    /notes/:id          - Get note
POST   /notes              - Upload ⭐ (teacher/admin)
DELETE /notes/:id          - Delete ⭐ (teacher/admin)
GET    /notes/:id/download - Download ⭐ (student)
```

### Chat (3)
```
POST   /chat/message       - Send message ⭐ (student)
GET    /chat/history       - Get history ⭐ (student)
DELETE /chat/clear         - Clear chat ⭐ (student)
```

### Teachers (4)
```
GET    /teachers           - List teachers
GET    /teachers/:id       - Get teacher
POST   /teachers/profile   - Create profile ⭐
POST   /teachers/message   - Send message ⭐ (student)
```

### Announcements (3)
```
GET    /announcements      - List announcements
POST   /announcements      - Create ⭐ (teacher/admin)
DELETE /announcements/:id  - Delete ⭐ (teacher/admin)
```

### Progress (1)
```
GET    /progress           - Get stats ⭐ (student)
```

⭐ = Requires authentication

---

## 📂 Folder Structure

```
backend/
├── config/db.js               # MongoDB connection
├── models/                    # 7 Mongoose schemas
├── controllers/               # 7 business logic files
├── routes/                    # 7 route files
├── middleware/                # Auth, Role, Error handling
├── uploads/                   # File storage
├── server.js                  # Entry point
├── package.json               # Dependencies
└── .env.example               # Environment template
```

---

## 🔒 Security Features

✅ JWT Authentication (7-day expire)  
✅ Bcryptjs Password Hashing (10 rounds)  
✅ Role-Based Access Control  
✅ Input Validation (express-validator)  
✅ File Upload Restrictions (50MB, specific types)  
✅ Global Error Handler  
✅ CORS Enabled  
✅ Environment Variables Protection

---

## 📦 Dependencies (9)

```
express             - Web framework
mongoose            - MongoDB ODM
jsonwebtoken        - JWT auth
bcryptjs            - Password hashing
multer              - File uploads
cors                - Cross-origin support
dotenv              - Environment config
express-validator   - Input validation
openai              - GPT-3.5-turbo API
```

---

## 🧪 Testing Examples

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"pass123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'
```

### Get Videos
```bash
curl http://localhost:5000/api/videos
```

### Create Video (needs token)
```bash
curl -X POST http://localhost:5000/api/videos \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Math 101","subject":"Mathematics","videoUrl":"https://..."}'
```

### Upload Note (needs token)
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer TOKEN" \
  -F "title=Notes" \
  -F "subject=Science" \
  -F "file=@file.pdf"
```

### Chat with Bot (needs token)
```bash
curl -X POST http://localhost:5000/api/chat/message \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"message":"How do I solve algebra?"}'
```

---

## 🔧 Common Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start with auto-reload |
| `npm start` | Start production |
| `cp .env.example .env` | Create env file |
| `npm install` | Install dependencies |

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB connection failed | Check .env, whitelist IP, verify credentials |
| OpenAI API error | Verify API key, check quota/credits |
| Port 5000 in use | Change PORT in .env or kill process on port |
| File upload fails | Check file type, size < 50MB, folder permissions |
| Invalid token | Login again and get new token |

---

## 📚 Valid Values

**Subjects:**
`Mathematics, Science, English, History, Geography, ICT, Other`

**Roles:**
`student, teacher, admin`

**File Types:**
`pdf, doc, docx, txt, jpeg, png, jpg`

---

## ✅ Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request (validation error) |
| 401 | Unauthorized (no/invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Not Found |
| 500 | Server Error |

---

## 🎯 Verification Checklist

- [ ] MongoDB connection working
- [ ] OpenAI API key valid
- [ ] Dependencies installed (`npm install`)
- [ ] .env file configured
- [ ] Server started (`npm run dev`)
- [ ] Health check passes (`curl .../health`)
- [ ] Can register user
- [ ] Can login and get token
- [ ] Can access protected endpoints with token
- [ ] Token expired test works

---

## 📞 Need Help?

1. **Setup Issues** → See `SETUP_GUIDE.md`
2. **API Details** → See `API_DOCUMENTATION.md`
3. **Testing** → See `QUICK_TEST.md`
4. **Overview** → See `README.md`

---

**Version:** 1.0.0  
**Created:** March 25, 2024  
**Status:** ✅ Production Ready
