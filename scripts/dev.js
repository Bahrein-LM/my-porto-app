#!/usr/bin/env node

/**
 * Frontend Dev Runner for Svelte 5 + Vite 8
 * Backend REST API is maintained separately outside this repository.
 */

const { spawn } = require('child_process');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const FRONTEND_DIR = path.join(ROOT_DIR, 'FRONTEND');

console.log('\n=============================================================');
console.log('⚡ STARTING FRONTEND ENVIRONMENT (SVELTE 5 + VITE 8)');
console.log('=============================================================');
console.log('🎨 Frontend : Svelte 5 + Vite (http://localhost:5173)');
console.log('🔌 REST API : External (configure VITE_API_BASE_URL in FRONTEND/.env)');
console.log('-------------------------------------------------------------\n');

const frontend = spawn('npm', ['run', 'dev'], {
  cwd: FRONTEND_DIR,
  stdio: 'inherit',
  shell: true
});

frontend.on('error', (err) => {
  console.error('❌ Failed to start Svelte Frontend:', err.message);
});

function shutdown() {
  console.log('\n\n🛑 Shutting down Frontend dev server gracefully...');
  try {
    frontend.kill('SIGINT');
  } catch (e) {
    // Ignore on exit
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
