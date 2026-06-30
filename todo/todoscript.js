let tasks = [];

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <div>
                <button onclick="editTask(${index})">Edit</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// CREATE
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Task cannot be empty");
        return;
    }

    tasks.push(task);
    taskInput.value = "";
    displayTasks();
}

// UPDATE
function editTask(index) {
    let newTask = prompt("Edit Task:", tasks[index]);

    if (newTask !== null && newTask.trim() !== "") {
        tasks[index] = newTask;
        displayTasks();
    }
}

// DELETE
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

// READ happens via displayTasks()
displayTasks();