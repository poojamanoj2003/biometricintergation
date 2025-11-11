import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import ProfileSetup from './components/ProfileSetup';
import BiometricInput from './components/BiometricInput';
import './App.css';
import Dashboard from './components/Dashboard';
import Home from './components/Home';
import Progress from './components/Progress';
import AddProgress from './components/AddProgress';
import Profile from './components/Profile';
import StreakTracker from './components/StreakTracker';
import Leaderboard from './components/Leaderboard';
import RemindersManager from './components/RemindersManager';
import WeeklySummary from './components/WeeklySummary';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profilesetup" element={<ProfileSetup />} />
        <Route path="/biometric" element={<BiometricInput />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/addprogress" element={<AddProgress />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/gamification" element={<StreakTracker />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/notifications" element={<RemindersManager />} />
        <Route path="/weekly-summary" element={<WeeklySummary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
