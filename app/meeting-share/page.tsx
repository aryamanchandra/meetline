'use client';

import { useState } from 'react';
import Image from 'next/image';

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
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <div className="mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-2">{meetingDetails.name}</h1>
        <p className="text-gray-600 dark:text-gray-300">Created by: {meetingDetails.createdBy}</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-6">Participant Information</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border rounded-md"
                required
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-md"
                required
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="role" className="block text-sm font-medium mb-1">Role</label>
            <input
              type="text"
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>
          
          <div>
            <label htmlFor="timezone" className="block text-sm font-medium mb-1">Timezone</label>
            <select
              id="timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              required
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Asia/Kolkata">India Standard Time (IST)</option>
              <option value="Europe/London">Greenwich Mean Time (GMT)</option>
              <option value="Europe/Paris">Central European Time (CET)</option>
              <option value="Asia/Tokyo">Japan Standard Time (JST)</option>
            </select>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium">Working Hours</label>
              <button
                type="button"
                onClick={handleAddWorkingHours}
                className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
              >
                Add Hours
              </button>
            </div>
            
            {workingHours.map((hours, index) => (
              <div key={index} className="flex items-center gap-4 mb-3">
                <div className="flex-1 flex gap-2 items-center">
                  <input
                    type="time"
                    value={hours.start}
                    onChange={(e) => handleWorkingHoursChange(index, 'start', e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-md"
                    required
                  />
                  <span>to</span>
                  <input
                    type="time"
                    value={hours.end}
                    onChange={(e) => handleWorkingHoursChange(index, 'end', e.target.value)}
                    className="flex-1 px-3 py-2 border rounded-md"
                    required
                  />
                </div>
                
                {workingHours.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveWorkingHours(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-8">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
