const db = require('../config/db');

const Task = {
    getAll: () => db.query('SELECT * FROM tasks'),  
    create: (title) => db.query('INSERT INTO tasks (title) VALUES (?)', [title]),
    toggle: (id) => db.query('UPDATE tasks SET completed = NOT completed WHERE id = ?', [id]),
    delete: (id) => db.query('DELETE FROM tasks WHERE id = ?', [id]),
};

module.exports = Task;