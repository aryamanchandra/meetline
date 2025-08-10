const express = require("express");
const router = express.Router();
const meetingController = require("../controllers/meetingcontroller");

router.post("/create-meeting", meetingController.createMeeting);

// New route to get participants for a meeting
router.get("/:meetingId/participants", meetingController.getParticipants);

// New route to get meeting info
router.get("/:meetingId/info", meetingController.getMeetingInfo);

router.get("/:id/heatmap/:timezone", meetingController.generateHeatmap);

module.exports = router;
