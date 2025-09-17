const app = require('./src/app');
const { initDatabase } = require('./src/config/database');
require('dotenv').config();

const PORT = process.env.PORT

if (!PORT) throw new Error()

// Inicializar banco de dados
initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}).catch(err => {
  console.error('Erro ao inicializar banco de dados:', err);
  process.exit(1);
});