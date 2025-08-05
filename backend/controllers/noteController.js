const db = require('../config/db');
const Note = require('../models/Note');

exports.getAllNotes = async (req, res) => {
    const [rows] = await db.query('SELECT * FROM notes');
    res.json(rows);
}

exports.createNote = async (req, res) => {
    const { content } = req.body;
    const [result] = await db.query('INSERT INTO notes (content) VALUES (?)', [content]);
    res.status(201).json({ id: result.insertId, content, completed: false });
}

exports.toggleNote = async (req, res) => {
    const { id } = req.params;
    await db.query('UPDATE notes SET completed = NOT completed WHERE id = ?', [id]);
    const [rows] = await db.query('SELECT * FROM notes WHERE id = ?', [id]);
    res.json(rows[0]);
}

exports.deleteNote = async (req, res) => {
    const { id } = req.params;
    await db.query('DELETE FROM notes WHERE id = ?', [id]);
    res.status(204).send();
}