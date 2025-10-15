import React, { useState, useRef } from 'react';
import './ArogyaMitra.css';
import '../styles/StressMonitor.css';
import TranslatedText from '../components/TranslatedText';
import { fetchOpenAIChatResponse } from '../services/openaiService';
import ListenButton from '../components/ListenButton';
import { useNavigate } from 'react-router-dom';

function ArogyaMitra() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const SUGGESTED_QA = [
    {
      question: "What are some common signs of stress?",
      answer: "Common signs of stress include headaches, trouble sleeping, irritability, fatigue, and difficulty concentrating."
    },
    {
      question: "How can I improve my mental well-being?",
      answer: "You can improve your mental well-being by maintaining a healthy lifestyle, practicing mindfulness, staying connected with loved ones, and seeking professional help if needed."
    },
    {
      question: "What is the menstrual cycle?",
      answer: "The menstrual cycle is the monthly process in which the uterus prepares for pregnancy. If pregnancy does not occur, the uterine lining sheds, resulting in menstruation."
    },
    {
      question: "How can I track my menstrual cycle?",
      answer: "You can track your menstrual cycle by noting the start and end dates of your period each month, monitoring symptoms, and using period tracking apps."
    },
    {
      question: "What are early signs of pregnancy?",
      answer: "Early signs of pregnancy may include missed periods, nausea, fatigue, frequent urination, and breast tenderness."
    },
    {
      question: "How can I track my pregnancy progress?",
      answer: "You can track your pregnancy progress by noting important milestones, attending regular check-ups, and using pregnancy tracking apps to monitor fetal development and your health."
    },
    {
      question: "What is PCOS and how does it affect women?",
      answer: "Polycystic Ovary Syndrome (PCOS) is a hormonal disorder causing enlarged ovaries with small cysts. It can affect menstrual cycles, fertility, and cause symptoms like acne, weight gain, and excess hair growth."
    },
    {
      question: "What are the symptoms of menopause?",
      answer: "Symptoms of menopause include hot flashes, night sweats, mood changes, sleep problems, and irregular periods."
    },
    {
      question: "What are some healthy habits for women's reproductive health?",
      answer: "Healthy habits include regular exercise, balanced diet, managing stress, regular medical check-ups, and practicing safe sex."
    },
    {
      question: "How can I manage anxiety or depression?",
      answer: "Managing anxiety or depression can include talking to a mental health professional, practicing relaxation techniques, staying active, and connecting with supportive people."
    },
    {
      question: "What are some ways to cope with PMS symptoms?",
      answer: "Coping with PMS can include regular exercise, healthy eating, adequate sleep, stress management, and, if needed, consulting a healthcare provider."
    },
    {
      question: "How often should I visit a gynecologist?",
      answer: "It is recommended to visit a gynecologist at least once a year for a routine check-up, or more often if you have specific concerns."
    }
  ];

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    try {
      const botReply = await fetchOpenAIChatResponse([
        ...messages,
        userMessage
      ]);
      setMessages((prev) => [...prev, { role: 'assistant', content: botReply }]);
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', content: `Error: ${error.message}` }]);
    } finally {
      setLoading(false);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleClear = () => {
    setMessages([]);
  };

  const handleSuggestedClick = (qa) => {
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: qa.question },
      { role: 'assistant', content: qa.answer }
    ]);
  };

  return (
    <div className="arogyamitra-container">
      <div className="chat-header">
        <h1 style={{display:'flex',alignItems:'center',gap:8}}>
          <TranslatedText text="Chat with ArogyaMitra" />
          <ListenButton text="Chat with ArogyaMitra" apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} />
        </h1>
        <button className="clear-chat" onClick={handleClear} disabled={loading}>
          <i className="fas fa-trash"></i>
          <TranslatedText text="Clear Chat" />
        </button>
      </div>
      <div style={{ padding: '1rem', background: '#f8faff', borderBottom: '1px solid #eee' }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>Suggested Questions:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {SUGGESTED_QA.map((qa, idx) => (
            <button
              key={idx}
              style={{
                background: '#e1e7ff',
                border: 'none',
                borderRadius: '20px',
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                fontSize: '0.95rem',
                color: '#353740',
                transition: 'background 0.2s',
              }}
              onClick={() => handleSuggestedClick(qa)}
              disabled={loading}
            >
              {qa.question}
            </button>
          ))}
        </div>
      </div>
      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ color: '#aaa', textAlign: 'center', marginTop: '2rem' }}>
            <TranslatedText text="Start the conversation..." />
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role === 'user' ? 'user' : 'bot'}`}>
            {msg.content}
            {msg.role === 'assistant' && (
              <ListenButton text={msg.content} apiKey={process.env.REACT_APP_GOOGLE_TTS_API_KEY} />
            )}
          </div>
        ))}
        {loading && (
          <div className="message bot typing">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className="chat-input" onSubmit={handleSend} autoComplete="off">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          <i className="fas fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );
}

export default ArogyaMitra; 