import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BiometricInput.css';

const BiometricInputPage = () => {
  const [biometric, setBiometric] = useState({
    heartRate: '',
    sleepHours: '',
    steps: '',
    calories: '',
    bmi: '',
  });
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  // Fetch biometric history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          'http://localhost:5000/api/biometric/history',
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setHistory(res.data);
      } catch (err) {
        console.error(err.response?.data?.message || err.message);
      }
    };
    if (token) fetchHistory();
  }, [token]);

  // Handle input
  const handleChange = e => {
    setBiometric({ ...biometric, [e.target.name]: e.target.value });
  };

  // Submit biometric data
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:5000/api/biometric/add',
        biometric,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessage(res.data.message || 'Biometric data added!');
      setBiometric({
        heartRate: '',
        sleepHours: '',
        steps: '',
        calories: '',
        bmi: '',
      });
      // Refresh history
      const updatedHistory = await axios.get(
        'http://localhost:5000/api/biometric/history',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setHistory(updatedHistory.data);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error adding data');
    }
  };

  return (
    <div className="biometric-container">
      <h2>Biometric Input</h2>
      <form onSubmit={handleSubmit} className="biometric-form">
        <input
          type="number"
          name="heartRate"
          placeholder="Heart Rate"
          value={biometric.heartRate}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="sleepHours"
          placeholder="Sleep Hours"
          value={biometric.sleepHours}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="steps"
          placeholder="Steps"
          value={biometric.steps}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="calories"
          placeholder="Calories"
          value={biometric.calories}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="bmi"
          placeholder="BMI"
          value={biometric.bmi}
          onChange={handleChange}
          required
          step="0.1"
        />
        <button type="submit">Submit</button>
      </form>

      {message && <p className="message">{message}</p>}

      <h3>History</h3>
      {history.length === 0 ? (
        <p>No records yet.</p>
      ) : (
        <table className="biometric-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>HR</th>
              <th>Sleep</th>
              <th>Steps</th>
              <th>Calories</th>
              <th>BMI</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <tr key={idx}>
                <td>{new Date(item.date).toLocaleDateString()}</td>
                <td>{item.heartRate}</td>
                <td>{item.sleepHours}</td>
                <td>{item.steps}</td>
                <td>{item.calories}</td>
                <td>{item.bmi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BiometricInputPage;
