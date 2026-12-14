import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  Box,
} from '@mui/material';

const Destinations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const destinations = [
    {
      id: 1,
      title: 'Paris',
      country: 'France',
      image: 'https://source.unsplash.com/800x600/?paris',
      description: 'Experience the magic of the City of Light.',
    },
    {
      id: 2,
      title: 'Tokyo',
      country: 'Japan',
      image: 'https://source.unsplash.com/800x600/?tokyo',
      description: 'Discover the perfect blend of tradition and innovation.',
    },
    {
      id: 3,
      title: 'New York',
      country: 'USA',
      image: 'https://source.unsplash.com/800x600/?newyork',
      description: 'Explore the city that never sleeps.',
    },
    {
      id: 4,
      title: 'Rome',
      country: 'Italy',
      image: 'https://source.unsplash.com/800x600/?rome',
      description: 'Walk through centuries of history and culture.',
    },
    {
      id: 5,
      title: 'Sydney',
      country: 'Australia',
      image: 'https://source.unsplash.com/800x600/?sydney',
      description: 'Experience the beauty of the harbor city.',
    },
    {
      id: 6,
      title: 'Dubai',
      country: 'UAE',
      image: 'https://source.unsplash.com/800x600/?dubai',
      description: 'Witness the future of architecture and luxury.',
    },
  ];

  const filteredDestinations = destinations.filter(
    (destination) =>
      destination.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Explore Destinations
      </Typography>
      
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          label="Search destinations"
          variant="outlined"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Box>

      <Grid container spacing={4}>
        {filteredDestinations.map((destination) => (
          <Grid item xs={12} sm={6} md={4} key={destination.id}>
            <Card sx={{ height: '100%' }}>
              <CardMedia
                component="img"
                height="200"
                image={destination.image}
                alt={destination.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="h2">
                  {destination.title}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                  {destination.country}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {destination.description}
                </Typography>
                <Button
                  component={RouterLink}
                  to={`/destination/${destination.id}`}
                  variant="contained"
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Destinations;
