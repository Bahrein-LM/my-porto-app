import { animate, hover, inView, press, stagger } from 'motion';

const DEFAULT_EASE = [0.22, 1, 0.36, 1];
const SPRING_BTN = { type: 'spring', stiffness: 440, damping: 26 };

function isReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Svelte action powered by Motion.dev for smooth GPU-composited text entrance
 * (fade + subtle Y-slide). Honors `prefers-reduced-motion` and unobserves once shown.
 */
export function motionText(node, options = {}) {
  if (!node || typeof window === 'undefined' || isReducedMotion()) {
    return {};
  }

  const {
    y = 18,
    x = 0,
    duration = 0.55,
    delay = 0,
    immediate = false,
    amount = 'some',
    margin = '99999px 0px 80px 0px',
  } = options;

  let activeAnim = null;
  let stopInView = null;

  const play = () => {
    activeAnim = animate(
      node,
      { opacity: [0, 1], y: [y, 0], x: [x, 0] },
      { duration, delay, ease: DEFAULT_EASE }
    );
  };

  node.style.opacity = '0';
  node.style.transform = `translate3d(${x}px, ${y}px, 0)`;

  if (immediate) {
    play();
  } else {
    stopInView = inView(
      node,
      () => {
        play();
      },
      { amount, margin }
    );
  }

  return {
    destroy() {
      stopInView?.();
      activeAnim?.stop();
    },
  };
}

/**
 * Svelte action powered by Motion.dev to stagger child text badges/items smoothly.
 */
export function motionTextGroup(node, options = {}) {
  if (!node || typeof window === 'undefined' || isReducedMotion()) {
    return {};
  }

  const {
    selector = '.motion-item',
    y = 12,
    duration = 0.45,
    staggerDelay = 0.055,
    startDelay = 0.2,
    immediate = false,
    amount = 'some',
    margin = '99999px 0px 80px 0px',
  } = options;

  const targets = Array.from(node.querySelectorAll(selector));
  if (targets.length === 0) return {};

  let activeAnim = null;
  let stopInView = null;

  for (const el of targets) {
    el.style.opacity = '0';
    el.style.transform = `translate3d(0, ${y}px, 0)`;
  }

  const play = () => {
    activeAnim = animate(
      targets,
      { opacity: [0, 1], y: [y, 0] },
      {
        duration,
        delay: stagger(staggerDelay, { startDelay }),
        ease: DEFAULT_EASE,
      }
    );
  };

  if (immediate) {
    play();
  } else {
    stopInView = inView(
      node,
      () => {
        play();
      },
      { amount, margin }
    );
  }

  return {
    destroy() {
      stopInView?.();
      activeAnim?.stop();
    },
  };
}

/**
 * Svelte action powered by Motion.dev (`hover` + `press` gestures with spring physics)
 * for buttons and interactive triggers across the site.
 */
export function motionButton(node, options = {}) {
  if (!node || typeof window === 'undefined' || isReducedMotion()) {
    return {};
  }

  const { hoverScale = 1.035, hoverY = -2, tapScale = 0.95 } = options;

  let isHovered = false;

  const stopHover = hover(node, () => {
    isHovered = true;
    animate(node, { scale: hoverScale, y: hoverY }, SPRING_BTN);
    return () => {
      isHovered = false;
      animate(node, { scale: 1, y: 0 }, SPRING_BTN);
    };
  });

  const stopPress = press(node, () => {
    animate(node, { scale: tapScale, y: 0 }, SPRING_BTN);
    return () => {
      animate(
        node,
        isHovered ? { scale: hoverScale, y: hoverY } : { scale: 1, y: 0 },
        SPRING_BTN
      );
    };
  });

  return {
    destroy() {
      stopHover?.();
      stopPress?.();
    },
  };
}

export const ROBOTIC_FONT = "'Orbitron', system-ui, sans-serif";

