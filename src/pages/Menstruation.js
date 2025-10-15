import React, { useState } from 'react';
import './Home.css';
import ListenButton from '../components/ListenButton';
import { useNavigate } from 'react-router-dom';

const SYMPTOMS = [
  'Cramps', 'Headache', 'Backache', 'Fatigue', 'Bloating', 'Breast Pain',
  'Mood Swings', 'Acne', 'Discharge Changes', 'Spotting'
];
const FLOW = ['Light', 'Medium', 'Heavy', 'Spotting'];
const MOODS = [
  { label: 'Happy', icon: '😊' },
  { label: 'Neutral', icon: '😐' },
  { label: 'Sad', icon: '😢' },
  { label: 'Tired', icon: '🥱' },
  { label: 'Anxious', icon: '😰' }
];

function Menstruation() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [cycleDay, setCycleDay] = useState(0);
  const [fertilityRate, setFertilityRate] = useState(0);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [flow, setFlow] = useState('Medium');
  const [mood, setMood] = useState('Neutral');
  const [note, setNote] = useState('');

  // Calendar rendering helpers
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const today = new Date();

  const handleSymptomToggle = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom)
        ? prev.filter((s) => s !== symptom)
        : [...prev, symptom]
    );
  };

  const handleFlowSelect = (f) => setFlow(f);
  const handleMoodSelect = (m) => setMood(m);

  const handleDateClick = (day) => {
    const newDate = new Date(year, month, day);
    setSelectedDate(newDate);
    // Example: update cycle day/fertility based on selection
    setCycleDay((day - 1) % 28); // Simple demo logic
    setFertilityRate(day % 14 === 0 ? 80 : 0); // Demo: fertile on day 14
  };

  return (
    <div className="home-container" style={{ maxWidth: 600, margin: '0 auto', padding: '2rem 0' }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 16, background: '#f8faff', border: '1px solid #ccc', borderRadius: 8, padding: '6px 18px', fontWeight: 500, cursor: 'pointer' }}>
        ← Back
      </button>
      <h1 style={{ textAlign: 'center', fontWeight: 800, fontSize: '2.2rem', marginBottom: 24 }}>
        Track Menstruation Cycle
        <ListenButton text="Track Menstruation Cycle" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} />
      </h1>
      {/* Calendar */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <button onClick={() => setSelectedDate(new Date(year, month - 1, 1))}>&lt;</button>
          <div style={{ fontWeight: 600, fontSize: 18 }}>{selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</div>
          <button onClick={() => setSelectedDate(new Date(year, month + 1, 1))}>&gt;</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center', color: '#888', fontWeight: 500 }}>
          {[ 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat' ].map(d => <div key={d}>{d}</div>)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginTop: 4 }}>
          {[...Array(firstDay).fill(null), ...Array(daysInMonth).fill(null).map((_, i) => i + 1)].map((day, idx) => (
            <div
              key={idx}
              onClick={() => day && handleDateClick(day)}
              style={{
                height: 36,
                lineHeight: '36px',
                borderRadius: 8,
                background: day === selectedDate.getDate() ? '#e1e7ff' : 'transparent',
                color: day === today.getDate() && month === today.getMonth() && year === today.getFullYear() ? '#4f6af7' : '#222',
                cursor: day ? 'pointer' : 'default',
                border: day === selectedDate.getDate() ? '2px solid #4f6af7' : '1px solid #eee',
                fontWeight: day === selectedDate.getDate() ? 700 : 400
              }}
            >
              {day || ''}
            </div>
          ))}
        </div>
      </div>
      {/* Cycle Info */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 16, marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16 }}>Current Cycle Day</div>
          <div style={{ color: '#4f6af7', fontWeight: 700, fontSize: 20 }}>Day {cycleDay} of 28</div>
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16 }}>Fertility Rate</div>
          <div style={{ color: '#4f6af7', fontWeight: 700, fontSize: 20 }}>{fertilityRate}%</div>
        </div>
      </div>
      {/* Symptoms */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 16, marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>Symptoms</div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: 4 }}>
          {SYMPTOMS.map(symptom => (
            <button
              key={symptom}
              onClick={() => handleSymptomToggle(symptom)}
              style={{
                padding: '6px 16px',
                borderRadius: 12,
                border: selectedSymptoms.includes(symptom) ? '2px solid #4f6af7' : '1px solid #ccc',
                background: selectedSymptoms.includes(symptom) ? '#e1e7ff' : '#f8faff',
                color: '#353740',
                fontWeight: 500,
                cursor: 'pointer',
                outline: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              {symptom}
            </button>
          ))}
        </div>
      </div>
      {/* Flow Intensity */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 16, marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>Flow Intensity</div>
        <div style={{ display: 'flex', gap: 16 }}>
          {FLOW.map(f => (
            <button
              key={f}
              onClick={() => handleFlowSelect(f)}
              style={{
                padding: '8px 18px',
                borderRadius: 16,
                border: flow === f ? '2px solid #4f6af7' : '1px solid #ccc',
                background: flow === f ? '#e1e7ff' : '#f8faff',
                color: '#353740',
                fontWeight: 500,
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {/* Mood */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 16, marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>Mood</div>
        <div style={{ display: 'flex', gap: 16 }}>
          {MOODS.map(m => (
            <button
              key={m.label}
              onClick={() => handleMoodSelect(m.label)}
              style={{
                padding: '8px 18px',
                borderRadius: 16,
                border: mood === m.label ? '2px solid #4f6af7' : '1px solid #ccc',
                background: mood === m.label ? '#e1e7ff' : '#f8faff',
                color: '#353740',
                fontWeight: 500,
                cursor: 'pointer',
                outline: 'none',
                fontSize: 20
              }}
            >
              <span style={{ marginRight: 8 }}>{m.icon}</span>{m.label}
            </button>
          ))}
        </div>
      </div>
      {/* Note */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 16, marginBottom: 24 }}>
        <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>Note</div>
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="Add any notes..."
          style={{ width: '100%', minHeight: 60, borderRadius: 8, border: '1px solid #ccc', padding: 8, fontSize: 15 }}
        />
      </div>
      {/* Save Button */}
      <div style={{ textAlign: 'right' }}>
        <button
          style={{ background: '#4f6af7', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 28px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}
          onClick={() => alert('Cycle data saved!')}
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default Menstruation; 