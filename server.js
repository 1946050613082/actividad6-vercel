const express = require('express');
const helmet = require('helmet');
const app = express();

// Middleware de seguridad
app.use(helmet());

// Carpeta pública
app.use(express.static('public'));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Iniciar servidor
app.listen(3000, '0.0.0.0', () => {
  console.log('🌐 Servidor básico de Sergio Alejandro Celeita Angarita corriendo en http://localhost:3000');
});
