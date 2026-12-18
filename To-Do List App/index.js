
// Get HTML Elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const filterButtons = document.querySelectorAll(".filter-btn");

// Store Tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "completed") {
            return task.completed === true;
        }

        if (currentFilter === "pending") {
            return task.completed === false;
        }

        return true;

    });

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <li class="empty-message">
                No tasks found.
            </li>
        `;

    }

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.title}</span>

            <div class="task-actions">

                <button class="complete-btn" data-id="${task.id}">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn" data-id="${task.id}">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

    updateCounts();

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// Add New Task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    currentFilter = "all";
    updateActiveFilter();

    displayTasks();

});

// Complete and Delete Tasks

taskList.addEventListener("click", function(event) {

    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains("complete-btn")) {

        tasks = tasks.map(function(task) {

            if (task.id === id) {
                task.completed = !task.completed;
            }

            return task;

        });

        displayTasks();

    }

    if (event.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });

        displayTasks();

    }

});

// Update Task Counts

function updateCounts() {

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = pending;

}

// Filter Tasks

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        updateActiveFilter();

        displayTasks();

    });

});

// Update Active Filter Button

function updateActiveFilter() {

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === currentFilter) {
            button.classList.add("active");
        }

    });

}

// Load Saved Tasks

displayTasks();
