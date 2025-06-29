const Meeting = require('../models/Meeting');
const Availability = require('../models/Availability');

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
