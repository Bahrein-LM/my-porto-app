/**
 * Web Audio API UI Sound Effects (SFX) Engine
 * Generates crisp, zero-latency micro-interaction sounds for navbar hover & click events.
 */

let audioCtx = null;
let isUnlocked = false;
let sfxEnabled = true;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  return audioCtx;
}

/**
 * Unlocks Web Audio API safely after the first user interaction
 * to comply with browser autoplay policies without console errors.
 */
export function initSfxUnlock() {
  if (typeof window === 'undefined') return () => {};

  const unlock = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        isUnlocked = true;
      }).catch(() => {});
    } else {
      isUnlocked = true;
    }
  };

  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });

  return () => {
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
    window.removeEventListener('touchstart', unlock);
  };
}

export function isSfxMuted() {
  return !sfxEnabled;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

/**
 * Plays a crisp, tactile bouncy-pop SFX when hovering a navbar item.
 * Pitch subtly rises across menu items for a harmonic slide feel.
 */
export function playHoverSfx(itemIndex = 0) {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Only synthesize if unlocked or allowed by browser to prevent autoplay warnings
  if (ctx.state === 'suspended') {
    if (!isUnlocked) return;
    ctx.resume().catch(() => {});
  }

  try {
    const now = ctx.currentTime;
    const baseFreq = 520 + (itemIndex % 8) * 38;

    // Primary glassy bounce tone
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 0.85, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.032);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.05, now + 0.075);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.09);

    // Subtle soft click transient for crisp tactile definition
    const transient = ctx.createOscillator();
    const transientGain = ctx.createGain();
    transient.type = 'triangle';
    transient.frequency.setValueAtTime(baseFreq * 2.1, now);
    transient.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + 0.02);

    transientGain.gain.setValueAtTime(0.0001, now);
    transientGain.gain.linearRampToValueAtTime(0.035, now + 0.003);
    transientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

    transient.connect(transientGain);
    transientGain.connect(ctx.destination);

    transient.start(now);
    transient.stop(now + 0.03);
  } catch {
    // Ignore audio synthesis errors silently
  }
}

/**
 * Plays a deeper confirmation pop SFX when clicking a navbar item.
 */
export function playClickSfx() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume().then(() => {
      isUnlocked = true;
    }).catch(() => {});
  }

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.095);
  } catch {
    // Ignore silently
  }
}
