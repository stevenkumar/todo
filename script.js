// Select DOM elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render all tasks
function renderTasks() {
  todoList.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task;
    li.dataset.id = tasks.indexOf(task);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => {
      tasks.splice(li.dataset.id, 1);
      saveAndRender();
    };

    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// Save to localStorage and re-render
function saveAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

// Add new task
todoForm.addEventListener('submit', e => {
  e.preventDefault();
  const task = todoInput.value.trim();
  if (task === '') {
    alert('Please enter a valid task!');
    return;
  }
  tasks.push(task);
  todoInput.value = '';
  saveAndRender();
});

// Initial render
renderTasks();