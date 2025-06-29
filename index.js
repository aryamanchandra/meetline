const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const meetingRoutes = require('./routes/meetingRoute');
const availabilityRoutes = require('./routes/availabilityRoute');

dotenv.config();
console.log('Starting server...');

const app = express();
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(express.json());

let isConnectedToDb = false;

// Connect to MongoDB with retry
const connectWithRetry = async () => {
  try {
    console.log('Attempting to connect to database...');
    await connectDB();
    console.log('Database connected successfully');
    isConnectedToDb = true;
  } catch (error) {
    console.error('Failed to connect to database:', error.message);
    console.log('Will retry connection in 5 seconds...');
    setTimeout(connectWithRetry, 5000);
  }
};

// Basic test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Server is running!',
    dbStatus: isConnectedToDb ? 'Connected' : 'Connecting...'
  });
});

// Middleware to check DB connection
const checkDbConnection = (req, res, next) => {
  if (!isConnectedToDb) {
    return res.status(503).json({ 
      error: 'Database connection not ready. Please try again in a few moments.' 
    });
  }
  next();
};

// Apply DB check middleware to routes that need database
app.use("/meeting", checkDbConnection, meetingRoutes);
app.use("/availability", checkDbConnection, availabilityRoutes);

// Start server
const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  // Start attempting database connection
  connectWithRetry();
});
