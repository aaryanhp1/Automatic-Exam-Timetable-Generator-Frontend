import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import "../css/LecturerForm.css";

function LecturerForm() {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/lecturer`, {
        name,
        department,
        email,
      });
      alert("Lecturer saved ✅");
      setName("");
      setDepartment("");
      setEmail("");
    } catch (error) {
      alert("Error saving lecturer: " + error.message);
    }
  };

  return (
    <div className="lecturer-form-container">
      <h2 className="lecturer-form-title">Enter Lecturer Details</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Department */}
        <div className="form-group">
          <label>Department:</label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Submit */}
        <div className="form-submit">
          <button type="submit" className="submit-btn">
            Save Lecturer
          </button>
        </div>
      </form>
    </div>
  );
}

export default LecturerForm;
