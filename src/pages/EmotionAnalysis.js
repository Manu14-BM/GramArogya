import React, { useState, useRef } from 'react';
import axios from 'axios';
import './EmotionAnalysis.css';

function EmotionAnalysis() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('video/')) {
      setSelectedFile(file);
      setError(null);
      // Create video preview
      const url = URL.createObjectURL(file);
      if (videoRef.current) {
        videoRef.current.src = url;
      }
      // Automatically start analysis when file is selected
      handleAnalyze(file);
    } else {
      setError('Please select a valid video file');
      setSelectedFile(null);
    }
  };

  const handleAnalyze = async (file) => {
    const videoFile = file || selectedFile;
    if (!videoFile) {
      setError('Please select a video file first');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('video', videoFile);

    try {
      const response = await axios.post('http://localhost:5000/analyze-video', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const progress = (progressEvent.loaded / progressEvent.total) * 100;
          setUploadProgress(Math.round(progress));
        },
      });

      setAnalysisResults(response.data);
    } catch (err) {
      setError('Error analyzing video: ' + (err.response?.data?.error || err.message));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="emotion-analysis-container">
      <h1>
        <i className="fas fa-video"></i> Video Emotion Analysis
      </h1>
      
      <div className="upload-section">
        <input
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          ref={fileInputRef}
          style={{ display: 'none' }}
          className="file-input"
        />

        <div className="upload-buttons">
          <button 
            onClick={handleUploadClick}
            className="upload-button"
            disabled={isAnalyzing}
          >
            <i className="fas fa-cloud-upload-alt"></i>
            Upload Video
          </button>

          {/* You can add recording functionality here later */}
          <button 
            className="record-button"
            disabled={true}
          >
            <i className="fas fa-video"></i>
            Start Recording
          </button>
        </div>

        {selectedFile && (
          <div className="video-preview">
            <video ref={videoRef} controls width="100%">
              <source src={URL.createObjectURL(selectedFile)} type={selectedFile.type} />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        {isAnalyzing && (
          <div className="progress-bar-container">
            <div 
              className="progress-bar" 
              style={{ width: `${uploadProgress}%` }}
            ></div>
            <span className="progress-text">{uploadProgress}% - Analyzing video...</span>
          </div>
        )}

        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-circle"></i> {error}
          </div>
        )}

        {analysisResults && (
          <div className="analysis-results">
            <h2>Analysis Results</h2>
            <div className="emotions-grid">
              {Object.entries(analysisResults.emotions).map(([emotion, percentage]) => (
                <div key={emotion} className="emotion-card">
                  <div className="emotion-icon">
                    <i className={`fas fa-${getEmotionIcon(emotion)}`}></i>
                  </div>
                  <div className="emotion-name">{emotion}</div>
                  <div className="emotion-percentage">{percentage.toFixed(1)}%</div>
                  <div className="emotion-bar">
                    <div 
                      className="emotion-bar-fill" 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="analysis-summary">
              <h3>Video Analysis Summary</h3>
              <div className="summary-stats">
                <div className="stat-item">
                  <i className="fas fa-clock"></i>
                  <span>Duration: {analysisResults.duration}s</span>
                </div>
                <div className="stat-item">
                  <i className="fas fa-users"></i>
                  <span>Faces Detected: {analysisResults.facesDetected}</span>
                </div>
                <div className="stat-item">
                  <i className="fas fa-chart-line"></i>
                  <span>Dominant Emotion: {analysisResults.dominantEmotion}</span>
                </div>
                {analysisResults.attentionMetrics && (
                  <div className="stat-item">
                    <i className="fas fa-brain"></i>
                    <span>Attention Score: {analysisResults.attentionMetrics.attentionScore.toFixed(1)}%</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper function to map emotions to Font Awesome icons
function getEmotionIcon(emotion) {
  const iconMap = {
    attentive: 'eye',
    distracted: 'eye-slash',
    neutral: 'meh',
    happy: 'smile-beam',
    sad: 'sad-tear',
    angry: 'angry',
    surprised: 'surprise',
    fear: 'grimace',
  };
  return iconMap[emotion.toLowerCase()] || 'face';
}

export default EmotionAnalysis; 