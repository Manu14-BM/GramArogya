import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import ListenButton from '../components/ListenButton';

const guideContent = [
  {
    title: '🌸 Pregnancy Guide: A Journey to Motherhood',
    text: 'Pregnancy is a beautiful and transformative journey that typically lasts about 40 weeks, divided into three trimesters. During this time, the body goes through many physical and emotional changes to support the growth of the baby.',
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: '🤰 About Pregnancy',
    text: `Key Phases of Pregnancy:\n\n1st Trimester (Weeks 1-12): Body adjusts to hormonal changes. Nausea, fatigue, and emotional shifts are common.\n2nd Trimester (Weeks 13-26): Energy returns, and the baby's movements may begin.\n3rd Trimester (Weeks 27-40): The baby grows rapidly, and the mother prepares for labor and delivery.`,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: '👶 Taking Care of the Baby (Before Birth)',
    text: `Prenatal Check-ups: Regular visits to the doctor to monitor baby's growth and your health.\nUltrasounds: Help track development and identify any issues early.\nPrenatal Vitamins: Folic acid, iron, calcium, and DHA are essential.\nMovement Monitoring: Pay attention to baby's kicks after the 28th week.`,
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: `✅ Do's During Pregnancy`,
    text: `Eat a Balanced Diet: Include fruits, vegetables, whole grains, protein, and dairy.\nStay Hydrated: Drink at least 8–10 glasses of water a day.\nTake Prenatal Vitamins: As advised by your doctor.\nExercise Moderately: Walking, stretching, yoga, or prenatal classes.\nGet Plenty of Rest: Nap when tired and sleep on your left side.\nPractice Good Hygiene: Wash hands often and maintain personal hygiene.\nManage Stress: Listen to music, meditate, or take warm baths.\nAttend Prenatal Classes: Learn about childbirth, breastfeeding, and newborn care.`,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: `❌ Don'ts During Pregnancy`,
    text: `Avoid Alcohol, Smoking, and Drugs: These can harm the baby's development.\nLimit Caffeine: No more than 200mg per day (about one cup of coffee).\nAvoid Raw or Undercooked Food: Like sushi, raw eggs, and deli meats.\nDon't Take Medicines Without Doctor's Approval.\nAvoid Heavy Lifting or High-Risk Activities.\nDon't Stay in One Position Too Long: Especially lying on your back after 20 weeks.`,
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: '🥗 What Can She Eat?',
    text: `Healthy Pregnancy Foods:\nFruits & Vegetables: Rich in fiber and vitamins.\nWhole Grains: Brown rice, oats, quinoa.\nProtein: Eggs, fish (low in mercury), chicken, tofu, lentils.\nDairy: Milk, yogurt, cheese (pasteurized).\nIron-Rich Foods: Spinach, dried fruits, beans.\nOmega-3: Flaxseed, walnuts, DHA supplements.\nFoods to Limit or Avoid:\n- Unpasteurized cheese or milk\n- Raw seafood and undercooked meats\n- Excess caffeine or sugary snacks\n- Highly processed foods`,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: '🧘‍♀️ Positive Thinking & Mental Well-being',
    text: `Pregnancy can be emotional. Keeping a positive mindset helps both mom and baby.\nTips for Positive Thinking:\n- Talk About Your Feelings: Share with your partner or a friend.\n- Read Inspiring Books or Listen to Calming Music.\n- Join a Support Group: Talk to other moms-to-be.\n- Practice Affirmations: "I am strong, and I am ready."\n- Stay Away From Negative Media or Stressful Conversations.`,
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: '👩‍🍼 After Birth: Baby Care Basics',
    text: `Newborn Care Essentials:\nFeeding: Breastfeeding is recommended; feed every 2–3 hours.\nSleeping: Newborns sleep 16–18 hours a day.\nBathing: Gentle sponge baths until the umbilical cord falls off.\nSkin Care: Use fragrance-free baby products.\nDiapering: Change frequently to avoid rashes.\nDoctor Visits: Keep up with vaccinations and well-baby checkups.`,
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=700&q=80'
  },
  {
    title: '💖 Final Thoughts',
    text: `Pregnancy is a time of preparation, learning, and love. Caring for yourself is the first step in caring for your baby. With good nutrition, medical guidance, rest, and a positive outlook, you can ensure a healthy and joyful pregnancy.`,
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=700&q=80'
  }
];

function renderPoints(text) {
  // Split by newlines and dashes, filter out empty lines
  const points = text
    .split(/\n|^- /gm)
    .map(line => line.trim())
    .filter(line => line.length > 0);
  // If only one point, render as paragraph
  if (points.length === 1) {
    return <p style={{ fontSize: 16, color: '#353740', margin: 0 }}>{points[0]}</p>;
  }
  return (
    <ul style={{ fontSize: 16, color: '#353740', margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
      {points.map((pt, i) => <li key={i}>{pt}</li>)}
    </ul>
  );
}

function PregnancyGuide() {
  const navigate = useNavigate();
  return (
    <div className="pregnancy-guide-container" style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 0' }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: 24,
          background: 'linear-gradient(90deg, #7b2ff2 0%, #1e90ff 100%)',
          border: 'none',
          borderRadius: 24,
          padding: '10px 28px',
          fontWeight: 600,
          fontSize: 18,
          color: '#fff',
          cursor: 'pointer',
          boxShadow: '0 2px 8px #e6e6e6',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8
        }}
      >
        <span style={{ fontSize: 22, lineHeight: 1 }}>←</span> Back
      </button>
      <h1 style={{ textAlign: 'center', fontWeight: 800, fontSize: '2.5rem', marginBottom: 24 }}>
        Pregnancy Guide
        <ListenButton text="Pregnancy Guide" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} />
      </h1>
      {guideContent.map((section, idx) => (
        <div key={idx} style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #e6e6e6', padding: 24, marginBottom: 24 }}>
          {section.image && (
            <img src={section.image} alt={section.title} style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 12, marginBottom: 16 }} />
          )}
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
            {section.title}
            <ListenButton text={section.title + ' ' + section.text} apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} />
          </h2>
          {renderPoints(section.text)}
        </div>
      ))}
    </div>
  );
}

export default PregnancyGuide; 