const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // ← Import your db.js file

dotenv.config(); // ← Load .env variables

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

app.listen(5000, () => console.log('Server is running on port 5000'));
