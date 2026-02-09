# ProTrack - MERN Task Management System

## Project Setup & Architecture

### Backend Structure
- **Node.js + Express** server running on port 5000
- **MongoDB** database with Mongoose ODM
- **JWT** authentication with token-based protection
- **CORS** enabled for frontend communication

### Frontend Structure
- **React 18** with Vite bundler
- **React Router v6** for navigation
- **Framer Motion** for animations
- **Axios** for API calls with interceptor-based auth

### Core Features Implemented

#### 1. Authentication System
- User registration with validation
- JWT-based login/logout
- Auto token refresh via axios interceptor
- Protected routes with loading states
- Auth context for global state management

#### 2. Task Management
- Create tasks with title, description, status
- Delete tasks with confirmation feedback
- Drag-to-reorder within columns
- Status: To Do, Doing, Done
- Real-time backend sync

#### 3. UI/UX Components
- Animated page transitions
- Toast notifications (success/error/info)
- Loading skeletons with shimmer effect
- Smooth hover/drag interactions
- Form validation with shake animations
- Responsive modal system

#### 4. Code Quality
- Clean component architecture
- Context API for state management
- RESTful API design
- Input validation on client & server
- Error handling throughout

## File Structure

### Backend
```
backend/
├── models/
│   ├── User.js          (User schema with bcrypt)
│   └── Task.js          (Task schema with status enum)
├── controllers/
│   ├── authController.js (Register/login logic)
│   └── taskController.js (CRUD + reorder logic)
├── routes/
│   ├── authRoutes.js    (Auth endpoints)
│   └── taskRoutes.js    (Task endpoints)
├── middleware/
│   └── authMiddleware.js (JWT verification)
├── utils/
│   └── generateToken.js (JWT generation)
└── server.js            (Express setup)
```

### Frontend
```
frontend/src/
├── components/
│   ├── Navbar.jsx           (Header with logout)
│   ├── Toast.jsx            (Toast notifications)
│   ├── ProtectedRoute.jsx   (Auth guard)
│   ├── CreateTaskModal.jsx  (Task creation form)
│   ├── AnimatedModal.jsx    (Reusable modal)
│   └── SkeletonCard.jsx     (Loading skeletons)
├── context/
│   ├── AuthContext.jsx      (Auth state)
│   └── ToastContext.jsx     (Toast state)
├── pages/
│   ├── Landing.jsx          (Home page)
│   ├── Login.jsx            (Login form)
│   ├── Register.jsx         (Registration form)
│   └── Dashboard.jsx        (Main kanban board)
├── api/
│   └── axios.js             (API client with interceptor)
└── animations/
    └── pageVariants.js      (Framer Motion variants)
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Tasks
- `GET /api/tasks` - Fetch all user tasks (protected)
- `POST /api/tasks` - Create new task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)
- `POST /api/tasks/reorder` - Bulk reorder (protected)

## Key Components

### AuthContext
Manages global auth state and provides:
- `user` - Current user object
- `token` - JWT token
- `login(userData, token)` - Login handler
- `logout()` - Logout handler
- `isAuthenticated` - Auth state boolean
- `loading` - Initial load state

### ToastContext
Provides toast notifications:
- `success(message, duration)` - Success toast
- `error(message, duration)` - Error toast
- `info(message, duration)` - Info toast
- Auto-dismissal after 3s (configurable)
- Stack multiple toasts

### Animations
All components use Framer Motion variants:
- Page transitions: 0.3s fade + slide
- Component entry: stagger 0.1s
- Hover states: scale 1.02-1.05
- Drag feedback: scale 1.05 + opacity 0.8
- Toast slide-in: spring animation

## Running the Project

### Backend
```bash
cd backend
npm install
npm start
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

Make sure MongoDB is running and `.env` is configured in backend.

## Production Deployment Checklist

- [ ] Add environment variables validation
- [ ] Implement rate limiting
- [ ] Add HTTPS/SSL
- [ ] Database backups
- [ ] API caching layer
- [ ] Error logging service
- [ ] User analytics
- [ ] Email notifications
