// SimpleFlow - Minimalist Productivity Dashboard
// Main Application Script

class SimpleFlow {
    constructor() {
        this.tasks = [];
        this.notes = [];
        this.events = [];
        this.currentFilter = 'all';
        this.currentDate = new Date();
        
        this.initializeApp();
        this.loadData();
        this.render();
    }

    initializeApp() {
        // Theme Toggle
        this.themeToggle = document.getElementById('themeToggle');
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Task Management
        this.taskInput = document.getElementById('taskInput');
        this.submitTaskBtn = document.getElementById('submitTaskBtn');
        this.tasksList = document.getElementById('tasksList');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        
        this.submitTaskBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });
        this.addTaskBtn.addEventListener('click', () => this.showTaskModal());

        // Task Filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderTasks();
            });
        });

        // Notes Management
        this.noteInput = document.getElementById('noteInput');
        this.submitNoteBtn = document.getElementById('submitNoteBtn');
        this.notesList = document.getElementById('notesList');
        this.addNoteBtn = document.getElementById('addNoteBtn');
        
        this.submitNoteBtn.addEventListener('click', () => this.addNote());
        this.addNoteBtn.addEventListener('click', () => this.showNoteModal());

        // Calendar
        this.currentMonthEl = document.getElementById('currentMonth');
        this.calendarGrid = document.getElementById('calendarGrid');
        this.prevMonthBtn = document.getElementById('prevMonth');
        this.nextMonthBtn = document.getElementById('nextMonth');
        this.todayEvents = document.getElementById('todayEvents');
        
        this.prevMonthBtn.addEventListener('click', () => this.changeMonth(-1));
        this.nextMonthBtn.addEventListener('click', () => this.changeMonth(1));

        // Modals
        this.taskModal = document.getElementById('taskModal');
        this.noteModal = document.getElementById('noteModal');
        this.helpModal = document.getElementById('helpModal');
        
        // Modal buttons
        document.getElementById('saveTaskBtn').addEventListener('click', () => this.saveTaskFromModal());
        document.getElementById('cancelTaskBtn').addEventListener('click', () => this.hideModal(this.taskModal));
        document.getElementById('saveNoteBtn').addEventListener('click', () => this.saveNoteFromModal());
        document.getElementById('cancelNoteBtn').addEventListener('click', () => this.hideModal(this.noteModal));
        document.getElementById('closeHelpBtn').addEventListener('click', () => this.hideModal(this.helpModal));
        document.getElementById('helpBtn').addEventListener('click', () => this.showModal(this.helpModal));

        // Footer buttons
        document.getElementById('clearData').addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                this.clearAllData();
            }
        });

        document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
        document.getElementById('importData').addEventListener('click', (e) => {
            e.preventDefault();
            this.importData();
        });

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === this.taskModal) this.hideModal(this.taskModal);
            if (e.target === this.noteModal) this.hideModal(this.noteModal);
            if (e.target === this.helpModal) this.hideModal(this.helpModal);
        });

        // Initialize with sample data if empty
        setTimeout(() => {
            if (this.tasks.length === 0 && this.notes.length === 0) {
                this.initializeSampleData();
            }
        }, 1000);
    }

    // Theme Management
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('simpleflow-theme', newTheme);
        
        // Update icon
        const icon = this.themeToggle.querySelector('i');
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    // Task Management
    addTask(text = null) {
        const taskText = text || this.taskInput.value.trim();
        if (!taskText) return;

        const task = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString(),
            priority: 'medium'
        };

        this.tasks.unshift(task);
        this.taskInput.value = '';
        this.saveData();
        this.render();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveData();
            this.render();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveData();
        this.render();
    }

    // Notes Management
    addNote(content = null) {
        const noteContent = content || this.noteInput.value.trim();
        if (!noteContent) return;

        const note = {
            id: Date.now(),
            content: noteContent,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.notes.unshift(note);
        this.noteInput.value = '';
        this.saveData();
        this.render();
    }

    deleteNote(id) {
        this.notes = this.notes.filter(n => n.id !== id);
        this.saveData();
        this.render();
    }

    // Calendar Management
    changeMonth(delta) {
        this.currentDate.setMonth(this.currentDate.getMonth() + delta);
        this.renderCalendar();
    }

    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update month display
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        this.currentMonthEl.textContent = `${monthNames[month]} ${year}`;
        
        // Get first day of month and total days
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const totalDays = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        // Clear calendar
        this.calendarGrid.innerHTML = '';
        
        // Add empty cells for days before first day of month
        for (let i = 0; i < startingDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day empty';
            this.calendarGrid.appendChild(emptyCell);
        }
        
        // Add days of the month
        const today = new Date();
        for (let day = 1; day <= totalDays; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day';
            dayCell.textContent = day;
            
            // Check if today
            if (year === today.getFullYear() && month === today.getMonth() && day === today.getDate()) {
                dayCell.classList.add('today');
            }
            
            // Check if has events (simplified - would check events array in real app)
            if (Math.random() > 0.7) {
                dayCell.classList.add('has-event');
            }
            
            this.calendarGrid.appendChild(dayCell);
        }
        
        // Render today's events
        this.renderTodayEvents();
    }

    renderTodayEvents() {
        const today = new Date().toDateString();
        // In a real app, you would filter events by date
        const sampleEvents = [
            { time: '09:00', title: 'Team Meeting', color: 'primary' },
            { time: '14:00', title: 'Project Review', color: 'warning' },
            { time: '16:30', title: 'Client Call', color: 'success' }
        ];
        
        this.todayEvents.innerHTML = '';
        
        if (sampleEvents.length === 0) {
            this.todayEvents.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-calendar-day"></i>
                    <p>No events scheduled for today.</p>
                </div>
            `;
            return;
        }
        
        sampleEvents.forEach(event => {
            const eventEl = document.createElement('div');
            eventEl.className = 'event-item';
            eventEl.innerHTML = `
                <strong>${event.time}</strong> - ${event.title}
            `;
            this.todayEvents.appendChild(eventEl);
        });
    }

    // Rendering
    render() {
        this.renderTasks();
        this.renderNotes();
        this.renderCalendar();
        this.updateStats();
    }

    renderTasks() {
        let filteredTasks = this.tasks;
        
        if (this.currentFilter === 'pending') {
            filteredTasks = this.tasks.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filteredTasks = this.tasks.filter(t => t.completed);
        }
        
        if (filteredTasks.length === 0) {
            this.tasksList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-clipboard-list"></i>
                    <p>No ${this.currentFilter === 'all' ? '' : this.currentFilter} tasks yet.</p>
                </div>
            `;
            return;
        }
        
        this.tasksList.innerHTML = filteredTasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <div class="task-checkbox ${task.completed ? 'checked' : ''}" 
                     onclick="app.toggleTask(${task.id})">
                    ${task.completed ? '<i class="fas fa-check"></i>' : ''}
                </div>
                <div class="task-content ${task.completed ? 'completed' : ''}">
                    ${this.escapeHtml(task.text)}
                </div>
                <div class="task-actions">
                    <button class="task-action-btn" onclick="app.deleteTask(${task.id})" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    renderNotes() {
        if (this.notes.length === 0) {
            this.notesList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-edit"></i>
                    <p>No notes yet. Add your first note above!</p>
                </div>
            `;
            return;
        }
        
        this.notesList.innerHTML = this.notes.map(note => `
            <div class="note-item">
                <div class="note-content">
                    ${this.markdownToHtml(note.content)}
                </div>
                <div class="note-meta">
                    <span>${new Date(note.createdAt).toLocaleDateString()}</span>
                    <div class="note-actions">
                        <button class="task-action-btn" onclick="app.deleteNote(${note.id})" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    updateStats() {
        document.getElementById('totalTasks').textContent = this.tasks.length;
        document.getElementById('completedTasks').textContent = this.tasks.filter(t => t.completed).length;
        document.getElementById('totalNotes').textContent = this.notes.length;
        document.getElementById('upcomingEvents').textContent = '3'; // Sample data
    }

    // Modal Management
    showTaskModal() {
        document.getElementById('modalTaskInput').value = '';
        this.showModal(this.taskModal);
    }

    showNoteModal() {
        document.getElementById('modalNoteInput').value = '';
        this.showModal(this.noteModal);
    }

    showModal(modal) {
        modal.style.display = 'flex';
    }

    hideModal(modal) {
        modal.style.display = 'none';
    }

    saveTaskFromModal() {
        const taskText = document.getElementById('modalTaskInput').value.trim();
        if (taskText) {
            this.addTask(taskText);
            this.hideModal(this.taskModal);
        }
    }

    saveNoteFromModal() {
        const noteContent = document.getElementById('modalNoteInput').value.trim();
        if (noteContent) {
            this.addNote(noteContent);
            this.hideModal(this.noteModal);
        }
    }

    // Data Management
    saveData() {
        const data = {
            tasks: this.tasks,
            notes: this.notes,
            version: '1.0'
        };
        localStorage.setItem('simpleflow-data', JSON.stringify(data));
    }

    loadData() {
        const savedData = localStorage.getItem('simpleflow-data');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.tasks = data.tasks || [];
                this.notes = data.notes || [];
            } catch (e) {
                console.error('Error loading saved data:', e);
            }
        }
        
        // Load theme
        const savedTheme = localStorage.getItem('simpleflow-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        const icon = this.themeToggle.querySelector('i');
        icon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    clearAllData() {
        localStorage.removeItem('simpleflow-data');
        this.tasks = [];
        this.notes = [];
        this.render();
    }

    exportData() {
        const data = {
            tasks: this.tasks,
            notes: this.notes,
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `simpleflow-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('Data exported successfully!');
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.tasks && data.notes) {
                        this.tasks = data.tasks;
                        this.notes = data.notes;
                        this.saveData();
                        this.render();
                        alert('Data imported successfully!');
                    } else {
                        alert('Invalid data format.');
                    }
                } catch (error) {
                    alert('Error importing data: ' + error.message);
                }
            };
            reader.readAsText(file);
        };
        
        input.click();
    }

    // Helper Functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    markdownToHtml(text) {
        // Simple markdown parser
        return text
            .replace(/^### (.*$)/gm, '<h3>$1</h3>')
            .replace(/^## (.*$)/gm, '<h2>$1</h2>')
            .replace(/^# (.*$)/gm, '<h1>$1</h1>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/^- (.*$)/gm, '<li>$1</li>')
            .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
            .replace(/\n/g, '<br>');
    }

    // Sample Data
    initializeSampleData() {
        // Sample tasks
        const sampleTasks = [
            'Review project requirements',
            'Prepare meeting agenda',
            'Update documentation',
            'Fix responsive design issues',
            'Test new features'
        ];
        
        sampleTasks.forEach(task => this.addTask(task));
        
        // Sample notes
        const sampleNotes = [
            '# Project Ideas\n\n**SimpleFlow Features:**\n- Dark mode toggle\n- Export/import functionality\n- Calendar integration\n- Task prioritization\n\n## Next Steps\n1. Add drag-and-drop for tasks\n2. Implement calendar event creation\n3. Add task categories',
            '## Meeting Notes\n\n*Discussed new features:*\n- User authentication\n- Cloud sync\n- Mobile app version\n- Team collaboration\n\n*Action items:*\n- Research authentication providers\n- Estimate development timeline\n- Create wireframes'
        ];
        
        sampleNotes.forEach(note => this.addNote(note));
        
        // Mark first two tasks as completed
        if (this.tasks.length >= 2) {
            this.tasks[0].completed = true;
            this.tasks[1].completed = true;
            this.saveData();
            this.render();
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SimpleFlow();
});