const HORROR_STEPS = [
  {
    font: "'Nosifer', cursive",
    weight: '400',
    color: '#ef4444',
    shadow: '0 0 22px rgba(220, 38, 38, 0.88)',
    rotate: 0,
  },
  {
    font: "'Creepster', cursive",
    weight: '400',
    color: '#fb7185',
    shadow: '0 0 24px rgba(244, 63, 94, 0.92)',
    rotate: 180,
  },
  {
    font: "'Butcherman', cursive",
    weight: '400',
    color: '#dc2626',
    shadow: '0 0 26px rgba(185, 28, 28, 0.96)',
    rotate: 0,
  },
  {
    font: "'Nosifer', cursive",
    weight: '400',
    color: '#f87171',
    shadow: '0 0 22px rgba(220, 38, 38, 0.9)',
    rotate: 180,
  },
  {
    font: "'Creepster', cursive",
    weight: '400',
    color: '#ef4444',
    shadow: '0 0 24px rgba(244, 63, 94, 0.9)',
    rotate: 0,
  },
  {
    font: "'Butcherman', cursive",
    weight: '400',
    color: '#dc2626',
    shadow: '0 0 26px rgba(185, 28, 28, 0.95)',
    rotate: 180,
  },
];

const HORROR_STEP_MS = 85;
let horrorFontsPreloaded = false;

/**
 * Preload self-hosted horror fonts once so the very first word hover swaps with zero delay.
 */
export function preloadHorrorFonts() {
  if (horrorFontsPreloaded || typeof document === 'undefined' || !document.fonts?.load) {
    return;
  }
  horrorFontsPreloaded = true;
  document.fonts.load('400 48px "Nosifer"').catch(() => {});
  document.fonts.load('400 48px "Creepster"').catch(() => {});
  document.fonts.load('400 48px "Butcherman"').catch(() => {});
}

/**
 * Svelte action powered by Motion.dev (`hover` + `animate`) for per-word Robotic ->
 * 3 upright + 3 upside-down Horror font flicker (~510ms) locked strictly in-place.
 */
export function motionWordMorph(node, { isAccent = false, baseWeight = '900' } = {}) {
  if (!node || typeof window === 'undefined' || isReducedMotion()) {
    return {};
  }

  const anchor = node.querySelector('.morph-word-anchor');
  const target = node.querySelector('.morph-word-visual') || node;
  let isPlaying = false;
  let timers = [];
  let activeAnim = null;

  const clearTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  };

  const resetToRobotic = () => {
    target.style.fontFamily = ROBOTIC_FONT;
    target.style.fontWeight = baseWeight;
    target.style.color = '';
    target.style.webkitTextFillColor = '';
    target.style.textShadow = isAccent ? '' : 'none';
    activeAnim?.stop();
    target.style.transform = 'scale(0.97) rotate(0deg)';
    activeAnim = animate(
      target,
      { scale: [0.97, 1], rotate: [0, 0] },
      { duration: 0.1, ease: DEFAULT_EASE }
    );
    isPlaying = false;
  };

  const playMorphCycle = () => {
    if (isPlaying) return;
    isPlaying = true;
    clearTimers();

    const anchorW = anchor ? anchor.offsetWidth : node.offsetWidth;
    const anchorH = anchor ? anchor.offsetHeight : node.offsetHeight;

    HORROR_STEPS.forEach((step, index) => {
      const tId = setTimeout(() => {
        target.style.fontFamily = step.font;
        target.style.fontWeight = step.weight;
        target.style.color = step.color;
        target.style.webkitTextFillColor = step.color;
        target.style.textShadow = step.shadow;

        // Clamp horror font dimensions strictly within the original Robotic word box
        const rawW = target.offsetWidth || anchorW;
        const rawH = target.offsetHeight || anchorH;
        const fitW = anchorW > 0 && rawW > 0 ? anchorW / rawW : 1;
        const fitH = anchorH > 0 && rawH > 0 ? (anchorH * 1.02) / rawH : 1;
        const fitScale = Number(Math.min(1, fitW, fitH).toFixed(3));

        activeAnim?.stop();
        target.style.transform = `scale(${fitScale}) rotate(${step.rotate}deg)`;
        activeAnim = animate(
          target,
          {
            scale: [Number((fitScale * 0.95).toFixed(3)), fitScale],
            rotate: [step.rotate, step.rotate],
          },
          { duration: 0.06, ease: 'easeOut' }
        );
      }, index * HORROR_STEP_MS);
      timers.push(tId);
    });

    const endTimer = setTimeout(resetToRobotic, HORROR_STEPS.length * HORROR_STEP_MS);
    timers.push(endTimer);
  };

  const stopHover = hover(node, () => {
    playMorphCycle();
  });

  return {
    destroy() {
      stopHover?.();
      clearTimers();
      activeAnim?.stop();
    },
  };
}
