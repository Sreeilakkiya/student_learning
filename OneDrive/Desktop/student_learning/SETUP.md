# Setup Instructions

## Quick Start

### 1. Backend Setup (Terminal 1)

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

Server will run on: `http://localhost:5000`

### 2. Frontend Setup (Terminal 2)

```bash
cd client
npm install
npm start
```

App will open at: `http://localhost:3000`

## Database Setup

### Local MongoDB
```bash
# Install MongoDB Community Edition
# macOS: brew install mongodb-community
# Ubuntu: follow MongoDB installation guide

# Start MongoDB
mongod
```

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update MONGODB_URI in `server/.env`

## First Time Usage

1. **Register**: Create an account with any email/password
2. **Login**: Use the same credentials
3. **Select Role**: Choose between Student, Teacher, or Admin
4. **Dashboard**: Explore features available for your role

## Testing Features

### As Student:
- View sample assignments
- Check study notes
- Track progress

### As Teacher:
- Create assignments
- Upload notes
- Grade submissions

### As Admin:
- Access all features
- View statistics

## Environment Variables

Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student_learning
JWT_SECRET=your_very_secret_key_change_in_production
NODE_ENV=development
UPLOAD_DIR=./uploads
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change PORT in .env or kill process |
| MongoDB connection failed | Ensure mongod is running |
| CORS errors | Check proxy in client/package.json |
| npm install fails | Delete node_modules and package-lock.json, reinstall |

## Next Steps

- Implement file upload functionality
- Add real-time notifications
- Create advanced analytics
- Build mobile app
- Add automated testing

Enjoy building! 🎓
