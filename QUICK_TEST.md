# EduSupport API - Quick Test Guide

## Quick Start Testing

After starting the server with `npm run dev`, you can test the API using the commands below.

---

## 1. Health Check
```bash
curl http://localhost:5000/api/health
```

---

## 2. Authentication Tests

### Register Student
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

### Register Teacher
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mrs. Smith",
    "email": "smith@example.com",
    "password": "password123",
    "role": "teacher"
  }'
```

### Register Admin
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "password123",
    "role": "admin"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Save the returned token for authenticated requests:**
```
TOKEN=your_jwt_token_from_response
```

### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

---

## 3. Video Tests

### Get All Videos
```bash
curl -X GET http://localhost:5000/api/videos
```

### Get Videos by Subject
```bash
curl -X GET "http://localhost:5000/api/videos?subject=Mathematics"
```

### Get Single Video
```bash
curl -X GET http://localhost:5000/api/videos/{VIDEO_ID}
```

### Create Video (Teacher Token Required)
```bash
TEACHER_TOKEN=your_teacher_token

curl -X POST http://localhost:5000/api/videos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TEACHER_TOKEN" \
  -d '{
    "title": "Calculus Basics",
    "description": "Learn the fundamental concepts of calculus",
    "subject": "Mathematics",
    "videoUrl": "https://www.youtube.com/watch?v=example",
    "thumbnail": "https://example.com/thumb.jpg",
    "duration": 1200
  }'
```

### Update Video (Teacher Token Required)
```bash
curl -X PUT http://localhost:5000/api/videos/{VIDEO_ID} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TEACHER_TOKEN" \
  -d '{
    "title": "Advanced Calculus Basics",
    "duration": 1500
  }'
```

### Delete Video (Teacher Token Required)
```bash
curl -X DELETE http://localhost:5000/api/videos/{VIDEO_ID} \
  -H "Authorization: Bearer $TEACHER_TOKEN"
```

### Mark Video as Watched (Student Token Required)
```bash
STUDENT_TOKEN=your_student_token

curl -X POST http://localhost:5000/api/videos/{VIDEO_ID}/watch \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

---

## 4. Notes/Study Materials Tests

### Get All Notes
```bash
curl -X GET http://localhost:5000/api/notes
```

### Get Notes by Subject
```bash
curl -X GET "http://localhost:5000/api/notes?subject=Science"
```

### Get Single Note
```bash
curl -X GET http://localhost:5000/api/notes/{NOTE_ID}
```

### Create/Upload Note (Teacher Token Required)

First, create a test file:
```bash
echo "This is a sample note" > sample_note.txt
```

Then upload:
```bash
TEACHER_TOKEN=your_teacher_token

curl -X POST http://localhost:5000/api/notes \
  -H "Authorization: Bearer $TEACHER_TOKEN" \
  -F "title=Physics Notes - Chapter 5" \
  -F "subject=Science" \
  -F "file=@sample_note.txt"
```

### Delete Note (Teacher Token Required)
```bash
curl -X DELETE http://localhost:5000/api/notes/{NOTE_ID} \
  -H "Authorization: Bearer $TEACHER_TOKEN"
```

### Download Note (Student Token Required)
```bash
STUDENT_TOKEN=your_student_token

curl -X GET http://localhost:5000/api/notes/{NOTE_ID}/download \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

---

## 5. Chat/EduBot Tests

### Send Chat Message (Student Token Required)
```bash
STUDENT_TOKEN=your_student_token

curl -X POST http://localhost:5000/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{
    "message": "How do I solve quadratic equations?"
  }'
```

### Get Chat History (Student Token Required)
```bash
curl -X GET http://localhost:5000/api/chat/history \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

### Clear Chat History (Student Token Required)
```bash
curl -X DELETE http://localhost:5000/api/chat/clear \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

---

## 6. Teacher Tests

### Get All Teachers
```bash
curl -X GET http://localhost:5000/api/teachers
```

### Get Single Teacher
```bash
curl -X GET http://localhost:5000/api/teachers/{TEACHER_ID}
```

### Create Teacher Profile (Authenticated User)
```bash
TEACHER_TOKEN=your_teacher_token

curl -X POST http://localhost:5000/api/teachers/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TEACHER_TOKEN" \
  -d '{
    "subject": "Mathematics",
    "bio": "I have 10 years of teaching experience",
    "email": "smith@school.com",
    "officeHours": "Monday-Friday 2-4 PM",
    "phone": "+1234567890"
  }'
```

### Send Message to Teacher (Student Token Required)
```bash
STUDENT_TOKEN=your_student_token

curl -X POST http://localhost:5000/api/teachers/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{
    "teacherId": "{TEACHER_ID}",
    "message": "Can I schedule a tutoring session?"
  }'
```

---

## 7. Announcement Tests

### Get All Announcements
```bash
curl -X GET http://localhost:5000/api/announcements
```

### Get Announcements by Subject
```bash
curl -X GET "http://localhost:5000/api/announcements?subject=General"
```

### Create Announcement (Teacher Token Required)
```bash
TEACHER_TOKEN=your_teacher_token

curl -X POST http://localhost:5000/api/announcements \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TEACHER_TOKEN" \
  -d '{
    "title": "Midterm Exam Schedule",
    "content": "Midterm exams will be held from April 10-15, 2024",
    "subject": "General"
  }'
