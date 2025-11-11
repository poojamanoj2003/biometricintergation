import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 👈 navigation import

const StreakTracker = () => {
  const [streakData, setStreakData] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // 👈 initialize navigation

  const userId = '67310f8c8d1a1a1234567890'; // Demo user ID

  const handleWorkoutComplete = async () => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/streak/update',
        { userId }
      );
      setMessage(response.data.message);
      setStreakData(response.data.data);
    } catch (error) {
      setMessage('Error updating streak');
    }
  };

  // 🧭 navigate to leaderboard
  const handleGoToLeaderboard = () => {
    navigate('/leaderboard');
  };

  useEffect(() => {
    if (!streakData) return;
  }, [streakData]);

  return (
    <div className="p-6 max-w-xl mx-auto bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-xl text-center">
      <h2 className="text-3xl font-bold text-green-700 mb-3">
        🏅 Streak Tracker
      </h2>
      <p className="text-gray-600 mb-4">Stay consistent and earn rewards!</p>

      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={handleWorkoutComplete}
          className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
        >
          ✅ Mark Workout Complete
        </button>

        <button
          onClick={handleGoToLeaderboard}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          🏆 View Leaderboard
        </button>
      </div>

      {message && <p className="mt-4 text-green-800 font-medium">{message}</p>}

      {streakData && (
        <div className="mt-6">
          <h3 className="text-2xl text-green-700 font-semibold">
            🔥 Streak: {streakData.streakCount} Days
          </h3>
          <h4 className="text-xl mt-4 text-gray-700 font-semibold">
            🎖️ Badges:
          </h4>
          <ul className="flex justify-center gap-3 mt-2 flex-wrap">
            {streakData.badges.map((badge, index) => (
              <li
                key={index}
                className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg shadow"
              >
                {badge.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default StreakTracker;
