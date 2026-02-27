const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const FILE = 'tasks.json';

function readTasks() {
    const data = fs.readFileSync(FILE);
    return JSON.parse(data);
}

function writeTasks(tasks) {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

app.get('/tasks', (req, res) => {
    res.json(readTasks());
});

app.post('/tasks', (req, res) => {
    const tasks = readTasks();
    const newTask = {
        id: Date.now(),
        text: req.body.text,
        completed: false
    }
    tasks.push(newTask);
    writeTasks(tasks);
    res.json(newTask);
});

app.put('/tasks/:id', (req, res) => {
    const tasks = readTasks();
    const task = tasks.find(t => t.id == req.params.id);
    task.completed = !task.completed;
    writeTasks(tasks);
    res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
    let tasks = readTasks();
    tasks = tasks.filter(t => t.id != req.params.id);
    writeTasks(tasks);
    res.json({ message: "Deleted" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));