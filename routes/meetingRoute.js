const express = require("express");
const { model } = require("mongoose");
const router = express.Router();
const Meeting = require("../models/Meeting");
const Availability = require("../models/Availability");
const { DateTime } = require("luxon");

router.post("/create-meeting", async (req, res) => {
  try {
    const { name, email, meetingname, aboutmeeting, id, createdAt } = req.body;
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


router.get("/:id/heatmap/:timezone", async (req, res) => {
  try {
    const { id, timezone } = req.params;
    const allAvailability = await Availability.find({ meetingid: id });
    
    // Initialize heatmap object
    // Initialize heatmap in UTC
    const heatmapUTC = {
      monday: {},
      tuesday: {},
      wednesday: {},
      thursday: {},
      friday: {},
      saturday: {},
      sunday: {},
    };

    allAvailability.forEach((entry) => {
      const { schedule, timezone: userTZ } = entry;

      for (const day in schedule) {
        schedule[day].forEach((time) => {
          const local = DateTime.fromFormat(time, "HH:mm", { zone: userTZ });
          const utc = local.toUTC().toFormat("HH:mm");

          if (!heatmapUTC[day][utc]) {
            heatmapUTC[day][utc] = 1;
          } else {
            heatmapUTC[day][utc]++;
          }
        });
      }
    });

    // Step 2: Convert UTC time slots to requested timezone
    const finalHeatmap = {
      monday: {},
      tuesday: {},
      wednesday: {},
      thursday: {},
      friday: {},
      saturday: {},
      sunday: {},
    };

    for (const day in heatmapUTC) {
      for (const utcTime in heatmapUTC[day]) {
        const converted = DateTime.fromFormat(utcTime, "HH:mm", { zone: "UTC" })
          .setZone(timezone)
          .toFormat("HH:mm");

        if (!finalHeatmap[day][converted]) {
          finalHeatmap[day][converted] = heatmapUTC[day][utcTime];
        } else {
          finalHeatmap[day][converted] += heatmapUTC[day][utcTime];
        }
      }
    }
    res.status(200).json(finalHeatmap);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to generate heatmap" });
  }
});

module.exports = router;
