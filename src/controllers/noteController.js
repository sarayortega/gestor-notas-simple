const Note = require('../models/Note');

// GET - Obtener todas las notas
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ fecha: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST - Crear una nueva nota
const createNote = async (req, res) => {
  const { titulo, contenido } = req.body;

  if (!titulo || !contenido) {
    return res.status(400).json({ message: 'Título y contenido son obligatorios' });
  }

  try {
    const newNote = new Note({
      titulo,
      contenido
    });

    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getNotes,
  createNote
};