import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import API_BASE_URL from './config/api';
import StudentsCountForm from './components/StudentsCountForm';
import ExamDatesForm from './components/ExamDatesForm';
import LecturerForm from './components/LecturerForm';
import LabsForm from './components/LabsForm';
import ExamHallForm from './components/ExamHallForm';
import SemesterForm from './components/SemesterForm';
import TimetableDisplay from './components/TimetableDisplay';
import './css/App.css';

const tabs = [
  { id: 'students', label: 'Students', icon: '👥' },
  { id: 'lecturers', label: 'Lecturers', icon: '👨‍🏫' },
  { id: 'labs', label: 'Labs', icon: '🔬' },
  { id: 'halls', label: 'Exam Halls', icon: '🏛️' },
  { id: 'dates', label: 'Exam Dates', icon: '📅' },
  { id: 'semesters', label: 'Semesters', icon: '📚' },
  { id: 'generate', label: 'Generate', icon: '✨' },
];

function App() {
  const [activeTab, setActiveTab] = useState('students');
  const [timetable, setTimetable] = useState(null);
  const [department, setDepartment] = useState('DPS');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateTimetable = async () => {
    setIsGenerating(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/generate-timetable?department=${department}`
      );
      setTimetable(response.data.timetable);
      setActiveTab('generate');
    } catch (error) {
      alert('Error generating timetable: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'students':
        return <StudentsCountForm department={department} />;
      case 'lecturers':
        return <LecturerForm />;
      case 'labs':
        return <LabsForm />;
      case 'halls':
        return <ExamHallForm />;
      case 'dates':
        return <ExamDatesForm />;
      case 'semesters':
        return <SemesterForm department={department} />;
      case 'generate':
        return timetable ? (
          <TimetableDisplay timetable={timetable} />
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No timetable generated yet</h3>
            <p>Complete the forms and click "Generate Timetable" to create your exam schedule</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <motion.header
        className="app-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">🎓</div>
            <div>
              <h1 className="app-title">
                <span className="gradient-text">Exam Timetable</span> Generator
              </h1>
              <p className="app-subtitle">Admin Control Panel</p>
            </div>
          </div>

          <div className="header-actions">
            <div className="department-selector">
              <label>Department:</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="select-modern"
              >
                <option value="DPS">DPS</option>
                <option value="DCS">DCS</option>
              </select>
            </div>

            <button
              onClick={generateTimetable}
              className="btn-generate"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <span className="spinner"></span>
                  Generating...
                </>
              ) : (
                <>
                  <span>✨</span>
                  Generate Timetable
                </>
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Navigation Tabs */}
      <motion.nav
        className="nav-tabs"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      >
        <div className="tabs-container">
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  className="tab-indicator"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="content-wrapper"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2024 Exam Timetable Generator • Made with ❤️</p>
      </footer>
    </div>
  );
}

export default App;