```

### Delete Announcement (Teacher Token Required)
```bash
curl -X DELETE http://localhost:5000/api/announcements/{ANNOUNCEMENT_ID} \
  -H "Authorization: Bearer $TEACHER_TOKEN"
```

---

## 8. Progress Tests

### Get Student Progress (Student Token Required)
```bash
STUDENT_TOKEN=your_student_token

curl -X GET http://localhost:5000/api/progress \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

---

## Error Testing

### Test Invalid Token
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer invalid_token"
```

Expected response:
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### Test Missing Email on Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "password": "password123"
  }'
```

### Test Unauthorized Role Access
Create video with student token:
```bash
STUDENT_TOKEN=your_student_token

curl -X POST http://localhost:5000/api/videos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -d '{
    "title": "Test Video",
    "subject": "Mathematics",
    "videoUrl": "https://youtube.com/watch?v=test"
  }'
```

Expected response:
```json
{
  "success": false,
  "message": "Access denied. Required role: teacher or admin"
}
```

---

## Bash Script for Complete Testing

Save this as `test_api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:5000/api"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}=== EduSupport API Testing ===${NC}\n"

# 1. Health Check
echo -e "${YELLOW}1. Testing Health Check...${NC}"
curl -s ${BASE_URL}/health | jq .
echo ""

# 2. Register Student
echo -e "${YELLOW}2. Registering Student...${NC}"
STUDENT_RESPONSE=$(curl -s -X POST ${BASE_URL}/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "student"
  }')
echo $STUDENT_RESPONSE | jq .
STUDENT_TOKEN=$(echo $STUDENT_RESPONSE | jq -r '.token')
echo -e "${GREEN}Student Token: ${STUDENT_TOKEN}${NC}\n"

# 3. Register Teacher
echo -e "${YELLOW}3. Registering Teacher...${NC}"
TEACHER_RESPONSE=$(curl -s -X POST ${BASE_URL}/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mrs. Smith",
    "email": "smith@example.com",
    "password": "password123",
    "role": "teacher"
  }')
echo $TEACHER_RESPONSE | jq .
TEACHER_TOKEN=$(echo $TEACHER_RESPONSE | jq -r '.token')
echo -e "${GREEN}Teacher Token: ${TEACHER_TOKEN}${NC}\n"

# 4. Get Current User
echo -e "${YELLOW}4. Getting Current User...${NC}"
curl -s -X GET ${BASE_URL}/auth/me \
  -H "Authorization: Bearer ${STUDENT_TOKEN}" | jq .
echo ""

# 5. Get All Videos
echo -e "${YELLOW}5. Getting All Videos...${NC}"
curl -s -X GET ${BASE_URL}/videos | jq .
echo ""

# 6. Create Video (Teacher)
echo -e "${YELLOW}6. Creating Video (Teacher)...${NC}"
VIDEO_RESPONSE=$(curl -s -X POST ${BASE_URL}/videos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${TEACHER_TOKEN}" \
  -d '{
    "title": "Mathematics 101",
    "description": "Introduction to Mathematics",
    "subject": "Mathematics",
    "videoUrl": "https://youtube.com/watch?v=example",
    "duration": 1200
  }')
echo $VIDEO_RESPONSE | jq .
VIDEO_ID=$(echo $VIDEO_RESPONSE | jq -r '.video._id')
echo -e "${GREEN}Video ID: ${VIDEO_ID}${NC}\n"

# 7. Mark Video as Watched (Student)
echo -e "${YELLOW}7. Marking Video as Watched (Student)...${NC}"
curl -s -X POST ${BASE_URL}/videos/${VIDEO_ID}/watch \
  -H "Authorization: Bearer ${STUDENT_TOKEN}" | jq .
echo ""

# 8. Get Progress
echo -e "${YELLOW}8. Getting Student Progress...${NC}"
curl -s -X GET ${BASE_URL}/progress \
  -H "Authorization: Bearer ${STUDENT_TOKEN}" | jq .
echo ""

echo -e "${GREEN}=== Testing Complete ===${NC}"
```

Run the script:
```bash
chmod +x test_api.sh
./test_api.sh
```

---

## Postman Collection Template

Save as `EduSupport.postman_collection.json`:

```json
{
  "info": {
    "name": "EduSupport API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "auth": {
    "type": "bearer",
    "bearer": [
      {
        "key": "token",
        "value": "{{token}}",
        "type": "string"
      }
    ]
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/auth/register",
            "body": {
              "mode": "raw",
              "raw": "{\"name\": \"John\", \"email\": \"john@example.com\", \"password\": \"password123\", \"role\": \"student\"}"
            }
          }
        }
      ]
    }
  ]
}
```

---

## Tips

1. **Save Tokens:** Save returned tokens to test authenticated endpoints
2. **Use JQ:** Pipe curl responses to `jq` for better formatting
3. **Variables:** Use bash variables to store IDs for subsequent requests
4. **Headers:** Always include `Authorization: Bearer TOKEN` for protected routes
5. **Content-Type:** Use `application/json` for JSON requests
6. **File Uploads:** Use `-F` flag for multipart file uploads

---

**Test as:** Student, Teacher, and Admin roles to verify access control works correctly!
