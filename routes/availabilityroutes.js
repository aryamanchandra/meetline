const express = require("express");
const router = express.Router();
const Availability = require("../models/Availability");

router.post("/:id/availability", async (req, res) => {
  const { id } = req.params;
  const { availability } = req.body;
  const availability = await Availability.create({ id, availability });
  res.status(201).json(availability);
});

module.exports = router;
