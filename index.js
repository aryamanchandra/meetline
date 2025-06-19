const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const meetingRoutes = require('./routes/meetingRoute');
const availabilityRoutes = require('./routes/availabilityRoute');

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
    const PORT = process.env.PORT || 3001;
    const HOST = process.env.HOST || '0.0.0.0';
    app.listen(PORT, HOST, () => console.log(`Server is running on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

app.use("/meeting", meetingRoutes);
app.use("/availability", availabilityRoutes);

startServer();
