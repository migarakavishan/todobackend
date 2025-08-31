const todoService = require('../services/todoService');

const createTodo = async (req, res) => {
    try {
        const todo = await todoService.createTodo(req.user.id, req.body.title);
        res.json(todo);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const getTodos = async (req, res) => {
    try {
        const todos = await todoService.getTodos(req.user.id);
        res.json(todos);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const updateTodo = async (req, res) => {
    try {
        const todo = await todoService.updateTodo(req.params.id, req.user.id, req.body.title, req.body.completed);
        res.json(todo);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
        await todoService.deleteTodo(req.params.id, req.user.id);
        res.json({ message: 'Todo deleted' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const markTodoCompleted = async (req, res) => {
    try {
        const todo = await todoService.markTodoCompleted(
            req.params.id,
            req.user.id,
            req.body.completed
        );
        res.json(todo);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const getCompletedTodos = async (req, res) => {
    try {
        const todos = await todoService.getCompletedTodos(req.user.id);
        res.json(todos);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

const getIncompletedTodos = async (req, res) => {
    try {
        const todos = await todoService.getIncompletedTodos(req.user.id);
        res.json(todos);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = { createTodo, getTodos, updateTodo, deleteTodo, markTodoCompleted, getCompletedTodos, getIncompletedTodos  };
