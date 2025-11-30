const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const noteRoutes = require('./src/routes/noteRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'src/public')));

// Rutas
app.use('/api/notes', noteRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public/index.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});