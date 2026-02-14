
import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);

  // Simple "routing" based on state
  return (
    <div className="min-h-screen">
      <Toaster position="top-right" />
      
      {!isStarted ? (
        <LandingPage onStart={() => setIsStarted(true)} />
      ) : (
        <Dashboard onBack={() => setIsStarted(false)} />
      )}
    </div>
  );
};

export default App;
