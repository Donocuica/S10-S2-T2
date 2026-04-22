const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Conectar a la base de datos
const db = new sqlite3.Database('./inventario.db', (err) => {
  if (err) {
    console.error('Error al conectar:', err.message);
  } else {
    console.log('Conectado a SQLite');
  }
});

// Crear tabla productos
db.run(`CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER NOT NULL
)`);

// ==================== CRUD ====================

// CREATE
app.post('/productos', (req, res) => {
  const { nombre, precio, stock } = req.body;

  if (!nombre || !precio || !stock) {
    return res.status(400).send('Faltan datos');
  }

  db.run(
    'INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)',
    [nombre, precio, stock],
    function (err) {
      if (err) return res.status(500).send(err.message);

      res.json({
        mensaje: 'Producto creado',
        id: this.lastID
      });
    }
  );
});

//  READ (todos)
app.get('/productos', (req, res) => {
  db.all('SELECT * FROM productos', [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

//  READ (por ID)
app.get('/productos/:id', (req, res) => {
  db.get(
    'SELECT * FROM productos WHERE id=?',
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).send(err.message);
      res.json(row);
    }
  );
});

//  UPDATE
app.put('/productos/:id', (req, res) => {
  const { nombre, precio, stock } = req.body;

  db.run(
    'UPDATE productos SET nombre=?, precio=?, stock=? WHERE id=?',
    [nombre, precio, stock, req.params.id],
    function (err) {
      if (err) return res.status(500).send(err.message);

      res.json({
        mensaje: 'Producto actualizado',
        cambios: this.changes
      });
    }
  );
});

//  DELETE
app.delete('/productos/:id', (req, res) => {
  db.run(
    'DELETE FROM productos WHERE id=?',
    [req.params.id],
    function (err) {
      if (err) return res.status(500).send(err.message);

      res.json({
        mensaje: 'Producto eliminado',
        cambios: this.changes
      });
    }
  );
});

// ==================== SERVIDOR ====================
app.listen(PORT, () => {
  console.log("🔥 BACKEND REAL EJECUTÁNDOSE");
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});