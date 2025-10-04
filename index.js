var form = document.querySelector('form');
var taskInput = document.getElementById('taskInput');
var categorySelect = document.getElementById('category');
var personalTasksContainer = document.getElementById('personalTasks');
var workTasksContainer = document.getElementById('workTasks');
var homeTasksContainer = document.getElementById('homeTasks');
var otherTasksContainer = document.getElementById('otherTasks');
// Load tasks from localStorage
var tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
// Render all tasks on page load
tasks.forEach(function (task) { return renderTask(task); });
form.addEventListener('submit', function (e) {
    e.preventDefault();
    var taskText = taskInput.value.trim();
    var category = categorySelect.value;
    if (taskText && category) {
        var newTask = { text: taskText, category: category };
        tasks.push(newTask);
        renderTask(newTask);
        localStorage.setItem('tasks', JSON.stringify(tasks)); // Save after adding
        taskInput.value = '';
    }
});
function renderTask(task) {
    var taskElement = document.createElement('div');
    taskElement.className = "bg-white/10 backdrop-blur-md p-3 rounded-xl text-white flex justify-between items-center shadow-md hover:shadow-purple-500/50 transition-all duration-200";
    var taskText = document.createElement('span');
    taskText.textContent = task.text;
    var deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✕';
    deleteBtn.className = "ml-2 text-red-400 font-bold hover:text-red-600 transition-colors";
    deleteBtn.addEventListener('click', function () {
        taskElement.remove();
        tasks = tasks.filter(function (t) { return t !== task; });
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
