const app = require('./src/app');
const { initDatabase } = require('./src/config/database');
require('dotenv').config();

const PORTA = process.env.PORTA

// Inicializar banco de dados
initDatabase().then(() => {
  app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
  });
}).catch(err => {
  console.error('Erro ao inicializar banco de dados:', err);
  process.exit(1);
});