// Select elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add new task
addBtn.onclick = () => {
    let text = taskInput.value.trim();
    if (text === "") return;

    let task = { text, completed: false };
    tasks.push(task);

    saveTasks();
    renderTasks();
    taskInput.value = "";
};

// Render all tasks
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <div>
                <input type="checkbox" ${task.completed ? "checked" : ""} />
                <span>${task.text}</span>
            </div>
            <button class="deleteBtn">Delete</button>
        `;

        // Toggle complete
        li.querySelector("input").onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        // Delete task
        li.querySelector(".deleteBtn").onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        taskList.appendChild(li);
    });
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
