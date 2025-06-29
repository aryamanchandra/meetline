const express = require("express");
const router = express.Router();
const Availability = require("../models/Availability");
const meetingController = require("../controllers/meetingcontroller");

router.post("/:id/create", async (req, res) => {
    console.log("Availability route called", req.body);
    try {
        const { id } = req.params;
        const meetingid = id;
        let { username, timezone, schedule, role } = req.body;
        
        // Handle case where schedule values might be strings instead of objects
        if (schedule) {
            const parsedSchedule = {};
            for (const day in schedule) {
                // If the value is a string, try to parse it
                if (typeof schedule[day] === 'string') {
                    try {
                        parsedSchedule[day] = JSON.parse(schedule[day]);
                    } catch (e) {
                        return res.status(400).json({ error: `Failed to parse schedule for ${day}: ${e.message}` });
                    }
                } else {
                    parsedSchedule[day] = schedule[day];
                }
            }
            schedule = parsedSchedule;
        }
        
        console.log("Processed schedule:", schedule);
        const availability = await Availability.create({meetingid, username, role, timezone, schedule});
        console.log("Availability created", availability);
        res.status(201).json(availability);
    } catch (error) {
        console.error("Error creating availability", error);
        res.status(500).json({ error: "Failed to create availability " + error });
    }
});



module.exports = router;
