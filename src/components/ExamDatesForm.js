import React, { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import "../css/ExamDatesForm.css"; // ✅ Import CSS

function ExamDatesForm() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/exam-dates`, {
        startDate,
        endDate,
      });
      alert("Exam dates saved ✅");
      setStartDate("");
      setEndDate("");
    } catch (error) {
      alert("Error saving exam dates: " + error.message);
    }
  };

  return (
    <div className="exam-dates-container">
      <h2 className="exam-dates-title">Enter Exam Dates</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>End Date:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Save Exam Dates
        </button>
      </form>
    </div>
  );
}

export default ExamDatesForm;
