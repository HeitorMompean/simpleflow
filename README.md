# SimpleFlow - Minimalist Productivity Dashboard

SimpleFlow is a clean, minimalist productivity dashboard that combines task management, notes, and calendar in one simple interface. Built for people who are overwhelmed by complex productivity tools.

## Features

- **Task Management**: Add, complete, and delete tasks with a clean interface
- **Notes with Markdown**: Write notes with Markdown support for formatting
- **Calendar View**: Monthly calendar with event indicators
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Local Storage**: All data is saved in your browser
- **Export/Import**: Backup and restore your data
- **Responsive Design**: Works on desktop and mobile devices

## Live Demo

Visit the live demo: [https://yourusername.github.io/simpleflow](https://yourusername.github.io/simpleflow)

## Installation

### Option 1: Use the Live Demo
Simply visit the GitHub Pages link above to start using SimpleFlow immediately.

### Option 2: Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/simpleflow.git
   cd simpleflow
   ```

2. Open `index.html` in your browser:
   ```bash
   # Using Python's built-in server
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`

3. Or simply double-click `index.html` to open it in your browser.

## Usage

### Tasks
1. Click "Add Task" or type in the task input field
2. Click the checkbox to mark tasks as complete
3. Use the filter buttons to view All, Pending, or Completed tasks
4. Hover over tasks to see the delete button

### Notes
1. Click "Add Note" or type in the notes textarea
2. Use Markdown for formatting:
   - `# Heading 1`
   - `## Heading 2`
   - `**bold text**`
   - `*italic text*`
   - `- list items`

### Calendar
1. Use the arrow buttons to navigate between months
2. Days with events show a colored dot
3. Today's date is highlighted in blue
4. View today's events in the sidebar

### Data Management
- **Export**: Click the Export button to download all your data as JSON
- **Import**: Click Import in the footer to restore from a backup
- **Clear Data**: Click "Clear All Data" in the footer to start fresh

## Browser Support

SimpleFlow works on all modern browsers:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Development

### Project Structure
```
simpleflow/
├── index.html          # Main HTML file
├── style.css          # CSS styles
├── script.js          # JavaScript application
├── README.md          # This file
└── .nojekyll          # GitHub Pages config
```

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, CSS Variables for theming
- **JavaScript (ES6+)**: Local Storage, DOM manipulation
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

### Building from Source
No build process required! SimpleFlow is pure HTML/CSS/JS.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by people frustrated with complex productivity tools
- Built with simplicity and user experience in mind
- Thanks to all contributors and users

## Support

For issues, questions, or suggestions:
1. Open an issue on GitHub
2. Check the Help section in the app
3. Email: yourusername@example.com

---

Made with ❤️ for productive people everywhere.