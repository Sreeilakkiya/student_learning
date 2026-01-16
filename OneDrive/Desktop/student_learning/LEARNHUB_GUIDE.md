# 🎓 LearnHub - Premium Learning Platform

A modern, full-stack learning application with separate, optimized experiences for **Teachers** and **Students**, built with React, Node.js, and MongoDB.

## 🎯 Key Features

### 🏫 **Teacher Experience**
- **Professional Dashboard**: Clean, data-focused interface for class management
- **Left Sidebar Navigation**: Easy access to all teaching tools
- **Student Management**: Track performance, manage classes, review assignments
- **Content Upload**: Easily upload and organize learning materials
- **AI Insights**: Get intelligent analytics about student performance
- **Assignment Tracking**: Review and grade student submissions

### 👨‍🎓 **Student Experience**
- **Gamified Learning**: Earn XP, unlock badges, maintain streaks
- **Interactive Dashboard**: Progress rings, achievement showcases, animated cards
- **AI Chatbot**: 24/7 doubt solver with typing animations
- **Learning Paths**: Personalized courses with progress tracking
- **Bottom Navigation**: Mobile-optimized navigation bar
- **Floating Chat**: Always-accessible AI assistant

## 🎨 Design System

### Color Palette
```css
Primary: #2563eb (Bright Blue)
Secondary: #7c3aed (Violet)
Success: #10b981 (Green)
Warning: #f59e0b (Amber)
Danger: #ef4444 (Red)
Info: #06b6d4 (Cyan)
```

### Typography
- **Body**: Inter (clean, readable, professional)
- **Display**: Poppins (engaging, friendly)

### Animations
- **Float**: Smooth floating motion (3-12s)
- **Bounce**: Elastic bounce effect
- **Slide**: Entrance/exit animations
- **Pulse**: Pulsing glow effects
- **Scale**: Smooth scaling transitions

## 📁 Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Landing.js              # Role selection landing page
│   │   ├── Landing.css
│   │   ├── TeacherDashboard.js      # Teacher dashboard
│   │   ├── TeacherDashboard.css
│   │   ├── TeacherSidebar.js        # Sidebar navigation
│   │   ├── TeacherSidebar.css
│   │   ├── StudentDashboard.js      # Student dashboard (gamified)
│   │   ├── StudentDashboard.css
│   │   ├── StudentNav.js            # Bottom navigation
│   │   ├── StudentNav.css
│   │   ├── Chatbot.js               # AI chatbot
│   │   ├── Chatbot.css
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Navbar.js
│   │   ├── Dashboard.js
│   │   └── ProtectedRoute.js
│   ├── pages/
│   │   ├── Assignments.js
│   │   ├── Classes.js
│   │   ├── LiveClasses.js
│   │   ├── Notes.js
│   │   ├── Progress.js
│   │   └── Pages.css
│   ├── context/
│   │   └── AuthContext.js
│   ├── App.js
│   ├── App.css
│   └── index.js
```

## 🚀 Getting Started

### Installation

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Environment Setup

Create `.env` in the server directory:
```
MONGODB_URI=mongodb://localhost:27017/student_learning
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Running the Application

```bash
# Terminal 1: Start server
cd server
npm start

# Terminal 2: Start client
cd client
npm start
```

Visit `http://localhost:3000` and select your role (Teacher/Student).

## 🎮 User Flows

### Teacher Workflow
1. **Landing Page**: Select "Teacher" role
2. **Login**: Authenticate with credentials
3. **Dashboard**: View student count, active classes, pending reviews
4. **Sidebar**: Navigate to Classes, Students, Content Upload, Assignments, AI Insights
5. **Management**: Manage classes and student progress

### Student Workflow
1. **Landing Page**: Select "Student" role
2. **Login**: Authenticate with credentials
3. **Dashboard**: View gamification stats (XP, Streak, Badges)
4. **Today's Learning**: Start lessons and earn points
5. **Learning Paths**: Track progress through courses
6. **AI Chatbot**: Ask questions or get help (floating button)
7. **Bottom Nav**: Navigate between Home, Learn, Practice, Profile

## 🎨 Component Showcase

### Landing Page
- Animated background blobs
- Role selection cards with smooth transitions
- Feature highlights section
- Premium gradient styling

### Teacher Dashboard
- Stats grid with key metrics
- Class list with management options
- Pending tasks tracker
- Student performance table
- Quick action buttons

### Student Dashboard
- Welcome section with animations
- User stats bar (Level, XP circle, Streak, Badges)
- Today's learning lessons
- Learning path progress
- Achievements/badges grid
- Quick action buttons

### AI Chatbot
- Floating chat button with notification badge
- Chat bubble interface with typing animations
- Quick suggestion buttons
- Message history
- Responsive design

## 🔐 Authentication

Both roles use JWT-based authentication with role-based route protection:
```javascript
<Route
  path="/teacher-dashboard"
  element={
    <ProtectedRoute requiredRole={['teacher']}>
      <TeacherDashboard />
    </ProtectedRoute>
  }
/>
```

## 📱 Responsive Design

- **Desktop (1200px+)**: Full layouts with sidebar/bottom nav
- **Tablet (768px)**: Collapsible sidebar, optimized spacing
- **Mobile (480px)**: Single column, simplified navigation, touch-optimized

## 🎯 CSS Custom Properties

All colors, spacing, shadows, and more are defined as CSS variables for easy theming:

```css
:root {
  --primary: #2563eb;
  --spacing-lg: 16px;
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.10);
  /* ... and many more */
}
```

## 🔄 State Management

- **AuthContext**: Manages user authentication and role
- **React Hooks**: useState/useEffect for component state
- **React Router**: Client-side routing with role protection

## 🛠️ Backend Integration

### Key Endpoints

```
POST /api/auth/login        - User login
POST /api/auth/register     - User registration
GET  /api/teacher/classes   - Get teacher's classes
GET  /api/student/progress  - Get student progress
POST /api/assignments       - Create assignment
GET  /api/notes            - Get notes
```

## 📊 Performance

- CSS Grid & Flexbox for efficient layouts
- Optimized animations using CSS transforms
- Mobile-first approach
- Lazy-loaded components (when applicable)
- Efficient state management

## 🎓 Educational Features

### For Teachers
- Student performance analytics
- Class management tools
- Content organization
- Assignment grading interface
- AI-powered insights

### For Students
- Gamification (XP, Badges, Streaks)
- Progress tracking
- Interactive learning paths
- AI doubt solver
- Achievement system

## 🌟 Design Highlights

✨ **Premium Feel**: Glassmorphism, gradients, and smooth animations
🎮 **Gamification**: XP system, badges, streaks, leaderboards
📱 **Mobile-First**: Optimized for all device sizes
🤖 **AI Integration**: Floating chatbot with intelligent responses
🎨 **Consistent Design**: Unified color palette and typography
⚡ **Smooth Interactions**: Micro-interactions and transitions

## 📄 License

MIT License

## 👥 Contributing

Contributions are welcome! Please create a feature branch and submit a pull request.

---

**Built with ❤️ for educators and learners**
