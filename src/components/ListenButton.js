import React, { useState } from 'react';

function ListenButton({ text }) {
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [audio, setAudio] = useState(null);

  // Hardcoded API key for testing
  const apiKey = "AIzaSyDpdzAWQko_Y2fRl3b8nMfSBafveHhe_1E";

  const handleListen = async () => {
    if (!text) return;
    setIsLoading(true);
    try {
      // Google Text-to-Speech API endpoint
      const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;
      const requestBody = {
        input: { text },
        voice: { languageCode: 'en-US', ssmlGender: 'FEMALE' },
        audioConfig: { audioEncoding: 'MP3' }
      };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });
      const data = await response.json();
      console.log('TTS API response:', data); // Add logging
      if (data.audioContent) {
        const audioSrc = `data:audio/mp3;base64,${data.audioContent}`;
        setAudioUrl(audioSrc);
        const audioObj = new window.Audio(audioSrc);
        setAudio(audioObj);
        audioObj.play();
      } else {
        // Show the actual error message from Google
        alert('Failed to generate audio. ' + (data.error && data.error.message ? data.error.message : ''));
        console.error('TTS API error:', data);
      }
    } catch (error) {
      alert('Text-to-Speech error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button onClick={handleListen} disabled={isLoading} style={{ marginLeft: 8, padding: '4px 10px', borderRadius: 6, border: 'none', background: '#4fb3bf', color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}>
      {isLoading ? (
        <span className="spinner" style={{ marginRight: 6 }}></span>
      ) : (
        <i className="fas fa-volume-up" style={{ marginRight: 6 }}></i>
      )}
      Listen
    </button>
  );
}

export default ListenButton; 