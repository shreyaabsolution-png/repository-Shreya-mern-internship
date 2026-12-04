
// Empty array to store tasks
let tasks = [];

let currentFilter = "All";

// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// Add Task
taskForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const priority = document.getElementById("priority").value;

    if (title === "" || description === "") {
        alert("Please fill all fields!");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        completed: false
    };

    tasks.push(task);

    taskForm.reset();

    displayTasks();
});

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "Pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }
    else if (currentFilter === "Completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }
    else if (["High", "Medium", "Low"].includes(currentFilter)) {
        filteredTasks = tasks.filter(
            task => task.priority === currentFilter
        );
    }

    filteredTasks.map(function(task) {

        const card = document.createElement("div");

        card.className = "task-card";

        if (task.completed) {
            card.classList.add("completed");
        }

        card.innerHTML = `
            <h3>${escapeHTML(task.title)}</h3>

            <p>${escapeHTML(task.description)}</p>

            <p class="priority ${task.priority}">
                Priority: ${task.priority}
            </p>

            <p class="status">
                Status: ${task.completed ? "Completed" : "Pending"}
            </p>

            <button onclick="toggleTask(${task.id})">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button class="edit-btn"
                onclick="editTask(${task.id})">
                Edit
            </button>

            <button class="delete-btn"
                onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(card);

    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<p>No tasks found!</p>";
    }

    updateDashboard();
}

// Update Dashboard
function updateDashboard() {

    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;
}

// Mark Complete / Pending
function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (task) {
        task.completed = !task.completed;
    }

    displayTasks();
}

// Edit Task
function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (task) {

        const newTitle = prompt("Enter new title", task.title);

        if (newTitle === null) return;

        if (newTitle.trim() === "") {
            alert("Title cannot be empty!");
            return;
        }

        const newDescription = prompt(
            "Enter new description",
            task.description
        );

        if (newDescription === null) return;

        if (newDescription.trim() === "") {
            alert("Description cannot be empty!");
            return;
        }

        const newPriority = prompt(
            "Enter priority: High, Medium or Low",
            task.priority
        );

        if (newPriority === null) return;

        const validPriority = ["High", "Medium", "Low"];

        if (!validPriority.includes(newPriority.trim().toLowerCase()
            .replace(/^./, c => c.toUpperCase()))) {
            alert("Please enter High, Medium or Low!");
            return;
        }

        task.title = newTitle.trim();
        task.description = newDescription.trim();

        task.priority = newPriority.trim().toLowerCase()
            .replace(/^./, c => c.toUpperCase());

        displayTasks();
    }
}

// Delete Task
function deleteTask(id) {

    const confirmDelete = confirm("Are you sure you want to delete?");

    if (confirmDelete) {
        tasks = tasks.filter(task => task.id !== id);
        displayTasks();
    }
}

// Filter Buttons
document.querySelectorAll(".filters button").forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        document.querySelectorAll(".filters button")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        displayTasks();
    });

});

// Prevent HTML injection in task text
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Initial Display
displayTasks();