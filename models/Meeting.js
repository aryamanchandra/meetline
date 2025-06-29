const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const MeetingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {type: String, required: true},
  meetingname: {type: String, required: true},
  aboutmeeting: {type: String},
  id: { type: String, unique: true, default: () => uuidv4() },
  duration: { type: Number, default: 30 },
  weekdays: {
    Monday: { type: Boolean, default: false },
    Tuesday: { type: Boolean, default: false },
    Wednesday: { type: Boolean, default: false },
    Thursday: { type: Boolean, default: false },
    Friday: { type: Boolean, default: false },
    Saturday: { type: Boolean, default: false },
    Sunday: { type: Boolean, default: false }
  },
  timeRange: {
    start: { type: String, default: "09:00" },
    end: { type: String, default: "17:00" }
  },
  createdAt: { type: Date, default: Date.now }
  
});

module.exports = mongoose.model("Meeting", MeetingSchema);
