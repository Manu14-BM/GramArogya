import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import './PregnancyTracker.css';

function PregnancyTracker() {
  const navigate = useNavigate();
  const { currentUser } = useAuth(); // Use the currentUser from the AuthContext
  const [currentWeek, setCurrentWeek] = useState(5); // Example: start at week 5
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [movementCount, setMovementCount] = useState(0);
  const [medications, setMedications] = useState([]);
  const [newMedication, setNewMedication] = useState('');

  // State for Fetal Information
  const [gestationalAgeWeeks, setGestationalAgeWeeks] = useState('');
  const [gestationalAgeDays, setGestationalAgeDays] = useState('');
  const [headCircumference, setHeadCircumference] = useState('');
  const [abdominalCircumference, setAbdominalCircumference] = useState('');
  const [femurLength, setFemurLength] = useState('');
  const [biparietalDiameter, setBiparietalDiameter] = useState('');
  const [humerusLength, setHumerusLength] = useState('');
  const [estimatedFetalWeight, setEstimatedFetalWeight] = useState('');
  const [fetalSex, setFetalSex] = useState(''); // 'Unknown', 'Male', 'Female'

  // Calendar logic
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 for Sunday, 1 for Monday, etc.
  const today = new Date();

  const handlePreviousMonth = () => {
    setSelectedDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setSelectedDate(new Date(year, month + 1, 1));
  };

  const handleDayClick = (day) => {
    if (day) {
      setSelectedDate(new Date(year, month, day));
    }
  };

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleRecordMovement = () => {
    setMovementCount(prevCount => prevCount + 1);
  };

  const handleResetMovement = () => {
    setMovementCount(0);
  };

  const handleEstimateWeight = () => {
    // Get measurement values from state
    const hc = parseFloat(headCircumference);
    const bpd = parseFloat(biparietalDiameter);
    const fl = parseFloat(femurLength);
    const ac = parseFloat(abdominalCircumference);

    // Check if all required values are valid numbers
    if (isNaN(hc) || isNaN(bpd) || isNaN(fl) || isNaN(ac)) {
      console.error("Invalid input for fetal measurements.");
      // Optionally, set an error message or clear the estimated weight
      setEstimatedFetalWeight('');
      return;
    }

    // Apply Hadlock's formula:
    // EFW = 10^(1.3596 + (0.0064 × BPD) + (0.0424 × AC) + (0.174 × FL) + (0.00061 × HC))
    const efw = Math.pow(10, 1.3596 + (0.0064 * bpd) + (0.0424 * ac) + (0.174 * fl) + (0.00061 * hc));

    // Update the estimatedFetalWeight state, rounded to 2 decimal places
    setEstimatedFetalWeight(efw.toFixed(2));

    console.log('Estimated weight calculated:', efw.toFixed(2));
  };

  const handleFetalSexSelect = (sex) => {
    setFetalSex(sex);
  };

  const handleAddMedication = () => {
    if (newMedication.trim()) {
      setMedications(prev => [...prev, newMedication.trim()]);
      setNewMedication('');
    }
  };

  const handleRemoveMedication = (index) => {
    setMedications(prev => prev.filter((_, i) => i !== index));
  };

  // Add a state for saving status feedback
  const [saveStatus, setSaveStatus] = useState(null); // null, 'saving', 'success', 'error'

  // Function to save pregnancy data
  const savePregnancyData = async () => {
    if (!currentUser) {
      console.error("No authenticated user to save data.");
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
      return;
    }

    setSaveStatus('saving');
    const userRef = doc(db, 'users', currentUser.uid);

    const dataToSave = {
      pregnancyData: {
        lastSaved: new Date(), // Timestamp of save
        currentWeek: currentWeek,
        selectedDate: selectedDate.toISOString(), // Save date as ISO string
        selectedSymptoms: selectedSymptoms,
        movementCount: movementCount,
        medications: medications,
        gestationalAgeWeeks: gestationalAgeWeeks,
        gestationalAgeDays: gestationalAgeDays,
        headCircumference: headCircumference,
        abdominalCircumference: abdominalCircumference,
        femurLength: femurLength,
        biparietalDiameter: biparietalDiameter,
        humerusLength: humerusLength,
        estimatedFetalWeight: estimatedFetalWeight,
      }
    };

    try {
      await updateDoc(userRef, dataToSave);
      console.log("Pregnancy data saved successfully.");
      setSaveStatus('success');
    } catch (error) {
      console.error("Error saving pregnancy data:", error);
      setSaveStatus('error');
    } finally {
      // Clear status message after a few seconds
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const days = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null); // Add empty slots for days before the 1st
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const isSameDay = (date1, date2) => date1.getDate() === date2.getDate() &&
                                     date1.getMonth() === date2.getMonth() &&
                                     date1.getFullYear() === date2.getFullYear();

  return (
    <div className="pregnancy-tracker-container">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>
      <h1 className="page-title">Pregnancy Tracker</h1>

      {/* Save Button */}
      <button 
        onClick={savePregnancyData} 
        className="save-button"
        disabled={saveStatus === 'saving'}
      >
        {saveStatus === 'saving' ? 'Saving...' : 'Save Progress'}
      </button>

      {/* Save Status Feedback */}
      {saveStatus && saveStatus !== 'saving' && (
        <div className={`save-feedback ${saveStatus}`}>
          {saveStatus === 'success' ? 'Progress saved successfully!' : 'Failed to save progress.'}
        </div>
      )}

      <div className="main-content-layout">
        <div className="left-column">
          <div className="week-display-card">
            <div className="week-number">Week {currentWeek} of 40</div>
            <div className="weeks-until-due">{40 - currentWeek} weeks until due date</div>
            {/* Progress Bar */}
            <div className="pregnancy-progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${(currentWeek / 40) * 100}%` }}
              ></div>
            </div>
            <div className="current-week-text">Week {currentWeek}</div>
            <div className="development-status">Development: Development in progress</div>
          </div>

          {/* Calendar */}
          <div className="calendar-card">
            <div className="calendar-header">
              <button onClick={handlePreviousMonth}>&lt;</button>
              <div className="month-year">{selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</div>
              <button onClick={handleNextMonth}>&gt;</button>
               <button className="two-weeks-button">2 weeks</button>
            </div>
            <div className="weekdays">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day}>{day}</div>
              ))}
            </div>
            <div className="days-grid">
              {days.map((day, index) => (
                <div 
                  key={index} 
                  className={`day ${day ? 'clickable' : ''} ${day && isSameDay(new Date(year, month, day), selectedDate) ? 'selected' : ''} ${day && isSameDay(new Date(year, month, day), today) ? 'today' : ''}`}
                  onClick={() => handleDayClick(day)}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Daily Tracking */}
          <div className="daily-tracking-card">
            <h2 className="section-title">Daily Tracking</h2>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" placeholder="Enter weight in kg" />
            </div>
            <div className="form-group">
              <label>Blood Pressure</label>
              <input type="text" placeholder="Enter BP (e.g., 120/80)" />
            </div>

            <div className="symptoms-list">
              <h4>Symptoms Like:</h4>
              <div className="symptom-tags">
                {['Morning Sickness', 'Fatigue', 'Swelling', 'Back Pain', 'Headache', 'Heartburn', 'Cramping', 'Mood Swings', 'Food Cravings', 'Food Aversions', 'Insomnia', 'Breast Tenderness'].map(symptom => (
                  <button 
                    key={symptom} 
                    className={`symptom-tag ${selectedSymptoms.includes(symptom) ? 'selected' : ''}`}
                    onClick={() => handleSymptomToggle(symptom)}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Medications */}
          <div className="medications-card">
            <h2 className="section-title">Medications</h2>
            <div className="medications-input-group">
              <input 
                type="text" 
                placeholder="Add a medication"
                value={newMedication}
                onChange={(e) => setNewMedication(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddMedication();
                  }
                }}
              />
              <ul className="medications-list">
                {medications.map((med, index) => (
                  <li key={index}>
                    {med}
                    <button onClick={() => handleRemoveMedication(index)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Fetal Movement Counter */}
          <div className="fetal-movement-card">
            <h2 className="section-title">Fetal Movement Counter</h2>
            <div className="movement-count">{movementCount}</div>
            <div className="movement-buttons">
              <button className="record-button" onClick={handleRecordMovement}>Record Movement</button>
              <button className="reset-button" onClick={handleResetMovement}>Reset</button>
            </div>
          </div>

          {/* Notes */}
          <div className="notes-card">
            <h2 className="section-title">Notes</h2>
            <textarea placeholder="Add any notes about your day..." className="notes-input"></textarea>
          </div>
        </div>

        <div className="right-column">
          {/* Health Trends Graphs */}
          

          {/* Fetal Information */}
          <div className="fetal-information-card">
            <h2 className="section-title">Fetal Information</h2>

            <div className="form-group">
              <label>Gestational age</label>
              <div className="gestational-age-inputs">
                <input 
                  type="number" 
                  placeholder="Weeks" 
                  className="week-input"
                  value={gestationalAgeWeeks}
                  onChange={(e) => setGestationalAgeWeeks(e.target.value)}
                />
                <span>weeks</span>
                <input 
                  type="number" 
                  placeholder="Days" 
                  className="day-input"
                  value={gestationalAgeDays}
                  onChange={(e) => setGestationalAgeDays(e.target.value)}
                />
                <span>days</span>
              </div>
            </div>

            <div className="form-group">
              <label>Head Circumference (mm)</label>
              <input 
                type="number" 
                placeholder="Enter the measurement"
                value={headCircumference}
                onChange={(e) => setHeadCircumference(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Abdominal Circumference (mm)</label>
              <input 
                type="number" 
                placeholder="Enter the measurement"
                value={abdominalCircumference}
                onChange={(e) => setAbdominalCircumference(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Femur Length (mm)</label>
              <input 
                type="number" 
                placeholder="Enter the measurement"
                value={femurLength}
                onChange={(e) => setFemurLength(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Biparietal Diameter (mm)</label>
              <input 
                type="number" 
                placeholder="Enter the measurement"
                value={biparietalDiameter}
                onChange={(e) => setBiparietalDiameter(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Humerus Length (mm)</label>
              <input 
                type="number" 
                placeholder="Enter the measurement"
                value={humerusLength}
                onChange={(e) => setHumerusLength(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Estimated Fetal Weight (g)</label>
              <div className="weight-input-group">
                <input 
                  type="number" 
                  placeholder="Enter the measurement"
                  value={estimatedFetalWeight}
                  onChange={(e) => setEstimatedFetalWeight(e.target.value)}
                />
                <button className="estimate-button" onClick={handleEstimateWeight}>Estimate</button>
              </div>
            </div>

            {/* Growth Chart Placeholder */}
            {/* Removed Growth Chart Placeholder section as requested */}

          </div>
        </div>
      </div>
    </div>
  );
}

export default PregnancyTracker; 