import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaDumbbell, FaAppleAlt, FaSpa } from 'react-icons/fa';

const Dashboard = () => {
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/recommendations'
        );
        setRecommendation(response.data.data);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
        setError('Unable to fetch recommendations');
      }
    };

    fetchRecommendations();
  }, []);

  if (error)
    return <p className="text-center text-red-600 text-lg mt-10">{error}</p>;
  if (!recommendation)
    return (
      <p className="text-center text-gray-500 text-lg mt-10">
        Loading recommendations...
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-8 font-sans">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl mx-auto bg-white shadow-2xl rounded-3xl p-8 border border-green-200"
      >
        <h1 className="text-4xl font-extrabold text-center text-green-700 mb-6">
          🌿 AI-Powered Health Recommendations
        </h1>
        <h2 className="text-2xl text-center text-green-600 font-semibold mb-8">
          Goal: <span className="text-green-800">{recommendation.goal}</span>
        </h2>

        {/* Workout Plan Section */}
        <section className="mb-10">
          <div className="flex items-center mb-3">
            <FaDumbbell className="text-green-600 text-2xl mr-2" />
            <h3 className="text-2xl font-bold text-green-700">Workout Plan</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {recommendation.workoutPlan.map((w, index) => (
              <motion.div
                key={index}
                className="bg-green-50 p-5 rounded-xl shadow-md border border-green-200 hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="text-lg font-semibold text-green-800 mb-2">
                  {w.day} - {w.type}
                </h4>
                <ul className="list-disc list-inside text-gray-700 text-sm leading-relaxed">
                  {w.exercises.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Meal Plan Section */}
        <section className="mb-10">
          <div className="flex items-center mb-3">
            <FaAppleAlt className="text-green-600 text-2xl mr-2" />
            <h3 className="text-2xl font-bold text-green-700">Meal Plan</h3>
          </div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-green-50 p-5 rounded-xl shadow-md border border-green-200 space-y-2 text-gray-700"
          >
            {recommendation.mealPlan.map((meal, index) => (
              <li
                key={index}
                className="p-2 hover:bg-green-100 rounded-lg transition"
              >
                🥗 {meal}
              </li>
            ))}
          </motion.ul>
        </section>

        {/* Mindfulness Tips Section */}
        <section>
          <div className="flex items-center mb-3">
            <FaSpa className="text-green-600 text-2xl mr-2" />
            <h3 className="text-2xl font-bold text-green-700">
              Mindfulness Tips
            </h3>
          </div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-green-50 p-5 rounded-xl shadow-md border border-green-200 space-y-2 text-gray-700"
          >
            {recommendation.mindfulnessTips.map((tip, index) => (
              <li
                key={index}
                className="p-2 hover:bg-green-100 rounded-lg transition"
              >
                🌸 {tip}
              </li>
            ))}
          </motion.ul>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 mt-10">
          <p>💚 Stay healthy, stay mindful — AgriTech Wellness Dashboard</p>
        </footer>
      </motion.div>
    </div>
  );
};

export default Dashboard;
