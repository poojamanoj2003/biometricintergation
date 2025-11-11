// src/components/RemindersManager.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const defaultUserId = '67310f8c8d1a1a1234567890'; // demo

const RemindersManager = ({ userId = defaultUserId }) => {
  const [reminders, setReminders] = useState([]);
  const [form, setForm] = useState({
    type: 'workout',
    title: '',
    message: '',
    time: '07:00',
    days: ['daily'],
    channel: 'console',
  });
  const [loading, setLoading] = useState(false);

  // React Router hook
  const navigate = useNavigate();

  const base = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

  useEffect(() => {
    fetchList();
  }, []);

  const fetchList = async () => {
    try {
      const res = await axios.get(`${base}/notification`, {
        params: { userId },
      });
      setReminders(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async e => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = { ...form, userId, days: form.days };
      await axios.post(`${base}/notification`, payload);
      setForm({
        type: 'workout',
        title: '',
        message: '',
        time: '07:00',
        days: ['daily'],
        channel: 'console',
      });
      fetchList();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async id => {
    try {
      await axios.delete(`${base}/notification/${id}`);
      fetchList();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendTest = async id => {
    try {
      await axios.post(`${base}/notification/sendTest`, { reminderId: id });
      alert('Test notification sent (check server logs/email)');
    } catch (err) {
      console.error(err);
      alert('Error sending test');
    }
  };

  // days toggler
  const toggleDay = d => {
    setForm(f => {
      const arr = f.days.includes(d)
        ? f.days.filter(x => x !== d)
        : [...f.days.filter(x => x !== 'daily'), d];
      return { ...f, days: arr.length ? arr : ['daily'] };
    });
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">⏰ Reminders</h2>

      <form
        onSubmit={handleCreate}
        className="bg-white p-4 rounded shadow mb-4"
      >
        <div className="mb-2">
          <label className="block text-sm">Type</label>
          <select
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
            className="w-full p-2 border rounded"
          >
            <option value="workout">Workout</option>
            <option value="hydration">Hydration</option>
            <option value="sleep">Sleep</option>
          </select>
        </div>

        <div className="mb-2">
          <label className="block text-sm">Title</label>
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="e.g. Morning Workout"
          />
        </div>

        <div className="mb-2">
          <label className="block text-sm">Message</label>
          <input
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="Short reminder message"
          />
        </div>

        <div className="mb-2 grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm">Time (HH:MM)</label>
            <input
              type="time"
              value={form.time}
              onChange={e => setForm({ ...form, time: e.target.value })}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm">Channel</label>
            <select
              value={form.channel}
              onChange={e => setForm({ ...form, channel: e.target.value })}
              className="w-full p-2 border rounded"
            >
              <option value="console">Console</option>
              <option value="email">Email</option>
              <option value="push">Push (needs setup)</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <label className="block text-sm mb-1">Days</label>
          <div className="flex gap-2 flex-wrap">
            {['daily', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
              d => (
                <button
                  type="button"
                  key={d}
                  onClick={() => toggleDay(d)}
                  className={`px-2 py-1 border rounded ${
                    form.days.includes(d) ? 'bg-green-200' : 'bg-white'
                  }`}
                >
                  {d}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() =>
              setForm({
                type: 'workout',
                title: '',
                message: '',
                time: '07:00',
                days: ['daily'],
                channel: 'console',
              })
            }
            className="px-4 py-2 border rounded"
          >
            Reset
          </button>

          {/* Weekly Summary Button */}
          <button
            type="button"
            onClick={() => navigate('/weekly-summary')}
            className="px-4 py-2 bg-indigo-600 text-white rounded"
          >
            View Weekly Summary
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {reminders.map(r => (
          <div
            key={r._id}
            className="bg-white p-3 rounded shadow flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">
                {r.title || r.type}{' '}
                <small className="text-xs text-gray-500">({r.type})</small>
              </div>
              <div className="text-sm text-gray-600">
                {r.time} · {r.days.join(', ')} · {r.channel}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleSendTest(r._id)}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Test
              </button>
              <button
                onClick={() => handleDelete(r._id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RemindersManager;
