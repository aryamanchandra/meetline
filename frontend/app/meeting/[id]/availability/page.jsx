'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function AvailabilityPage({ params }) {
  const { id } = params;
  const router = useRouter();
  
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
    { value: "America/New_York", label: "Eastern Time (ET) - New York" },
    { value: "America/Chicago", label: "Central Time (CT) - Chicago" },
    { value: "America/Denver", label: "Mountain Time (MT) - Denver" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT) - Los Angeles" },
    { value: "Asia/Kolkata", label: "India Standard Time (IST) - Mumbai" },
    { value: "Europe/London", label: "Greenwich Mean Time (GMT) - London" },
    { value: "Europe/Paris", label: "Central European Time (CET) - Paris" },
    { value: "Asia/Tokyo", label: "Japan Standard Time (JST) - Tokyo" }
  ];
  
  // Meeting info state
  const [meetingInfo, setMeetingInfo] = useState({
    name: "",
    about: "",
    organizer: { name: "", email: "" },
    constraints: { weekdays: [] }
  });
  
  // Selected timezone
  const [selectedTimezone, setSelectedTimezone] = useState("UTC");
  
  // User information
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  
  // Days of the week
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
  // State for user availability preferences - now supports multiple time ranges per day
  const [userAvailability, setUserAvailability] = useState({
    Monday: [{ start: "09:00", end: "17:00" }],
    Tuesday: [{ start: "09:00", end: "17:00" }],
    Wednesday: [{ start: "09:00", end: "17:00" }],
    Thursday: [{ start: "09:00", end: "17:00" }],
    Friday: [{ start: "09:00", end: "17:00" }],
    Saturday: [{ start: "09:00", end: "17:00" }],
    Sunday: [{ start: "09:00", end: "17:00" }]
  });

  // Copy link state
  const [linkCopied, setLinkCopied] = useState(false);
  
  // Track applied presets for visual feedback
  const [appliedPresets, setAppliedPresets] = useState({
    weekdays: null, // 'work', 'morning', 'clear', or null
    weekend: null,   // 'clear' or null
    individual: {}   // Track individual day presets: { "Monday": "work", "Tuesday": "morning", etc. }
  });
  
  // Fetch meeting info when component mounts
  useEffect(() => {
    const fetchMeetingInfo = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/meeting/${id}/info`);
        console.log(response.data);
        // Ensure weekdays is an array
        let processedData = {...response.data};
        if (processedData.constraints && processedData.constraints.weekdays) {
          // Convert to array if it's not already
          if (!Array.isArray(processedData.constraints.weekdays)) {
            // If it's a comma-separated string
            if (typeof processedData.constraints.weekdays === 'string') {
              processedData.constraints.weekdays = processedData.constraints.weekdays.split(',').map(day => day.trim());
            } 
            // If it's an object with weekday keys
            else if (typeof processedData.constraints.weekdays === 'object') {
              processedData.constraints.weekdays = Object.keys(processedData.constraints.weekdays)
                .filter(key => processedData.constraints.weekdays[key]);
            }
            // Default to empty array if unknown format
            else {
              processedData.constraints.weekdays = [];
            }
          }
        }
        
        setMeetingInfo(processedData);
        
        // Update availability based on weekday constraints
        if (processedData.constraints && processedData.constraints.weekdays && processedData.constraints.weekdays.length > 0) {
          const allowedDays = processedData.constraints.weekdays;
          const updatedAvailability = {...userAvailability};
          
          // Clear availability for days not in the allowed list
          // Only if constraints are specified (non-empty array)
          days.forEach(day => {
            if (!allowedDays.includes(day)) {
              updatedAvailability[day] = [];
            }
          });
          
          setUserAvailability(updatedAvailability);
        }
      } catch (error) {
        console.error("Error fetching meeting info:", error);
      }
    };
    
    fetchMeetingInfo();
  }, [id]);
  
  // Function to add a time range to a day
  const addTimeRange = (day) => {
    setUserAvailability(prev => ({
      ...prev,
      [day]: [...prev[day], { start: "09:00", end: "17:00" }]
    }));
    
    // Clear the applied preset for this day since user manually added a time range
    setAppliedPresets(prev => ({
      ...prev,
      individual: {
        ...prev.individual,
        [day]: null
      }
    }));
  };
  
  // Function to remove a time range from a day
  const removeTimeRange = (day, index) => {
    setUserAvailability(prev => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== index)
    }));
    
    // Clear the applied preset for this day since user manually removed a time range
    setAppliedPresets(prev => ({
      ...prev,
      individual: {
        ...prev.individual,
        [day]: null
      }
    }));
  };
  
  // Function to update a specific time range
  const updateTimeRange = (day, index, start, end) => {
    setUserAvailability(prev => {
      const newRanges = [...prev[day]];
      newRanges[index] = { start, end };
      return {
        ...prev,
        [day]: newRanges
      };
    });
    
    // Clear the applied preset for this day since user manually changed the time
    setAppliedPresets(prev => ({
      ...prev,
      individual: {
        ...prev.individual,
        [day]: null
      }
    }));
  };
  
  // Function to apply common preset to a day
  const applyPreset = (day, preset) => {
    // Check if the day is allowed based on meeting constraints
    const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) 
      ? meetingInfo.constraints.weekdays 
      : [];
    
    const hasConstraints = weekdaysArray.length > 0;
    // Only apply if either no constraints exist or this day is in the constraints
    const isDayAllowed = !hasConstraints || weekdaysArray.includes(day);
      
    if (!isDayAllowed) {
      return; // Don't apply preset to days not allowed by the meeting
    }
    
    switch(preset) {
      case "clear":
        setUserAvailability(prev => ({
          ...prev,
          [day]: []
        }));
        break;
      case "work":
        setUserAvailability(prev => ({
          ...prev,
          [day]: [{ start: "09:00", end: "17:00" }]
        }));
        break;
      case "morning":
        setUserAvailability(prev => ({
          ...prev,
          [day]: [{ start: "08:00", end: "12:00" }]
        }));
        break;
      case "afternoon":
        setUserAvailability(prev => ({
          ...prev,
          [day]: [{ start: "13:00", end: "17:00" }]
        }));
        break;
      case "evening":
        setUserAvailability(prev => ({
          ...prev,
          [day]: [{ start: "18:00", end: "22:00" }]
        }));
        break;
    }
    
    // Track the applied preset for this individual day
    setAppliedPresets(prev => ({
      ...prev,
      individual: {
        ...prev.individual,
        [day]: preset
      }
    }));
  };
  
  // Apply a preset to weekdays
  const applyToWeekdays = (preset) => {
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) 
      ? meetingInfo.constraints.weekdays 
      : [];
    
    const hasConstraints = weekdaysArray.length > 0;
      
    // If no constraints, apply to all weekdays; otherwise only to allowed days
    const allowedWeekdays = !hasConstraints
      ? weekdays
      : weekdays.filter(day => weekdaysArray.includes(day));
    
    allowedWeekdays.forEach(day => applyPreset(day, preset));
    
    // Track the applied preset for visual feedback
    setAppliedPresets(prev => ({
      ...prev,
      weekdays: preset
    }));
  };
  
  // Apply a preset to weekend days
  const applyToWeekend = (preset) => {
    const weekend = ["Saturday", "Sunday"];
    const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) 
      ? meetingInfo.constraints.weekdays 
      : [];
    
    const hasConstraints = weekdaysArray.length > 0;
      
    // If no constraints, apply to all weekend days; otherwise only to allowed days
    const allowedWeekend = !hasConstraints
      ? weekend
      : weekend.filter(day => weekdaysArray.includes(day));
    
    allowedWeekend.forEach(day => applyPreset(day, preset));
    
    // Track the applied preset for visual feedback
    setAppliedPresets(prev => ({
      ...prev,
      weekend: preset
    }));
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
  
  // Save availability and return to meeting page
  const saveAvailability = async () => {
    // Data to send to the backend
    const dataToSend = {
      schedule: userAvailability,
      timezone: selectedTimezone,
      username: username,
      role: role
    };
    
    try {
      // Send data to backend
      await axios.post(`${BACKEND_URL}/availability/${id}/create`, dataToSend);
      console.log("Availability saved successfully");
      // Navigate back to meeting page
      router.push(`/meeting/${id}`);
    } catch (error) {
      console.error("Error saving availability:", error);
      // You could add error handling UI here
    }
  };
  
  // Get time options for select dropdowns
  const getTimeOptions = () => {
    const options = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute of ["00", "30"]) {
        options.push(`${hour.toString().padStart(2, "0")}:${minute}`);
      }
    }
    return options;
  };
  
  const timeOptions = getTimeOptions();
  
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Link 
              href={`/meeting/${id}`}
              className="mr-3 text-gray-500 hover:text-gray-800"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-lg font-medium text-gray-800">Availability Settings</h1>
          </div>
          <button
            onClick={saveAvailability}
            className="px-4 py-2 bg-black text-white font-medium rounded-md hover:bg-gray-800"
          >
            Save
          </button>
        </div>
      </header>
      
      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-medium text-gray-900">{meetingInfo.name || "Your Weekly Availability"}</h2>
          <p className="text-gray-500 mt-2">{meetingInfo.about || "Set times when you're available for meetings"}</p>
        </div>
        
        {/* Meeting Organizer Information */}
        <div className="mb-8 border border-gray-200 rounded-lg p-5 bg-gray-50">
          <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Meeting Organizer</h3>
          <div className="flex flex-col space-y-1">
            <p><span className="font-medium">Name:</span> {meetingInfo.organizer?.name || "Not specified"}</p>
            <p><span className="font-medium">Email:</span> {meetingInfo.organizer?.email || "Not specified"}</p>
          </div>
          
          {/* Copy Link Button */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button
              onClick={copyAvailabilityLink}
              className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              {linkCopied ? "Link Copied!" : "Copy Availability Link"}
            </button>
          </div>
        </div>
        
        {/* Meeting Constraints */}
        {meetingInfo.constraints?.weekdays && Array.isArray(meetingInfo.constraints.weekdays) && meetingInfo.constraints.weekdays.length > 0 && (
          <div className="mb-8 border border-gray-200 rounded-lg p-5">
            <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Meeting Constraints</h3>
            <div>
              <h4 className="font-medium text-gray-700 mb-2">Available Days:</h4>
              <div className="flex flex-wrap gap-2">
                {days.map(day => {
                  const isAvailable = meetingInfo.constraints.weekdays.includes(day);
                  return (
                    <span 
                      key={day}
                      className={`px-3 py-1 rounded-full text-sm ${
                        isAvailable
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-gray-100 text-gray-400 line-through'
                      }`}
                    >
                      {day}
                    </span>
                  );
                })}
              </div>
            </div>
            {meetingInfo.constraints.timeRange && (
              <div className="mt-4">
                <h4 className="font-medium text-gray-700 mb-2">Time Range:</h4>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {meetingInfo.constraints.timeRange.start} - {meetingInfo.constraints.timeRange.end}
                </span>
              </div>
            )}
            {meetingInfo.constraints.duration && (
              <div className="mt-4">
                <h4 className="font-medium text-gray-700 mb-2">Meeting Duration:</h4>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {meetingInfo.constraints.duration} minutes
                </span>
              </div>
            )}
          </div>
        )}
        
        {/* User Information */}
        <div className="mb-8 border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Your Information</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-black focus:border-black"
                placeholder="Enter your username"
                required
              />
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <input
                type="text"
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-black focus:border-black"
                placeholder="Enter your role (e.g., Developer, Manager)"
                required
              />
            </div>
          </div>
        </div>
        
        {/* Timezone Selection */}
        <div className="mb-8 border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Your Timezone</h3>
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
          <p className="mt-2 text-sm text-gray-500">All times are set according to this timezone</p>
        </div>
        
        {/* Quick Actions */}
        <div className="mb-8 border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-medium text-gray-700 uppercase tracking-wider mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => applyToWeekdays("work")}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                appliedPresets.weekdays === "work"
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-800"
              }`}
              disabled={
                (() => {
                  const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) ? meetingInfo.constraints.weekdays : [];
                  const hasConstraints = weekdaysArray.length > 0;
                  if (!hasConstraints) return false; // No constraints, enable button
                  
                  // Check if any weekday is in the constraints
                  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
                  return !weekdays.some(day => weekdaysArray.includes(day));
                })()
              }
            >
              Work Hours (M-F)
            </button>
            <button
              onClick={() => applyToWeekdays("morning")}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                appliedPresets.weekdays === "morning"
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-800"
              }`}
              disabled={
                (() => {
                  const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) ? meetingInfo.constraints.weekdays : [];
                  const hasConstraints = weekdaysArray.length > 0;
                  if (!hasConstraints) return false; // No constraints, enable button
                  
                  // Check if any weekday is in the constraints
                  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
                  return !weekdays.some(day => weekdaysArray.includes(day));
                })()
              }
            >
              Morning Hours (M-F)
            </button>
            <button
              onClick={() => applyToWeekdays("clear")}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                appliedPresets.weekdays === "clear"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-800"
              }`}
              disabled={
                (() => {
                  const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) ? meetingInfo.constraints.weekdays : [];
                  const hasConstraints = weekdaysArray.length > 0;
                  if (!hasConstraints) return false; // No constraints, enable button
                  
                  // Check if any weekday is in the constraints
                  const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
                  return !weekdays.some(day => weekdaysArray.includes(day));
                })()
              }
            >
              Clear Weekdays
            </button>
            <button
              onClick={() => applyToWeekend("clear")}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                appliedPresets.weekend === "clear"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-800"
              }`}
              disabled={
                (() => {
                  const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) ? meetingInfo.constraints.weekdays : [];
                  const hasConstraints = weekdaysArray.length > 0;
                  if (!hasConstraints) return false; // No constraints, enable button
                  
                  // Check if any weekend day is in the constraints
                  const weekend = ["Saturday", "Sunday"];
                  return !weekend.some(day => weekdaysArray.includes(day));
                })()
              }
            >
              Clear Weekend
            </button>
          </div>
          {/* Show applied preset indicator */}
          {(appliedPresets.weekdays || appliedPresets.weekend) && (
            <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
              <span className="font-medium">Applied:</span>
              {appliedPresets.weekdays && (
                <span className="ml-2">
                  {appliedPresets.weekdays === "work" && "Work Hours (M-F)"}
                  {appliedPresets.weekdays === "morning" && "Morning Hours (M-F)"}
                  {appliedPresets.weekdays === "clear" && "Cleared Weekdays"}
                </span>
              )}
              {appliedPresets.weekend && (
                <span className="ml-2">
                  {appliedPresets.weekend === "clear" && "Cleared Weekend"}
                </span>
              )}
            </div>
          )}
        </div>
        
        {/* Days Section */}
        <div className="space-y-5">
          {days.map(day => {
            const isWeekend = day === "Saturday" || day === "Sunday";
            const weekdaysArray = Array.isArray(meetingInfo.constraints?.weekdays) 
              ? meetingInfo.constraints.weekdays 
              : [];
            
            // Day is allowed if either:
            // 1. No constraints are specified (empty array)
            // 2. This day is included in the constraints
            const hasConstraints = weekdaysArray.length > 0;
            const isDayAllowed = !hasConstraints || weekdaysArray.includes(day);
            
            return (
              <div key={day} className={`border border-gray-200 rounded-lg overflow-hidden ${!isDayAllowed ? 'opacity-50' : ''}`}>
                <div className={`px-4 py-3 border-b border-gray-200 flex justify-between ${isWeekend ? 'bg-gray-50' : 'bg-white'}`}>
                  <div className="flex items-center">
                    <h3 className="font-medium text-gray-800">{day}</h3>
                    {!isDayAllowed && (
                      <span className="ml-2 text-xs text-red-500 font-medium">
                        (Not available for this meeting)
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="flex text-sm">
                      <button
                        onClick={() => applyPreset(day, "work")}
                        className={`px-2 py-1 rounded transition-colors ${
                          appliedPresets.individual[day] === "work"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                        disabled={!isDayAllowed}
                      >
                        9-5
                      </button>
                      <button
                        onClick={() => applyPreset(day, "morning")}
                        className={`px-2 py-1 rounded transition-colors ml-1 ${
                          appliedPresets.individual[day] === "morning"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                        disabled={!isDayAllowed}
                      >
                        AM
                      </button>
                      <button
                        onClick={() => applyPreset(day, "afternoon")}
                        className={`px-2 py-1 rounded transition-colors ml-1 ${
                          appliedPresets.individual[day] === "afternoon"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                        disabled={!isDayAllowed}
                      >
                        PM
                      </button>
                    </div>
                    <button
                      onClick={() => applyPreset(day, "clear")}
                      className={`px-2 py-1 rounded text-sm transition-colors ${
                        appliedPresets.individual[day] === "clear"
                          ? "bg-red-600 text-white hover:bg-red-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                      disabled={!isDayAllowed}
                    >
                      Clear
                    </button>
                  </div>
                </div>
                
                <div className="p-4">
                  {userAvailability[day].length === 0 ? (
                    <div className="text-center py-4 text-gray-500 text-sm italic">
                      Not available on this day
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {userAvailability[day].map((timeRange, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <select
                            value={timeRange.start}
                            onChange={(e) => updateTimeRange(day, index, e.target.value, timeRange.end)}
                            className="flex-1 p-2 text-sm border border-gray-300 rounded focus:ring-black focus:border-black"
                            disabled={!isDayAllowed}
                          >
                            {timeOptions.map(time => (
                              <option 
                                key={time} 
                                value={time}
                                disabled={time >= timeRange.end}
                              >
                                {time}
                              </option>
                            ))}
                          </select>
                          <span className="text-gray-400">to</span>
                          <select
                            value={timeRange.end}
                            onChange={(e) => updateTimeRange(day, index, timeRange.start, e.target.value)}
                            className="flex-1 p-2 text-sm border border-gray-300 rounded focus:ring-black focus:border-black"
                            disabled={!isDayAllowed}
                          >
                            {timeOptions.map(time => (
                              <option 
                                key={time} 
                                value={time}
                                disabled={time <= timeRange.start}
                              >
                                {time}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => removeTimeRange(day, index)}
                            className="p-2 text-gray-400 hover:text-gray-600"
                            disabled={!isDayAllowed}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <button
                    onClick={() => addTimeRange(day)}
                    className="mt-3 w-full px-3 py-2 flex justify-center items-center text-sm bg-white border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                    disabled={!isDayAllowed}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    Add Time Range
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Save Button */}
        <div className="mt-8 text-center">
          <button
            onClick={saveAvailability}
            className="px-6 py-2.5 bg-black text-white font-medium rounded-md hover:bg-gray-800"
          >
            Save Availability
          </button>
        </div>
      </main>
    </div>
  );
} 
