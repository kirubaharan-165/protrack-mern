# ProTrack - Production-Grade MERN Task Management

A modern, animated task management application built with **MERN stack** featuring JWT authentication, real-time task updates, and beautiful Framer Motion animations.

## ✨ Features

### Authentication & Security
- **JWT-based authentication** with secure token storage
- **Password hashing** with bcryptjs
- **Protected routes** with automatic redirection
- **Register & Login** pages with validation
- **Auto logout** with session clearing

### Task Management
- **Create tasks** with title, description, and status
- **Organize by status**: To Do, Doing, Done
- **Drag & reorder** tasks within columns
- **Delete tasks** with instant feedback
- **Real-time sync** to MongoDB database
- **Persistent storage** across sessions

### User Experience
- **Smooth page transitions** (0.3s fade + slide)
- **Toast notifications** (success, error, info)
- **Loading skeletons** with shimmer effect
- **Form validation** with shake animations
- **Micro-interactions** on hover/drag
- **Responsive design** for all screen sizes

### Code Quality
- **Clean architecture** with separation of concerns
- **Context API** for global state management
- **Reusable components** with Framer Motion
- **Error handling** throughout app
- **Input validation** client & server-side
- **RESTful API** design

## 🏗️ Architecture

### Technology Stack
- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Frontend**: React 18 + Vite + Framer Motion
- **Authentication**: JWT + bcryptjs
- **HTTP Client**: Axios with interceptors
- **Styling**: Inline styles (production-ready)

### Project Structure
```
ProTrack/
├── backend/
│   ├── models/          (User, Task schemas)
│   ├── controllers/     (Auth, Task logic)
│   ├── routes/          (API endpoints)
│   ├── middleware/      (JWT protection)
│   └── server.js        (Express app)
│
└── frontend/
    ├── components/      (Reusable UI)
    ├── context/         (Auth, Toast state)
    ├── pages/           (Landing, Login, Dashboard)
    ├── api/             (Axios client)
    └── animations/      (Framer Motion)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- MongoDB (local or cloud)
- npm or yarn

### Installation

**Backend:**
```bash
cd backend
npm install

# Create .env
echo "MONGO_URI=mongodb://localhost:27017/protrack" > .env
echo "JWT_SECRET=your_secret_key" >> .env

npm start
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Visit http://localhost:5173

## 📚 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register    - Create account
POST   /api/auth/login       - Login user
GET    /api/auth/me          - Get current user (protected)
```

### Task Endpoints (All Protected)
```
GET    /api/tasks            - Fetch all user tasks
POST   /api/tasks            - Create new task
PUT    /api/tasks/:id        - Update task
DELETE /api/tasks/:id        - Delete task
POST   /api/tasks/reorder    - Bulk reorder tasks
```

## 🎬 Animation System

All animations use **Framer Motion variants** for consistency:

- **Page transitions**: 0.3s (pageVariants)
- **Component entry**: 0.1s stagger
- **Hover effects**: Scale 1.02-1.05
- **Drag feedback**: Scale 1.05 + opacity 0.8
- **Toast notifications**: Spring animation
- **Form errors**: Shake animation

See [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md) for detailed patterns.

## 🔐 Security Features

- ✅ Password hashing with bcryptjs (10 rounds)
- ✅ JWT token-based auth
- ✅ Protected API routes with middleware
- ✅ Input validation (client & server)
- ✅ CORS enabled for frontend origin
- ✅ Secure localStorage token handling
- ✅ Auto token injection via axios interceptor

## 📊 Database Schema

**User**
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  timestamps: true
}
```

**Task**
```javascript
{
  title: String (required),
  description: String,
  status: Enum ["todo", "doing", "done"],
  userId: ObjectId (reference),
  position: Number,
  timestamps: true
}
```

## 🎯 User Flow

1. **Landing Page** → Signup/Login links
2. **Register** → Create account → Auto login
3. **Dashboard** → View tasks in Kanban columns
4. **Create Task** → Modal form → Task appears
5. **Drag Task** → Reorder → Auto sync to DB
6. **Delete Task** → Click × → Instant removal
7. **Logout** → Clear session → Redirect to login

## 🧪 Testing Checklist

- [ ] Create new account
- [ ] Login with credentials
- [ ] Create task in each column
- [ ] Drag task to reorder
- [ ] Delete a task
- [ ] Check toast notifications
- [ ] Logout and login again
- [ ] Verify tasks persist
- [ ] Check animations smoothness

## 📱 Features Showcase

### Registration Form
- Name, email, password validation
- Password confirmation check
- Auto-login on success
- Animated error messages

### Login Page
- Email & password inputs
- Form validation
- Error toast notifications
- Link to registration

### Dashboard
- Kanban board with 3 columns
- Task cards with title & description
- Delete button with hover effect
- Navbar with user greeting
- Logout button

### Create Task Modal
- Animated form entry
- Title validation (required)
- Optional description
- Status selector
- Field focus animations
- Submit/cancel buttons

### Toast System
- Success (emerald green)
- Error (red)
- Info (blue)
- Auto-dismiss after 3s
- Slide-in from right
- Click to dismiss

### Loading Skeleton
- Shimmer animation
- Replaces with real content
- Column & card skeletons
- Smooth transition

## 🚀 Production Deployment

### Backend (Railway/Heroku)
1. Set environment variables
2. Deploy from GitHub
3. Configure MongoDB Atlas
4. Update frontend API URL

### Frontend (Vercel)
1. Deploy from GitHub
2. Set API endpoint env variable
3. Auto-builds and deploys

## 🔄 Performance Optimizations

- Stagger animations (0.1s between items)
- Use layout animations sparingly
- Spring physics for natural motion
- Constrain drag zones
- Lazy load components
- Token caching in localStorage

## 🐛 Troubleshooting

**Tasks not loading?**
- Check network tab for 401 errors
- Verify token in localStorage
- Ensure JWT_SECRET matches

**Animations laggy?**
- Check GPU acceleration enabled
- Reduce open browser tabs
- Update Framer Motion package

**Can't login?**
- Verify email exists in database
- Check password is correct
- Ensure backend is running

**CORS errors?**
- Verify frontend origin in backend
- Check baseURL in axios.js
- Ensure Express CORS middleware enabled

## 📖 Documentation Files

- [QUICK_START.md](QUICK_START.md) - 5-minute setup guide
- [PROJECT_SETUP.md](PROJECT_SETUP.md) - Architecture & structure
- [ANIMATION_GUIDE.md](ANIMATION_GUIDE.md) - Animation patterns

## 📝 License

MIT - Feel free to use this as a template for your projects.

## 🤝 Contributing

Fork, make improvements, and submit pull requests!

## 💡 Future Enhancements

- Task categories/tags
- Due dates & reminders
- Task comments
- User profiles
- Email notifications
- Dark mode
- Mobile app version
- Team collaboration

---

**Built with ❤️ using MERN stack and Framer Motion**
