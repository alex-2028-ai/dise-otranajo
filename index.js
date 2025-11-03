const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json()); // Middleware para leer JSON desde Postman

const port = 3000;

// Conexión al servidor MySQL
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // agrega tu contraseña si tu MySQL la tiene
  database: 'test',
});

// --- RUTA PARA REGISTRO ---
app.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validación básica
    if (!email || !password) {
      return res.status(400).send('Missing email or password');
    }

    // Inserta usuario
    const [rows] = await pool
      .promise()
      .query('INSERT INTO `usuarios` (email, password) VALUES (?, ?)', [email, password]);

    if (rows.affectedRows > 0) {
      res.send('Registration Successful');
    } else {
      res.status(500).send('Registration Failed');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// --- RUTA PARA LOGIN ---
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validación básica
    if (!email || !password) {
      return res.status(400).send('Missing email or password');
    }

    const [rows] = await pool
      .promise()
      .query('SELECT `id`, `email`, `password` FROM `usuarios` WHERE email = ? AND password = ?', [
        email,
        password,
      ]);

    if (rows.length > 0) {
      res.send('Login Successful');
    } else {
      res.send('Invalid Credentials');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
