const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho para o arquivo do banco de dados
const dbPath = path.join(__dirname, '../../database.sqlite');

// Criar conexão com o banco
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar com o banco de dados:', err.message);
  } else {
    console.log('Conectado ao banco de dados SQLite');
  }
});

// Função para inicializar o banco de dados
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Criar tabela de usuários
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          deleted_at DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          reject(err);
          return;
        }
        console.log('Tabela users criada/verificada com sucesso');
        
        // Inserir usuário admin se não existir
        db.run(`
          INSERT OR IGNORE INTO users (name, email, password) 
          VALUES ('Admin', 'admin@teste.com', '123456')
        `, (err) => {
          if (err) {
            reject(err);
          } else {
            console.log('Usuário admin inserido/verificado com sucesso');
            resolve();
          }
        });
      });
    });
  });
};

module.exports = {
  db,
  initDatabase
};
