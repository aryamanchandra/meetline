import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Log the request body for debugging
    console.log('Request body:', body);
    
    // Forward the request to the backend server
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:3001';
    console.log('Attempting to connect to:', `${backendUrl}/meeting/create-meeting`);
    
    // Make the request and properly handle the axios response
    const response = await axios.post(`${backendUrl}/meeting/create-meeting`, body, {
      headers: {
        'Content-Type': 'application/json',
        // Add any auth tokens or API keys if needed
        // 'Authorization': `Bearer ${process.env.API_TOKEN}`
      },
      // Debug info for response
      validateStatus: function (status) {
        console.log('Response status:', status);
        return status >= 200 && status < 300; // default
      }
    });
    
    // Log successful response 
    console.log('Success response:', response.data);
    
    // Axios puts the response data directly in response.data
    return NextResponse.json(response.data, { status: 201 });
    
  } catch (error) {
    console.error('Error creating meeting:', error);
    
    // Properly extract error message from axios error
    let errorMessage = "Failed to create meeting";
    let statusCode = 500;
    
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      errorMessage = error.response.data?.error || 
                    error.response.data?.message || 
                    `Server returned ${error.response.status}: ${error.response.statusText}`;
      statusCode = error.response.status;
      console.log("Response data:", error.response.data);
      console.log("Response status:", error.response.status);
      console.log("Response headers:", error.response.headers);
    } else if (error.request) {
      // The request was made but no response was received
      errorMessage = "No response received from server";
      console.log("Request:", error.request);
    } else {
      // Something happened in setting up the request that triggered an Error
      errorMessage = error.message;
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
} 