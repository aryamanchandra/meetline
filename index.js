const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const meetingRoutes = require('./routes/meetingRoute');
const availabilityRoutes = require('./routes/availabilityRoute');

dotenv.config();
console.log('Starting server...');
console.log('Environment variables loaded:', {
  PORT: process.env.PORT,
  HOST: process.env.HOST,
  MONGO_URI: process.env.MONGO_URI ? 'Set' : 'Not set'
});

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
    console.error('Full error:', error);
    console.log('Will retry connection in 5 seconds...');
    setTimeout(connectWithRetry, 5000);
  }
};

// Basic test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Server is running!',
    dbStatus: isConnectedToDb ? 'Connected' : 'Connecting...',
    timestamp: new Date().toISOString()
  });
});

// Health check route for Render
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy',
    dbStatus: isConnectedToDb ? 'Connected' : 'Connecting...',
    timestamp: new Date().toISOString()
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

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

console.log('Starting server with configuration:');
console.log('- PORT:', PORT);
console.log('- HOST:', HOST);
console.log('- Process env PORT:', process.env.PORT);

const server = app.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
  console.log(`Server is running on port ${PORT}`);
  console.log('Starting database connection...');
  // Start attempting database connection
  connectWithRetry();
});

// Handle server errors
server.on('error', (error) => {
  console.error('Server error:', error);
  if (error.code === 'EADDRINUSE') {
    console.error('Port is already in use');
  }
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
