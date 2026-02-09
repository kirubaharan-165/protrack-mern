# ProTrack Animation Guidelines

## Framer Motion Principles Applied

### Duration Standards
- Page transitions: **0.3s** (fade + slide)
- Component entry: **0.1-0.15s** (stagger)
- Hover states: **instant** (whileHover)
- Tap/click: **instant** (whileTap)
- Drag feedback: **instant** (whileDrag)
- Toast dismissal: **0.2s** (exit animation)

### Stagger Pattern
```javascript
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1  // 0.1s between each child
    }
  }
};
```

### Spring Animation
Used for smooth, natural motion:
```javascript
transition={{ type: "spring", stiffness: 300, damping: 30 }}
```

## Component Animation Patterns

### Page Transitions
```javascript
variants={pageVariants}
initial="hidden"
animate="enter"
exit="exit"
transition={pageTransition}  // 0.3s
```

### Card Hover
```javascript
whileHover={{ scale: 1.02, y: -4 }}
transition={{ type: "spring", stiffness: 300, damping: 30 }}
```

### Drag Card
```javascript
whileDrag={{ scale: 1.05, opacity: 0.8 }}
drag="y"
dragConstraints={{ top: 0, bottom: 0 }}
```

### Button Press
```javascript
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

### Toast Notification
```javascript
variants={toastVariants}
transition={{ type: "spring", stiffness: 300, damping: 30 }}
// Slide in from right with spring bounce
```

### Loading Skeleton
```javascript
animate="animate"
backgroundPosition: ["200% 0", "-200% 0"]
// Infinite shimmer effect
```

## Performance Optimization

- Use `layout` prop only when necessary (Kanban reorder)
- Leverage `AnimatePresence` for exit animations
- Avoid animating expensive properties (width, height)
- Use `transform` and `opacity` for best performance
- Constrain drag zones with `dragConstraints`

## Accessibility

- Animations respect `prefers-reduced-motion`
- No animations longer than 0.5s (distraction)
- Keyboard navigation unaffected
- Toast notifications are clickable
- Loading states have fallback spinners

## Visual Hierarchy

- Primary actions: largest scale (1.05)
- Secondary actions: medium scale (1.02)
- Tertiary actions: no scale change
- Feedback: opacity or color change

## Color Palette Used

- Primary: `#3b82f6` (blue)
- Success: `#10b981` (emerald)
- Error: `#ef4444` (red)
- Info: `#3b82f6` (blue)
- Border: `#e5e5e5` (light gray)
- Text: `#1f2937` (dark gray)
