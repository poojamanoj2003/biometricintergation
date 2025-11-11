import React, { useState } from 'react';
import axios from 'axios';
import './AddProgress.css';

const AddProgress = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    status: '',
  });
  const [image, setImage] = useState(null);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = e => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('date', formData.date);
      data.append('status', formData.status);
      if (image) {
        data.append('image', image);
      }

      await axios.post('http://localhost:5000/api/progress', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert('Progress added successfully ✅');
      setFormData({ title: '', description: '', date: '', status: '' });
      setImage(null);
    } catch (error) {
      console.error(error);
      alert('Failed to add progress ❌');
    }
  };

  return (
    <div className="progress-form-container">
      <h2>Add Progress Update</h2>
      <form onSubmit={handleSubmit} className="progress-form">
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="">Select Status</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
        </select>

        <label>Image</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />

        <button type="submit" className="submit-btn">
          Add Progress
        </button>
      </form>
    </div>
  );
};

export default AddProgress;
