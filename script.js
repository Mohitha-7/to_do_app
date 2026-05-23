// Load tasks from localStorage on startup
document.addEventListener('DOMContentLoaded', getTasks);

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
    if (taskInput.value === '') return;

    const taskText = taskInput.value;
    createTaskElement(taskText);
    
    saveLocalTask(taskText);
    taskInput.value = '';
}

function createTaskElement(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div class="actions">
            <button class="edit-btn" onclick="editTask(this)">Edit</button>
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        </div>
    `;
    taskList.appendChild(li);
}

function deleteTask(btn) {
    const li = btn.parentElement.parentElement;
    removeLocalTask(li.querySelector('.task-text').innerText);
    li.remove();
}

function editTask(btn) {
    const li = btn.parentElement.parentElement;
    const span = li.querySelector('.task-text');
    const oldText = span.innerText;
    
    const newText = prompt("Edit your task:", oldText);
    
    if (newText !== null && newText.trim() !== "") {
        span.innerText = newText;
        updateLocalTask(oldText, newText);
    }
}

// --- Local Storage Functions (The "Database" part) ---

function saveLocalTask(task) {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.forEach(task => createTaskElement(task));
}

function removeLocalTask(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateLocalTask(oldText, newText) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    const index = tasks.indexOf(oldText);
    tasks[index] = newText;
    localStorage.setItem('tasks', JSON.stringify(tasks));
}