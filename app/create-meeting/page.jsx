"use client";

import { useState } from "react";

export default function MeetingShare() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [meetingname, setMeetingname] = useState("");
  const [role, setRole] = useState("");
  const [workingHours, setWorkingHours] = useState([
    { start: "09:00", end: "17:00" },
  ]);
  const [timezone, setTimezone] = useState("UTC");
  const [generatedSlug, setGeneratedSlug] = useState("");

  const generateLink = () => {
    if (!meetingname.trim()) {
      alert("Please enter a meeting name.");
      return;
    }

    const slug = meetingname
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    const uniqueId = Math.random().toString(36).substr(2, 6);
    const finalSlug = `${slug}-${uniqueId}`;

    setGeneratedSlug(finalSlug);
  };
  const fullLink = `/share-meeting/${generatedSlug}`;

  const handleAddWorkingHours = () => {
    setWorkingHours([...workingHours, { start: "", end: "" }]);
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
    const formattedHours = workingHours
      .map((hours) => `${hours.start}-${hours.end}`)
      .join(", ");

    console.log({
      name,
      email,
      role,
      workingHours: formattedHours,
      timezone,
    });

    // Here you would typically submit to an API
    alert("Form submitted!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-8 lg:px-10">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-48 bg-blue-50/30 -z-10"></div>
        <div className="absolute top-60 right-20 w-64 h-64 bg-blue-50/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-60 left-20 w-80 h-80 bg-indigo-50/20 rounded-full blur-3xl -z-10"></div>

        {/* Header with soft shadow and accent border */}
        <div className="mb-12 bg-white rounded-2xl shadow-md border-t-4 border-blue-500 overflow-hidden transform transition-all hover:shadow-lg">
          <div className="px-10 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Create Meeting
            </h1>
          </div>
        </div>

        {/* Main form card */}
        <div className="bg-white rounded-2xl shadow-md overflow-hidden transform transition-all">
          <div className="px-10 py-8 border-b border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-800">
              Personal Information
            </h2>
            <p className="text-gray-500 mt-2">
              Please provide your details to create this meeting
            </p>
          </div>

          <form onSubmit={handleSubmit} className="px-10 py-8">
            <div className="space-y-8">
              {/* Name and Email row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-blue-600 transition-colors"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-gray-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all group-hover:border-blue-200"
                      placeholder="John Smith"
                      required
                    />
                  </div>
                </div>

                <div className="group">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-blue-600 transition-colors"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-gray-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all group-hover:border-blue-200"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Role */}
              <div className="group">
                <label
                  htmlFor="role"
                  className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-blue-600 transition-colors"
                >
                  Your Role
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                        clipRule="evenodd"
                      />
                      <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all group-hover:border-blue-200"
                    placeholder="e.g. Developer, Designer, Product Manager"
                    required
                  />
                </div>
              </div>
              {/*meeting name*/}
              <div className="group">
                <label
                  htmlFor="meetingname"
                  className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-blue-600 transition-colors"
                >
                  Meeting name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                      <path
                        fillRule="evenodd"
                        d="M2 15.5A1.5 1.5 0 013.5 14h12a.5.5 0 010 1h-12a.5.5 0 00-.5.5v.5a.5.5 0 001 0V15.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    id="meetingname"
                    value={meetingname}
                    onChange={(e) => setMeetingname(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all group-hover:border-blue-200"
                    placeholder="e.g. weekly meeting, project discussion, brainstorming"
                    required
                  />
                </div>
              </div>

              {/* Timezone */}
              <div className="group">
                <label
                  htmlFor="timezone"
                  className="block text-sm font-medium text-gray-700 mb-1 group-hover:text-blue-600 transition-colors"
                >
                  Your Timezone
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <select
                    id="timezone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all group-hover:border-blue-200 bg-white appearance-none"
                    required
                  >
                    <option value="UTC">
                      UTC (Coordinated Universal Time)
                    </option>
                    <option value="America/New_York">
                      Eastern Time (ET) - New York
                    </option>
                    <option value="America/Chicago">
                      Central Time (CT) - Chicago
                    </option>
                    <option value="America/Denver">
                      Mountain Time (MT) - Denver
                    </option>
                    <option value="America/Los_Angeles">
                      Pacific Time (PT) - Los Angeles
                    </option>
                    <option value="Asia/Kolkata">
                      India Standard Time (IST) - Mumbai
                    </option>
                    <option value="Europe/London">
                      Greenwich Mean Time (GMT) - London
                    </option>
                    <option value="Europe/Paris">
                      Central European Time (CET) - Paris
                    </option>
                    <option value="Asia/Tokyo">
                      Japan Standard Time (JST) - Tokyo
                    </option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="pt-2 group">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                    Working Hours
                  </label>
                  <button
                    type="button"
                    onClick={handleAddWorkingHours}
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all hover:shadow-sm"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 mr-2"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Add Hours
                  </button>
                </div>

                <div className="space-y-4 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 p-6 rounded-xl border border-blue-100/50">
                  {workingHours.map((hours, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 hover:bg-white p-2 rounded-lg transition-colors"
                    >
                      <div className="flex-1 flex gap-4 items-center">
                        <div className="relative flex-1">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-gray-400"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <input
                            type="time"
                            value={hours.start}
                            onChange={(e) =>
                              handleWorkingHoursChange(
                                index,
                                "start",
                                e.target.value
                              )
                            }
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                            required
                          />
                        </div>
                        <span className="text-gray-400 font-medium">to</span>
                        <div className="relative flex-1">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-gray-400"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                          <input
                            type="time"
                            value={hours.end}
                            onChange={(e) =>
                              handleWorkingHoursChange(
                                index,
                                "end",
                                e.target.value
                              )
                            }
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                            required
                          />
                        </div>
                      </div>

                      {workingHours.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveWorkingHours(index)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-full"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2 ml-1">
                  Add all your available working hours to help schedule the
                  meeting efficiently.
                </p>
              </div>

              {/* Generate Link Button */}
              <div className="mt-6">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={generateLink}
                    type="button"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Generate Link
                  </button>

                  <span className="text-gray-400 font-medium">to</span>

                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-gray-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Link Box Display */}
                {generatedSlug && (
                  <div className="mt-4 p-3 border border-gray-200 rounded-lg bg-gray-50 flex items-center justify-between">
                    <a
                      href={`https://yourdomain.com${fullLink}`}
                      className="text-sm text-blue-600 hover:text-blue-800 break-all"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {`https://yourdomain.com${fullLink}`}
                    </a>
                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(
                          `https://yourdomain.com${fullLink}`
                        )
                      }
                      className="ml-4 text-sm text-blue-600 hover:text-blue-800"
                    >
                      Copy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-10 text-center text-gray-500 text-sm">
          <p>
            Please submit your details to help us find the best meeting time for
            everyone.
          </p>
          <p className="mt-2 text-xs text-gray-400">Powered by Timely</p>
        </div>
      </div>
    </div>
  );
}
