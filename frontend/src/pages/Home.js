import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
} from '@mui/material';

const Home = () => {
  const featuredDestinations = [
    {
      id: 1,
      title: 'Paris',
      image: 'https://source.unsplash.com/800x600/?paris',
      description: 'The City of Light awaits with its iconic landmarks and charming streets.',
    },
    {
      id: 2,
      title: 'Tokyo',
      image: 'https://source.unsplash.com/800x600/?tokyo',
      description: 'Experience the perfect blend of tradition and modernity in Japan's capital.',
    },
    {
      id: 3,
      title: 'New York',
      image: 'https://source.unsplash.com/800x600/?newyork',
      description: 'The city that never sleeps offers endless possibilities for adventure.',
    },
  ];

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" component="h1" gutterBottom>
            Discover Your Next Adventure
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph>
            Explore amazing destinations around the world
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/destinations"
            sx={{ mt: 2 }}
          >
            Start Exploring
          </Button>
        </Box>

        <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4 }}>
          Featured Destinations
        </Typography>
        
        <Grid container spacing={4}>
          {featuredDestinations.map((destination) => (
            <Grid item xs={12} sm={6} md={4} key={destination.id}>
              <Card sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={destination.image}
                  alt={destination.title}
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="h3">
                    {destination.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {destination.description}
                  </Typography>
                  <Button
                    component={RouterLink}
                    to={`/destination/${destination.id}`}
                    sx={{ mt: 2 }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
