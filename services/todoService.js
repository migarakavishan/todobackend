const Todo = require('../models/todoModel');

const createTodo = async (userId, title) => {
    return await Todo.create({ userId, title });
};

const getTodos = async (userId) => {
    return await Todo.findAll({ where: { userId } });
};

const updateTodo = async (id, userId, title, completed) => {
    const todo = await Todo.findOne({ where: { id, userId } });
    if (!todo) throw new Error('Todo not found');
    todo.title = title ?? todo.title;
    todo.completed = completed ?? todo.completed;
    await todo.save();
    return todo;
};

const deleteTodo = async (id, userId) => {
    const todo = await Todo.findOne({ where: { id, userId } });
    if (!todo) throw new Error('Todo not found');
    await todo.destroy();
    return true;
};

const markTodoCompleted = async (id, userId, completed) => {
    const todo = await Todo.findOne({ where: { id, userId } });
    if (!todo) throw new Error('Todo not found');
    todo.completed = completed;
    await todo.save();
    return todo;
};

const getCompletedTodos = async (userId) => {
    return await Todo.findAll({ where: { userId, completed: true } });
};

const getIncompletedTodos = async (userId) => {
    return await Todo.findAll({ where: { userId, completed: false } });
};



module.exports = { createTodo, getTodos, updateTodo, deleteTodo, markTodoCompleted, getCompletedTodos, 
    getIncompletedTodos  };
