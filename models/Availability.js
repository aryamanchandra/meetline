const mongoose = require("mongoose");

const AvailabilitySchema = new mongoose.Schema({
  teamSlug: { type: String, required: true },
  name: { type: String, required: true },
  timezone: { type: String, required: true },  // E.g. 'Asia/Kolkata'
  schedule: {
    type: Map,
    of: [String], // each day maps to an array of time blocks like ['09:00', '09:30', '10:00']
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Availability", AvailabilitySchema);
