'use client';

import { useState } from 'react';

export default function MeetingShare() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [workingHours, setWorkingHours] = useState([{ start: '09:00', end: '17:00' }]);
  const [timezone, setTimezone] = useState('UTC');
  
  // Meeting details (would typically come from API/database)
  const meetingDetails = {
    name: "Weekly Team Sync",
    createdBy: "John Doe"
  };

  const handleAddWorkingHours = () => {
    setWorkingHours([...workingHours, { start: '', end: '' }]);
  };

  const handleWorkingHoursChange = (index, field, value) => {
    const updatedHours = [...workingHours];
    updatedHours[index][field] = value;
    setWorkingHours(updatedHours);
  };

  const handleRemoveWorkingHours = (index) => {
    const updatedHours = [...workingHours];
    updatedHours.splice(index, 1);
    setWorkingHours(updatedHours);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Format working hours for submission
    const formattedHours = workingHours.map(
      hours => `${hours.start}-${hours.end}`
    ).join(', ');
    
    console.log({
      name,
      email,
      role,
      workingHours: formattedHours,
      timezone
    });
    
    // Here you would typically submit to an API
    alert('Form submitted!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Header with soft shadow and accent border */}
        <div className="mb-10 bg-white rounded-xl shadow-sm border-t-4 border-blue-500 overflow-hidden">
          <div className="px-8 py-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-1">{meetingDetails.name}</h1>
            <p className="text-blue-600 font-medium">Created by: {meetingDetails.createdBy}</p>
          </div>
        </div>

        {/* Main form card */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800">Participant Information</h2>
            <p className="text-gray-500 mt-1">Please provide your details to join this meeting</p>
          </div>
          
          <form onSubmit={handleSubmit} className="px-8 py-6">
            <div className="space-y-6">
              {/* Name and Email row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="John Smith"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>
              
              {/* Role */}
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Your Role</label>
                <input
                  type="text"
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  placeholder="e.g. Developer, Designer, Product Manager"
                  required
                />
              </div>
              
              {/* Timezone */}
              <div>
                <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-1">Your Timezone</label>
                <select
                  id="timezone"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white"
                  required
                >
                  <option value="UTC">UTC (Coordinated Universal Time)</option>
                  <option value="America/New_York">Eastern Time (ET) - New York</option>
                  <option value="America/Chicago">Central Time (CT) - Chicago</option>
                  <option value="America/Denver">Mountain Time (MT) - Denver</option>
                  <option value="America/Los_Angeles">Pacific Time (PT) - Los Angeles</option>
                  <option value="Asia/Kolkata">India Standard Time (IST) - Mumbai</option>
                  <option value="Europe/London">Greenwich Mean Time (GMT) - London</option>
                  <option value="Europe/Paris">Central European Time (CET) - Paris</option>
                  <option value="Asia/Tokyo">Japan Standard Time (JST) - Tokyo</option>
                </select>
              </div>
              
              {/* Working Hours */}
              <div className="pt-2">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-gray-700">Working Hours</label>
                  <button
                    type="button"
                    onClick={handleAddWorkingHours}
                    className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    Add Hours
                  </button>
                </div>
                
                <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                  {workingHours.map((hours, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="flex-1 flex gap-3 items-center">
                        <input
                          type="time"
                          value={hours.start}
                          onChange={(e) => handleWorkingHoursChange(index, 'start', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white"
                          required
                        />
                        <span className="text-gray-500">to</span>
                        <input
                          type="time"
                          value={hours.end}
                          onChange={(e) => handleWorkingHoursChange(index, 'end', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white"
                          required
                        />
                      </div>
                      
                      {workingHours.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveWorkingHours(index)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">Add all your available working hours to help schedule the meeting efficiently.</p>
              </div>
              
              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Submit Availability
                </button>
              </div>
            </div>
          </form>
        </div>
        
        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Please submit your details to help us find the best meeting time for everyone.</p>
        </div>
      </div>
    </div>
  );
} 