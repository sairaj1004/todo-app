const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const FILE = "todos.json";

function getTodos() {
    const data = fs.readFileSync(FILE, "utf8");
    return JSON.parse(data);
}

function saveTodos(todos) {
    fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));
}

// Get All Todos
app.get("/todos", (req, res) => {
    res.json(getTodos());
});

// Get Single Todo
app.get("/todos/:id", (req, res) => {

    const todos = getTodos();

    const todo = todos.find(
        item => item.id == req.params.id
    );

    res.json(todo);
});

// Create Todo
app.post("/todos", (req, res) => {

    const todos = getTodos();

    const newTodo = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description,
        completed: false,
        createdAt: new Date()
    };

    todos.push(newTodo);

    saveTodos(todos);

    res.json(newTodo);
});

// Update Todo
app.put("/todos/:id", (req, res) => {

    let todos = getTodos();

    todos = todos.map(todo => {

        if (todo.id == req.params.id) {
            return {
                ...todo,
                title: req.body.title,
                description: req.body.description,
                completed: req.body.completed
            };
        }

        return todo;
    });

    saveTodos(todos);

    res.json({
        message: "Todo Updated"
    });
});

// Delete Todo
app.delete("/todos/:id", (req, res) => {

    let todos = getTodos();

    todos = todos.filter(
        todo => todo.id != req.params.id
    );

    saveTodos(todos);

    res.json({
        message: "Todo Deleted"
    });
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});