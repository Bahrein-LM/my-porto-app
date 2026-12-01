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
