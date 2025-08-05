const db = require('../config/db');
const Task = require('../models/Task');

exports.getAllTasks = async(req, res) => {
    const [rows] = await db.query('SELECT * FROM tasks');
    res.json(rows);
}

exports.createTask = async(req, res) => {
    const {title} = req.body;
    const [result] = await db.query('INSERT INTO tasks (title) VALUES (?)', [title]);
    res.status(201).json({id: result.insertId, title, completed: false});
}

exports.toggleTask = async(req, res) => {
    const {id} = req.params;
    await db.query('UPDATE tasks SET completed = NOT completed WHERE id = ?', [id]);
    const [rows] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(rows[0]);
}

exports.deleteTask = async(req, res) => {
    const {id} = req.params;
    await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    res.status(204).send();
}