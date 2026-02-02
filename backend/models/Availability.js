const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const AvailabilitySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, default: () => uuidv4() },
  meetingid: { type: String, required: true, foreignKey: true, ref: "Meeting" },
  username: { type: String, required: true },
  role: { type: String, required: true },
  timezone: { type: String, required: true },  // E.g. 'Asia/Kolkata'
  schedule: {
    type: Map,
    of: [{
      start: { type: String, required: true },
      end: { type: String, required: true }
    }]
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Availability", AvailabilitySchema);
