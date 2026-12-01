<script>
  import { onMount, tick } from 'svelte';
  import { animate, hover, press, stagger } from 'motion';

  let {
    title = '',
    position = 'right',
    handleClick = () => {},
    otherClasses = '',
    wrapperClass = 'md:mt-10'
  } = $props();

  let buttonRef = $state(null);
  let glowLayerRef = $state(null);
  let sheenLayerRef = $state(null);
  let iconRef = $state(null);
  let isHovered = false;

  const chars = $derived(Array.from(title || ''));

  const SPRING_BTN = { type: 'spring', stiffness: 420, damping: 24 };
  const ROLL_EASE = [0.22, 1, 0.36, 1];
  const STAGGER_STEP = 0.022;

  function prefersReduced() {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    );
  }

  function animateTextRoll(hovered) {
    if (!buttonRef || prefersReduced()) return;

    const outChars = Array.from(buttonRef.querySelectorAll('.roll-char-out'));
    const inChars = Array.from(buttonRef.querySelectorAll('.roll-char-in'));
    if (outChars.length === 0 || inChars.length === 0) return;

    const delaySeq = stagger(STAGGER_STEP);

    if (hovered) {
      animate(
        outChars,
        { y: '115%', opacity: 0 },
        { duration: 0.38, delay: delaySeq, ease: ROLL_EASE }
      );
      animate(
        inChars,
        { y: '0%', opacity: 1 },
        { duration: 0.42, delay: delaySeq, ease: ROLL_EASE }
      );
      if (glowLayerRef) {
        animate(glowLayerRef, { opacity: 1, scale: 1.04 }, { duration: 0.36, ease: ROLL_EASE });
      }
      if (sheenLayerRef) {
        animate(sheenLayerRef, { x: ['-120%', '135%'], opacity: [0, 0.85, 0] }, { duration: 0.65, ease: ROLL_EASE });
      }
      if (iconRef) {
        animate(
          iconRef,
          { x: position === 'left' ? -3 : 3, scale: 1.1 },
          SPRING_BTN
        );
      }
    } else {
      animate(
        outChars,
        { y: '0%', opacity: 1 },
        { duration: 0.36, delay: delaySeq, ease: ROLL_EASE }
      );
      animate(
        inChars,
        { y: '-115%', opacity: 0 },
        { duration: 0.34, delay: delaySeq, ease: ROLL_EASE }
      );
      if (glowLayerRef) {
        animate(glowLayerRef, { opacity: 0.35, scale: 1 }, { duration: 0.36, ease: ROLL_EASE });
      }
      if (iconRef) {
        animate(iconRef, { x: 0, scale: 1 }, SPRING_BTN);
      }
    }
  }

  $effect(() => {
    // Re-sync character initial positions whenever dynamic title changes (e.g., Copy my email -> Email Copied!)
    void chars;
    tick().then(() => {
      if (!buttonRef || prefersReduced()) return;
      const outChars = buttonRef.querySelectorAll('.roll-char-out');
      const inChars = buttonRef.querySelectorAll('.roll-char-in');
      outChars.forEach((el) => {
        el.style.transform = isHovered ? 'translateY(115%)' : 'translateY(0%)';
        el.style.opacity = isHovered ? '0' : '1';
      });
      inChars.forEach((el) => {
        el.style.transform = isHovered ? 'translateY(0%)' : 'translateY(-115%)';
        el.style.opacity = isHovered ? '1' : '0';
      });
    });
  });

  onMount(() => {
    if (!buttonRef) return;
    if (prefersReduced()) return;

    const stopHover = hover(buttonRef, () => {
      isHovered = true;
      animate(buttonRef, { scale: 1.03, y: -2 }, SPRING_BTN);
      animateTextRoll(true);

      return () => {
        isHovered = false;
        animate(buttonRef, { scale: 1, y: 0 }, SPRING_BTN);
        animateTextRoll(false);
      };
    });

    const stopPress = press(buttonRef, () => {
      animate(buttonRef, { scale: 0.96, y: 0 }, SPRING_BTN);
      return () => {
        animate(
          buttonRef,
          isHovered ? { scale: 1.03, y: -2 } : { scale: 1, y: 0 },
          SPRING_BTN
        );
      };
    });

    return () => {
      stopHover?.();
      stopPress?.();
    };
  });
</script>

<button
  bind:this={buttonRef}
  type="button"
  aria-label={title}
  class="group relative inline-flex h-12 w-full md:w-60 overflow-hidden rounded-xl border border-red-600/55 bg-gradient-to-r from-[#240303] via-[#5e0808] to-[#1a0202] shadow-[0_8px_28px_rgba(127,29,29,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-red-400/80 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer {wrapperClass}"
  onclick={handleClick}
>
  <!-- Red <-> Dark-Red Ambient Glow Backdrop -->
  <span
    bind:this={glowLayerRef}
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.55)_0%,rgba(127,29,29,0.35)_45%,rgba(26,3,3,0.9)_100%)] opacity-35 will-change-transform"
  ></span>

  <!-- Smooth Motion Sheen Sweep on Hover -->
  <span
    bind:this={sheenLayerRef}
    aria-hidden="true"
    class="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-red-400/30 to-transparent opacity-0 will-change-transform"
  ></span>

  <!-- Inner Content Container -->
  <span
    class="relative z-10 inline-flex h-full w-full items-center justify-center px-6 font-medium gap-2.5 {otherClasses}"
  >
    {#if position === 'left'}
      <svg
        bind:this={iconRef}
        class="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors shrink-0 will-change-transform"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
      </svg>
    {/if}

    <!-- Motion.dev Staggered Rolling Text Reel (White <-> Gray, Top -> Bottom) -->
    <span aria-hidden="true" class="relative inline-flex items-center justify-center select-none">
      {#each chars as char, idx (idx + '-' + title)}
        <span class="relative inline-flex overflow-hidden h-[1.4em] leading-[1.4em]">
          <span class="roll-char-out inline-block whitespace-pre text-zinc-300 will-change-transform">
            {char === ' ' ? '\u00A0' : char}
          </span>
          <span
            style="transform: translateY(-115%); opacity: 0;"
            class="roll-char-in pointer-events-none absolute inset-0 inline-flex items-center justify-center whitespace-pre text-white will-change-transform motion-reduce:hidden"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      {/each}
    </span>

    {#if position === 'right'}
      <svg
        bind:this={iconRef}
        class="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors shrink-0 will-change-transform"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
      </svg>
    {/if}
  </span>
</button>
