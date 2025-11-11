// src/components/WeeklySummary.jsx
import React, { useState } from 'react';
import axios from 'axios';

const WeeklySummary = () => {
  const [message, setMessage] = useState('');
  const base = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

  const handleSend = async () => {
    try {
      // Optionally create API to return summary instead of sending
      await axios.post(`${base}/notification/weeklySummary`); // if implemented
      setMessage('Weekly summaries triggered (check emails)');
    } catch (err) {
      setMessage('Error triggering weekly summary');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h3 className="text-lg font-semibold">Weekly Summary</h3>
      <p className="text-sm text-gray-600 mb-3">
        Send weekly summary emails to all users (admin action).
      </p>
      <button
        onClick={handleSend}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Send Now
      </button>
      {message && <p className="mt-3 text-sm">{message}</p>}
    </div>
  );
};

export default WeeklySummary;
