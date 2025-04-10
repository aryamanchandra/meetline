const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const MeetingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {type: String, required: true},
  meetingname: {type: String, required: true},
  aboutmeeting: {type: String},
  id: { type: String, unique: true, default: () => uuidv4() },
  createdAt: { type: Date, default: Date.now }
  
});

module.exports = mongoose.model("Meeting", MeetingSchema);
