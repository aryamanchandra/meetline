// config/db.js
const mongoose = require("mongoose");
require('dotenv').config();

const connectDB = async () => {
    try {
      if (!process.env.MONGO_URI) {
        throw new Error('MONGO_URI is not defined in environment variables');
      }
      
      const conn = await mongoose.connect("mongodb+srv://tamanna162004:helloworld@timelydb.dsxu1hg.mongodb.net/?retryWrites=true&w=majority&appName=timelydb");
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return conn;
    } catch (err) {
      console.error("MongoDB Connection Error:", err.message);
      if (err.code === 'ECONNREFUSED') {
        console.error('Could not connect to MongoDB server. Is it running?');
      } else if (err.code === 'ENOTFOUND') {
        console.error('Could not resolve MongoDB host. Check your connection string.');
      }
      process.exit(1);
    }
};

module.exports = connectDB;
