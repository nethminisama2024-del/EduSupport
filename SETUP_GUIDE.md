# EduSupport - Setup Guide

## Project Overview

EduSupport is a comprehensive REST API for a Student Support System built with:
- **Backend:** Node.js + Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT
- **AI Assistant:** OpenAI GPT-3.5-turbo

---

## Step-by-Step Setup Instructions

### 1. Prerequisites Installation

**Ensure you have installed:**
- Node.js v14+ (Download from https://nodejs.org/)
- npm or yarn package manager
- MongoDB Atlas account (or local MongoDB)
- OpenAI API key

**To verify installations:**
```bash
node -v
npm -v
```

---

### 2. MongoDB Setup

#### Option A: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create an account or sign in
3. Create a new project
4. Create a cluster:
   - Select the free tier (M0)
   - Choose a region
   - Create cluster
5. Set database credentials:
   - Username: `itpproject`
   - Password: `itpproject`
6. Whitelist your IP address (or allow all)
7. Get connection string:
   - Click "Connect"
   - Select "Connect with MongoDB URI"
   - Copy the URI

**Connection URI format:**
```
mongodb+srv://itpproject:itpproject@edusupport.mongodb.net/edusupport?retryWrites=true&w=majority
```

#### Option B: Local MongoDB

1. Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - **macOS:** `brew services start mongodb-community`
   - **Windows:** MongoDB service should auto-start
   - **Linux:** `sudo systemctl start mongodb`

3. Connection URI:
```
mongodb://localhost:27017/edusupport
```

---

### 3. Get OpenAI API Key

1. Go to https://platform.openai.com
2. Sign up or sign in
3. Navigate to API keys section
4. Create a new secret key
5. Copy and save it (you'll use this in .env file)

---

### 4. Project Setup

#### Step 1: Navigate to project directory
```bash
cd /Users/nimeshashehan/Desktop/EduSupport/backend
```

#### Step 2: Initialize environment file
```bash
cp .env.example .env
```

#### Step 3: Update .env file
Open `.env` and add your credentials:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://itpproject:itpproject@edusupport.mongodb.net/edusupport?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_use_strong_key
JWT_EXPIRE=7d

# OpenAI Configuration
OPENAI_API_KEY=sk-your-actual-openai-api-key-here

# Server Configuration
PORT=5000
NODE_ENV=development

# Multer Upload Configuration
MAX_FILE_SIZE=52428800
UPLOAD_DIR=./uploads
```

#### Step 4: Install dependencies
```bash
npm install
```

**Expected output:**
```
added 150 packages in 45s
```

---

### 5. Running the Server

#### Development Mode (with auto-restart)
```bash
npm run dev
```

**Expected output:**
```
MongoDB Connected: edusupport.mongodb.net
Server running on port 5000
Environment: development
```

#### Production Mode
```bash
npm start
```

---

### 6. Verify API is Working

**Test the health check endpoint:**
```bash
curl http://localhost:5000/api/health
```

**Expected response:**
```json
{
  "success": true,
  "message": "EduSupport API is running"
}
```

---

## Testing the API

### Using cURL

#### Register a Student
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "password": "secure123",
    "role": "student"
  }'
```

#### Register a Teacher
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mrs. Smith",
    "email": "smith@example.com",
    "password": "secure123",
    "role": "teacher"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "secure123"
  }'
```

**Copy the token from response for authenticated requests:**

#### Get Current User (Authenticated)
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Get All Videos
```bash
curl -X GET http://localhost:5000/api/videos
```

#### Create a Video (Teacher only)
```bash
curl -X POST http://localhost:5000/api/videos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TEACHER_TOKEN" \
  -d '{
    "title": "Calculus Fundamentals",
    "description": "Learn the basics of calculus",
    "subject": "Mathematics",
    "videoUrl": "https://youtube.com/watch?v=example",
    "duration": 1500
  }'
```

### Using Postman

1. Download Postman from https://www.postman.com/downloads/
2. Import the API collection (create requests manually or import JSON)
3. Set variables for base URL and token
4. Start testing endpoints

**Example Postman Setup:**
- Create collection: "EduSupport API"
- Set variable: `baseUrl = http://localhost:5000/api`
- Set variable: `token = <your_jwt_token>`

---

## Project Structure

