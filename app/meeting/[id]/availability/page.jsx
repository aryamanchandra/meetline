'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function AvailabilityPage({ params }) {
  const { id } = params;
  const router = useRouter();
  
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
    Saturday: [],
    Sunday: []
  });
  
  // Function to add a time range to a day
  const addTimeRange = (day) => {
    setUserAvailability(prev => ({
      ...prev,
      [day]: [...prev[day], { start: "09:00", end: "17:00" }]
    }));
  };
  
  // Function to remove a time range from a day
  const removeTimeRange = (day, index) => {
    setUserAvailability(prev => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== index)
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
  };
  
  // Function to apply common preset to a day
  const applyPreset = (day, preset) => {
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
  };
  
  // Apply a preset to weekdays
  const applyToWeekdays = (preset) => {
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    weekdays.forEach(day => applyPreset(day, preset));
  };
  
  // Apply a preset to weekend days
  const applyToWeekend = (preset) => {
    const weekend = ["Saturday", "Sunday"];
    weekend.forEach(day => applyPreset(day, preset));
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
      await axios.post(`http://localhost:3001/availability/${id}/create`, dataToSend);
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
          <h2 className="text-2xl font-medium text-gray-900">Your Weekly Availability</h2>
          <p className="text-gray-500 mt-2">Set times when you're available for meetings</p>
        </div>
        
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
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded text-sm"
            >
              Work Hours (M-F)
            </button>
            <button
              onClick={() => applyToWeekdays("morning")}
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded text-sm"
            >
              Morning Hours (M-F)
            </button>
            <button
              onClick={() => applyToWeekdays("clear")}
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded text-sm"
            >
              Clear Weekdays
            </button>
            <button
              onClick={() => applyToWeekend("clear")}
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded text-sm"
            >
              Clear Weekend
            </button>
          </div>
        </div>
        
        {/* Days Section */}
        <div className="space-y-5">
          {days.map(day => {
            const isWeekend = day === "Saturday" || day === "Sunday";
            
            return (
              <div key={day} className="border border-gray-200 rounded-lg overflow-hidden">
                <div className={`px-4 py-3 border-b border-gray-200 flex justify-between ${isWeekend ? 'bg-gray-50' : 'bg-white'}`}>
                  <h3 className="font-medium text-gray-800">{day}</h3>
                  <div className="flex gap-2 items-center">
                    <div className="flex text-sm">
                      <button
                        onClick={() => applyPreset(day, "work")}
                        className="px-2 py-1 text-gray-700 hover:bg-gray-100 rounded"
                      >
                        9-5
                      </button>
                      <button
                        onClick={() => applyPreset(day, "morning")}
                        className="px-2 py-1 text-gray-700 hover:bg-gray-100 rounded ml-1"
                      >
                        AM
                      </button>
                      <button
                        onClick={() => applyPreset(day, "afternoon")}
                        className="px-2 py-1 text-gray-700 hover:bg-gray-100 rounded ml-1"
                      >
                        PM
                      </button>
                    </div>
                    <button
                      onClick={() => applyPreset(day, "clear")}
                      className="px-2 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm"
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