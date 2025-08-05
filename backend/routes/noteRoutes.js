const express = require('express');
const router = express.Router();
const NoteController = require('../controllers/noteController');

router.get('/', NoteController.getAllNotes);
router.post('/', NoteController.createNote);
router.patch('/:id', NoteController.toggleNote);
router.delete('/:id', NoteController.deleteNote);

module.exports = router;
