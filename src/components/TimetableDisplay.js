import React from "react";
import { motion } from "framer-motion";
import "../css/TimetableDisplay.css";

export default function TimetableDisplay({ timetable }) {
  if (!timetable || !Array.isArray(timetable)) {
    return (
      <div className="timetable-error">
        <div className="error-icon">⚠️</div>
        <h3>Error: Timetable data is not available or invalid.</h3>
      </div>
    );
  }

  return (
    <motion.div
      className="timetable-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="timetable-header">
        <div className="header-icon">🎉</div>
        <div>
          <h2 className="timetable-title">Generated Exam Timetable</h2>
          <p className="timetable-subtitle">Your comprehensive exam schedule</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="timetable">
          <thead>
            <tr>
              <th>Semester</th>
              <th>Department</th>
              <th>Module</th>
              <th>Type</th>
              <th>Date</th>
              <th>Time</th>
              <th>Venue</th>
              <th>Staff</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((exam, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <td data-label="Semester">{exam.semester || "N/A"}</td>
                <td data-label="Department">
                  <span className="badge badge-department">{exam.department}</span>
                </td>
                <td data-label="Module">{exam.module?.name || "N/A"}</td>
                <td data-label="Type">
                  <span className={`badge badge-${exam.module?.type || 'default'}`}>
                    {exam.module?.type || "N/A"}
                  </span>
                </td>
                <td data-label="Date">
                  {exam.date ? new Date(exam.date).toLocaleDateString() : "N/A"}
                </td>
                <td data-label="Time">{exam.time || "N/A"}</td>
                <td data-label="Venue">
                  <span className="venue">{exam.venue}</span>
                </td>
                <td data-label="Staff">{exam.staff !== undefined ? `${exam.staff}` : "N/A"}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="timetable-footer">
        <div className="stats">
          <div className="stat-item">
            <span className="stat-value">{timetable.length}</span>
            <span className="stat-label">Total Exams</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{new Set(timetable.map(e => e.semester)).size}</span>
            <span className="stat-label">Semesters</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{new Set(timetable.map(e => e.venue)).size}</span>
            <span className="stat-label">Venues</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
