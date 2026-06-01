import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { buildHuffmanTree } from '../utils/huffman';
import './BitLevelViewer.css';

export default function BitLevelViewer({ text }) {
  const { codes } = useMemo(() => buildHuffmanTree(text), [text]);

  if (!text) return null;

  // Let's only show first 12 characters to avoid UI clutter
  const displayChars = text.slice(0, 12).split('');

  return (
    <div className="glass-panel bit-panel">
      <h2>Bit-Level Breakdown</h2>
      <p className="subtitle">Visualizing the exact bits saved character by character (first 12 max)</p>
      
      <div className="chars-grid">
        {displayChars.map((char, index) => {
          const asciiCode = char.charCodeAt(0).toString(2).padStart(8, '0');
          const huffCode = codes[char] || '';
          const savedBits = 8 - huffCode.length;

          return (
            <motion.div 
              key={index} 
              className="char-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="char-display">
                {char === ' ' ? '␣' : char}
              </div>
              <div className="code-comparison">
                <div className="code-row">
                  <span className="code-label">ASCII (8)</span>
                  <span className="code-bits mono">{asciiCode}</span>
                </div>
                <div className="code-row huffman">
                  <span className="code-label">Huff ({huffCode.length})</span>
                  <span className="code-bits mono highlight">{huffCode}</span>
                </div>
              </div>
              {savedBits > 0 && (
                <div className="saved-badge">
                  +{savedBits} bits saved
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
