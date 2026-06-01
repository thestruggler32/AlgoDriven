import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { buildHuffmanTree, huffmanCompress } from '../utils/huffman';
import { rleCompress } from '../utils/rle';
import { lzwCompress } from '../utils/lzw';
import './AlgorithmComparison.css';

export default function AlgorithmComparison({ text }) {
  const stats = useMemo(() => {
    if (!text) return null;
    
    const originalBits = text.length * 8;
    
    const { codes } = buildHuffmanTree(text);
    const huffmanCompressed = huffmanCompress(text, codes);
    const huffmanBits = huffmanCompressed.length;
    
    const rleCompressed = rleCompress(text);
    const rleBits = (rleCompressed.length / 2) * 16;
    
    const lzwResult = lzwCompress(text);
    const lzwBits = lzwResult.compressedBits;
    
    const maxBits = Math.max(originalBits, huffmanBits, rleBits, lzwBits);
    
    return [
      { name: 'Original', bits: originalBits, color: 'var(--text-muted)', ratio: 100 },
      { name: 'Huffman', bits: huffmanBits, color: 'var(--huffman-color)', ratio: huffmanBits/originalBits*100 },
      { name: 'RLE', bits: rleBits, color: 'var(--rle-color)', ratio: rleBits/originalBits*100 },
      { name: 'LZW', bits: lzwBits, color: 'var(--lzw-color)', ratio: lzwBits/originalBits*100 }
    ].map(s => ({...s, width: (s.bits / maxBits) * 100}));
  }, [text]);

  if (!text) return null;

  return (
    <div className="glass-panel algo-panel">
      <h2>Algorithm Comparison</h2>
      <div className="bars-container">
        {stats.map(stat => (
          <div key={stat.name} className="bar-row">
            <div className="bar-label">
              <span>{stat.name}</span>
              <span className="mono">{Math.round(stat.bits)} bits</span>
            </div>
            <div className="bar-track">
              <motion.div 
                className="bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(stat.width, 1)}%` }}
                transition={{ type: "spring", stiffness: 60, damping: 15 }}
                style={{ backgroundColor: stat.color }}
              />
            </div>
            <div className="bar-ratio" style={{color: stat.color}}>
              {stat.ratio.toFixed(1)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
