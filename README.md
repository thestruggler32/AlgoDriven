# AlgoDriven - Advanced Compression Visualization

An interactive, real-time visualization engine for text compression algorithms. Built with React, Vite, and Framer Motion, this project demonstrates compression concepts with a premium, glassmorphic UI.

## Features

- **Real-Time Compression Engine**: See compression statistics update instantly as you type.
- **Algorithm Comparison**: A dynamic bar chart comparing Huffman Coding, RLE (Run-Length Encoding), and LZW against the original ASCII text.
- **Bit-Level Viewer**: A character-by-character breakdown showing exactly how many bits Huffman encoding saves compared to standard 8-bit ASCII.
- **Interactive Huffman Tree Builder**: A step-by-step, animated priority queue visualizer that demonstrates how the Huffman tree is constructed from character frequencies.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

## Quick Start (Windows)

Simply double-click the `start.bat` file in the root directory. It will automatically:
1. Check for and install missing dependencies.
2. Start the local development server.
3. Open the application in your default web browser (usually at `http://localhost:5173`).

## Manual Installation & Usage

If you prefer to run it manually via the terminal:

1. Install the dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL provided in the terminal (e.g., `http://localhost:5173`).

## Tech Stack
- **Framework**: React + Vite
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Vanilla CSS with a custom glassmorphism design system
