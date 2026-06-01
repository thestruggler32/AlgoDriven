import React from 'react';
import './RealTimeInput.css';

export default function RealTimeInput({ text, setText }) {
  return (
    <div className="glass-panel input-panel">
      <h2>Live Compression Input</h2>
      <p className="subtitle">Type below to see algorithms react instantly.</p>
      <textarea 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type some repetitive text here to see the magic..."
        rows={4}
      />
      <div className="stats">
        <span>Original Size: <strong>{text.length * 8} bits</strong> ({text.length} chars)</span>
      </div>
    </div>
  );
}
