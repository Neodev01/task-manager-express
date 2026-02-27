const API = "http://localhost:3000/tasks";

async function loadTasks() {
    const res = await fetch(API);
    const tasks = await res.json();
    const list = document.getElementById('taskList');
    list.innerHTML = '';

    tasks.forEach(tasks => {
        const li = document.createElement("li");
        li.className = tasks.completed ? "completed" : "";
        li.innerHTML = `
            <span onclick="toggleTask(${tasks.id})">${tasks.text}</span>
            <button onclick="deleteTask(${tasks.id})"></button>
        `;
        list.appendChild(li);
    });
}

async function addTask() {
    const input = document.getElementById("taskInput");
    if (!input.value) return;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input.value })
    });

    input.value = '';
    loadTasks();
}

async function toggleTask(id) {
    await fetch(`${API}/${id}`, { method: "PUT" });
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadTasks();
}