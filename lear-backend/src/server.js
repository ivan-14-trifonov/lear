const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the frontend build directory
app.use(express.static(path.join(__dirname, '../../lear-frontend/build')));

// API routes
app.get('/api', (req, res) => {
  res.json({ message: 'Welcome to the Lear backend API!' });
});

// Serve the frontend build for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../lear-frontend/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;