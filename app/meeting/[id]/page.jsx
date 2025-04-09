'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MeetingPage({ params }) {
  const { id } = params;
  
  // Timezone options
  const timezones = [
    { value: "UTC", label: "UTC (Coordinated Universal Time)" },
    { value: "America/New_York", label: "Eastern Time (ET) - New York" },
    { value: "America/Chicago", label: "Central Time (CT) - Chicago" },
    { value: "America/Denver", label: "Mountain Time (MT) - Denver" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT) - Los Angeles" },
    { value: "Asia/Kolkata", label: "India Standard Time (IST) - Mumbai" },
    { value: "Europe/London", label: "Greenwich Mean Time (GMT) - London" },
    { value: "Europe/Paris", label: "Central European Time (CET) - Paris" },
    { value: "Asia/Tokyo", label: "Japan Standard Time (JST) - Tokyo" }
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
  
  // Mocked meeting data for demo purposes
  const [meeting, setMeeting] = useState({
    id,
    title: "Weekly Team Sync",
    description: "Discuss project progress and plan next steps",
    organizer: "John Doe",
    participants: [
      { id: 1, name: "John Doe", role: "Product Manager", timezone: "America/New_York", selected: true },
      { id: 2, name: "Alice Smith", role: "Developer", timezone: "America/Los_Angeles", selected: true },
      { id: 3, name: "Bob Johnson", role: "Designer", timezone: "Europe/London", selected: true },
      { id: 4, name: "Carol Williams", role: "Marketing", timezone: "Asia/Tokyo", selected: true },
      { id: 5, name: "Dave Brown", role: "Sales", timezone: "America/Chicago", selected: true },
    ],
    dateRange: ["2023-05-01", "2023-05-07"],
    timeRange: ["09:00", "17:00"],
  });
  
  // Current timezone selection
  const [selectedTimezone, setSelectedTimezone] = useState("UTC");
  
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
  
  // Get selected participants 
  const getSelectedParticipants = () => {
    return meeting.participants.filter(p => p.selected);
  };
  
  // Toggle participant selection
  const toggleParticipantSelection = (participantId) => {
    const updatedParticipants = meeting.participants.map(p => 
      p.id === participantId ? { ...p, selected: !p.selected } : p
    );
    
    setMeeting({
      ...meeting,
      participants: updatedParticipants
    });
  };
  
  // Select/deselect all participants
  const toggleAllParticipants = (selectAll) => {
    const updatedParticipants = meeting.participants.map(p => ({
      ...p,
      selected: selectAll
    }));
    
    setMeeting({
      ...meeting,
      participants: updatedParticipants
    });
  };
  
  useEffect(() => {
    // In a real app, you would fetch this data from an API
    // and calculate availability based on the selected timezone
    const generateMockHeatmap = () => {
      const selectedParticipants = getSelectedParticipants();
      const data = {};
      days.forEach(day => {
        data[day] = {};
        timeSlots.forEach(time => {
          // Random availability between 0-selected participants count
          // In a real app, this would be calculated based on participant availability and time zones
          data[day][time] = selectedParticipants.length > 0 
            ? Math.floor(Math.random() * (selectedParticipants.length + 1))
            : 0;
        });
      });
      return data;
    };
    
    setHeatmapData(generateMockHeatmap());
  }, [meeting.participants, selectedTimezone]);
  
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
  
  // Selected preset for quick application
  const [selectedPreset, setSelectedPreset] = useState(hourPresets[0]);
  
  // Mode for batch editing (which days to apply changes to)
  const [batchEditMode, setBatchEditMode] = useState("weekdays"); // weekdays, weekends, all
  
  // Function to update availability for a single day
  const updateDayAvailability = (day, mode, start = "", end = "") => {
    setUserAvailability(prev => ({
      ...prev,
      [day]: { mode, start, end }
    }));
  };
  
  // Function to apply preset to multiple days
  const applyPresetToMultipleDays = () => {
    const daysToUpdate = 
      batchEditMode === "weekdays" ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] :
      batchEditMode === "weekends" ? ["Saturday", "Sunday"] :
      days; // all
    
    const newAvailability = { ...userAvailability };
    
    daysToUpdate.forEach(day => {
      if (selectedPreset.name === "Full Day") {
        newAvailability[day] = { 
          mode: AVAILABILITY_MODES.FULL_DAY, 
          start: selectedPreset.start, 
          end: selectedPreset.end 
        };
      } else {
        newAvailability[day] = { 
          mode: AVAILABILITY_MODES.PRESET_HOURS, 
          start: selectedPreset.start, 
          end: selectedPreset.end 
        };
      }
    });
    
    setUserAvailability(newAvailability);
  };
  
  // Clear availability for multiple days
  const clearAvailabilityForMultipleDays = () => {
    const daysToUpdate = 
      batchEditMode === "weekdays" ? ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] :
      batchEditMode === "weekends" ? ["Saturday", "Sunday"] :
      days; // all
    
    const newAvailability = { ...userAvailability };
    
    daysToUpdate.forEach(day => {
      newAvailability[day] = { mode: AVAILABILITY_MODES.NONE, start: "", end: "" };
    });
    
    setUserAvailability(newAvailability);
  };
  
  // Determine if a time slot is within the user's availability
  const isTimeInUserAvailability = (day, time) => {
    const dayAvailability = userAvailability[day];
    
    if (dayAvailability.mode === AVAILABILITY_MODES.NONE) {
      return false;
    }
    
    if (dayAvailability.mode === AVAILABILITY_MODES.FULL_DAY) {
      return true;
    }
    
    // For preset or custom hours, check if time is within range
    if (dayAvailability.start && dayAvailability.end) {
      return time >= dayAvailability.start && time <= dayAvailability.end;
    }
    
    return false;
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl border-t-4 border-blue-500 overflow-hidden mb-8">
          <div className="px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">{meeting.title}</h1>
                <p className="text-gray-600 mb-4">{meeting.description}</p>
                <div className="flex items-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  <p className="font-medium">Organized by: {meeting.organizer}</p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex items-center">
                <span className="text-gray-600 font-medium mr-2">{getSelectedParticipants().length} of {meeting.participants.length} Participants</span>
                <div className="flex -space-x-2">
                  {getSelectedParticipants().slice(0, 3).map((participant, index) => (
                    <div key={index} className="h-8 w-8 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-blue-800 font-medium text-xs">
                      {participant.name.charAt(0)}
                    </div>
                  ))}
                  {getSelectedParticipants().length > 3 && (
                    <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-600 font-medium text-xs">
                      +{getSelectedParticipants().length - 3}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Set Your Availability Banner */}
        <div className="mb-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-6 sm:px-8 sm:py-8 flex flex-col sm:flex-row justify-between items-center">
            <div className="mb-4 sm:mb-0 text-center sm:text-left">
              <h2 className="text-white text-xl font-bold mb-2">Set Your Availability</h2>
              <p className="text-blue-100 max-w-md">
                Let others know when you're free. Your input helps find the perfect meeting time for everyone.
              </p>
            </div>
            <Link 
              href={`/meeting/${id}/availability`} 
              className="px-6 py-3 bg-white text-blue-600 font-medium rounded-xl shadow-sm hover:shadow-md transition-all transform hover:-translate-y-1"
            >
              Manage Availability
            </Link>
          </div>
        </div>
        
        {/* Controls - Timezone Selection and Participant Filtering */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Timezone Selection */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-2">
              View Schedule in Timezone
            </label>
            <div className="relative">
              <select
                id="timezone"
                value={selectedTimezone}
                onChange={(e) => setSelectedTimezone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white pr-10"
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
          
          {/* Participant Selection Controls */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Filter Participants
              </label>
              <div className="flex space-x-2">
                <button 
                  onClick={() => toggleAllParticipants(true)}
                  className="text-xs px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                >
                  Select All
                </button>
                <button 
                  onClick={() => toggleAllParticipants(false)}
                  className="text-xs px-3 py-1.5 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                >
                  Deselect All
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 max-h-20 overflow-y-auto">
              {meeting.participants.map(participant => (
                <button 
                  key={participant.id}
                  onClick={() => toggleParticipantSelection(participant.id)}
                  className={`text-xs px-3 py-1.5 rounded-full flex items-center transition-colors ${
                    participant.selected 
                      ? 'bg-blue-100 text-blue-800 hover:bg-blue-200 border border-blue-200' 
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  <span className="mr-1.5">{participant.name}</span>
                  {participant.selected ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Heatmap Title and Legend */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Availability Heatmap</h2>
          <div className="bg-white rounded-xl shadow-md p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="text-gray-600">
              Viewing in {timezones.find(tz => tz.value === selectedTimezone)?.label}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-gray-100 rounded mr-2"></div>
                <span className="text-sm text-gray-600">No availability</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-100 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Low availability</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-300 rounded mr-2"></div>
                <span className="text-sm text-gray-600">Medium availability</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                <span className="text-sm text-gray-600">High availability</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Heatmap */}
        <div className="bg-white rounded-xl shadow-xl overflow-auto mb-8">
          <div className="min-w-[1000px]">
            {/* Header row with days */}
            <div className="grid grid-cols-[100px_repeat(7,1fr)] border-b">
              <div className="p-4 font-medium text-gray-500">Time</div>
              {days.map(day => {
                const isWeekend = day === "Saturday" || day === "Sunday";
                return (
                  <div 
                    key={day} 
                    className={`p-4 font-medium ${isWeekend ? 'text-blue-600 bg-blue-50/30' : 'text-gray-800'}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
            
            {/* Time slots rows */}
            {timeSlots.map(time => (
              <div key={time} className="grid grid-cols-[100px_repeat(7,1fr)] border-b last:border-0">
                <div className="p-4 font-medium text-gray-600">
                  {time}
                </div>
                {days.map(day => {
                  const selectedParticipants = getSelectedParticipants();
                  const count = heatmapData[day]?.[time] || 0;
                  const maxCount = selectedParticipants.length;
                  // Calculate opacity based on availability
                  const opacity = maxCount === 0 || count === 0 ? 0 : Math.max(0.2, count / maxCount);
                  const isSelected = selectedSlot && selectedSlot.day === day && selectedSlot.time === time;
                  
                  // Add weekend styling
                  const isWeekend = day === "Saturday" || day === "Sunday";
                  
                  return (
                    <button
                      key={`${day}-${time}`}
                      onClick={() => selectSlot(day, time)}
                      className={`m-1 p-3 rounded-md flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'ring-2 ring-blue-500 shadow-md' 
                          : 'hover:shadow'
                      } ${isWeekend && count === 0 ? 'bg-slate-50' : ''}`}
                      style={{ 
                        backgroundColor: isWeekend && count === 0 
                          ? 'rgba(241, 245, 249, 0.7)' // Light background for weekend cells
                          : `rgba(34, 197, 94, ${opacity})`,
                        cursor: count > 0 ? 'pointer' : 'default' 
                      }}
                    >
                      <span className={`font-medium ${count > (maxCount / 2) && maxCount > 0 ? 'text-white' : 'text-gray-800'}`}>
                        {maxCount > 0 ? `${count}/${maxCount}` : '0/0'}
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
          <div className="bg-white rounded-xl shadow-xl p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Selected Time Slot</h2>
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">{selectedSlot.day}</span> at <span className="font-medium">{selectedSlot.time}</span>
                  <span className="text-gray-500 ml-2">({timezones.find(tz => tz.value === selectedTimezone)?.label})</span>
                </p>
                <p className="text-sm text-gray-500">
                  {selectedSlot.count} out of {getSelectedParticipants().length} participants available
                </p>
              </div>
              <button
                onClick={confirmSelection}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Confirm This Time
              </button>
            </div>
          </div>
        )}
        
        {/* Participants List with Selection Controls */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Participants</h2>
            <div className="text-sm text-gray-500">{getSelectedParticipants().length} of {meeting.participants.length} selected</div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {meeting.participants.map((participant) => (
                <div 
                  key={participant.id} 
                  className={`bg-gray-50 rounded-lg p-4 transition-colors border-2 ${
                    participant.selected ? 'border-blue-100' : 'border-transparent'
                  } hover:shadow-md`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-medium mr-3 ${
                        participant.selected ? 'bg-blue-500' : 'bg-gray-300'
                      }`}>
                        {participant.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">{participant.name}</h3>
                        <p className="text-sm text-gray-500">{participant.role}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleParticipantSelection(participant.id)}
                      className={`h-6 w-6 rounded-full flex items-center justify-center transition-colors ${
                        participant.selected 
                          ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
                          : 'bg-gray-200 text-gray-500 hover:bg-gray-300'
                      }`}
                    >
                      {participant.selected ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {participant.timezone.replace('_', ' ')}
                    </div>
                    <div className={`text-xs px-2 py-0.5 rounded ${
                      participant.selected 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {participant.selected ? 'Included' : 'Excluded'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Create your own meeting button */}
        <div className="mt-8 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg hover:shadow-xl transition-all p-6 mb-4">
            <h3 className="text-white text-xl font-bold mb-2">Elevate Your Scheduling Experience</h3>
            <p className="text-blue-100 mb-4">Discover the power of seamless coordination with Timely</p>
            <Link href="/create-meeting" className="inline-flex items-center px-6 py-3 bg-white text-blue-700 font-medium rounded-lg hover:bg-blue-50 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Create Your Own Meeting
            </Link>
          </div>
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
} 