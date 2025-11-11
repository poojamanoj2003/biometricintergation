import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './profilesetup.css';

const ProfilePage = () => {
  const [user, setUser] = useState({ name: '', email: '' });
  const [goals, setGoals] = useState({ goal1: '', goal2: '' });
  const [password, setPassword] = useState({
    oldPassword: '',
    newPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  // Fetch user details
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/auth/user/${userId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setUser(res.data.user);
        setGoals(res.data.user.goals || { goal1: '', goal2: '' });
      } catch (error) {
        console.error(error.response?.data?.message || error.message);
      }
    };
    if (userId && token) fetchUser();
  }, [userId, token]);

  const handleGoalsChange = e =>
    setGoals({ ...goals, [e.target.name]: e.target.value });
  const handlePasswordChange = e =>
    setPassword({ ...password, [e.target.name]: e.target.value });

  // Update Goals
  const updateGoals = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.put(
        `http://localhost:5000/api/auth/user/${userId}`,
        { goals },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Alert + redirect to home page
      if (window.confirm(res.data.message + '\nClick OK to go to Home Page')) {
        navigate('/'); // home page route
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating goals');
    } finally {
      setLoading(false);
    }
  };

  // Update Password
  const updatePassword = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        'http://localhost:5000/api/auth/change-password',
        password,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Alert + redirect to home page
      if (window.confirm(res.data.message + '\nClick OK to go to Home Page')) {
        setPassword({ oldPassword: '', newPassword: '' });
        navigate('/home');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto' }}>
      <h2>Profile Page</h2>

      {/* Basic Details */}
      <section style={{ marginBottom: '30px' }}>
        <h3>Basic Details</h3>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </section>

      {/* Goals */}
      <section style={{ marginBottom: '30px' }}>
        <h3>Goals / Preferences</h3>
        <form onSubmit={updateGoals}>
          <input
            type="text"
            name="goal1"
            placeholder="Goal 1"
            value={goals.goal1}
            onChange={handleGoalsChange}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
          <input
            type="text"
            name="goal2"
            placeholder="Goal 2"
            value={goals.goal2}
            onChange={handleGoalsChange}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
          <button type="submit" style={{ padding: '10px 20px' }}>
            {loading ? 'Updating...' : 'Save Goals'}
          </button>
        </form>
      </section>

      {/* Password */}
      <section style={{ marginBottom: '30px' }}>
        <h3>Change Password</h3>
        <form onSubmit={updatePassword}>
          <input
            type="password"
            name="oldPassword"
            placeholder="Old Password"
            value={password.oldPassword}
            onChange={handlePasswordChange}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={password.newPassword}
            onChange={handlePasswordChange}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
          <button type="submit" style={{ padding: '10px 20px' }}>
            {loading ? 'Updating...' : 'Change Password'}
          </button>
        </form>
      </section>
    </div>
  );
};

export default ProfilePage;
