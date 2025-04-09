'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function MeetingPage({ params }) {
  const { id } = params;
  
  // Mocked meeting data for demo purposes
  const [meeting, setMeeting] = useState({
    id,
    title: "Weekly Team Sync",
    description: "Discuss project progress and plan next steps",
    organizer: "John Doe",
    participants: [
      { name: "John Doe", role: "Product Manager", timezone: "America/New_York" },
      { name: "Alice Smith", role: "Developer", timezone: "America/Los_Angeles" },
      { name: "Bob Johnson", role: "Designer", timezone: "Europe/London" },
      { name: "Carol Williams", role: "Marketing", timezone: "Asia/Tokyo" },
      { name: "Dave Brown", role: "Sales", timezone: "America/Chicago" },
    ],
    dateRange: ["2023-05-01", "2023-05-07"],
    timeRange: ["09:00", "17:00"],
  });
  
  // Days of the week for our heatmap
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  
  // Time slots (1-hour blocks)
  const timeSlots = [];
  for (let hour = 8; hour < 18; hour++) {
    const formattedHour = hour.toString().padStart(2, '0') + ":00";
    timeSlots.push(formattedHour);
  }
  
  // Generate heatmap data (mocked)
  // Higher numbers = more people available
  const [heatmapData, setHeatmapData] = useState({});
  
  useEffect(() => {
    // In a real app, you would fetch this data from an API
    const generateMockHeatmap = () => {
      const data = {};
      days.forEach(day => {
        data[day] = {};
        timeSlots.forEach(time => {
          // Random availability between 0-5 participants
          data[day][time] = Math.floor(Math.random() * (meeting.participants.length + 1));
        });
      });
      return data;
    };
    
    setHeatmapData(generateMockHeatmap());
  }, [meeting.participants.length]);
  
  // Get color intensity based on participant count
  const getAvailabilityColor = (count) => {
    const maxCount = meeting.participants.length;
    if (count === 0) return 'bg-gray-100';
    if (count === maxCount) return 'bg-green-500';
    
    const intensity = Math.floor((count / maxCount) * 100);
    return `bg-green-${Math.max(100, intensity * 4)}`;
  };
  
  // Handle slot selection
  const [selectedSlot, setSelectedSlot] = useState(null);
  
  const selectSlot = (day, time) => {
    setSelectedSlot({ day, time, count: heatmapData[day][time] });
  };
  
  const confirmSelection = () => {
    alert(`Selected meeting time: ${selectedSlot.day} at ${selectedSlot.time}`);
    // In a real app, you would call an API to schedule the meeting
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-md border-t-4 border-blue-500 overflow-hidden mb-8">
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
                <span className="text-gray-600 font-medium mr-2">{meeting.participants.length} Participants</span>
                <div className="flex -space-x-2">
                  {meeting.participants.slice(0, 3).map((participant, index) => (
                    <div key={index} className="h-8 w-8 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-blue-800 font-medium text-xs">
                      {participant.name.charAt(0)}
                    </div>
                  ))}
                  {meeting.participants.length > 3 && (
                    <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-gray-600 font-medium text-xs">
                      +{meeting.participants.length - 3}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Heatmap Legend */}
        <div className="bg-white rounded-lg shadow p-4 mb-6 flex items-center justify-between">
          <div className="text-lg font-medium text-gray-700">Availability Heatmap</div>
          <div className="flex items-center space-x-4">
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
        
        {/* Heatmap */}
        <div className="bg-white rounded-xl shadow-md overflow-auto mb-8">
          <div className="min-w-[800px]">
            {/* Header row with days */}
            <div className="grid grid-cols-[100px_repeat(5,1fr)] border-b">
              <div className="p-4 font-medium text-gray-500">Time</div>
              {days.map(day => (
                <div key={day} className="p-4 font-medium text-gray-800">{day}</div>
              ))}
            </div>
            
            {/* Time slots rows */}
            {timeSlots.map(time => (
              <div key={time} className="grid grid-cols-[100px_repeat(5,1fr)] border-b last:border-0">
                <div className="p-4 font-medium text-gray-600">
                  {time}
                </div>
                {days.map(day => {
                  const count = heatmapData[day]?.[time] || 0;
                  const maxCount = meeting.participants.length;
                  // Calculate opacity based on availability
                  const opacity = count === 0 ? 0 : Math.max(0.2, count / maxCount);
                  const isSelected = selectedSlot && selectedSlot.day === day && selectedSlot.time === time;
                  
                  return (
                    <button
                      key={`${day}-${time}`}
                      onClick={() => selectSlot(day, time)}
                      className={`m-1 p-3 rounded-md flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'ring-2 ring-blue-500 shadow-md' 
                          : 'hover:shadow'
                      }`}
                      style={{ 
                        backgroundColor: `rgba(34, 197, 94, ${opacity})`,
                        cursor: count > 0 ? 'pointer' : 'default' 
                      }}
                    >
                      <span className={`font-medium ${count > (maxCount / 2) ? 'text-white' : 'text-gray-800'}`}>
                        {count}/{maxCount}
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
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Selected Time Slot</h2>
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-4 md:mb-0">
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">{selectedSlot.day}</span> at <span className="font-medium">{selectedSlot.time}</span>
                </p>
                <p className="text-sm text-gray-500">
                  {selectedSlot.count} out of {meeting.participants.length} participants available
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
        
        {/* Participants List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800">Participants</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {meeting.participants.map((participant, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium mr-3">
                      {participant.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-800">{participant.name}</h3>
                      <p className="text-sm text-gray-500">{participant.role}</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mt-1 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {participant.timezone.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Back link */}
        <div className="mt-8 text-center">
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