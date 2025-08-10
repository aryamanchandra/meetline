const express = require("express");
const router = express.Router();
const availabilityController = require("../controllers/availabiltycontrollers");

// Create availability for a meeting
router.post("/:id/create", availabilityController.createAvailability);

// Get all availability for a meeting
router.get("/:meetingId", availabilityController.getAvailabilityByMeeting);

// Get availability for a specific participant
router.get("/:meetingId/participant/:participantId", availabilityController.getAvailabilityByParticipant);

// Update availability for a participant
router.put("/:meetingId/participant/:participantId", availabilityController.updateAvailability);

// Delete availability for a participant
router.delete("/:meetingId/participant/:participantId", availabilityController.deleteAvailability);

module.exports = router;
