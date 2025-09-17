const { db } = require('../config/database');

const getAllUsers = async () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM users', (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

const getUserById = async (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

const createUser = async (userData) => {
  const { name, email } = userData;
  
  return new Promise((resolve, reject) => {
    const stmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)');
    
    stmt.run([name, email], function(err) {
      if (err) {
        reject(err);
      } else {
        // Buscar o usuário criado
        db.get('SELECT * FROM users WHERE id = ?', [this.lastID], (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row);
          }
        });
      }
    });
    
    stmt.finalize();
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser
};
