const mongoose = require("mongoose");

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {type: email, required: true},
  meetingname: {type: email, required: true},
  aboutmeeting: {type: String},
  slug: { type: String, unique: true }, // like 'alpha-crew-7282'
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Team", TeamSchema);