```
EduSupport/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   ├── videoController.js  # Video management
│   │   ├── noteController.js   # Note management
│   │   ├── chatController.js   # Chatbot logic
│   │   ├── teacherController.js
│   │   ├── announcementController.js
│   │   └── progressController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Video.js
│   │   ├── Note.js
│   │   ├── Chat.js
│   │   ├── Teacher.js
│   │   ├── Announcement.js
│   │   └── Progress.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── videoRoutes.js
│   │   ├── noteRoutes.js
│   │   ├── chatRoutes.js
│   │   ├── teacherRoutes.js
│   │   ├── announcementRoutes.js
│   │   └── progressRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js    # JWT verification
│   │   ├── roleMiddleware.js    # Role-based access
│   │   └── errorHandler.js      # Global error handling
│   ├── uploads/                 # User file uploads
│   ├── .env.example             # Environment template
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                # Entry point
│   └── README.md
└── API_DOCUMENTATION.md         # Complete API docs
```

---

## Common Issues & Solutions

### Issue: MongoDB Connection Failed
**Solution:**
- Check if MongoDB is running
- Verify connection string in .env
- Check MongoDB Atlas IP whitelist
- Ensure credentials are correct (itpproject:itpproject)

### Issue: OpenAI API Error
**Solution:**
- Verify OpenAI API key is valid
- Check API key has sufficient credits
- Ensure API key is in .env file

### Issue: Port 5000 Already in Use
**Solution:**
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process (macOS/Linux)
kill -9 <PID>

# Or change PORT in .env file
PORT=5001
```

### Issue: npm install fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: File Upload Fails
**Solution:**
- Check if uploads folder exists
- Verify file size is less than 50MB
- Check file type is allowed (pdf, doc, docx, txt, jpeg, png, jpg)
- Ensure folder has write permissions

---

## Performance Tips

1. **Database Indexing:**
   - MongoDB automatically indexes _id
   - Consider adding indexes for frequently queried fields

2. **Caching:**
   - Implement Redis for frequently accessed data
   - Cache teacher profiles and announcements

3. **Rate Limiting:**
   - Implement rate limiting for API endpoints
   - Prevent abuse of OpenAI API

4. **Pagination:**
   - Add pagination to list endpoints
   - Improves performance with large datasets

---

## Security Best Practices

1. **Environment Variables:**
   - Never commit .env file
   - Use strong JWT_SECRET in production
   - Rotate OpenAI API key regularly

2. **CORS:**
   - Currently allows all origins (change in production)
   - Restrict to specific frontend domains

3. **File Uploads:**
   - Validate file types and sizes
   - Scan uploads for malware in production

4. **Database:**
   - Use connection pooling
   - Implement field-level encryption for sensitive data

5. **API Security:**
   - Implement rate limiting
   - Add HTTPS in production
   - Use secure headers (helmet.js)

---

## Deployment Guide

### Deploy to Heroku

1. Install Heroku CLI
2. Create Procfile:
```
web: node server.js
```

3. Deploy:
```bash
heroku create edusupport-api
git push heroku main
```

### Deploy to AWS/DigitalOcean

1. Set up server with Node.js
2. Install PM2 for process management
3. Configure environment variables
4. Set up nginx reverse proxy
5. Enable HTTPS with Let's Encrypt

---

## Database Seeding (Optional)

Create a seed.js file to populate initial data:

```javascript
// Example: Create admin user
const User = require('./models/User');

const seedData = async () => {
  try {
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@edusupport.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Admin user created:', admin);
  } catch (error) {
    console.error('Seed error:', error);
  }
};
```

---

## Next Steps

1. ✅ Set up environment
2. ✅ Install dependencies
3. ✅ Configure database
4. ✅ Get OpenAI API key
5. 🔄 Start development server
6. 🔄 Create frontend application
7. 🔄 Test all endpoints
8. 🔄 Deploy to production

---

## Support & Resources

- **MongoDB Documentation:** https://docs.mongodb.com/
- **Express.js Guide:** https://expressjs.com/
- **JWT Tokens:** https://jwt.io/
- **OpenAI API:** https://platform.openai.com/docs/
- **Mongoose ODM:** https://mongoosejs.com/

---

**Created Date:** March 25, 2024  
**Version:** 1.0.0  
**Author:** Senior Backend Developer
