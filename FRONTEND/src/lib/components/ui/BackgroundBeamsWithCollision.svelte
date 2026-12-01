<script>
  import { onMount } from 'svelte';
  import { cn } from '../../utils.js';

  let { children, className = '' } = $props();

  let parentRef = $state(null);
  let containerRef = $state(null);
  let beamRefs = $state([]);

  // Active collision splashes ("menetes" blood droplet explosions on the Footer floor)
  let explosions = $state([]);
  let nextExplosionId = 1;

  // 44 continuous staggered blood-drizzle streams across 2%–98% width (zero pauses, lightweight GPU compositing)
  const BEAM_COUNT = 44;
  const beams = Array.from({ length: BEAM_COUNT }, (_, i) => {
    const heights = ['h-12', 'h-16', 'h-20', 'h-24', 'h-28', 'h-32'];
    const widths = ['w-[1.5px]', 'w-[2px]', 'w-[2px]', 'w-[2.5px]'];
    const gradients = [
      'from-red-400 via-red-600',
      'from-red-500 via-red-700',
      'from-rose-500 via-red-800',
      'from-red-500 via-red-900',
    ];
    // Golden-ratio horizontal scatter + uniform vertical phase staggering so rain is always falling everywhere
    const leftScatter = ((i * 38.1966011) % 96) + 2;
    return {
      left: Number(leftScatter.toFixed(1)),
      duration: Number((5.0 + ((i * 0.73) % 4.2)).toFixed(2)),
      phase: Number((((i + 0.5) / BEAM_COUNT + ((i * 0.37) % 0.08)) % 1).toFixed(4)),
      className: `${heights[i % heights.length]} ${widths[i % widths.length]} ${gradients[i % gradients.length]}`,
    };
  });

  const pendingTimeouts = new Set();

  function spawnExplosion(leftPercent, floorY) {
    const id = nextExplosionId++;
    const droplets = Array.from({ length: 10 }, (_, idx) => ({
      id: idx,
      dx: Math.round(Math.random() * 80 - 40),
      dy: Math.round(Math.random() * -52 - 10),
      dur: Math.round(Math.random() * 680 + 460),
      size: Math.random() > 0.55 ? 'h-1.5 w-1.5' : 'h-1 w-1',
    }));

    // Keep active splash array tightly bounded for smooth 60fps performance
    const nextList = explosions.length >= 10 ? explosions.slice(-9) : explosions;
    explosions = [...nextList, { id, left: leftPercent, top: floorY, droplets }];

    const tId = setTimeout(() => {
      pendingTimeouts.delete(tId);
      explosions = explosions.filter((e) => e.id !== id);
    }, 1250);
    pendingTimeouts.add(tId);
  }

  onMount(() => {
    if (!parentRef || !containerRef) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let destroyed = false;
    let isSectionVisible = true;
    let isFooterNear = false;
    let isTabVisible = document.visibilityState !== 'hidden';
    const activeAnimations = new Set();

    // Cache layout metrics via ResizeObserver so beam cycles never force synchronous layout reflow
    let cachedFloorY = Math.max(400, containerRef.offsetTop);
    const cachedBeamHeights = new Array(BEAM_COUNT).fill(96);

    const refreshMetrics = () => {
      if (!parentRef || !containerRef) return;
      cachedFloorY = Math.max(400, containerRef.offsetTop);
      for (let i = 0; i < BEAM_COUNT; i++) {
        if (beamRefs[i]) {
          cachedBeamHeights[i] = beamRefs[i].offsetHeight || 96;
        }
      }
    };

    const startBeamCycle = (beamIndex, isInitial = false) => {
      if (destroyed) return;
      const el = beamRefs[beamIndex];
      const beam = beams[beamIndex];
      if (!el || !el.animate) return;

      const floorY = cachedFloorY;
      const beamHeight = cachedBeamHeights[beamIndex];
      const startY = -beamHeight - 20;
      // Bottom tip of the beam reaches exact floorY when translateY = floorY - beamHeight
      const impactY = Math.max(200, floorY - beamHeight + 4);
      const durationMs = beam.duration * 1000;

      const fallAnim = el.animate(
        [
          { transform: `translate3d(0, ${startY}px, 0) scaleY(1)`, opacity: 0.92 },
          { transform: `translate3d(0, ${impactY}px, 0) scaleY(1)`, opacity: 0.95 },
        ],
        {
          duration: durationMs,
          easing: 'linear',
        }
      );

      // Seed uniform initial positions along the entire vertical span so drizzle is continuous from t=0
      if (isInitial) {
        fallAnim.currentTime = beam.phase * durationMs;
      }

      if (!isTabVisible || !isSectionVisible) {
        fallAnim.pause();
      }

      activeAnimations.add(fallAnim);

      fallAnim.onfinish = () => {
        activeAnimations.delete(fallAnim);
        if (destroyed) return;

        const currentFloorY = cachedFloorY;

        // Only allocate splash DOM elements when Footer floor is actually near/in the viewport
        if (isTabVisible && isFooterNear) {
          spawnExplosion(beam.left, currentFloorY);
        }

        // Collapse droplet tail cleanly into the Footer floor instead of cutting off mid-air
        const absorbAnim = el.animate(
          [
            { transform: `translate3d(0, ${impactY}px, 0) scaleY(1)`, opacity: 0.95 },
            { transform: `translate3d(0, ${currentFloorY}px, 0) scaleY(0.08)`, opacity: 0 },
          ],
          {
            duration: 140,
            easing: 'ease-in',
          }
        );

        if (!isTabVisible || !isSectionVisible) {
          absorbAnim.pause();
        }

        activeAnimations.add(absorbAnim);

        absorbAnim.onfinish = () => {
          activeAnimations.delete(absorbAnim);
          if (!destroyed) {
            // Immediately launch next drop from the top with zero idle gap
            startBeamCycle(beamIndex, false);
          }
        };
      };
    };

    const syncRainState = () => {
      const shouldPlay = isTabVisible && isSectionVisible;
      activeAnimations.forEach((anim) => {
        if (shouldPlay) {
          if (anim.playState === 'paused') anim.play();
        } else if (anim.playState === 'running') {
          anim.pause();
        }
      });
    };

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (!isTabVisible) {
        explosions = [];
      }
      syncRainState();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        isSectionVisible = entries[0]?.isIntersecting ?? true;
        syncRainState();
      },
      { rootMargin: '150px 0px' }
    );
    sectionObserver.observe(parentRef);

    const footerObserver = new IntersectionObserver(
      (entries) => {
        isFooterNear = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: '250px 0px' }
    );
    footerObserver.observe(containerRef);

    const resizeObserver = new ResizeObserver(refreshMetrics);
    resizeObserver.observe(parentRef);

    // Wait a tick for initial layout heights to settle before starting all streams
    requestAnimationFrame(() => {
      if (!destroyed) {
        refreshMetrics();
        beams.forEach((_, idx) => startBeamCycle(idx, true));
      }
    });

    return () => {
      destroyed = true;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      sectionObserver.disconnect();
      footerObserver.disconnect();
      resizeObserver.disconnect();
      pendingTimeouts.forEach((tId) => clearTimeout(tId));
      pendingTimeouts.clear();
      activeAnimations.forEach((anim) => anim.cancel());
      activeAnimations.clear();
    };
  });
