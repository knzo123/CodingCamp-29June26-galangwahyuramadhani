# To-Do List Life Dashboard

A simple, elegant dashboard to organize your day with a to-do list, focus timer, greeting, and quick links.

## Features

### MVP Features ✓
- **Greeting**: Shows current time, date, and personalized greeting based on time of day
- **Focus Timer**: 25-minute Pomodoro timer with start, stop, and reset controls
- **To-Do List**: Add, edit, delete, and mark tasks as complete
- **Quick Links**: Save and access favorite websites with one click

### Challenges Implemented ✓
1. **Light/Dark Mode**: Toggle between light and dark themes (saved to LocalStorage)
2. **Custom Name in Greeting**: Personalize greeting with your name (saved to LocalStorage)
3. **Change Pomodoro Time**: Adjust timer duration from 1-60 minutes (saved to LocalStorage)
4. **Prevent Duplicate Tasks**: System prevents adding the same task twice
5. **Sort Tasks**: Tasks sorted by completion status and creation date

## Tech Stack
- **HTML5** - Structure
- **CSS3** - Styling (no preprocessors)
- **Vanilla JavaScript** - All functionality
- **LocalStorage API** - Data persistence

## How to Use

1. **Enter Your Name**: Type your name in the greeting section and click Save
2. **Toggle Theme**: Click the moon/sun button in the top-right corner
3. **Add Tasks**: Enter task text and click Add
4. **Timer**: 
   - Adjust minutes in the input field
   - Click "Apply" to set custom duration
   - Click "Start" to begin the timer
5. **Quick Links**: Add website title and URL, then click Add

## File Structure
```
.
├── index.html       # Main HTML file
├── css/
│   └── style.css    # All styling
├── js/
│   └── app.js       # All JavaScript functionality
└── README.md        # This file
```

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Edge (latest)
- Safari (latest)

## LocalStorage Keys
- `todos` - Array of todo objects
- `links` - Array of link objects
- `userName` - User's name
- `isDarkMode` - Theme preference
- `timerMinutes` - Custom timer duration

## Keyboard Shortcuts
- `Ctrl/Cmd + N` - Focus on todo input
- `Ctrl/Cmd + T` - Toggle theme
- `Enter` - Confirm inputs in most fields

## Future Enhancements
- Audio notification when timer ends
- Task categories/tags
- Recurring tasks
- Cloud sync with GitHub
- Mobile app version

---
Built with ❤️ using vanilla JavaScript
