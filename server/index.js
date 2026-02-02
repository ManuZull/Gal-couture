const express = require('express');
const cors = require('cors');
const app = express();

// Permitir peticiones desde el frontend en localhost:3001
app.use(cors({ origin: 'http://localhost:3001' }));

app.use(express.json());

// Importar rutas
const itemsRoutes = require('./routes/itemsRoutes');
app.use('/api/items', itemsRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});