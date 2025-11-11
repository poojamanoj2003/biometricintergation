import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import './Home.css';

const DashboardPage = () => {
  const dummyData = [
    { createdAt: 'Mon', steps: 2000, calories: 300, sleep: 6 },
    { createdAt: 'Tue', steps: 4000, calories: 500, sleep: 7 },
    { createdAt: 'Wed', steps: 3500, calories: 450, sleep: 5 },
    { createdAt: 'Thu', steps: 6000, calories: 700, sleep: 8 },
  ];
  const navigate = useNavigate(); // ✅ hook initialize
  const user = JSON.parse(localStorage.getItem('user')); // ✅ stored user fetch
  const name = user?.name || 'Guest'; // fallback

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">🌱 Wellness</h2>
        <nav className="menu">
          <Link to="/biometric">➕ Add Data</Link>
          {/* <Link to="/community">👥 Community</Link> */}
          <Link to="/gamification">🎮 Gamification</Link>
          <Link to="/dashboard">💡Recommendations</Link>
          <Link to="/notifications">🔔 Notifications</Link>
          <Link to="/addprogress">➕ Add Progress</Link>
        </nav>
      </aside>

      {/* Main Area */}
      <div className="main-content">
        {/* Navbar */}
        <header className="navbar">
          <h1>Dashboard</h1>
          <div className="nav-actions">
            <button
              className="profile-btn"
              onClick={() => navigate('/profilesetup')}
            >
              👤 Profile
            </button>
            <button className="logout-btn" onClick={() => navigate('/login')}>
              🚪 Logout
            </button>
          </div>
        </header>

        {/* Greeting */}
        <h2 className="greeting">Hello,{name} 👋</h2>

        {/* Cards */}
        <div className="card-grid">
          <div className="card">
            ❤️ Heart Rate <br /> 78 bpm
          </div>
          <div className="card">
            😴 Sleep <br /> 7 hrs
          </div>
          <div className="card">
            👟 Steps <br /> 5200
          </div>
          <div className="card">
            🔥 Calories <br /> 600 kcal
          </div>
          <div className="card">
            📏 BMI <br /> 22.5
          </div>
        </div>

        {/* Chart */}
        <div className="chart-container">
          <h3>📊 Weekly Progress</h3>
          <LineChart width={600} height={300} data={dummyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="createdAt" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="steps" stroke="#8884d8" />
            <Line type="monotone" dataKey="calories" stroke="#82ca9d" />
            <Line type="monotone" dataKey="sleep" stroke="#ffc658" />
          </LineChart>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
