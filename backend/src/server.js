require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');
// El CORS se maneja en app.js


// Conectar a MongoDB
connectDatabase();

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`🌍 Entorno: ${process.env.NODE_ENV}`);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (err) => {
  console.error('❌ UNHANDLED REJECTION! Apagando servidor...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

process.on('SIGTERM', () => {
  console.log('👋 SIGTERM RECEIVED. Apagando gracefully...');
  server.close(() => {
    console.log('💥 Proceso terminado!');
  });
});

module.exports = server;