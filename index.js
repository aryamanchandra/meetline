const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const meetingRoutes = require('./routes/meetingroutes');
const availabilityRoutes = require('./routes/availabilityroutes');

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(express.json());

// Connect to MongoDB
const startServer = async () => {
  try {
    await connectDB();
    app.listen(5000, () => console.log('Server is running on port 5000'));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

app.use("/meeting", meetingRoutes);
app.use("/availability", availabilityRoutes);

startServer();
