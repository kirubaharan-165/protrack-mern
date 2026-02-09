# ProTrack Components Reference

## Context Providers (Global State)

### AuthContext.jsx
Manages authentication state across the app.
```javascript
// Usage in any component:
const { user, token, login, logout, isAuthenticated, loading } = useAuth();
```
- **user** - Current user object { _id, name, email }
- **token** - JWT token string
- **login(userData, token)** - Set auth state
- **logout()** - Clear auth state
- **isAuthenticated** - Boolean flag
- **loading** - Initial load state (checks localStorage)

### ToastContext.jsx
Manages toast notifications globally.
```javascript
// Usage in any component:
const { success, error, info, addToast, removeToast } = useToast();
```
- **success(msg, duration)** - Green toast
- **error(msg, duration)** - Red toast
- **info(msg, duration)** - Blue toast
- **addToast(msg, type, duration)** - Custom
- **removeToast(id)** - Manual dismiss

## Page Components

### Landing.jsx
Home page with signup/login links.
- Route: `/`
- Public (no auth required)
- Links to `/login` and `/register`

### Login.jsx
User login form.
- Route: `/login`
- Public (no auth required)
- Auto-redirects to `/dashboard` on success
- Form validation with toast errors
- Integrated with AuthContext

### Register.jsx
User registration form.
- Route: `/register`
- Public (no auth required)
- Password confirmation validation
- Auto-login on success
- Integrated with AuthContext

### Dashboard.jsx
Main Kanban board with task management.
- Route: `/dashboard`
- Protected (requires authentication)
- Shows Navbar
- Three columns: To Do, Doing, Done
- Drag-to-reorder within columns
- Delete task with confirmation
- Create Task modal
- Loading skeletons during fetch

## UI Components

### Navbar.jsx
Header with user greeting and logout.
```javascript
<Navbar />
```
- Shows current user name
- Logout button with redirect
- Sticky at top
- Animated entry

### Toast.jsx
Toast notification container (rendered globally).
```javascript
<ToastContainer />
```
- Multiple stacked toasts
- Auto-dismiss after 3s
- Slide animation from right
- Click to dismiss
- Color coded by type

### ProtectedRoute.jsx
Route guard component.
```javascript
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```
- Redirects to `/login` if not authenticated
- Shows loading spinner while checking auth
- Uses AuthContext

### CreateTaskModal.jsx
Task creation form modal.
```javascript
<CreateTaskModal 
  open={modalOpen}
  onClose={handleClose}
  onTaskCreated={handleTaskCreated}
/>
```
- **Props:**
  - open (boolean) - Show/hide modal
  - onClose (function) - Handle close
  - onTaskCreated (function) - Handle new task
- Input validation with shake animation
- Status selector (todo, doing, done)
- Submit/cancel buttons
- Form clears on success

### AnimatedModal.jsx
Reusable modal component base.
```javascript
<AnimatedModal open={open} onClose={onClose}>
  {children}
</AnimatedModal>
```
- Backdrop overlay
- Fade + scale animation
- Close on backdrop click

### SkeletonCard.jsx
Loading placeholder component.
```javascript
import { SkeletonColumn } from "./SkeletonCard";
<SkeletonColumn /> // Shows 3 skeleton cards
```
- **SkeletonCard** - Single card skeleton
- **SkeletonColumn** - Column with 3 cards
- Shimmer animation (2s loop)
- Replaces with real content

## Data Flow

### Creating a Task
1. User clicks "+ New Task"
2. CreateTaskModal opens
3. User fills form & submits
4. API call: `POST /api/tasks`
5. Success toast shown
6. Task added to column state
7. Modal closes

### Fetching Tasks
1. Dashboard mounts
2. `useEffect` triggers
3. Show loading skeletons
4. API call: `GET /api/tasks`
5. Tasks grouped by status
6. Skeletons replaced with real data

### Deleting a Task
1. User clicks × button
2. API call: `DELETE /api/tasks/:id`
3. Remove from local state
4. Success toast shown
5. UI updates instantly

### Drag Reordering
1. User drags task card
2. Calculate position change
3. Update local state
4. API call: `PUT /api/tasks/:id`
5. Position saved to DB

## Animation Variants

### pageVariants
Page entry/exit animation.
```javascript
const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};
const pageTransition = { duration: 0.3 };
```

### container
Stagger children animation.
```javascript
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 }
  }
};
```

### columnVariants
Kanban column entry.
```javascript
const columnVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};
```

### cardVariants
Task card entry.
```javascript
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};
```

### toastVariants
Toast slide-in animation.
```javascript
const toastVariants = {
  hidden: { opacity: 0, x: 400 },
  show: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 400 }
};
```

## Styling Approach

All components use **inline styles** (no CSS files):
- Tailwind-inspired values
- Consistent spacing (multiples of 4)
- Standard colors (#3b82f6, #ef4444, etc.)
- Reusable style objects

## Performance Tips

- ✅ Use `layout` only for Kanban reorder
- ✅ Constrain drag zones with `dragConstraints`
- ✅ Memoize expensive renders
- ✅ Use `AnimatePresence` for unmount animations
- ✅ Stagger for visual interest, not bloat
- ✅ Keep durations under 0.4s

## Common Patterns

### Using Auth Context
```javascript
import { useAuth } from "../context/AuthContext";

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (!isAuthenticated) return null;
  return <div>Welcome, {user.name}</div>;
}
```

### Using Toast
```javascript
import { useToast } from "../context/ToastContext";

function MyComponent() {
  const { success, error } = useToast();
  
  const handleAction = async () => {
    try {
      await api.post("/something");
      success("Done!");
    } catch {
      error("Failed!");
    }
  };
}
```

### Creating a Form Modal
```javascript
<CreateTaskModal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  onTaskCreated={(newTask) => {
    setTasks([...tasks, newTask]);
  }}
/>
```

## Accessibility

- ✅ Keyboard navigation works
- ✅ Focus states on inputs
- ✅ Toast notifications are readable
- ✅ Loading states have ARIA labels
- ✅ Drag/drop has fallback buttons (future)
- ✅ Color not only indicator

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

All modern browsers with ES6 & CSS Grid support.
