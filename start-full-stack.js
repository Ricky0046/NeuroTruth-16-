#!/usr/bin/env node
/**
 * NeuroTruth Full-Stack Startup Script
 * Starts both React frontend and Python backend
 */

import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 NeuroTruth Professional Polygraph System');
console.log('=' * 50);

// Check if Python backend exists
const pythonBackendPath = path.join(__dirname, 'python-backend');
if (!fs.existsSync(pythonBackendPath)) {
  console.error('❌ Python backend not found. Please ensure python-backend directory exists.');
  process.exit(1);
}

// Check if requirements.txt exists
const requirementsPath = path.join(pythonBackendPath, 'requirements.txt');
if (!fs.existsSync(requirementsPath)) {
  console.error('❌ Python requirements.txt not found.');
  process.exit(1);
}

console.log('📦 Starting full-stack development environment...\n');

// Start Python backend
console.log('🐍 Starting Python backend on http://localhost:8000');
const pythonProcess = spawn('python', ['start.py'], {
  cwd: pythonBackendPath,
  stdio: 'pipe',
  shell: true
});

pythonProcess.stdout.on('data', (data) => {
  console.log(`[Python] ${data.toString().trim()}`);
});

pythonProcess.stderr.on('data', (data) => {
  console.error(`[Python Error] ${data.toString().trim()}`);
});

// Start React frontend
console.log('⚛️  Starting React frontend on http://localhost:8080');
const reactProcess = spawn('npm', ['run', 'dev'], {
  stdio: 'pipe',
  shell: true
});

reactProcess.stdout.on('data', (data) => {
  console.log(`[React] ${data.toString().trim()}`);
});

reactProcess.stderr.on('data', (data) => {
  console.error(`[React Error] ${data.toString().trim()}`);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down full-stack environment...');
  
  pythonProcess.kill('SIGINT');
  reactProcess.kill('SIGINT');
  
  setTimeout(() => {
    pythonProcess.kill('SIGKILL');
    reactProcess.kill('SIGKILL');
    process.exit(0);
  }, 5000);
});

// Handle process errors
pythonProcess.on('error', (error) => {
  console.error(`❌ Python backend error: ${error.message}`);
});

reactProcess.on('error', (error) => {
  console.error(`❌ React frontend error: ${error.message}`);
});

// Wait for processes to start
setTimeout(() => {
  console.log('\n✅ Full-stack environment started successfully!');
  console.log('🌐 Frontend: http://localhost:8080');
  console.log('🐍 Backend:  http://localhost:8000');
  console.log('📚 API Docs: http://localhost:8000/docs');
  console.log('\nPress Ctrl+C to stop both servers\n');
}, 3000);
