const db = require('../config/db');

const Note = {
    getAll: () => db.query('SELECT * FROM notes'),
    create: (content) => db.query('INSERT INTO notes (content) VALUES (?)', [content]),
    toggle: (id) => db.query('UPDATE notes SET completed = NOT completed WHERE id = ?', [id]),
    delete: (id) => db.query('DELETE FROM notes WHERE id = ?', [id]),
}

module.exports = Note;