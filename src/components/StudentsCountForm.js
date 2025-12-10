import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config/api';
import '../css/StudentsCountForm.css';

function StudentsCountForm({ department }) {
  const [semester, setSemester] = useState('');
  const [count, setCount] = useState('');
  const [batches, setBatches] = useState([{ name: '', count: '' }]);

  useEffect(() => {
    setSemester('');
    setCount('');
    setBatches([{ name: '', count: '' }]);
  }, [department]);

  const handleBatchChange = (index, field, value) => {
    const newBatches = [...batches];
    newBatches[index][field] = field === 'count' ? Number(value) : value;
    setBatches(newBatches);
  };

  const addBatch = () => {
    setBatches([...batches, { name: '', count: '' }]);
  };

  const removeBatch = (index) => {
    setBatches(batches.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    for (const batch of batches) {
      if (!batch.name || !batch.count || batch.count <= 0) {
        alert('Please fill all batch names and counts with valid values.');
        return;
      }
    }
    try {
      await axios.post(`${API_BASE_URL}/students-count`, {
        semester,
        department,
        count: Number(count),
        batches,
      });
      alert('Students count saved');
      setSemester('');
      setCount('');
      setBatches([{ name: '', count: '' }]);
    } catch (error) {
      alert('Error saving students count: ' + error.message);
    }
  };

  return (
    <form className="students-form" onSubmit={handleSubmit}>
      <h2>Enter Students Count</h2>

      <div className="form-group">
        <label>Department:</label>
        <input type="text" value={department} readOnly />
      </div>

      <div className="form-group">
        <label>Semester:</label>
        <input
          type="text"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Total Count:</label>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          required
          min="1"
        />
      </div>

      <h3>Batches</h3>
      {batches.map((batch, index) => (
        <div key={index} className="batch-group">
          <div className="form-group-inline">
            <label>Batch Name:</label>
            <input
              type="text"
              value={batch.name}
              onChange={(e) => handleBatchChange(index, 'name', e.target.value)}
              required
            />
          </div>

          <div className="form-group-inline">
            <label>Count:</label>
            <input
              type="number"
              value={batch.count}
              onChange={(e) => handleBatchChange(index, 'count', e.target.value)}
              required
              min="1"
            />
          </div>

          {batches.length > 1 && (
            <button
              type="button"
              className="remove-btn"
              onClick={() => removeBatch(index)}
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button type="button" className="add-btn" onClick={addBatch}>
        + Add Batch
      </button>

      <button type="submit" className="submit-btn">
        Save Students Count
      </button>
    </form>
  );
}

export default StudentsCountForm;
