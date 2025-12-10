import React, { useState, useEffect } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";
import "../css/SemesterForm.css";

function SemesterForm({ department }) {
  const [name, setName] = useState("");
  const [modules, setModules] = useState([{ name: "", type: "theory" }]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    clearForm();
  }, [department]);

  const addModule = () => setModules([...modules, { name: "", type: "theory" }]);

  const removeModule = (index) => {
    if (modules.length > 1) {
      setModules(modules.filter((_, i) => i !== index));
    }
  };

  const handleModuleChange = (index, field, value) => {
    const newModules = [...modules];
    newModules[index][field] = value;
    setModules(newModules);
  };

  const clearForm = () => {
    setName("");
    setModules([{ name: "", type: "theory" }]);
    setStartDate("");
    setEndDate("");
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!name.trim()) {
      setError("Semester name is required");
      return;
    }
    if (!startDate || !endDate) {
      setError("Start date and end date are required");
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError("Start date cannot be after end date");
      return;
    }
    if (modules.some((mod) => !mod.name.trim())) {
      setError("All modules must have a name");
      return;
    }

    try {
      await axios.post(
        `${API_BASE_URL}/semester`,
        {
          name: name.trim(),
          department,
          startDate,
          endDate,
          modules: modules.map((mod) => ({
            name: mod.name.trim(),
            type: mod.type,
          })),
        }
      );
      setSuccess("Semester saved successfully ✅");
      clearForm();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Error saving semester. Please try again."
      );
    }
  };

  return (
    <div className="semester-form-container">
      <h2 className="semester-form-title">Enter Semester Details</h2>

      {error && <div className="semester-form-error">{error}</div>}
      {success && <div className="semester-form-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        {/* Semester name */}
        <div className="semester-form-group">
          <label className="semester-form-label">Semester Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="semester-form-input"
          />
        </div>

        {/* Department */}
        <div className="semester-form-group">
          <label className="semester-form-label">Department:</label>
          <input
            type="text"
            value={department}
            readOnly
            className="semester-form-input readonly"
          />
        </div>

        {/* Dates */}
        <div className="semester-form-dates">
          <div>
            <label className="semester-form-label">Start Date:</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              className="semester-form-input"
            />
          </div>
          <div>
            <label className="semester-form-label">End Date:</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
              className="semester-form-input"
            />
          </div>
        </div>

        {/* Modules */}
        <h3 className="modules-title">Modules</h3>
        {modules.map((module, index) => (
          <div key={index} className="module-row">
            <input
              type="text"
              value={module.name}
              onChange={(e) => handleModuleChange(index, "name", e.target.value)}
              required
              placeholder={`Module ${index + 1} name`}
              className="semester-form-input"
            />
            <select
              value={module.type}
              onChange={(e) => handleModuleChange(index, "type", e.target.value)}
              className="semester-form-select"
            >
              <option value="theory">Theory</option>
              <option value="practical">Practical</option>
            </select>
            {modules.length > 1 && (
              <button
                type="button"
                onClick={() => removeModule(index)}
                className="module-remove-btn"
              >
                ✖
              </button>
            )}
          </div>
        ))}

        <button type="button" onClick={addModule} className="add-module-btn">
          + Add Module
        </button>

        {/* Actions */}
        <div className="actions">
          <button type="submit" className="save-btn">
            Save Semester
          </button>
          <button type="button" onClick={clearForm} className="clear-btn">
            Clear Form
          </button>
        </div>
      </form>
    </div>
  );
}

export default SemesterForm;
