import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './Progress.css';

const Progress = () => {
  const [progressData, setProgressData] = useState([]);
  const userId = '66f0c0d7a123456789abcd12'; // login ചെയ്ത userId ഇവിടെ വയ്ക്കണം

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/progress/${userId}`)
      .then(res => setProgressData(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  return (
    <div className="progress-page">
      <h1 className="title">📊 Progress Tracking</h1>

      <div className="charts">
        {/* Steps Chart */}
        <div className="chart-box">
          <h2>Steps</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <Line type="monotone" dataKey="steps" stroke="#82ca9d" />
              <CartesianGrid stroke="#ccc" />
              <XAxis
                dataKey="date"
                tickFormatter={date => new Date(date).toLocaleDateString()}
              />
              <YAxis />
              <Tooltip />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Calories Chart */}
        <div className="chart-box">
          <h2>Calories</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <Line type="monotone" dataKey="calories" stroke="#ff7300" />
              <CartesianGrid stroke="#ccc" />
              <XAxis
                dataKey="date"
                tickFormatter={date => new Date(date).toLocaleDateString()}
              />
              <YAxis />
              <Tooltip />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sleep Chart */}
        <div className="chart-box">
          <h2>Sleep (hours)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <Line type="monotone" dataKey="sleep" stroke="#8884d8" />
              <CartesianGrid stroke="#ccc" />
              <XAxis
                dataKey="date"
                tickFormatter={date => new Date(date).toLocaleDateString()}
              />
              <YAxis />
              <Tooltip />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Heart Rate Chart */}
        <div className="chart-box">
          <h2>Heart Rate (bpm)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <Line type="monotone" dataKey="heartRate" stroke="#e63946" />
              <CartesianGrid stroke="#ccc" />
              <XAxis
                dataKey="date"
                tickFormatter={date => new Date(date).toLocaleDateString()}
              />
              <YAxis />
              <Tooltip />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Progress;
