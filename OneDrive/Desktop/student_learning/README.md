# Student Learning Platform

A comprehensive full-stack learning management system with role-based access control (RBAC) for students, teachers, and administrators.

## Features

### For Students
- 📚 View and submit assignments
- 📝 Access study notes and materials from teachers
- 📊 Track progress and scores in different subjects
- 👤 Manage personal profile

### For Teachers
- 📋 Create and manage assignments
- 📝 Upload study notes and materials
- ✅ Grade student submissions with feedback
- 📊 Monitor student progress

### For Admins
- 👥 Manage user accounts and roles
- 📊 View system analytics
- ⚙️ Configure platform settings

## Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with gradient designs

### Backend
- **Node.js & Express** - REST API server
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication & authorization
- **bcryptjs** - Password hashing
- **Multer** - File upload handling

## Project Structure

```
student_learning/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/        # Auth context
│   │   ├── pages/          # Page components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── server/                 # Node.js Backend
    ├── models/             # MongoDB schemas
    ├── controllers/        # Business logic
    ├── routes/             # API endpoints
    ├── middleware/         # Auth & validation
    ├── uploads/            # File storage
    ├── server.js
    ├── package.json
    └── .env.example
```

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and JWT secret:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/student_learning
   JWT_SECRET=your_secure_secret_key_here
   NODE_ENV=development
   ```

5. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   App runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (requires token)

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment (teacher/admin only)
- `POST /api/assignments/:assignmentId/submit` - Submit assignment (student only)
- `POST /api/assignments/:assignmentId/submissions/:studentId/grade` - Grade submission (teacher/admin only)

### Notes
- `GET /api/notes` - Get all public notes
- `POST /api/notes` - Create note (teacher/admin only)
- `GET /api/notes/teacher/my-notes` - Get teacher's notes
- `PATCH /api/notes/:noteId` - Update note (teacher/admin only)
- `DELETE /api/notes/:noteId` - Delete note (teacher/admin only)

## Role-Based Access Control

### Student Role
- Can register and login
- Can view all public assignments
- Can submit assignments
- Can view all public notes
- Can track their own progress

### Teacher Role
- Can create assignments for students
- Can upload notes and study materials
- Can grade student submissions
- Can view student progress

### Admin Role
- Full access to all features
- Can manage users
- Can view analytics
- Can configure settings

## Example Test Accounts

After running the app, you can create accounts with different roles:

**Student Account**
- Email: `student@example.com`
- Password: `student123`
- Role: Student

**Teacher Account**
- Email: `teacher@example.com`
- Password: `teacher123`
- Role: Teacher

**Admin Account**
- Email: `admin@example.com`
- Password: `admin123`
- Role: Admin

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'admin' | 'teacher' | 'student',
  profileImage: String,
  isActive: Boolean,
  timestamps: true
}
```

### Assignment Model
```javascript
{
  title: String,
  description: String,
  subject: String,
  dueDate: Date,
  createdBy: User (ref),
  attachments: Array,
  submissions: Array,
  timestamps: true
}
```

### Note Model
```javascript
{
  title: String,
  content: String,
  subject: String,
  createdBy: User (ref),
  attachments: Array,
  visibility: 'public' | 'private',
  accessibleTo: [User],
  timestamps: true
}
```

### Progress Model
```javascript
{
  studentId: User (ref),
  assignmentId: Assignment (ref),
  subject: String,
  score: Number (0-100),
  feedback: String,
  status: 'pending' | 'submitted' | 'graded',
  timestamps: true
}
```

## Key Features Implementation

### 1. JWT Authentication
- Tokens issued on login/register
- Tokens stored in localStorage
- Automatic token inclusion in API headers
- 7-day token expiration

### 2. Password Security
- Passwords hashed using bcryptjs
- Bcrypt salt rounds: 10
- Password validation on login

### 3. Role-Based Access Control
- Middleware checks user role for protected routes
- Role-based API endpoint access
- UI elements conditionally rendered based on user role

### 4. Error Handling
- Centralized error handling in backend
- User-friendly error messages
- Validation on both frontend and backend

## Future Enhancements

- [ ] Real-time notifications
- [ ] Video upload and streaming
- [ ] Discussion forums
- [ ] Automated grading tests
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Two-factor authentication
- [ ] File versioning
- [ ] Bulk user import

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in `.env` matches your setup
- Verify network access if using MongoDB Atlas

### CORS Error
- Check proxy setting in `client/package.json`
- Ensure backend server is running on port 5000

### Port Already in Use
- Change PORT in `.env` (backend) or in React settings
- Kill process using the port: `lsof -ti:5000 | xargs kill -9`

## Learning Outcomes

This project demonstrates:
- ✅ Full-stack web development
- ✅ RBAC implementation
- ✅ JWT-based authentication
- ✅ MongoDB database design
- ✅ REST API development
- ✅ React hooks and context API
- ✅ Error handling & validation
- ✅ CSS styling & responsive design

## Interview Discussion Points

1. **Authentication Flow** - How JWT tokens are generated, validated, and refreshed
2. **RBAC Design** - How permissions are checked at multiple levels (middleware, routes, UI)
3. **Database Relationships** - How MongoDB documents reference each other
4. **Security** - Password hashing, token expiration, input validation
5. **Error Handling** - Centralized error handling and user feedback
6. **Scalability** - How the system can be extended with new features
7. **API Design** - RESTful endpoint structure and resource organization

## License

MIT License - feel free to use this project for learning and interviews.

## Support

For questions or issues, please create an issue in the repository.

---

**Happy Learning!** 🚀
