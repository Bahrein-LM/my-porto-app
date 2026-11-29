#!/usr/bin/env node

/**
 * Full-Stack Dev Runner for Svelte 5 + CodeIgniter 4
 * Spawns both development servers concurrently with graceful termination.
 */

const { spawn } = require('child_process');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const BACKEND_DIR = path.join(ROOT_DIR, 'BACKEND');
const FRONTEND_DIR = path.join(ROOT_DIR, 'FRONTEND');

console.log('\n=============================================================');
console.log('⚡ STARTING FULL-STACK ENVIRONMENT (SVELTE 5 + CODEIGNITER 4)');
console.log('=============================================================');
console.log('🎨 Frontend : Svelte 5 + Vite (http://localhost:5173)');
console.log('⚙️ Backend  : CodeIgniter 4.7.6 (http://localhost:8080)');
console.log('🗄️ Database : SQLite3 Engine (BACKEND/writable/database.sqlite)');
console.log('-------------------------------------------------------------\n');

// 1. Start CodeIgniter 4 PHP Server
const backend = spawn('php', ['spark', 'serve', '--port', '8080'], {
  cwd: BACKEND_DIR,
  stdio: 'inherit',
  shell: true
});

backend.on('error', (err) => {
  console.error('❌ Failed to start CodeIgniter 4 Backend:', err.message);
});

// 2. Start Svelte 5 Frontend
const frontend = spawn('npm', ['run', 'dev'], {
  cwd: FRONTEND_DIR,
  stdio: 'inherit',
  shell: true
});

frontend.on('error', (err) => {
  console.error('❌ Failed to start Svelte Frontend:', err.message);
});

// Graceful exit handling
function shutdown() {
  console.log('\n\n🛑 Shutting down Full-Stack servers gracefully...');
  try {
    backend.kill('SIGINT');
    frontend.kill('SIGINT');
  } catch (e) {
    // Ignore on exit
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
