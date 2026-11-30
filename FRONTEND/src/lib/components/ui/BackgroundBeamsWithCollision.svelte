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

  // 96 continuous staggered blood-drizzle streams across 2%–98% width (zero pauses, always drizzling)
  const beams = Array.from({ length: 96 }, (_, i) => {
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
      phase: Number((((i + 0.5) / 96 + ((i * 0.37) % 0.08)) % 1).toFixed(4)),
      className: `${heights[i % heights.length]} ${widths[i % widths.length]} ${gradients[i % gradients.length]}`,
    };
  });

  function spawnExplosion(leftPercent, floorY) {
    const id = nextExplosionId++;
    const droplets = Array.from({ length: 12 }, (_, idx) => ({
      id: idx,
      dx: Math.round(Math.random() * 84 - 42),
      dy: Math.round(Math.random() * -56 - 10),
      dur: Math.round(Math.random() * 750 + 480),
      size: Math.random() > 0.55 ? 'h-1.5 w-1.5' : 'h-1 w-1',
    }));

    // Keep active splash array bounded cleanly for 60fps performance
    const nextList = explosions.length > 20 ? explosions.slice(-18) : explosions;
    explosions = [...nextList, { id, left: leftPercent, top: floorY, droplets }];

    setTimeout(() => {
      explosions = explosions.filter((e) => e.id !== id);
    }, 1350);
  }

  onMount(() => {
    if (!parentRef || !containerRef) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let destroyed = false;
    const activeAnimations = new Set();

    const getFloorY = () => {
      if (!parentRef || !containerRef) return 1800;
      return Math.max(400, containerRef.offsetTop);
    };

    const startBeamCycle = (beamIndex, isInitial = false) => {
      if (destroyed) return;
      const el = beamRefs[beamIndex];
      const beam = beams[beamIndex];
      if (!el || !el.animate) return;

      const floorY = getFloorY();
      const beamHeight = el.offsetHeight || 96;
      const startY = -beamHeight - 20;
      // Bottom tip of the beam reaches exact floorY when translateY = floorY - beamHeight
      const impactY = Math.max(200, floorY - beamHeight + 4);
      const durationMs = beam.duration * 1000;

      const fallAnim = el.animate(
        [
          { transform: `translateY(${startY}px) scaleY(1)`, opacity: 0.92 },
          { transform: `translateY(${impactY}px) scaleY(1)`, opacity: 0.95 },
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

      activeAnimations.add(fallAnim);

      fallAnim.onfinish = () => {
        activeAnimations.delete(fallAnim);
        if (destroyed) return;

        const currentFloorY = getFloorY();

        // Trigger blood splash right as tip hits the Footer floor
        if (document.visibilityState !== 'hidden') {
          spawnExplosion(beam.left, currentFloorY);
        }

        // Collapse droplet tail cleanly into the Footer floor instead of cutting off mid-air
        const absorbAnim = el.animate(
          [
            { transform: `translateY(${impactY}px) scaleY(1)`, opacity: 0.95 },
            { transform: `translateY(${currentFloorY}px) scaleY(0.08)`, opacity: 0 },
          ],
          {
            duration: 140,
            easing: 'ease-in',
          }
        );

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

    // Wait a tick for initial layout heights to settle before starting all 96 streams
    requestAnimationFrame(() => {
      if (!destroyed) {
        beams.forEach((_, idx) => startBeamCycle(idx, true));
      }
    });

    return () => {
      destroyed = true;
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
  <div aria-hidden="true" class="pointer-events-none absolute inset-0 w-full h-full z-0 overflow-hidden">
    {#each beams as beam, index}
      <div
        bind:this={beamRefs[index]}
        style="left: {beam.left}%; top: 0; transform: translateY(-200px); transform-origin: bottom center;"
        class={cn(
          "blood-beam absolute rounded-full bg-gradient-to-t to-transparent opacity-90 shadow-[0_0_12px_rgba(220,38,38,0.6)] will-change-transform after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-2 after:rounded-full after:bg-red-400/95 after:shadow-[0_0_8px_rgba(239,68,68,0.95)]",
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
