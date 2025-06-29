const express = require("express");
const router = express.Router();
const Availability = require("../models/Availability");
const meetingController = require("../controllers/meetingcontroller");

router.post("/:id/create", async (req, res) => {
    console.log("Availability route called", req.body);
    console.log("Meeting ID from params:", req.params.id);
    try {
        const { id } = req.params;
        const meetingid = id;
        let { username, timezone, schedule, role } = req.body;
        
        console.log("Received data:", { meetingid, username, timezone, role, schedule });
        
        // Validate required fields
        if (!username || !timezone || !role) {
            console.error("Missing required fields:", { username, timezone, role });
            return res.status(400).json({ 
                error: "Missing required fields", 
                required: ["username", "timezone", "role"],
                received: { username, timezone, role }
            });
        }
        
        // Handle case where schedule values might be strings instead of objects
        if (schedule) {
            const parsedSchedule = {};
            for (const day in schedule) {
                // If the value is a string, try to parse it
                if (typeof schedule[day] === 'string') {
                    try {
                        parsedSchedule[day] = JSON.parse(schedule[day]);
                    } catch (e) {
                        console.error(`Failed to parse schedule for ${day}:`, e);
                        return res.status(400).json({ error: `Failed to parse schedule for ${day}: ${e.message}` });
                    }
                } else {
                    parsedSchedule[day] = schedule[day];
                }
            }
            schedule = parsedSchedule;
        }
        
        console.log("Processed schedule:", schedule);
        
        // Create availability with better error handling
        const availabilityData = { meetingid, username, role, timezone, schedule };
        console.log("Creating availability with data:", availabilityData);
        
        const availability = await Availability.create(availabilityData);
        console.log("Availability created successfully:", availability);
        res.status(201).json(availability);
    } catch (error) {
        console.error("Error creating availability:", error);
        console.error("Error details:", {
            name: error.name,
            message: error.message,
            code: error.code,
            stack: error.stack
        });
        
        // Provide more specific error messages
        if (error.name === 'ValidationError') {
            return res.status(400).json({ 
                error: "Validation error", 
                details: error.message,
                fields: Object.keys(error.errors)
            });
        }
        
        if (error.code === 11000) {
            return res.status(400).json({ 
                error: "Duplicate entry", 
                details: "This availability record already exists"
            });
        }
        
        res.status(500).json({ 
            error: "Failed to create availability", 
            details: error.message 
        });
    }
});

module.exports = router;
