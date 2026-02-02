const Availability = require("../models/Availability");

// Create availability for a meeting
exports.createAvailability = async (req, res) => {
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
};

// Get availability for a specific meeting
exports.getAvailabilityByMeeting = async (req, res) => {
    try {
        const { meetingId } = req.params;
        
        const availability = await Availability.find({ meetingid: meetingId });
        
        if (!availability || availability.length === 0) {
            return res.status(404).json({ message: 'No availability found for this meeting' });
        }
        
        res.status(200).json(availability);
    } catch (error) {
        console.error('Error fetching availability:', error);
        res.status(500).json({ error: 'Failed to fetch availability' });
    }
};

// Get availability for a specific participant
exports.getAvailabilityByParticipant = async (req, res) => {
    try {
        const { meetingId, participantId } = req.params;
        
        const availability = await Availability.findOne({ 
            meetingid: meetingId, 
            id: participantId 
        });
        
        if (!availability) {
            return res.status(404).json({ message: 'Availability not found for this participant' });
        }
        
        res.status(200).json(availability);
    } catch (error) {
        console.error('Error fetching participant availability:', error);
        res.status(500).json({ error: 'Failed to fetch participant availability' });
    }
};

// Update availability for a participant
exports.updateAvailability = async (req, res) => {
    try {
        const { meetingId, participantId } = req.params;
        const { username, timezone, schedule, role } = req.body;
        
        // Validate required fields
        if (!username || !timezone || !role) {
            return res.status(400).json({ 
                error: "Missing required fields", 
                required: ["username", "timezone", "role"]
            });
        }
        
        // Handle schedule parsing if needed
        let parsedSchedule = schedule;
        if (schedule && typeof schedule === 'object') {
            parsedSchedule = {};
            for (const day in schedule) {
                if (typeof schedule[day] === 'string') {
                    try {
                        parsedSchedule[day] = JSON.parse(schedule[day]);
                    } catch (e) {
                        return res.status(400).json({ error: `Failed to parse schedule for ${day}` });
                    }
                } else {
                    parsedSchedule[day] = schedule[day];
                }
            }
        }
        
        const updatedAvailability = await Availability.findOneAndUpdate(
            { meetingid: meetingId, id: participantId },
            { username, timezone, schedule: parsedSchedule, role },
            { new: true, runValidators: true }
        );
        
        if (!updatedAvailability) {
            return res.status(404).json({ message: 'Availability not found' });
        }
        
        res.status(200).json(updatedAvailability);
    } catch (error) {
        console.error('Error updating availability:', error);
        res.status(500).json({ error: 'Failed to update availability' });
    }
};

// Delete availability for a participant
exports.deleteAvailability = async (req, res) => {
    try {
        const { meetingId, participantId } = req.params;
        
        const deletedAvailability = await Availability.findOneAndDelete({ 
            meetingid: meetingId, 
            id: participantId 
        });
        
        if (!deletedAvailability) {
            return res.status(404).json({ message: 'Availability not found' });
        }
        
        res.status(200).json({ message: 'Availability deleted successfully' });
    } catch (error) {
        console.error('Error deleting availability:', error);
        res.status(500).json({ error: 'Failed to delete availability' });
    }
};
