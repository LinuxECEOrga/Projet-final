const taskInput = document.getElementById("task-input");
const taskDeadlineInput = document.getElementById("task-deadline");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counters
function updateCounters() {
    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;
    completedTasks.textContent = completed;
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        // Completed task style
        if (task.completed) {
            li.classList.add("completed");
        }

        const taskContent = document.createElement("div");
        taskContent.className = "task-content";

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        // Mark task as completed
        taskText.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        });

        taskContent.appendChild(taskText);

        // Display deadline
        if (task.deadline) {
            const deadline = document.createElement("small");
            deadline.textContent = "Deadline: " + task.deadline;
            deadline.className = "deadline";
            taskContent.appendChild(deadline);
        }

        // Edit button
const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.className = "edit-btn";

editBtn.addEventListener("click", () => {
    const newText = prompt("Edit your task:", task.text);

    if (newText === null || newText.trim() === "") {
        return;
    }

    const newDeadline = prompt(
        "Edit deadline (YYYY-MM-DD):",
        task.deadline || ""
    );

    if (newDeadline === null) {
        return;
    }

    task.text = newText.trim();
    task.deadline = newDeadline.trim();

    saveTasks();
    displayTasks();
});
        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            displayTasks();
        });

       li.appendChild(taskContent);
li.appendChild(editBtn);
li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    updateCounters();
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();
    const deadline = taskDeadlineInput.value;

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        deadline: deadline,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskDeadlineInput.value = "";
}

// Add button event
addTaskBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Filter buttons
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});

// Display saved tasks
displayTasks();