const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const clientRoutes = require('./routes/clientRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/clients', clientRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('HirePro-Service API is running...');
});

// Start server
app.listen(port, () => {
  console.log(`HirePro-Service API running on http://localhost:${port}`);
});