</script>

<div
  bind:this={parentRef}
  class={cn(
    'relative w-full flex flex-col items-center justify-start overflow-hidden bg-[#080101]',
    className
  )}
>
  <!-- Top subtle blend zone at Hero <-> About Me border -->
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#080101] to-transparent z-[1]"
  ></div>

  <!-- Falling Blood Rain Beams Layer (Background z-0, spanning Hero/About border to Footer) -->
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden [contain:layout_style_paint]">
    {#each beams as beam, index}
      <div
        bind:this={beamRefs[index]}
        style="left: {beam.left}%; top: 0; transform: translate3d(0, -200px, 0); transform-origin: bottom center;"
        class={cn(
          "blood-beam absolute rounded-full bg-gradient-to-t to-transparent opacity-90 will-change-transform after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-2 after:rounded-full after:bg-red-400/95",
          beam.className
        )}
      ></div>
    {/each}
  </div>

  <!-- Lower Page Content (About Me -> BentoGrid -> Projects -> Certs -> Experience -> Approach -> Footer) -->
  <div class="relative z-10 w-full flex flex-col items-center">
    {@render children?.()}
  </div>

  <!-- Collision Blood Splash Explosions Layer at the Footer floor -->
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 w-full h-full z-20 overflow-hidden">
    {#each explosions as exp (exp.id)}
      <div
        class="blood-explosion absolute h-2 w-2 pointer-events-none"
        style="left: {exp.left}%; top: {exp.top}px; transform: translate(-50%, -50%);"
      >
        <!-- Horizontal crimson puddle ripple -->
        <div
          class="blood-ripple absolute -inset-x-10 top-0 m-auto h-2 w-12 rounded-full bg-gradient-to-r from-transparent via-red-500 to-transparent blur-sm"
        ></div>

        <!-- Splashing blood droplets -->
        {#each exp.droplets as drop (drop.id)}
          <span
            class={cn(
              'blood-droplet absolute rounded-full bg-gradient-to-b from-red-400 via-red-600 to-red-950 shadow-[0_0_6px_rgba(239,68,68,0.85)]',
              drop.size
            )}
            style="--dx: {drop.dx}px; --dy: {drop.dy}px; --dur: {drop.dur}ms;"
          ></span>
        {/each}
      </div>
    {/each}
  </div>

  <!-- Collision Floor at Bottom of Footer ("menetesnya di footer") -->
  <div
    bind:this={containerRef}
    aria-hidden="true"
    class="absolute bottom-1 sm:bottom-2 w-full inset-x-0 h-px pointer-events-none z-20 bg-gradient-to-r from-transparent via-red-800/50 to-transparent"
    style="box-shadow: 0 0 24px rgba(220, 38, 38, 0.28), 0 0 8px rgba(153, 27, 27, 0.38);"
  ></div>
</div>

<style>
  @keyframes bloodRipple {
    0% {
      opacity: 0;
      transform: scaleX(0.4);
    }
    25% {
      opacity: 1;
      transform: scaleX(1.1);
    }
    100% {
      opacity: 0;
      transform: scaleX(1.8);
    }
  }

  @keyframes bloodSplash {
    0% {
      opacity: 1;
      transform: translate(0, 0) scale(1);
    }
    100% {
      opacity: 0;
      transform: translate(var(--dx), var(--dy)) scale(0.35);
    }
  }

  .blood-ripple {
    animation: bloodRipple 1.25s ease-out forwards;
  }

  .blood-droplet {
    animation: bloodSplash var(--dur, 850ms) cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .blood-ripple,
    .blood-droplet {
      animation: none;
      opacity: 0;
    }
  }
</style>
