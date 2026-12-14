const express = require('express');
const router = express.Router();

// Get user profile
router.get('/profile', (req, res) => {
  res.json({ message: 'Protected route - User profile' });
});

// Login route
router.post('/login', (req, res) => {
  res.json({ message: 'Login endpoint' });
});

// Register route
router.post('/register', (req, res) => {
  res.json({ message: 'Register endpoint' });
});

module.exports = router;
