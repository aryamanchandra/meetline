const express = require("express");
const { model } = require("mongoose");
const router = express.Router();
const Meeting = require("../models/Meeting");

router.post("/create-meeting", async (req, res) => {
  try {
    const { name, email, meetingname, aboutmeeting, id, createdAt } =
      req.body;
    console.log(req.body);
    const meeting = await Meeting.create({
      name,
      email,
      meetingname,
      aboutmeeting,
      id,
      createdAt,
    });
    console.log(meeting);
    res.status(201).json(meeting);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: `Failed to create meeting ${error}` });
  }
});

module.exports = router;
