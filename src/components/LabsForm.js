import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import '../css/LabsForm.css';

function LabsForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/labs`, {
        name,
        location,
        capacity: Number(capacity),
      });
      alert("Lab saved ✅");
      setName("");
      setLocation("");
      setCapacity("");
    } catch (error) {
      alert("Error saving lab: " + error.message);
    }
  };

  return (
    <div className="labs-form-container">
      <h2 className="labs-form-title">Enter Lab Details</h2>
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
          Save Lab
        </button>
      </form>
    </div>
  );
}

export default LabsForm;
