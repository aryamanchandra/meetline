'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AvailabilityPage({ params }) {
  const { id } = params;
  const router = useRouter();
  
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
  
  // Days of the week
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  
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
  
  // Save availability and return to meeting page
  const saveAvailability = () => {
    // In a real app, you would save the availability to the server
    // For now, we'll just navigate back to the meeting page
    router.push(`/meeting/${id}`);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Link 
              href={`/meeting/${id}`}
              className="mr-4 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-xl font-bold text-gray-800">Your Availability</h1>
          </div>
          <button
            onClick={saveAvailability}
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
          >
            Save & Return
          </button>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Setup Card */}
        <section className="bg-white rounded-2xl shadow-xl overflow-hidden mb-10">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold text-white">Quick Setup</h2>
              <p className="text-blue-100">Apply preset hours to multiple days at once</p>
            </div>
            <div className="flex gap-3">
              <select
                value={batchEditMode}
                onChange={(e) => setBatchEditMode(e.target.value)}
                className="rounded-lg border-0 focus:ring-2 focus:ring-blue-500 text-gray-700 px-3 py-2"
              >
                <option value="weekdays">Weekdays (Mon-Fri)</option>
                <option value="weekends">Weekends (Sat-Sun)</option>
                <option value="all">All Days</option>
              </select>
              <button
                onClick={clearAvailabilityForMultipleDays}
                className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
              {hourPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => {
                    setSelectedPreset(preset);
                    applyPresetToMultipleDays();
                  }}
                  className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${
                    preset.name === selectedPreset.name
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-gray-200 hover:border-blue-200'
                  }`}
                >
                  <div className="font-medium mb-1">{preset.name}</div>
                  {preset.name !== "Full Day" && (
                    <div className="text-sm text-gray-500">{preset.start} - {preset.end}</div>
                  )}
                </button>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setUserAvailability({
                    Monday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
                    Tuesday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
                    Wednesday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
                    Thursday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
                    Friday: { mode: AVAILABILITY_MODES.PRESET_HOURS, start: "09:00", end: "17:00" },
                    Saturday: { mode: AVAILABILITY_MODES.NONE, start: "", end: "" },
                    Sunday: { mode: AVAILABILITY_MODES.NONE, start: "", end: "" }
                  });
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
              >
                Standard Work Week
              </button>
              <button
                onClick={() => {
                  const newAvailability = {};
                  days.forEach(day => {
                    newAvailability[day] = { mode: AVAILABILITY_MODES.FULL_DAY, start: "00:00", end: "23:59" };
                  });
                  setUserAvailability(newAvailability);
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
              >
                Always Available
              </button>
              <button
                onClick={() => {
                  const newAvailability = {};
                  days.forEach(day => {
                    newAvailability[day] = { mode: AVAILABILITY_MODES.NONE, start: "", end: "" };
                  });
                  setUserAvailability(newAvailability);
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
              >
                Clear All
              </button>
            </div>
          </div>
        </section>
        
        {/* Visual Calendar Week View */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Weekly Availability</h2>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-7 border-b">
              {days.map(day => {
                const isWeekend = day === "Saturday" || day === "Sunday";
                return (
                  <div 
                    key={day} 
                    className={`py-4 text-center font-medium ${isWeekend ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
            
            <div className="grid grid-cols-7 h-20">
              {days.map(day => {
                const dayAvailability = userAvailability[day];
                const isWeekend = day === "Saturday" || day === "Sunday";
                let bgColor;
                
                if (dayAvailability.mode === AVAILABILITY_MODES.NONE) {
                  bgColor = isWeekend ? 'bg-gray-50' : 'bg-gray-100';
                } else if (dayAvailability.mode === AVAILABILITY_MODES.FULL_DAY) {
                  bgColor = 'bg-green-100';
                } else {
                  bgColor = 'bg-blue-100';
                }
                
                return (
                  <div 
                    key={day}
                    className={`px-2 py-3 ${bgColor} relative hover:opacity-90 transition-opacity cursor-pointer`}
                    onClick={() => {
                      // Toggle between availability modes on click
                      const currentMode = dayAvailability.mode;
                      if (currentMode === AVAILABILITY_MODES.NONE) {
                        updateDayAvailability(day, AVAILABILITY_MODES.PRESET_HOURS, "09:00", "17:00");
                      } else if (currentMode === AVAILABILITY_MODES.PRESET_HOURS || currentMode === AVAILABILITY_MODES.CUSTOM_HOURS) {
                        updateDayAvailability(day, AVAILABILITY_MODES.FULL_DAY, "00:00", "23:59");
                      } else {
                        updateDayAvailability(day, AVAILABILITY_MODES.NONE);
                      }
                    }}
                  >
                    {dayAvailability.mode === AVAILABILITY_MODES.NONE ? (
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-gray-500 text-sm">Not Available</span>
                      </div>
                    ) : dayAvailability.mode === AVAILABILITY_MODES.FULL_DAY ? (
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-green-700 font-medium">Full Day</span>
                        <span className="text-green-600 text-xs">00:00 - 23:59</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full">
                        <span className="text-blue-700 font-medium">Available</span>
                        <span className="text-blue-600 text-xs">{dayAvailability.start} - {dayAvailability.end}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
        
        {/* Detailed Day-by-Day Setup */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Customize Each Day</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {days.map(day => {
              const dayAvailability = userAvailability[day];
              const isWeekend = day === "Saturday" || day === "Sunday";
              
              return (
                <div 
                  key={day} 
                  className={`bg-white rounded-xl shadow-lg overflow-hidden border-t-4 ${
                    dayAvailability.mode === AVAILABILITY_MODES.NONE 
                      ? 'border-gray-300' 
                      : dayAvailability.mode === AVAILABILITY_MODES.FULL_DAY
                        ? 'border-green-500'
                        : 'border-blue-500'
                  }`}
                >
                  <div className={`px-6 py-4 flex justify-between items-center ${
                    isWeekend ? 'bg-blue-50/30' : ''
                  }`}>
                    <h3 className="text-lg font-bold text-gray-800">{day}</h3>
                    <div className="flex space-x-1">
                      {["NONE", "FULL_DAY", "PRESET_HOURS"].map((mode) => (
                        <button
                          key={mode}
                          onClick={() => {
                            if (mode === "NONE") {
                              updateDayAvailability(day, AVAILABILITY_MODES.NONE);
                            } else if (mode === "FULL_DAY") {
                              updateDayAvailability(day, AVAILABILITY_MODES.FULL_DAY, "00:00", "23:59");
                            } else {
                              updateDayAvailability(day, AVAILABILITY_MODES.PRESET_HOURS, "09:00", "17:00");
                            }
                          }}
                          className={`p-1 rounded-md ${
                            (mode === "NONE" && dayAvailability.mode === AVAILABILITY_MODES.NONE) ||
                            (mode === "FULL_DAY" && dayAvailability.mode === AVAILABILITY_MODES.FULL_DAY) ||
                            (mode === "PRESET_HOURS" && (dayAvailability.mode === AVAILABILITY_MODES.PRESET_HOURS || dayAvailability.mode === AVAILABILITY_MODES.CUSTOM_HOURS))
                              ? 'bg-blue-100 text-blue-700' 
                              : 'text-gray-400 hover:bg-gray-100'
                          }`}
                        >
                          {mode === "NONE" ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          ) : mode === "FULL_DAY" ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    {dayAvailability.mode === AVAILABILITY_MODES.NONE ? (
                      <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-2 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-center">Not available on this day</p>
                      </div>
                    ) : dayAvailability.mode === AVAILABILITY_MODES.FULL_DAY ? (
                      <div className="flex flex-col items-center justify-center py-8 text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-center">Available all day</p>
                      </div>
                    ) : (
                      <div>
                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-500">00:00</span>
                            <span className="text-xs text-gray-500">12:00</span>
                            <span className="text-xs text-gray-500">23:59</span>
                          </div>
                          
                          <div className="h-14 relative">
                            {/* Time range visual background */}
                            <div className="absolute inset-0 bg-gray-100 rounded-lg"></div>
                            
                            {/* Time markings */}
                            <div className="absolute inset-0 flex">
                              {Array.from({ length: 24 }).map((_, i) => (
                                <div key={i} className="flex-1 border-r last:border-r-0 border-gray-200 flex items-end justify-center">
                                  {i % 3 === 0 && (
                                    <div className="h-2 w-px bg-gray-300 mb-1"></div>
                                  )}
                                </div>
                              ))}
                            </div>
                            
                            {/* Selected time range */}
                            <div 
                              className="absolute top-0 bottom-0 bg-blue-200 rounded-lg"
                              style={{
                                left: `${(parseInt(dayAvailability.start.split(':')[0]) / 24) * 100}%`,
                                right: `${100 - ((parseInt(dayAvailability.end.split(':')[0]) + (dayAvailability.end.split(':')[1] === '59' ? 1 : 0)) / 24) * 100}%`
                              }}
                            ></div>
                            
                            {/* Start handle */}
                            <div 
                              className="absolute top-0 bottom-0 w-6 bg-blue-600 rounded-l-lg cursor-ew-resize flex items-center justify-center"
                              style={{ 
                                left: `${(parseInt(dayAvailability.start.split(':')[0]) / 24) * 100}%`,
                                marginLeft: '-3px'
                              }}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                const slider = e.currentTarget.parentNode;
                                const sliderRect = slider.getBoundingClientRect();
                                
                                const handleMouseMove = (moveEvent) => {
                                  const newPosition = (moveEvent.clientX - sliderRect.left) / sliderRect.width;
                                  const newHour = Math.max(0, Math.min(parseInt(dayAvailability.end.split(':')[0]) - 1, Math.floor(newPosition * 24)));
                                  const newTime = `${newHour.toString().padStart(2, '0')}:00`;
                                  
                                  updateDayAvailability(
                                    day, 
                                    AVAILABILITY_MODES.CUSTOM_HOURS,
                                    newTime,
                                    dayAvailability.end
                                  );
                                };
                                
                                const handleMouseUp = () => {
                                  document.removeEventListener('mousemove', handleMouseMove);
                                  document.removeEventListener('mouseup', handleMouseUp);
                                };
                                
                                document.addEventListener('mousemove', handleMouseMove);
                                document.addEventListener('mouseup', handleMouseUp);
                              }}
                            >
                              <div className="h-8 w-1 bg-white rounded-full"></div>
                            </div>
                            
                            {/* End handle */}
                            <div 
                              className="absolute top-0 bottom-0 w-6 bg-blue-600 rounded-r-lg cursor-ew-resize flex items-center justify-center"
                              style={{ 
                                left: `${((parseInt(dayAvailability.end.split(':')[0]) + (dayAvailability.end.split(':')[1] === '59' ? 1 : 0)) / 24) * 100}%`,
                                marginLeft: '-3px'
                              }}
                              onMouseDown={(e) => {
                                e.preventDefault();
                                const slider = e.currentTarget.parentNode;
                                const sliderRect = slider.getBoundingClientRect();
                                
                                const handleMouseMove = (moveEvent) => {
                                  const newPosition = (moveEvent.clientX - sliderRect.left) / sliderRect.width;
                                  const newHour = Math.max(parseInt(dayAvailability.start.split(':')[0]) + 1, Math.min(24, Math.floor(newPosition * 24)));
                                  const newTime = newHour >= 24 ? "23:59" : `${newHour.toString().padStart(2, '0')}:00`;
                                  
                                  updateDayAvailability(
                                    day, 
                                    AVAILABILITY_MODES.CUSTOM_HOURS,
                                    dayAvailability.start,
                                    newTime
                                  );
                                };
                                
                                const handleMouseUp = () => {
                                  document.removeEventListener('mousemove', handleMouseMove);
                                  document.removeEventListener('mouseup', handleMouseUp);
                                };
                                
                                document.addEventListener('mousemove', handleMouseMove);
                                document.addEventListener('mouseup', handleMouseUp);
                              }}
                            >
                              <div className="h-8 w-1 bg-white rounded-full"></div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex space-x-3 mb-4">
                          <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-500 mb-1">Start Time</label>
                            <select
                              value={dayAvailability.start}
                              onChange={(e) => updateDayAvailability(
                                day, 
                                AVAILABILITY_MODES.CUSTOM_HOURS,
                                e.target.value,
                                dayAvailability.end
                              )}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              {Array.from({ length: 24 }).map((_, hour) => (
                                <option 
                                  key={hour} 
                                  value={`${hour.toString().padStart(2, '0')}:00`}
                                  disabled={hour >= parseInt(dayAvailability.end)}
                                >
                                  {hour.toString().padStart(2, '0')}:00
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="flex-1">
                            <label className="block text-xs font-medium text-gray-500 mb-1">End Time</label>
                            <select
                              value={dayAvailability.end}
                              onChange={(e) => updateDayAvailability(
                                day, 
                                AVAILABILITY_MODES.CUSTOM_HOURS,
                                dayAvailability.start,
                                e.target.value
                              )}
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              {Array.from({ length: 24 }).map((_, hour) => (
                                <option 
                                  key={`${hour}:00`} 
                                  value={`${hour.toString().padStart(2, '0')}:00`}
                                  disabled={hour <= parseInt(dayAvailability.start)}
                                >
                                  {hour.toString().padStart(2, '0')}:00
                                </option>
                              ))}
                              <option value="23:59">23:59</option>
                            </select>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2">
                          <button 
                            onClick={() => updateDayAvailability(day, AVAILABILITY_MODES.CUSTOM_HOURS, "08:00", "12:00")}
                            className="px-2 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                          >
                            Morning (8-12)
                          </button>
                          <button 
                            onClick={() => updateDayAvailability(day, AVAILABILITY_MODES.CUSTOM_HOURS, "12:00", "17:00")}
                            className="px-2 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                          >
                            Afternoon (12-17)
                          </button>
                          <button 
                            onClick={() => updateDayAvailability(day, AVAILABILITY_MODES.CUSTOM_HOURS, "17:00", "21:00")}
                            className="px-2 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                          >
                            Evening (17-21)
                          </button>
                          <button 
                            onClick={() => updateDayAvailability(day, AVAILABILITY_MODES.CUSTOM_HOURS, "09:00", "17:00")}
                            className="px-2 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm"
                          >
                            Work Hours (9-17)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        
        {/* Save Button */}
        <div className="mt-10 text-center">
          <button
            onClick={saveAvailability}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            Save Availability and Return
          </button>
        </div>
      </main>
    </div>
  );
} 