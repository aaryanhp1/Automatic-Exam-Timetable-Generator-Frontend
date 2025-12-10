import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import '../css/ExamHallForm.css';

function ExamHallForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/exam-hall`, {
        name,
        location,
        capacity: Number(capacity),
      });
      alert("Exam hall saved ✅");
      setName("");
      setLocation("");
      setCapacity("");
    } catch (error) {
      alert("Error saving exam hall: " + error.message);
    }
  };

  return (
    <div className="exam-hall-container">
      <h2 className="exam-hall-title">Enter Exam Hall Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Location:</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Capacity:</label>
          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
            min="1"
          />
        </div>

        <button type="submit" className="submit-btn">
          Save Exam Hall
        </button>
      </form>
    </div>
  );
}

export default ExamHallForm;
