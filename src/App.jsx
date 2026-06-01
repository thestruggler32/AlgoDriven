import React, { useState } from 'react';
import RealTimeInput from './components/RealTimeInput';
import AlgorithmComparison from './components/AlgorithmComparison';
import BitLevelViewer from './components/BitLevelViewer';
import HuffmanVisualizer from './components/HuffmanVisualizer';
import './App.css';
import { Activity } from 'lucide-react';

function App() {
  const [text, setText] = useState('BEEP BOOP BEER!');

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <Activity size={28} color="var(--accent-primary)" />
          <h1>AlgoDriven <span>Compress</span></h1>
        </div>
        <p>Interactive Algorithm Visualization Engine</p>
      </header>

      <main className="app-content">
        <div className="grid-left">
          <RealTimeInput text={text} setText={setText} />
          <AlgorithmComparison text={text} />
          <BitLevelViewer text={text} />
        </div>
        <div className="grid-right">
          <HuffmanVisualizer text={text} />
        </div>
      </main>
    </div>
  );
}

export default App;
