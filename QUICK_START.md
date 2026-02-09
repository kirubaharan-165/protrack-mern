# Quick Start Guide

## Prerequisites
- Node.js 16+
- MongoDB running locally or cloud connection
- npm or yarn

## Backend Setup

1. Navigate to backend folder:
```bash
cd backend
npm install
```

2. Create `.env` file:
```
MONGO_URI=mongodb://localhost:27017/protrack
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

3. Start server:
```bash
npm start
```
Server runs on `http://localhost:5000`

## Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
npm install
```

2. Start dev server:
```bash
npm run dev
```
App runs on `http://localhost:5173`

## Test the App

### Create Account
1. Go to http://localhost:5173
2. Click "Register"
3. Enter name, email, password
4. Auto-redirects to dashboard

### Login
1. Go to http://localhost:5173/login
2. Enter registered email & password
3. Auto-redirects to dashboard

### Create Task
1. On dashboard, click "+ New Task"
2. Fill in title (required), description (optional)
3. Select status (To Do, Doing, Done)
4. Click "Create Task"
5. Task appears in selected column

### Drag Tasks
1. Click and drag any task card
2. Drag up/down to reorder within column
3. Released position is saved to backend

### Delete Task
1. Hover over any task
2. Click the "×" button in top right
3. Task is deleted immediately

### Logout
1. Click "Logout" button in navbar
2. Redirected to login page
3. Session cleared

## Key Features Demo

✅ **Authentication** - Register, login, logout with JWT
✅ **Task CRUD** - Create, read, update (reorder), delete tasks
✅ **Real-time Sync** - All changes saved to MongoDB
✅ **Animations** - Smooth page transitions & micro-interactions
✅ **Notifications** - Toast messages for all actions
✅ **Loading States** - Skeleton loaders during data fetch
✅ **Form Validation** - Client & server-side validation
✅ **Drag & Drop** - Reorder tasks within columns

## Troubleshooting

### Backend won't start
- Check MongoDB is running: `mongod`
- Verify `.env` variables
- Clear node_modules and reinstall

### Frontend connection error
- Check backend is running on port 5000
- Verify CORS is enabled in server.js
- Check browser console for exact error

### Tasks not saving
- Verify token is in localStorage (DevTools > Application)
- Check network tab for API errors
- Ensure JWT_SECRET matches in .env

### Animations not smooth
- Update Framer Motion: `npm install framer-motion@latest`
- Check browser hardware acceleration enabled
- Reduce open tabs/background processes

## Next Steps

1. Customize colors in `Toast.jsx` and components
2. Add task categories/tags
3. Implement task due dates
4. Add task comments/notes
5. Create user profiles
6. Add email notifications
7. Deploy to production (Vercel + Railway)
