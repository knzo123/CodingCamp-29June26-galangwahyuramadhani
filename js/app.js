// ========== APP STATE ==========
const state = {
    timerInterval: null,
    timerSeconds: 1500, // 25 minutes default
    isTimerRunning: false,
    todos: [],
    links: [],
    userName: '',
    currentFilter: 'all',
    isDarkMode: false,
};

// ========== LOCALSTORAGE HELPERS ==========
const Storage = {
    save: (key, data) => localStorage.setItem(key, JSON.stringify(data)),
    load: (key, defaultValue = null) => {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    },
    remove: (key) => localStorage.removeItem(key),
};

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    loadAppState();
    setupEventListeners();
    updateDateTime();
    updateGreeting();
    renderTodos();
    renderLinks();
    setInterval(updateDateTime, 1000);
});

// ========== LOAD APP STATE ==========
function loadAppState() {
    // Load todos
    state.todos = Storage.load('todos', []);

    // Load links
    state.links = Storage.load('links', []);

    // Load user name (default: Galang Wahyu Ramadhani)
    state.userName = Storage.load('userName', 'Galang Wahyu Ramadhani');
    if (state.userName) {
        document.getElementById('userName').value = state.userName;
    }

    // Load theme preference
    state.isDarkMode = Storage.load('isDarkMode', false);
    if (state.isDarkMode) {
        document.body.classList.add('dark-mode');
        updateThemeButton();
    }

    // Load timer settings
    const savedTimerMinutes = Storage.load('timerMinutes', 25);
    state.timerSeconds = savedTimerMinutes * 60;
    document.getElementById('timerMinutes').value = savedTimerMinutes;
    updateTimerDisplay();
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Name Input
    document.getElementById('saveName').addEventListener('click', saveName);
    document.getElementById('userName').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveName();
    });

    // Timer Controls
    document.getElementById('startTimer').addEventListener('click', startTimer);
    document.getElementById('stopTimer').addEventListener('click', stopTimer);
    document.getElementById('resetTimer').addEventListener('click', resetTimer);
    document.getElementById('applyTimer').addEventListener('click', applyTimerMinutes);
    document.getElementById('timerMinutes').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') applyTimerMinutes();
    });

    // Todo Controls
    document.getElementById('addTodo').addEventListener('click', addTodo);
    document.getElementById('todoInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            state.currentFilter = e.target.dataset.filter;
            renderTodos();
        });
    });

    // Link Controls
    document.getElementById('addLink').addEventListener('click', addLink);
    document.getElementById('linkUrl').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addLink();
    });
}

// ========== THEME TOGGLE (Challenge 1: Light/Dark Mode) ==========
function toggleTheme() {
    state.isDarkMode = !state.isDarkMode;
    document.body.classList.toggle('dark-mode');
    updateThemeButton();
    Storage.save('isDarkMode', state.isDarkMode);
}

function updateThemeButton() {
    const btn = document.getElementById('themeToggle');
    btn.textContent = state.isDarkMode ? '☀️' : '🌙';
}

// ========== GREETING SECTION (Challenge 2: Custom Name) ==========
function updateGreeting() {
    const hour = new Date().getHours();
    let greetingText = 'Hello';

    if (hour >= 5 && hour < 12) {
        greetingText = 'Good Morning';
    } else if (hour >= 12 && hour < 17) {
        greetingText = 'Good Afternoon';
    } else if (hour >= 17 && hour < 21) {
        greetingText = 'Good Evening';
    } else {
        greetingText = 'Good Night';
    }

    document.getElementById('greetingText').textContent = greetingText + ',';
    
    const displayName = state.userName || 'Galang Wahyu Ramadhani';
    document.getElementById('greeting').textContent = displayName;
}

function saveName() {
    const input = document.getElementById('userName');
    state.userName = input.value.trim();

    if (state.userName.length === 0) {
        alert('Please enter your name');
        return;
    }

    if (state.userName.length > 50) {
        alert('Name is too long (maximum 50 characters)');
        return;
    }

    Storage.save('userName', state.userName);
    updateGreeting();
    input.blur();
    alert('Name updated successfully!');
}

function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    };
    document.getElementById('datetime').textContent = now.toLocaleDateString('en-US', options);
    updateGreeting();
}

// ========== TIMER SECTION (Challenge 3: Custom Pomodoro Time) ==========
function startTimer() {
    if (state.isTimerRunning) return;

    state.isTimerRunning = true;
    const startBtn = document.getElementById('startTimer');
    startBtn.disabled = true;
    startBtn.querySelector('i').className = 'fas fa-pause';
    startBtn.querySelector('#startBtnText').textContent = 'Pause';

    state.timerInterval = setInterval(() => {
        if (state.timerSeconds > 0) {
            state.timerSeconds--;
            updateTimerDisplay();
        } else {
            stopTimer();
            alert('Time is up! Take a break.');
        }
    }, 1000);
}

function stopTimer() {
    state.isTimerRunning = false;
    clearInterval(state.timerInterval);
    const startBtn = document.getElementById('startTimer');
    startBtn.disabled = false;
    startBtn.querySelector('i').className = 'fas fa-play';
    startBtn.querySelector('#startBtnText').textContent = 'Start';
}

