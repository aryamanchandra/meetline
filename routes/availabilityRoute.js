const express = require("express");
const router = express.Router();
const Availability = require("../models/Availability");

router.post("/:id/create", async (req, res) => {
    console.log("Availability route called", req.body);
    try {
        const { id } = req.params;
        const meetingid = id;
        const {username, timezone, schedule, role} = req.body;
        const availability = await Availability.create({meetingid, username, role, timezone, schedule});
        console.log("Availability created", availability);
        res.status(201).json(availability);
    } catch (error) {
        console.error("Error creating availability", error);
        res.status(500).json({ error: "Failed to create availability " + error });
    }
});

module.exports = router;
