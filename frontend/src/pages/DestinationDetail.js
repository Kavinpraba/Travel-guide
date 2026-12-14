import React from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Typography,
  Card,
  CardMedia,
  Grid,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AttractionsIcon from '@mui/icons-material/Attractions';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import HotelIcon from '@mui/icons-material/Hotel';

const DestinationDetail = () => {
  const { id } = useParams();

  // This would normally come from an API
  const destination = {
    id: parseInt(id),
    title: 'Paris',
    country: 'France',
    image: 'https://source.unsplash.com/1200x600/?paris',
    description: 'Paris, France's capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.',
    attractions: [
      'Eiffel Tower',
      'Louvre Museum',
      'Notre-Dame Cathedral',
      'Arc de Triomphe',
    ],
    restaurants: [
      'Le Chateaubriand',
      'L'Arpège',
      'Guy Savoy',
      'L'Abeille',
    ],
    hotels: [
      'Four Seasons Hotel George V',
      'The Ritz Paris',
      'Le Bristol Paris',
      'Shangri-La Hotel',
    ],
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        {destination.title}
      </Typography>
      <Typography variant="h5" color="text.secondary" gutterBottom>
        {destination.country}
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardMedia
          component="img"
          height="400"
          image={destination.image}
          alt={destination.title}
        />
      </Card>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom>
              About
            </Typography>
            <Typography variant="body1" paragraph>
              {destination.description}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{ mb: 3 }}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                <AttractionsIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Top Attractions
              </Typography>
              <List>
                {destination.attractions.map((attraction, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <LocationOnIcon />
                    </ListItemIcon>
                    <ListItemText primary={attraction} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                <RestaurantIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Popular Restaurants
              </Typography>
              <List>
                {destination.restaurants.map((restaurant, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={restaurant} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Box>

          <Box>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                <HotelIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Recommended Hotels
              </Typography>
              <List>
                {destination.hotels.map((hotel, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={hotel} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default DestinationDetail;
