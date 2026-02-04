const pool = require('../config/db');

const Client = {
  getAll: () => pool.query('SELECT * FROM clients'),
  getById: (id) => pool.query('SELECT * FROM clients WHERE id = $1', [id]),
  create: ({ clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson }) =>
    pool.query(
      `INSERT INTO clients 
       (clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson]
    ),
  update: (id, { clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson }) =>
    pool.query(
      `UPDATE clients
       SET clientName=$1, clientEmail=$2, clientLocation=$3, clientPhone=$4, industry=$5, contactPerson=$6
       WHERE id=$7 RETURNING *`,
      [clientName, clientEmail, clientLocation, clientPhone, industry, contactPerson, id]
    ),
  delete: (id) => pool.query('DELETE FROM clients WHERE id=$1 RETURNING *', [id]),
};

module.exports = Client;
