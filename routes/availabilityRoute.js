const express = require("express");
const router = express.Router();
const Availability = require("../models/Availability");

router.post("/:id/availability", async (req, res) => {
    console.log("Availability route called", req.body);
    try {
        const { id } = req.params;
        const {meetingid, username, timezone, schedule} = req.body;
        const availability = await Availability.create({meetingid, username, timezone, schedule});
        res.status(201).json(availability);
    } catch (error) {
        res.status(500).json({ error: "Failed to create availability" });
    }
});

module.exports = router;
