const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const meetingRoutes = require('./routes/meetingRoutes');
const availabilityRoutes = require('./routes/availabilityRoutes');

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
    app.listen(3001, () => console.log('Server is running on port 3001'));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

app.use("/meeting", meetingRoutes);
app.use("/availability", availabilityRoutes);

startServer();
