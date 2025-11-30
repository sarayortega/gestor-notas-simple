const express = require('express');
const router = express.Router();
const { getNotes, createNote } = require('../controllers/noteController');

// GET /api/notes -> todas las notas
router.get('/', getNotes);

// POST /api/notes -> crear nota
router.post('/', createNote);

module.exports = router;