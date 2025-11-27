// src/components/LandingPage.js

import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-4 text-center">
      <h1 className="text-5xl font-bold text-green-700 mb-6">
        Welcome to the Hospital Management System
      </h1>
      <p className="max-w-xl text-gray-700 mb-8">
        Manage appointments, doctors, and patients seamlessly with our intuitive platform.
      </p>
      <button
        onClick={() => navigate('/appointments')}
        className="rounded bg-green-600 px-6 py-3 text-white text-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition"
      >
        Go to Appointments
      </button>
    </div>
  );
};

export default LandingPage;
