const express = require("express");
const { model } = require("mongoose");
const router = express.Router();
const Meeting = reqire("../models/Meetingname");

router.post("/create-meeting", async (req, res) => {
  try {
    const { name, email, meetingname, aboutmeeting, id, createdAt } =
      req.body;
    const meeting = await Meeting.create({
      name,
      email,
      meetingname,
      aboutmeeting,
      id,
      createdAt,
    });
    res.status(201).json(meeting);
  } catch (error) {
    res.status(500).json({ error: "Failed to create meeting" });
  }
});

router.get("/:id/heatmapdata");

module.exports = router;
