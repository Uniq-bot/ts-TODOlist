interface Task {
  text: string;
  category: 'personal' | 'work' | 'home' | 'other';
}

const form = document.querySelector('form') as HTMLFormElement;
const taskInput = document.getElementById('taskInput') as HTMLInputElement;
const categorySelect = document.getElementById('category') as HTMLSelectElement;

const personalTasksContainer = document.getElementById('personalTasks') as HTMLDivElement;
const workTasksContainer = document.getElementById('workTasks') as HTMLDivElement;
const homeTasksContainer = document.getElementById('homeTasks') as HTMLDivElement;
const otherTasksContainer = document.getElementById('otherTasks') as HTMLDivElement;

// Load tasks from localStorage
let tasks: Task[] = JSON.parse(localStorage.getItem('tasks') || '[]');

// Render all tasks on page load
tasks.forEach(task => renderTask(task));

form.addEventListener('submit', (e: Event) => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  const category = categorySelect.value as Task['category'];

  if (taskText && category) {
    const newTask: Task = { text: taskText, category };
    tasks.push(newTask);
    renderTask(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks)); // Save after adding
    taskInput.value = '';
  }
});

function renderTask(task: Task) {
  const taskElement = document.createElement('div');
  taskElement.className = "bg-white/10 backdrop-blur-md p-3 rounded-xl text-white flex justify-between items-center shadow-md hover:shadow-purple-500/50 transition-all duration-200";

  const taskText = document.createElement('span');
  taskText.textContent = task.text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✕';
  deleteBtn.className = "ml-2 text-red-400 font-bold hover:text-red-600 transition-colors";
  deleteBtn.addEventListener('click', () => {
    taskElement.remove();
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem('tasks', JSON.stringify(tasks)); // Save after deleting
  });

  taskElement.appendChild(taskText);
  taskElement.appendChild(deleteBtn);

  switch (task.category) {
    case 'personal':
      personalTasksContainer.appendChild(taskElement);
      break;
    case 'work':
      workTasksContainer.appendChild(taskElement);
      break;
    case 'home':
      homeTasksContainer.appendChild(taskElement);
      break;
    case 'other':
      otherTasksContainer.appendChild(taskElement);
      break;
  }
}
