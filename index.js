const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());

// PostgreSQL connection
const pool = new Pool({
  user: 'postgres',        // your postgres username
  host: 'localhost',
  database: 'hirepro_db',
  password: 'yourpassword', // your postgres password
  port: 5432
});

// Routes

// Get all clients
app.get('/clients', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM clients');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get client by id
app.get('/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM clients WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Client not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new client
app.post('/clients', async (req, res) => {
  try {
    const { clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson } = req.body;
    const result = await pool.query(
      `INSERT INTO clients 
        (clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update client
app.put('/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson } = req.body;
    const result = await pool.query(
      `UPDATE clients 
       SET clientName = $1, clientEmail = $2, clientLocation = $3, clientPhone = $4, industry = $5, contactPerson = $6
       WHERE id = $7 RETURNING *`,
      [clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Client not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete client
app.delete('/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM clients WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Client not found' });
    res.json({ message: 'Client deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(port, () => {
  console.log(`HirePro-Service API running on http://localhost:${port}`);
});
