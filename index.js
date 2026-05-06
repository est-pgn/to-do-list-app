document.addEventListener('DOMContentLoaded', loadTasks);

document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task');
        return;
    }
    createTask(taskText, false);
    taskInput.value = '';
    saveTasks();
}

function createTask(text, isCompleted) {
    const taskList = document.getElementById('taskList');
    const listItem = document.createElement('li');

    const taskSpan = document.createElement('span');
    taskSpan.textContent = text;
    taskSpan.className = 'task-text';
    if (isCompleted) taskSpan.classList.add('completed');

    const completeButton = document.createElement('button');
    completeButton.innerHTML = '✔';
    completeButton.className = 'complete-btn';
    completeButton.onclick = () => {
        taskSpan.classList.toggle('completed');
        updateTaskCounter();
        saveTasks();
    };

    const editButton = document.createElement('button');
    editButton.innerHTML = '✎';
    editButton.className = 'edit-btn';
    editButton.onclick = () => {
        const newText = prompt('Edit your task:', taskSpan.textContent);
        if (newText !== null && newText.trim() !== '') {
            taskSpan.textContent = newText.trim();
            saveTasks();
        }
    };

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        listItem.remove();
        updateTaskCounter();
        saveTasks();
    };

    listItem.appendChild(completeButton);
    listItem.appendChild(taskSpan); 
    listItem.appendChild(editButton);
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);
    
    updateTaskCounter();
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => createTask(task.text, task.completed));
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        tasks.push({
            text: li.querySelector('.task-text').textContent,
            completed: li.querySelector('.task-text').classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskCounter() {
    const tasks = document.querySelectorAll('#taskList li');
    const completedTasks = document.querySelectorAll('.task-text.completed'); 
    const counterElement = document.getElementById('taskCounter');
    if (counterElement) {
        counterElement.textContent = `${tasks.length} task(s), ${completedTasks.length} completed`; // Corectat $()
    }
}

function clearCompletedTasks() {
    const completedSpans = document.querySelectorAll('.completed');
    completedSpans.forEach(span => {
        span.parentElement.remove(); 
    });
    updateTaskCounter();
    saveTasks();
}
