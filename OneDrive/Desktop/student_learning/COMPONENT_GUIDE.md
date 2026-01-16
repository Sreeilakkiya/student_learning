# 🎨 LearnHub UI Components Guide

## Component Overview

### 1. **Landing.js** - Role Selection Entry Point
**Purpose**: First screen where users choose their role (Teacher/Student)

**Features**:
- Animated background with floating blobs
- Two premium role selection cards
- Feature showcase section
- Smooth transition animations

**Usage**:
```javascript
<Route path="/" element={<Landing />} />
```

**Key Props**: None (uses React Router for navigation)

---

### 2. **TeacherDashboard.js** - Professional Teacher Interface
**Purpose**: Main dashboard for teachers to manage classes and students

**Components**:
- Stats grid (4 cards with key metrics)
- Classes list with management options
- Pending tasks tracker
- Student performance table
- Quick action buttons

**Usage**:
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

**Features**:
- View student count, active classes, pending reviews
- Quick access to create classes, upload content
- Performance analytics

---

### 3. **TeacherSidebar.js** - Navigation Sidebar
**Purpose**: Left sidebar navigation for teacher routes

**Menu Items**:
- 📊 Dashboard
- 📚 Classes
- 👥 Students
- 📤 Content Upload
- ✏️ Assignments
- 🤖 AI Insights
- ⚙️ Settings

**Usage**:
```javascript
<TeacherSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
```

**Props**:
- `isOpen`: Boolean - sidebar visibility
- `onClose`: Function - close sidebar

---

### 4. **StudentDashboard.js** - Gamified Student Interface
**Purpose**: Interactive, motivating dashboard for students

**Sections**:
- Welcome animation section
- User stats bar (Level, XP circle, Streak, Badges)
- Today's Learning lessons
- Learning path with progress
- Achievements/badges grid
- Quick action buttons

**Usage**:
```javascript
<Route
  path="/student-dashboard"
  element={
    <ProtectedRoute requiredRole={['student']}>
      <StudentDashboard />
    </ProtectedRoute>
  }
/>
```

**Features**:
- XP progress circle with animation
- Streak counter
- Badge system
- Lesson quick-start

---

### 5. **StudentNav.js** - Bottom Navigation
**Purpose**: Mobile-friendly bottom navigation for students

**Navigation Items**:
- 🏠 Home
- 📚 Learn
- ⚡ Practice
- 👤 Profile

**Usage**:
```javascript
<StudentNav />
```

**Props**: None (uses React Router internally)

**Mobile-Only**: Hides on desktop (min-width: 769px)

---

### 6. **Chatbot.js** - AI Doubt Solver
**Purpose**: Floating AI chatbot for student support

**Features**:
- Floating chat button with notification badge
- Message history
- Typing indicator
- Quick suggestion buttons
- Smooth animations

**Usage**:
```javascript
<Chatbot />
```

**Props**: None

**Customization**:
- Edit `suggestedQuestions` array for custom suggestions
- Modify `generateBotResponse()` function for bot responses

---

## Styling & Theming

### CSS Custom Properties Used

```css
/* Colors */
--primary: #2563eb              /* Blue */
--primary-500: #2563eb
--primary-600: #1d4ed8
--primary-700: #1e40af
--secondary: #7c3aed            /* Violet */
--accent-success: #10b981
--accent-warning: #f59e0b
--accent-danger: #ef4444
--accent-info: #06b6d4
--neutral-*: Various greys

/* Spacing */
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 12px
--spacing-lg: 16px
--spacing-xl: 24px

/* Shadows */
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.08);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.10);
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);
--shadow-xl: 0 12px 32px rgba(0, 0, 0, 0.15);

/* Border Radius */
--radius-sm: 6px
--radius-md: 8px
--radius-lg: 12px
--radius-xl: 16px

/* Z-Index */
--z-dropdown: 100
--z-sticky: 200
--z-fixed: 300
--z-modal: 400
--z-notification: 600
```

---

## Animation Guide

### Available Animations

