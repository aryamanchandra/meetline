"use client";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function CreateMeeting() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    meetingname: "",
    aboutmeeting: "",
    duration: 30,
    weekdays: {
      Monday: false,
      Tuesday: false,
      Wednesday: false,
      Thursday: false,
      Friday: false,
      Saturday: false,
      Sunday: false,
    },
    timeRange: {
      start: "09:00",
      end: "17:00",
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Validate backend URL is configured
  if (!BACKEND_URL) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Configuration Error</h1>
          <p className="text-gray-600 mb-6">Backend URL is not configured. Please check your environment variables.</p>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData({
        ...formData,
        [parent]: {
          ...formData[parent],
          [child]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const toggleWeekday = (day) => {
    setFormData({
      ...formData,
      weekdays: {
        ...formData.weekdays,
        [day]: !formData.weekdays[day],
      },
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Get selected weekdays as an array
      const selectedWeekdays = Object.keys(formData.weekdays).filter(
        (day) => formData.weekdays[day]
      );

      // Prepare the data according to what the backend expects
      const meetingData = {
        name: formData.name,
        email: formData.email,
        meetingname: formData.meetingname,
        aboutmeeting: formData.aboutmeeting,
        duration: formData.duration,
        weekdays: selectedWeekdays,
        timeRange: formData.timeRange,
      };

      const apiUrl = `${BACKEND_URL}/meeting/create-meeting`;

      // Send data to our Next.js API route
      const response = await axios.post(apiUrl, meetingData);

      // With axios, the response is in response.data
      const result = response.data;

      // Validate that we have a valid meeting ID before redirecting
      const meetingId = result.id || result._id;
      
      if (!meetingId || meetingId === 'undefined' || meetingId === 'null') {
        throw new Error('Meeting created but no valid ID returned from server');
      }

      // Ensure the meeting ID is a valid string
      if (typeof meetingId !== 'string' || meetingId.trim() === '') {
        throw new Error('Meeting ID is not a valid string');
      }

      // Redirect to the meeting page
      router.push(`/meeting/${meetingId}`);
    } catch (error) {
      console.error("Error creating meeting:", error);

      // Extract meaningful error message
      let errorMessage = "Failed to create meeting. Please try again.";

      if (error.response) {
        // The error has a response from the server
        errorMessage =
          error.response.data?.error ||
          error.response.data?.message ||
          `Error ${error.response.status}: ${error.response.statusText}`;
      }

      setError(errorMessage);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-800">
              Create a New Meeting
            </h1>
            <p className="text-gray-500 mt-1">
              Fill in the details to schedule your meeting
            </p>
          </div>

          {error && (
            <div className="mx-8 mt-6 p-4 bg-red-50 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="px-8 py-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="meetingname"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Meeting Title
              </label>
              <input
                type="text"
                id="meetingname"
                name="meetingname"
                required
                value={formData.meetingname}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Weekly Team Sync"
              />
            </div>

            <div>
              <label
                htmlFor="aboutmeeting"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Description
              </label>
              <textarea
                id="aboutmeeting"
                name="aboutmeeting"
                rows="3"
                value={formData.aboutmeeting}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Discuss project progress and next steps"
              ></textarea>
            </div>

            <div>
              <label
                htmlFor="duration"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Meeting Duration
              </label>
              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="60">1 hour</option>
                <option value="90">1.5 hours</option>
                <option value="120">2 hours</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Available Days
              </label>
              <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                {Object.keys(formData.weekdays).map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleWeekday(day)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      formData.weekdays[day]
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    aria-pressed={formData.weekdays[day]}
                  >
                    {day.substring(0, 1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="timeRange.start"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Earliest Start Time
                </label>
                <input
                  type="time"
                  id="timeRange.start"
                  name="timeRange.start"
                  required
                  value={formData.timeRange.start}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label
                  htmlFor="timeRange.end"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Latest End Time
                </label>
                <input
                  type="time"
                  id="timeRange.end"
                  name="timeRange.end"
                  required
                  value={formData.timeRange.end}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Link
                href="/"
                className="px-6 py-3 mr-4 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70"
              >
                {isSubmitting ? "Creating..." : "Create Meeting"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
