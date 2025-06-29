'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function MeetingPage({ params }) {
  const { id } = params;
  
  // Validate that we have a valid meeting ID
  if (!id || id === 'undefined') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Invalid Meeting</h1>
          <p className="text-gray-600 mb-6">The meeting ID is invalid or missing.</p>
          <Link 
            href="/create-meeting" 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create New Meeting
          </Link>
        </div>
      </div>
    );
  }
  
  // Timezone options
  const timezones = [
    { value: "UTC", label: "UTC (Coordinated Universal Time)" },
    { value: "EST", label: "Eastern Time (ET) - New York" },
    { value: "CST", label: "Central Time (CT) - Chicago" }, 
    { value: "MST", label: "Mountain Time (MT) - Denver" },
    { value: "PST", label: "Pacific Time (PT) - Los Angeles" },
    { value: "IST", label: "India Standard Time (IST) - Mumbai" },
    { value: "GMT", label: "Greenwich Mean Time (GMT) - London" },
    { value: "CET", label: "Central European Time (CET) - Paris" },
    { value: "JST", label: "Japan Standard Time (JST) - Tokyo" }
  ];
  
  // Common hour presets
  const hourPresets = [
    { name: "Work Hours (9-5)", start: "09:00", end: "17:00" },
    { name: "Morning (8-12)", start: "08:00", end: "12:00" },
    { name: "Afternoon (13-17)", start: "13:00", end: "17:00" },
    { name: "Evening (18-22)", start: "18:00", end: "22:00" },
    { name: "Full Day", start: "00:00", end: "23:59" }
  ];
  
  // Availability modes
  const AVAILABILITY_MODES = {
    NONE: 'none',
    FULL_DAY: 'full_day',
    PRESET_HOURS: 'preset_hours',
    CUSTOM_HOURS: 'custom_hours'
  };
  
  // Meeting data state
  const [meeting, setMeeting] = useState({
    id,
    title: "",
    description: "",
    organizer: { name: "", email: "" },
    participants: [],
    constraints: {
      duration: 0,
      weekdays: [],
      timeRange: ["09:00", "17:00"]
    }
  });
  
  // Loading state
  const [loading, setLoading] = useState(true);
  
  // Fetch meeting data
  useEffect(() => {
    const fetchMeetingData = async () => {
      try {
        setLoading(true);
        
        // Fetch meeting info
        const infoResponse = await fetch(`${BACKEND_URL}/meeting/${id}/info`);
        if (!infoResponse.ok) throw new Error('Failed to fetch meeting info');
        const meetingInfo = await infoResponse.json();
        
        // Fetch participants
        const participantsResponse = await fetch(`${BACKEND_URL}/meeting/${id}/participants`);
        if (!participantsResponse.ok) throw new Error('Failed to fetch participants');
        const participants = await participantsResponse.json();
        
        // Update meeting state with fetched data
        setMeeting({
          id: meetingInfo.id,
          title: meetingInfo.name,
          description: meetingInfo.about,
          organizer: meetingInfo.organizer,
          participants: participants.map(p => ({
            ...p,
            name: p.username, // Map username to name for compatibility with existing code
            selected: true
          })),
          constraints: meetingInfo.constraints,
          timeRange: meetingInfo.constraints.timeRange
        });
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching meeting data:', error);
        setLoading(false);
      }
    };
    
    fetchMeetingData();
  }, [id]);
  
  // Current timezone selection
  const [selectedTimezone, setSelectedTimezone] = useState("UTC");
  
  // Get all unique roles and initialize role filtering
  const [selectedRoles, setSelectedRoles] = useState({});
  
  // Initialize selected roles when participants data is loaded
  useEffect(() => {
    if (meeting.participants.length > 0) {
      const roles = {};
      meeting.participants.forEach(p => {
        if (p.role) roles[p.role] = true;
      });
      setSelectedRoles(roles);
    }
  }, [meeting.participants]);
  
  // Days of the week for our heatmap
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
  // Time slots (1-hour blocks)
  const timeSlots = [];
  for (let hour = 8; hour < 18; hour++) {
    const formattedHour = hour.toString().padStart(2, '0') + ":00";
    timeSlots.push(formattedHour);
  }
  
  // Generate heatmap data (mocked)
  // Higher numbers = more people available
  const [heatmapData, setHeatmapData] = useState({});
  
  // Link copy state
  const [linkCopied, setLinkCopied] = useState(false);
  
  // Get participants filtered by selected roles
  const getFilteredParticipants = () => {
    return meeting.participants.filter(p => p.role && selectedRoles[p.role]);
  };
  
  // Toggle role selection
  const toggleRoleSelection = (role) => {
    setSelectedRoles({
      ...selectedRoles,
      [role]: !selectedRoles[role]
    });
  };
  
  // Select/deselect all roles
  const toggleAllRoles = (selectAll) => {
    const updatedRoles = {};
    Object.keys(selectedRoles).forEach(role => {
      updatedRoles[role] = selectAll;
    });
    setSelectedRoles(updatedRoles);
  };
  
  // Get all unique roles
  const getAllRoles = () => {
    return [...new Set(meeting.participants.map(p => p.role).filter(Boolean))];
  };
  
  // Copy availability link to clipboard
  const copyAvailabilityLink = () => {
    const link = `${window.location.origin}/meeting/${id}/availability`;
    navigator.clipboard.writeText(link);
    setLinkCopied(true);
    
    // Reset copy status after 2 seconds
    setTimeout(() => {
      setLinkCopied(false);
    }, 2000);
  };
  
  useEffect(() => {
    // Fetch heatmap data from backend instead of generating mock data
    const fetchHeatmapData = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/meeting/${id}/heatmap/${selectedTimezone}`);
        if (!response.ok) {
          throw new Error('Failed to fetch heatmap data');
        }
        
        const data = await response.json();
        
        // Convert backend data format to match our component's expected format
        // The API returns lowercase day names, but our component uses proper case
        const formattedData = {};
        
        // Map lowercase day names to proper case
        const dayMapping = {
          'monday': 'Monday',
          'tuesday': 'Tuesday',
          'wednesday': 'Wednesday',
          'thursday': 'Thursday',
          'friday': 'Friday',
          'saturday': 'Saturday',
          'sunday': 'Sunday'
        };
        
        // Convert the data format
        Object.keys(data).forEach(day => {
          const properDay = dayMapping[day];
          formattedData[properDay] = {};
          
          // Copy time slots
          Object.keys(data[day]).forEach(time => {
            formattedData[properDay][time] = data[day][time];
          });
        });
        
        setHeatmapData(formattedData);
      } catch (error) {
        console.error('Error fetching heatmap data:', error);
        // Fallback to empty data structure if fetch fails
        const emptyData = {};
        days.forEach(day => {
          emptyData[day] = {};
        });
        setHeatmapData(emptyData);
      }
    };
    
    fetchHeatmapData();
  }, [id, selectedTimezone, selectedRoles]);
  
  // Handle slot selection
  const [selectedSlot, setSelectedSlot] = useState(null);
  
  const selectSlot = (day, time) => {
    const count = heatmapData[day]?.[time] || 0;
    if (count > 0) {
      setSelectedSlot({ day, time, count });
    }
  };
  
  const confirmSelection = () => {
    alert(`Selected meeting time: ${selectedSlot.day} at ${selectedSlot.time} (${selectedTimezone})`);
    // In a real app, you would call an API to schedule the meeting
  };
  
  // State for user availability preferences
  const [userAvailability, setUserAvailability] = useState({
    Monday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
    Tuesday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
    Wednesday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
    Thursday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
    Friday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
    Saturday: { mode: AVAILABILITY_MODES.NONE, start: "", end: "" },
    Sunday: { mode: AVAILABILITY_MODES.NONE, start: "", end: "" }
  });
  
  // State to track if participants list is visible
  const [isParticipantsVisible, setIsParticipantsVisible] = useState(false);
  
  // Toggle participants list visibility
  const toggleParticipantsVisibility = () => {
    setIsParticipantsVisible(!isParticipantsVisible);
  };
  
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-8">
          <div className="px-6 py-5">
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <h1 className="text-xl font-medium text-gray-800 mb-2">{meeting.title}</h1>
                <p className="text-gray-600 mb-3">{meeting.description}</p>
                <div className="flex items-center text-gray-500 text-sm">
                  <span className="font-medium">Organized by: {meeting.organizer.name}</span>
                  {meeting.organizer.email && (
                    <span className="ml-2">({meeting.organizer.email})</span>
                  )}
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex items-center">
                <span className="text-gray-600 mr-3">{getFilteredParticipants().length} participants</span>
                <div className="flex -space-x-2">
                  {getFilteredParticipants().slice(0, 3).map((participant, index) => (
                    <div key={index} className="h-8 w-8 rounded-full bg-gray-100 border border-white flex items-center justify-center text-gray-600 font-medium text-xs">
                      {participant.name ? participant.name.charAt(0) : participant.username ? participant.username.charAt(0) : '?'}
                    </div>
                  ))}
                  {getFilteredParticipants().length > 3 && (
                    <div className="h-8 w-8 rounded-full bg-gray-200 border border-white flex items-center justify-center text-gray-600 font-medium text-xs">
                      +{getFilteredParticipants().length - 3}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Set Your Availability Banner */}
        <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden">
          <div className="px-6 py-5 flex flex-col sm:flex-row justify-between items-center">
            <div className="mb-4 sm:mb-0">
              <h2 className="text-lg font-medium text-gray-800 mb-1">Set Your Availability</h2>
              <p className="text-gray-500 text-sm">
                Let others know when you're free to help find the best meeting time
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <button
                onClick={copyAvailabilityLink}
                className="flex items-center px-4 py-2 bg-white border border-gray-300 text-gray-700 font-medium rounded-md hover:bg-gray-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                {linkCopied ? "Link Copied!" : "Copy Link"}
              </button>
              <Link 
                href={`/meeting/${id}/availability`} 
                className="px-4 py-2 bg-black text-white font-medium rounded-md hover:bg-gray-800 text-center"
              >
                Manage Availability
              </Link>
            </div>
          </div>
        </div>
        
        {/* Controls - Timezone Selection and Role Filtering */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Timezone Selection */}
          <div className="border border-gray-200 rounded-lg p-5">
            <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 uppercase tracking-wider mb-3">
              View Schedule in Timezone
            </label>
            <div className="relative">
              <select
                id="timezone"
                value={selectedTimezone}
                onChange={(e) => setSelectedTimezone(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-black focus:border-black appearance-none bg-white pr-10"
              >
                {timezones.map(tz => (
                  <option key={tz.value} value={tz.value}>{tz.label}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Role Selection Controls */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700 uppercase tracking-wider">
                Filter by Role
              </label>
              <div className="flex space-x-2">
                <button 
                  onClick={() => toggleAllRoles(true)}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                >
                  Select All
                </button>
                <button 
                  onClick={() => toggleAllRoles(false)}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                >
                  Clear All
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {getAllRoles().map(role => (
                <button 
                  key={role}
                  onClick={() => toggleRoleSelection(role)}
                  className={`text-xs px-3 py-1.5 rounded border ${
                    selectedRoles[role] 
                      ? 'bg-gray-800 text-white border-gray-800' 
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Participants List */}
        <div className="mb-8 border border-gray-200 rounded-lg overflow-hidden">
          <div 
            className="px-6 py-4 border-b border-gray-200 flex justify-between items-center cursor-pointer"
            onClick={toggleParticipantsVisibility}
          >
            <h2 className="text-lg font-medium text-gray-800">Participants</h2>
            <button className="text-gray-500">
              {isParticipantsVisible ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>
          
          {isParticipantsVisible && (
            <div className="px-6 py-4 space-y-4">
              <div className="flex justify-between items-center mb-3 border-b border-gray-200 pb-3">
                <div className="grid grid-cols-3 w-full">
                  <span className="text-sm font-medium text-gray-500">Name</span>
                  <span className="text-sm font-medium text-gray-500">Role</span>
                  <span className="text-sm font-medium text-gray-500">Timezone</span>
                </div>
              </div>
              
              {meeting.participants.map((participant, index) => (
                <div 
                  key={index} 
                  className={`flex items-center justify-between py-2 border-b border-gray-100 last:border-0 ${
                    participant.role && selectedRoles[participant.role] ? 'opacity-100' : 'opacity-50'
                  }`}
                >
                  <div className="grid grid-cols-3 w-full">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium text-xs mr-3">
                        {participant.name ? participant.name.charAt(0) : participant.username.charAt(0)}
                      </div>
                      <span className="text-gray-800">{participant.name || participant.username}</span>
                    </div>
                    <span className="text-gray-600 flex items-center">
                      {participant.role && (
                        <span className="px-2 py-1 bg-gray-100 text-xs rounded-full">{participant.role}</span>
                      )}
                    </span>
                    <span className="text-gray-600 flex items-center">{participant.timezone}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Heatmap Title and Legend */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-gray-800 mb-3">Availability Heatmap</h2>
          <div className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Viewing in {timezones.find(tz => tz.value === selectedTimezone)?.label}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-100 rounded mr-1"></div>
                <span className="text-xs text-gray-600">None</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-300 rounded mr-1"></div>
                <span className="text-xs text-gray-600">Low</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-500 rounded mr-1"></div>
                <span className="text-xs text-gray-600">Medium</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-700 rounded mr-1"></div>
                <span className="text-xs text-gray-600">High</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Heatmap */}
        <div className="border border-gray-200 rounded-lg overflow-auto mb-8">
          <div className="min-w-[800px]">
            {/* Header row with days */}
            <div className="grid grid-cols-[100px_repeat(7,1fr)] border-b border-gray-200">
              <div className="p-3 font-medium text-gray-500 text-sm">Time</div>
              {days.map(day => {
                const isWeekend = day === "Saturday" || day === "Sunday";
                return (
                  <div 
                    key={day} 
                    className={`p-3 font-medium text-sm ${isWeekend ? 'text-gray-400 bg-gray-50' : 'text-gray-700'}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
            
            {/* Time slots rows */}
            {timeSlots.map(time => (
              <div key={time} className="grid grid-cols-[100px_repeat(7,1fr)] border-b border-gray-200 last:border-0">
                <div className="p-3 font-medium text-sm text-gray-500">
                  {time}
                </div>
                {days.map(day => {
                  const filteredParticipants = getFilteredParticipants();
                  const count = heatmapData[day]?.[time] || 0;
                  const maxCount = filteredParticipants.length;
                  // Calculate level based on availability
                  const level = maxCount === 0 || count === 0 ? 0 : Math.ceil((count / maxCount) * 3);
                  const isSelected = selectedSlot && selectedSlot.day === day && selectedSlot.time === time;
                  const isWeekend = day === "Saturday" || day === "Sunday";
                  
                  // Get background color based on level
                  let bgColor = "bg-white";
                  if (count > 0) {
                    if (level === 1) bgColor = "bg-gray-200";
                    else if (level === 2) bgColor = "bg-gray-400";
                    else if (level === 3) bgColor = "bg-gray-600";
                  } else if (isWeekend) {
                    bgColor = "bg-gray-50";
                  }
                  
                  return (
                    <button
                      key={`${day}-${time}`}
                      onClick={() => selectSlot(day, time)}
                      className={`m-1 p-2 rounded text-center transition-all ${
                        isSelected ? 'ring-2 ring-black' : ''
                      } ${bgColor} ${count > 0 ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
                    >
                      <span className={`text-xs font-medium ${level >= 2 ? 'text-white' : 'text-gray-700'}`}>
                        {count > 0 ? `${count}/${maxCount}` : '-'}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        
        {/* Selected time info */}
        {selectedSlot && (
          <div className="border border-gray-200 rounded-lg p-5 mb-8">
            <h2 className="text-lg font-medium text-gray-800 mb-3">Selected Time Slot</h2>
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-700 mb-1">
                  <span className="font-medium">{selectedSlot.day}</span> at <span className="font-medium">{selectedSlot.time}</span>
                </p>
                <p className="text-sm text-gray-500">
                  {selectedSlot.count} out of {getFilteredParticipants().length} participants available
                </p>
              </div>
              <button
                onClick={confirmSelection}
                className="px-4 py-2 bg-black text-white font-medium rounded-md hover:bg-gray-800"
              >
                Confirm This Time
              </button>
            </div>
          </div>
        )}
        
        {/* Create your own meeting button */}
        <div className="text-center mt-8">
          <Link 
            href="/create-meeting" 
            className="inline-block px-5 py-2.5 bg-black text-white font-medium rounded-md hover:bg-gray-800 mb-4"
          >
            Create Your Own Meeting
          </Link>
          <div>
            <Link href="/" className="text-gray-600 hover:text-gray-800 text-sm">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 
