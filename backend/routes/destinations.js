const express = require('express');
const router = express.Router();

// Sample destination data (replace with database queries later)
const destinations = [
  {
    id: 1,
    title: 'Paris',
    country: 'France',
    image: 'https://source.unsplash.com/800x600/?paris',
    description: 'The City of Light awaits with its iconic landmarks and charming streets.',
    attractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral'],
    restaurants: ['Le Chateaubriand', 'L\'Arpège', 'Guy Savoy'],
    hotels: ['Four Seasons Hotel George V', 'The Ritz Paris', 'Le Bristol Paris']
  },
  {
    id: 2,
    title: 'Tokyo',
    country: 'Japan',
    image: 'https://source.unsplash.com/800x600/?tokyo',
    description: 'Experience the perfect blend of tradition and modernity in Japan's capital.',
    attractions: ['Tokyo Tower', 'Senso-ji Temple', 'Shibuya Crossing'],
    restaurants: ['Sukiyabashi Jiro', 'Narisawa', 'L\'Effervescence'],
    hotels: ['Park Hyatt Tokyo', 'Mandarin Oriental', 'The Peninsula']
  }
];

// Get all destinations
router.get('/', (req, res) => {
  res.json(destinations);
});

// Get destination by ID
router.get('/:id', (req, res) => {
  const destination = destinations.find(d => d.id === parseInt(req.params.id));
  if (!destination) {
    return res.status(404).json({ message: 'Destination not found' });
  }
  res.json(destination);
});

module.exports = router;
