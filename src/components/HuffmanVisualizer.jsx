import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { buildHuffmanTree } from '../utils/huffman';
import './HuffmanVisualizer.css';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';

export default function HuffmanVisualizer({ text }) {
  const { steps } = useMemo(() => buildHuffmanTree(text), [text]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [text]);

  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < steps.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1500); // 1.5 seconds per step
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps.length]);

  if (!text || steps.length === 0) return null;

  const nodes = steps[currentStep] || [];

  return (
    <div className="glass-panel vis-panel">
      <div className="vis-header">
        <div>
          <h2>Step-by-Step Tree Builder</h2>
          <p className="subtitle">Watch the priority queue merge nodes into a tree.</p>
        </div>
        <div className="controls">
          <button onClick={() => setCurrentStep(0)} disabled={currentStep === 0} title="Reset">
            <RotateCcw size={18} />
          </button>
          <button onClick={() => setIsPlaying(!isPlaying)} disabled={currentStep >= steps.length - 1}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button 
            onClick={() => setCurrentStep(p => Math.min(steps.length - 1, p + 1))}
            disabled={currentStep >= steps.length - 1}
            title="Next Step"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="step-indicator">
        Step {currentStep + 1} of {steps.length}
      </div>

      <div className="nodes-container">
        <AnimatePresence mode="popLayout">
          {nodes.map((node) => (
            <motion.div
              layout
              key={node.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="tree-node-wrapper"
            >
              <RenderNode node={node} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function RenderNode({ node }) {
  if (!node.left && !node.right) {
    return (
      <div className="tree-node leaf">
        <span className="char">{node.char === ' ' ? '␣' : node.char}</span>
        <span className="freq">{node.freq}</span>
      </div>
    );
  }

  return (
    <div className="tree-node-group">
      <div className="tree-node internal">
        <span className="freq">{node.freq}</span>
      </div>
      <div className="branches">
        <div className="branch left">
          <div className="edge-label">0</div>
          <RenderNode node={node.left} />
        </div>
        <div className="branch right">
          <div className="edge-label">1</div>
          <RenderNode node={node.right} />
        </div>
      </div>
    </div>
  );
}