function resetTimer() {
    stopTimer();
    const minutes = parseInt(document.getElementById('timerMinutes').value) || 25;
    state.timerSeconds = minutes * 60;
    updateTimerDisplay();
}

function applyTimerMinutes() {
    const input = document.getElementById('timerMinutes');
    let minutes = parseInt(input.value);

    if (isNaN(minutes) || minutes < 1 || minutes > 60) {
        alert('Please enter a number between 1 and 60');
        input.value = Math.max(1, Math.min(60, minutes || 25));
        return;
    }

    stopTimer();
    state.timerSeconds = minutes * 60;
    Storage.save('timerMinutes', minutes);
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = Math.floor(state.timerSeconds / 60);
    const seconds = state.timerSeconds % 60;
    document.getElementById('timerDisplay').textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// ========== TODO SECTION ==========
function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();

    if (!text) {
        alert('Please enter a task');
        return;
    }

    // Challenge: Prevent duplicate tasks
    const isDuplicate = state.todos.some(
        (todo) => todo.text.toLowerCase() === text.toLowerCase()
    );
    if (isDuplicate) {
        alert('This task already exists!');
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        createdAt: new Date().toISOString(),
    };

    state.todos.push(todo);
    Storage.save('todos', state.todos);
    input.value = '';
    input.focus();
    renderTodos();
}

function deleteTodo(id) {
    state.todos = state.todos.filter((todo) => todo.id !== id);
    Storage.save('todos', state.todos);
    renderTodos();
}

function toggleTodoComplete(id) {
    const todo = state.todos.find((t) => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        Storage.save('todos', state.todos);
        renderTodos();
    }
}

function editTodo(id) {
    const todo = state.todos.find((t) => t.id === id);
    if (!todo) return;

    const newText = prompt('Edit task:', todo.text);
    if (newText === null) return;

    const trimmedText = newText.trim();
    if (!trimmedText) {
        alert('Task cannot be empty');
        return;
    }

    // Check for duplicate (excluding current task)
    const isDuplicate = state.todos.some(
        (t) => t.id !== id && t.text.toLowerCase() === trimmedText.toLowerCase()
    );
    if (isDuplicate) {
        alert('This task already exists!');
        return;
    }

    todo.text = trimmedText;
    Storage.save('todos', state.todos);
    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todoList');
    const emptyMessage = document.getElementById('emptyMessage');
    todoList.innerHTML = '';

    // Filter todos based on current filter
    let filteredTodos = state.todos;
    if (state.currentFilter === 'active') {
        filteredTodos = state.todos.filter((t) => !t.completed);
    } else if (state.currentFilter === 'completed') {
        filteredTodos = state.todos.filter((t) => t.completed);
    }

    // Challenge: Sort tasks (by completion status and creation date)
    filteredTodos.sort((a, b) => {
        if (a.completed !== b.completed) {
            return a.completed ? 1 : -1;
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
    });

    if (filteredTodos.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }

    emptyMessage.style.display = 'none';

    filteredTodos.forEach((todo) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="todo-item-content">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="toggleTodoComplete(${todo.id})"
                >
                <span class="todo-text">${escapeHtml(todo.text)}</span>
            </div>
            <div class="todo-actions">
                <button class="todo-btn todo-edit" onclick="editTodo(${todo.id})" title="Edit task">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="todo-btn todo-delete" onclick="deleteTodo(${todo.id})" title="Delete task">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// ========== QUICK LINKS SECTION ==========
function addLink() {
    const titleInput = document.getElementById('linkTitle');
    const urlInput = document.getElementById('linkUrl');
    const title = titleInput.value.trim();
    const url = urlInput.value.trim();

    if (!title || !url) {
        alert('Please enter both title and URL');
        return;
    }

    // Validate URL format
    try {
        new URL(url);
    } catch {
        alert('Please enter a valid URL');
        return;
    }

    const link = {
        id: Date.now(),
        title: title,
        url: url,
    };

    state.links.push(link);
    Storage.save('links', state.links);
    titleInput.value = '';
    urlInput.value = '';
    titleInput.focus();
    renderLinks();
}

function deleteLink(id) {
    state.links = state.links.filter((link) => link.id !== id);
    Storage.save('links', state.links);
    renderLinks();
}

function renderLinks() {
    const linksList = document.getElementById('linksList');
    linksList.innerHTML = '';

    state.links.forEach((link) => {
        const div = document.createElement('div');
        div.className = 'link-item';
        
        // Get domain dari URL untuk favicon
        let domain = '';
        try {
            const url = new URL(link.url);
            domain = url.hostname;
        } catch {
            domain = 'link';
        }
        
        const faviconUrl = `https://www.google.com/s2/favicons?sz=32&domain=${domain}`;
        
        div.innerHTML = `
            <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="link-content">
                <img src="${faviconUrl}" alt="favicon" class="link-icon" onerror="this.style.display='none'">
                <span class="link-title">${escapeHtml(link.title)}</span>
            </a>
            <button class="link-delete" onclick="deleteLink(${link.id})" title="Delete link">
                <i class="fas fa-trash"></i>
            </button>
        `;
        linksList.appendChild(div);
    });
}

// ========== UTILITY FUNCTIONS ==========
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + N for new todo
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        document.getElementById('todoInput').focus();
    }

    // Ctrl/Cmd + T for theme toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        toggleTheme();
    }
});
