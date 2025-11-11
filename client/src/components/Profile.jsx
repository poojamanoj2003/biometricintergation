import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const ProfilePage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    height: '',
    weight: '',
    age: '',
    gender: '',
    goals: {
      weightGoal: '',
      stepsGoal: '',
      sleepGoal: '',
      dietPreference: '',
    },
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/profile', {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        setForm(res.data);
        setIsEdit(true);
      } catch (err) {
        console.log('No profile found → add mode');
        setIsEdit(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    if (
      ['weightGoal', 'stepsGoal', 'sleepGoal', 'dietPreference'].includes(name)
    ) {
      setForm({ ...form, goals: { ...form.goals, [name]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // Convert string fields to numbers
      const profileData = {
        ...form,
        height: Number(form.height),
        weight: Number(form.weight),
        age: Number(form.age),
        goals: {
          weightGoal: Number(form.goals.weightGoal),
          stepsGoal: Number(form.goals.stepsGoal),
          sleepGoal: Number(form.goals.sleepGoal),
          dietPreference: form.goals.dietPreference,
        },
      };

      await API.post('/profile', profileData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });

      alert(
        isEdit ? 'Profile updated successfully!' : 'Profile added successfully!'
      );
      navigate('/home'); // redirect to home page
    } catch (err) {
      console.error(err);
      alert('Error saving profile');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>{isEdit ? 'Edit Your Profile' : 'Create Your Profile'}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="height"
          value={form.height}
          onChange={handleChange}
          placeholder="Height (cm)"
        />
        <input
          name="weight"
          value={form.weight}
          onChange={handleChange}
          placeholder="Weight (kg)"
        />
        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
        />
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <h3>Goals</h3>
        <input
          name="weightGoal"
          value={form.goals.weightGoal}
          onChange={handleChange}
          placeholder="Target Weight"
        />
        <input
          name="stepsGoal"
          value={form.goals.stepsGoal}
          onChange={handleChange}
          placeholder="Steps Goal"
        />
        <input
          name="sleepGoal"
          value={form.goals.sleepGoal}
          onChange={handleChange}
          placeholder="Sleep Goal (hrs)"
        />
        <input
          name="dietPreference"
          value={form.goals.dietPreference}
          onChange={handleChange}
          placeholder="Diet Preference"
        />

        <button type="submit">
          {isEdit ? 'submit Profile' : 'Add Profile'}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
