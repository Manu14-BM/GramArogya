import React, { createContext, useContext, useState, useEffect } from 'react';

const ArogyaMitraContext = createContext(null);

export const useArogyaMitra = () => {
  const context = useContext(ArogyaMitraContext);
  if (!context) {
    throw new Error('useArogyaMitra must be used within an ArogyaMitraProvider');
  }
  return context;
};

export const ArogyaMitraProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    // Load API key from localStorage on mount
    const savedApiKey = localStorage.getItem('arogyamitraApiKey');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    }
  }, []);

  const value = { apiKey, setApiKey };

  return (
    <ArogyaMitraContext.Provider value={value}>
      {children}
    </ArogyaMitraContext.Provider>
  );
}; 