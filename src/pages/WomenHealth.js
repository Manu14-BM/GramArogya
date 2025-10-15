import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';
import ListenButton from '../components/ListenButton';

function WomenHealth() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <button onClick={() => navigate(-1)} style={{ marginBottom: 16, background: 'linear-gradient(90deg, #7b2ff2 0%, #1e90ff 100%)', border: 'none', borderRadius: 24, padding: '10px 28px', fontWeight: 600, fontSize: 18, color: '#fff', cursor: 'pointer', boxShadow: '0 2px 8px #e6e6e6', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 22, lineHeight: 1 }}>←</span> Back
      </button>
      <h1 style={{ textAlign: 'center', margin: '2.5rem 0 2rem 0', fontWeight: 800, fontSize: '2.5rem' }}>Women Health
        <ListenButton text="Women Health" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} />
      </h1>
      <div className="women-health-grid">
        <div className="women-health-card">
          <div className="women-health-icon">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <h3>Track Menstruation Cycle <ListenButton text="Track Menstruation Cycle" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} /></h3>
          <p>Monitor your menstrual cycle, symptoms, and get personalized reminders.</p>
          <Link to="/women-health/menstruation" className="women-health-link">
            Start Tracking <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
        <div className="women-health-card">
          <div className="women-health-icon">
            <i className="fas fa-baby"></i>
          </div>
          <h3>Track Pregnancy <ListenButton text="Track Pregnancy" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} /></h3>
          <p>Track your pregnancy milestones, due date, and health tips.</p>
          <Link to="/women-health/pregnancy" className="women-health-link">
            Track Pregnancy <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
        <div className="women-health-card">
          <div className="women-health-icon">
            <i className="fas fa-book-open"></i>
          </div>
          <h3>Pregnancy Guide <ListenButton text="Pregnancy Guide" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} /></h3>
          <p>Learn about pregnancy, body changes, and self-care tips for women.</p>
          <Link to="/women-health/pregnancy-guide" className="women-health-link">
            Explore Guide <i className="fas fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default WomenHealth;

// PregnancyGuide.js (placeholder for backend integration)
// import React from 'react';
// function PregnancyGuide() {
//   // TODO: Integrate backend for pregnancy guide content, tips, and resources
//   return (
//     <div className="pregnancy-guide-container">
//       <h1>Pregnancy Guide</h1>
//       <p>This section will provide personalized pregnancy tips, milestones, and health resources. (Backend integration coming soon.)</p>
//     </div>
//   );
// }
// export default PregnancyGuide; 