#### 1. **Float Animation**
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
```
**Duration**: 3-12s infinite
**Use**: Floating icons, blob backgrounds

#### 2. **Bounce Animation**
```css
@keyframes bounce {
  0% { transform: scale(0) rotate(-180deg); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
```
**Duration**: 0.4-0.6s
**Use**: Badge unlocks, icon reveals

#### 3. **Pulse Animation**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```
**Duration**: 2s infinite
**Use**: Badge notifications, hover effects

#### 4. **Slide Animation**
```css
@keyframes slideUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
```
**Duration**: 0.3-0.8s
**Use**: Page entrance, card appearance

#### 5. **Typing Animation**
```css
@keyframes typing {
  0%, 60%, 100% { opacity: 0.5; transform: translateY(0); }
  30% { opacity: 1; transform: translateY(-10px); }
}
```
**Duration**: 1.4s infinite
**Use**: Chatbot typing indicator

---

## Responsive Breakpoints

```css
Desktop: 1200px+
Tablet: 768px - 1199px
Mobile: 480px - 767px
Small Mobile: < 480px
```

### Layout Adjustments

**Desktop**:
- Full sidebars and navigation
- Multi-column grids
- Hover effects enabled

**Tablet**:
- Collapsible sidebar
- 2-column grids
- Touch-optimized buttons

**Mobile**:
- Hamburger menu / bottom nav
- Single column layouts
- Larger touch targets

---

## Component Integration

### Teacher Layout Structure
```jsx
<div className="app-layout teacher-layout">
  <TeacherSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
  <main className="main-content">
    <button className="sidebar-toggle">☰</button>
    <TeacherDashboard />
  </main>
</div>
```

### Student Layout Structure
```jsx
<div className="app-layout student-layout">
  <main className="main-content">
    <StudentDashboard />
  </main>
  <StudentNav />
  <Chatbot />
</div>
```

---

## Form Components

All forms use premium styling with:
- Smooth focus transitions
- Error state styling
- Success feedback
- Accessible labels

Example:
```jsx
<input
  type="text"
  placeholder="Enter your name"
  className="chatbot-input"
/>
```

---

## Button Styles

### Primary Button
```css
background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 100%);
color: white;
padding: 10px 24px;
border-radius: 6px;
```

### Secondary Button
```css
background: white;
border: 1px solid var(--neutral-300);
color: var(--neutral-700);
padding: 10px 24px;
```

---

## Data Visualization

### Progress Bar
```jsx
<div className="progress-bar">
  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
</div>
```

### Circular Progress (XP)
```jsx
<svg className="xp-circle" viewBox="0 0 100 100">
  <circle className="xp-bg" cx="50" cy="50" r="45" />
  <circle
    className="xp-fill"
    cx="50" cy="50" r="45"
    style={{ strokeDasharray: `${percentage * 2.83} 283` }}
  />
</svg>
```

### Stats Card
```jsx
<div className="stat-card">
  <span className="stat-icon">👥</span>
  <div className="stat-info">
    <p className="stat-label">Total Students</p>
    <p className="stat-value">145</p>
  </div>
</div>
```

---

## Accessibility Features

✅ **Semantic HTML**: Proper heading hierarchy, labels for forms
✅ **Color Contrast**: WCAG AA compliant text ratios
✅ **Focus States**: Visible focus indicators on all interactive elements
✅ **Keyboard Navigation**: Full keyboard access to all features
✅ **ARIA Labels**: Hidden labels for screen readers

---

## Performance Tips

1. **Use CSS variables** instead of hardcoding colors
2. **Leverage CSS Grid/Flexbox** instead of floats
3. **Use transform/opacity** for animations (GPU-accelerated)
4. **Lazy load components** when possible
5. **Minify CSS** in production

---

## Troubleshooting

### Sidebar Not Appearing
- Check `sidebarOpen` state is properly managed
- Verify `TeacherSidebar.js` is imported
- Check z-index conflicts

### Chatbot Not Showing
- Ensure `Chatbot.js` is imported and rendered
- Check z-index (should be `--z-modal`)
- Verify CSS file is linked

### Animations Not Playing
- Check browser support for CSS animations
- Verify `@keyframes` are defined
- Check animation durations in CSS

---

## Next Steps

1. **Implement API calls** to fetch real data
2. **Add authentication logic** to Login component
3. **Create additional pages** (Class details, Student profiles)
4. **Add real chatbot responses** using AI API
5. **Implement gamification** backend logic
6. **Add data persistence** to MongoDB

---

**Remember**: All components are designed to be modular and reusable. Feel free to customize colors, spacing, and animations to match your brand!
