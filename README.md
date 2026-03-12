# 🌍 Travel Guide - Intelligent Seasonal Travel & Hotel Booking System

A modern, full-stack MERN (MongoDB, Express.js, React, Node.js) web application for seasonal travel recommendations and hotel bookings with email confirmation.

![Travel Guide](https://img.shields.io/badge/MERN-Stack-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🔐 Authentication
- Secure user registration and login
- JWT-based authentication
- Protected routes
- Password hashing with bcrypt

### 📊 User Dashboard
- Personalized welcome message
- Season-based destination selection
- Interactive destination cards
- Responsive, modern UI

### 🌍 Seasonal Recommendations
- **Summer** - Beach getaways and sunny destinations
- **Winter** - Snowy mountains and cozy retreats
- **Monsoon** - Lush greenery and serene landscapes
- **Spring** - Blooming flowers and pleasant weather

### 🏨 Hotel Booking System
- View hotels by destination
- Detailed hotel information with amenities
- Real-time price calculation
- Date-based booking
- Guest selection

### 📧 Email Notifications
- Beautiful HTML email templates
- Booking confirmation emails
- Booking details and ID
- Professional email design

### 📱 Additional Features
- Booking history
- Booking details view
- Mobile-responsive design
- Loading states and error handling
- Professional UI/UX

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Plain CSS** - Styling (no frameworks)

## 📁 Project Structure

```
Travel-guide-mern/
├── backend/
│   ├── config/
│   │   ├── db.js              # Database connection
│   │   └── email.js           # Email configuration
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── bookingController.js
│   │   ├── destinationController.js
│   │   └── hotelController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Destination.js
│   │   ├── Hotel.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── destinationRoutes.js
│   │   └── hotelRoutes.js
│   ├── middleware/
│   │   └── auth.js            # JWT verification
│   ├── server.js              # Express server
│   ├── seed.js                # Database seeder
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Hotels.js
│   │   │   ├── Booking.js
│   │   │   ├── BookingConfirmation.js
│   │   │   ├── MyBookings.js
│   │   │   └── *.css files
│   │   ├── services/
│   │   │   └── api.js         # API service
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
cd Travel-guide-mern
```

### 2. Backend Setup

#### Navigate to backend directory
```bash
cd backend
```

#### Install dependencies
```bash
npm install
```

#### Create .env file
Create a `.env` file in the backend directory (copy from `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travelguide
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password
EMAIL_FROM=Travel Guide <noreply@travelguide.com>
```

**Important Email Setup Notes:**
- For Gmail, you need to use an **App Password** (not your regular password)
- Enable 2-factor authentication on your Google account
- Generate an App Password: Google Account → Security → 2-Step Verification → App Passwords
- Use the generated 16-character password in `EMAIL_PASS`

#### Seed the Database
```bash
node seed.js
```

This will populate the database with sample destinations and hotels.

#### Start the Backend Server
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend server will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window/tab.

#### Navigate to frontend directory
```bash
cd frontend
```

#### Install dependencies
```bash
npm install
```

#### Start the Frontend Development Server
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🎮 Usage

### 1. Register a New Account
- Navigate to `http://localhost:3000`
- Click "Sign up"
- Fill in your details (name, email, password)
- Submit the form

### 2. Login
- Use your registered credentials
- You'll be redirected to the dashboard

### 3. Explore Destinations
- On the dashboard, select a season (Summer, Winter, Monsoon, Spring)
- Browse recommended destinations for that season
- Click "View Hotels" on any destination

### 4. Browse Hotels
- View available hotels for the selected destination
- See hotel details, amenities, ratings, and prices
- Click "Book Now" on your preferred hotel

### 5. Make a Booking
- Fill in check-in and check-out dates
- Select number of guests
- Review the total cost
- Click "Confirm Booking"

### 6. Confirmation
- View your booking confirmation
- Check your email for the confirmation message
- Access "My Bookings" to see all your reservations

## 📧 Email Configuration

### Using Gmail

1. **Enable 2-Factor Authentication** on your Google Account
2. **Generate App Password**:
   - Go to Google Account Settings
   - Security → 2-Step Verification
   - App Passwords → Select "Mail" and your device
   - Copy the 16-character password
3. **Update .env file**:
   ```env
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=your-16-char-app-password
   ```

### Using Other Email Services

Update the `.env` file with your provider's SMTP settings:

**Outlook/Hotmail:**
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
```

**Yahoo:**
```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
```

## 🎨 Sample Data

The seeder creates:
- **8 Destinations** (2 per season)
- **16 Hotels** (2 per destination)

Sample destinations include:
- Bali (Summer)
- Swiss Alps (Winter)
- Kerala Backwaters (Monsoon)
- Amsterdam (Spring)
- And more...

## 🔒 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Destinations
- `GET /api/destinations` - Get all destinations (Protected)
- `GET /api/destinations/season/:season` - Get destinations by season (Protected)
- `GET /api/destinations/:id` - Get single destination (Protected)

### Hotels
- `GET /api/hotels` - Get all hotels (Protected)
- `GET /api/hotels/destination/:destinationId` - Get hotels by destination (Protected)
- `GET /api/hotels/:id` - Get single hotel (Protected)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get single booking (Protected)
- `PUT /api/bookings/:id/cancel` - Cancel booking (Protected)

## 🎯 Key Features Implementation

### JWT Authentication
- Tokens stored in localStorage
- Auto-attached to protected API requests
- Token verification middleware

### Email Service
- Nodemailer integration
- Beautiful HTML email templates
- Asynchronous email sending
- Booking confirmation with all details

### Responsive Design
- Mobile-first approach
- Flexbox and Grid layouts
- Media queries for all screen sizes
- Touch-friendly interfaces

### Error Handling
- API error interceptors
- User-friendly error messages
- Loading states
- Input validation

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Compass to start the service
```

### Port Already in Use
```bash
# Backend (Port 5000)
# Kill the process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend (Port 3000) - Usually handled by React
```

### Email Not Sending
- Verify SMTP credentials
- Check if app password is correct
- Ensure 2FA is enabled (for Gmail)
- Check firewall/antivirus settings

### Common Issues
1. **CORS errors**: Backend must be running on port 5000
2. **Authentication fails**: Clear localStorage and retry
3. **Images not loading**: Check internet connection (using Unsplash URLs)

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travelguide
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=Travel Guide <noreply@travelguide.com>
```

## 🚀 Deployment

### Backend Deployment (Example: Heroku)
```bash
# Add Procfile
web: node server.js

# Set environment variables in Heroku dashboard
# Use MongoDB Atlas for cloud database
```

### Frontend Deployment (Example: Netlify/Vercel)
```bash
# Build the project
npm run build

# Deploy the build folder
# Update API base URL to production backend URL
```

## 📱 Screenshots & Features

### Authentication Pages
- Modern gradient backgrounds
- Smooth animations
- Form validation
- Error handling

### Dashboard
- Season selection cards
- Destination grid
- Hover effects
- Responsive layout

### Hotel Listings
- Beautiful card designs
- Amenities display
- Price information
- Rating badges

### Booking Flow
- Date pickers
- Cost calculation
- Form validation
- Confirmation page

### Email Template
- Professional design
- Booking details
- Total amount
- Booking ID

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Travel Guide - MERN Stack Application

## 🙏 Acknowledgments

- Sample images from Unsplash
- Icons from Unicode Emojis
- Inspiration from modern travel platforms

---

**Happy Traveling! 🌍✈️**
