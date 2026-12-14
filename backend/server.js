require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const destinationsRouter = require('./routes/destinations');
const usersRouter = require('./routes/users');

app.use('/api/destinations', destinationsRouter);
app.use('/api/users', usersRouter);

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Travel Guide API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
