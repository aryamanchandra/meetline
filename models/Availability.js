const mongoose = require("mongoose");

const AvailabilitySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, default: () => uuidv4() },
  meetingid: { type: Int, required: true, foreignKey: true, ref: "Meeting", unique: true },
  username: { type: String, required: true },
  timezone: { type: String, required: true },  // E.g. 'Asia/Kolkata'
  schedule: {
    type: Map,
    of: [String],
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Availability", AvailabilitySchema);
