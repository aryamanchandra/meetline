const Meeting = require('../models/Meeting');
const Availability = require('../models/Availability');
const { DateTime } = require('luxon');

// Get all participants for a specific meeting
exports.getParticipants = async (req, res) => {
  try {
    const { meetingId } = req.params;
    
    // Find all availability entries for this meeting
    const participants = await Availability.find({ meetingid: meetingId });
    
    if (!participants || participants.length === 0) {
      return res.status(404).json({ message: 'No participants found for this meeting' });
    }
    
    // Map to return only relevant participant information
    const participantsList = participants.map(participant => ({
      id: participant.id,
      username: participant.username,
      role: participant.role,
      timezone: participant.timezone
    }));
    
    res.status(200).json(participantsList);
  } catch (error) {
    console.error('Error fetching participants:', error);
    res.status(500).json({ error: 'Failed to fetch participants' });
  }
};

// Get meeting info with its basic details
exports.getMeetingInfo = async (req, res) => {
  try {
    const { meetingId } = req.params;
    
    // Find the meeting
    const meeting = await Meeting.findOne({ id: meetingId });
    
    if (!meeting) {
      return res.status(404).json({ message: 'Meeting not found' });
    }
    
    const responseData = {
      id: meeting.id,
      name: meeting.meetingname,
      about: meeting.aboutmeeting,
      organizer: {
        name: meeting.name,
        email: meeting.email
      },
      createdAt: meeting.createdAt,
      constraints: {
        duration: meeting.duration,
        weekdays: meeting.weekdays,
        timeRange: meeting.timeRange
      }
    };
    
    res.status(200).json(responseData);
  } catch (error) {
    console.error('Error fetching meeting info:', error);
    res.status(500).json({ error: 'Failed to fetch meeting information' });
  }
};

// Generate heatmap data for a meeting
exports.generateHeatmap = async (req, res) => {
  try {
    const { id, timezone } = req.params;
    const allAvailability = await Availability.find({ meetingid: id });
    
    // Check if we found any availability data
    if (!allAvailability || allAvailability.length === 0) {
      return res.status(404).json({ error: "No availability data found for this meeting" });
    }
        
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

    // Process all availability entries
    allAvailability.forEach((entry) => {
      const userTZ = entry.timezone;
      const schedule = entry.schedule;
      
      if (!schedule) return;
      
      // Process each day in the schedule
      for (const [day, timeSlots] of schedule.entries()) {
        // Normalize day name to lowercase for consistency
        const normalizedDay = day.toLowerCase();
        
        // Skip if day is not in our heatmap
        if (!heatmapUTC[normalizedDay]) continue;
        
        // Process each time slot for the day
        timeSlots.forEach(slot => {
          // Generate times at 30-minute intervals within the time slot
          const startTime = DateTime.fromFormat(slot.start, "HH:mm", { zone: userTZ });
          const endTime = DateTime.fromFormat(slot.end, "HH:mm", { zone: userTZ });
          
          let currentTime = startTime;
          while (currentTime < endTime) {
            // Convert to UTC
            const utcTime = currentTime.toUTC().toFormat("HH:mm");
            
            // Add to heatmap
            if (!heatmapUTC[normalizedDay][utcTime]) {
              heatmapUTC[normalizedDay][utcTime] = 1;
            } else {
              heatmapUTC[normalizedDay][utcTime]++;
            }
            
            // Move to next 30-minute slot
            currentTime = currentTime.plus({ minutes: 30 });
          }
        });
      }
    });

    // Convert UTC time slots to requested timezone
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
};

// Create a new meeting
exports.createMeeting = async (req, res) => {
  try {
    const { 
      name, 
      email, 
      meetingname, 
      aboutmeeting, 
      duration,
      weekdays,
      timeRange,
      createdAt 
    } = req.body;
    
    // Format weekdays data to match schema structure
    const formattedWeekdays = {
      Monday: false,
      Tuesday: false,
      Wednesday: false,
      Thursday: false,
      Friday: false,
      Saturday: false,
      Sunday: false
    };
    
    // If weekdays is an array, update the weekdays object accordingly
    if (Array.isArray(weekdays)) {
      weekdays.forEach(day => {
        // Ensure proper capitalization of day names
        const capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
        if (formattedWeekdays.hasOwnProperty(capitalizedDay)) {
          formattedWeekdays[capitalizedDay] = true;
        }
      });
    } 
    // If weekdays is already an object, use it directly if it has the correct structure
    else if (typeof weekdays === 'object') {
      Object.keys(formattedWeekdays).forEach(day => {
        if (weekdays.hasOwnProperty(day)) {
          formattedWeekdays[day] = Boolean(weekdays[day]);
        }
      });
    }
    
    const meeting = await Meeting.create({
      name,
      email,
      meetingname,
      aboutmeeting,
      duration,
      weekdays: formattedWeekdays,
      timeRange,
      createdAt,
    });
    
    // Ensure we're returning the meeting with the ID
    const responseData = {
      id: meeting.id,
      _id: meeting._id,
      name: meeting.name,
      email: meeting.email,
      meetingname: meeting.meetingname,
      aboutmeeting: meeting.aboutmeeting,
      duration: meeting.duration,
      weekdays: meeting.weekdays,
      timeRange: meeting.timeRange,
      createdAt: meeting.createdAt
    };
    
    res.status(201).json(responseData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: `Failed to create meeting ${error}` });
  }
};
