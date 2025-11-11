import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Leaderboard = () => {
  const [topUsers, setTopUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/leaderboard'
        );
        // Check response structure safely
        if (response.data && response.data.data) {
          setTopUsers(response.data.data);
        } else {
          setError('No leaderboard data found');
        }
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
        setError('Failed to load leaderboard');
      }
    };

    fetchLeaderboard();
  }, []);

  if (error) {
    return (
      <div className="p-6 text-center text-red-600 bg-red-50 rounded-xl shadow">
        ❌ {error}
      </div>
    );
  }

  if (topUsers.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600 bg-gray-50 rounded-xl shadow">
        ⏳ Loading leaderboard...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-xl text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        🏆 Top 10 Fitness Streaks
      </h2>

      <ol className="text-left space-y-3">
        {topUsers.map((user, index) => (
          <li
            key={user._id || index}
            className="flex justify-between bg-white p-3 rounded-lg shadow hover:bg-blue-50 transition"
          >
            <span>
              {index + 1}. {user?.userId?.name || 'Unknown User'}
            </span>
            <span className="font-semibold text-blue-600">
              🔥 {user.streakCount || 0} Days
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Leaderboard;
