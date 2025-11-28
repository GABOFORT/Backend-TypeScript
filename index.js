const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta raíz de prueba
app.get('/', (req, res) => {
  res.send('¡Backend funcionando!');
});

// Ruta de ejemplo para frutas
app.get('/frutas', (req, res) => {
  res.json([
    { id: 1, nombre: 'Manzana', precio: 1.2 },
    { id: 2, nombre: 'Banana', precio: 0.8 },
    { id: 3, nombre: 'Naranja', precio: 1.0 }
  ]);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
