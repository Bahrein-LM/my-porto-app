<script>
  import { onMount, tick } from 'svelte';
  import { Volume2, VolumeX } from 'lucide-svelte';
  import { initSfxUnlock, playHoverSfx, playClickSfx, setSfxEnabled } from '../utils/sfx';

  let { navItems = [] } = $props();

  let visible = $state(true);
  let lastScrollY = 0;

  let activeIndex = $state(0);
  let hoveredIndex = $state(null);
  let sfxOn = $state(true);

  let linkRefs = $state([]);
  let navContainerRef = $state(null);

  let pillStyle = $state({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  function updatePillPosition() {
    const targetIdx = hoveredIndex !== null ? hoveredIndex : activeIndex;
    const el = linkRefs[targetIdx];
    if (!el || !navContainerRef) {
      pillStyle = { ...pillStyle, opacity: 0 };
      return;
    }

    pillStyle = {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1,
    };
  }

  function handleHover(index) {
    if (hoveredIndex !== index) {
      hoveredIndex = index;
      playHoverSfx(index);
      updatePillPosition();
    }
  }

  function handleNavMouseLeave() {
    hoveredIndex = null;
    updatePillPosition();
  }

  function handleNavClick(index) {
    activeIndex = index;
    playClickSfx();
    updatePillPosition();
  }

  function toggleSound() {
    sfxOn = !sfxOn;
    setSfxEnabled(sfxOn);
    if (sfxOn) {
      playClickSfx();
    }
  }

  $effect(() => {
    // Re-sync pill whenever activeIndex, hoveredIndex, or navItems length changes
    void activeIndex;
    void hoveredIndex;
    void navItems.length;
    tick().then(updatePillPosition);
  });

  onMount(() => {
    const cleanupSfx = initSfxUnlock();

    let sectionOffsets = [];
    const measureSections = () => {
      sectionOffsets = navItems
        .map((item, idx) => {
          const id = item.link?.replace('#', '');
          const el = id ? document.getElementById(id) : null;
          return el ? { idx, top: el.offsetTop } : null;
        })
        .filter(Boolean);
    };

    const detectActiveSection = () => {
      const scrollPos = window.scrollY + 220;
      let currentActive = 0;
      for (const sec of sectionOffsets) {
        if (sec.top <= scrollPos) {
          currentActive = sec.idx;
        }
      }
      if (currentActive !== activeIndex && hoveredIndex === null) {
        activeIndex = currentActive;
      }
    };

    let scrollRafId = null;
    const processScroll = () => {
      scrollRafId = null;
      const currentScrollY = window.scrollY;
      if (currentScrollY < 50) {
        visible = true;
      } else {
        visible = currentScrollY < lastScrollY;
      }
      lastScrollY = currentScrollY;
      detectActiveSection();
    };

    const handleScroll = () => {
      if (scrollRafId === null) {
        scrollRafId = requestAnimationFrame(processScroll);
      }
    };

    const handleResize = () => {
      measureSections();
      updatePillPosition();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    const bodyObserver = new ResizeObserver(measureSections);
    bodyObserver.observe(document.body);

    // Initial position sync
    tick().then(() => {
      measureSections();
      detectActiveSection();
      updatePillPosition();
    });

    return () => {
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      cleanupSfx();
      bodyObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  });
</script>

<nav
  aria-label="Primary Navigation"
  class="fixed top-4 md:top-5 inset-x-0 mx-auto z-[5000] max-w-[95vw] sm:max-w-fit rounded-full p-1.5 sm:p-2 border border-red-900/50 bg-[#090101]/92 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.85),0_0_28px_rgba(220,38,38,0.22)] flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.02] hover:border-red-600/55 hover:shadow-[0_16px_45px_rgba(0,0,0,0.9),0_0_36px_rgba(239,68,68,0.32)] motion-reduce:transition-opacity motion-reduce:transform-none before:content-[''] before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-red-500/55 before:to-transparent before:pointer-events-none {visible ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-28 scale-90 opacity-0 pointer-events-none'}"
>
  <div
    bind:this={navContainerRef}
    onmouseleave={handleNavMouseLeave}
    role="menubar"
    tabindex="-1"
    class="relative flex items-center gap-0.5 sm:gap-1.5 overflow-x-auto no-scrollbar"
  >
    <!-- Sliding Bouncy Pill Indicator (Dark-Red & Black) -->
    <span
      aria-hidden="true"
      class="absolute rounded-full pointer-events-none bg-gradient-to-b from-red-700/45 via-red-950/85 to-black/95 border border-red-500/55 shadow-[0_0_20px_rgba(239,68,68,0.45),inset_0_1px_1px_rgba(255,255,255,0.15)] transition-all duration-[420ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none after:content-[''] after:absolute after:bottom-0 after:inset-x-3 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-transparent after:via-red-400 after:to-transparent"
      style="left: {pillStyle.left}px; top: {pillStyle.top}px; width: {pillStyle.width}px; height: {pillStyle.height}px; opacity: {pillStyle.opacity};"
    ></span>

    {#each navItems as item, index}
      {@const isHighlighted = hoveredIndex === index || (hoveredIndex === null && activeIndex === index)}
      <a
        bind:this={linkRefs[index]}
        href={item.link}
        role="menuitem"
        onmouseenter={() => handleHover(index)}
        onfocus={() => handleHover(index)}
        onclick={() => handleNavClick(index)}
        class="relative z-10 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs md:text-sm font-medium whitespace-nowrap select-none cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-105 active:scale-95 motion-reduce:transition-colors motion-reduce:transform-none {isHighlighted ? 'text-white drop-shadow-[0_0_10px_rgba(239,68,68,0.85)]' : 'text-neutral-400 hover:text-red-100'}"
      >
        {item.name}
      </a>
    {/each}

    <!-- Subtle Vertical Divider -->
    <span aria-hidden="true" class="w-px h-4 sm:h-5 bg-red-900/50 mx-1 sm:mx-1.5 shrink-0"></span>

    <!-- Hover SFX Toggle Button -->
    <button
      type="button"
      onclick={toggleSound}
      onmouseenter={() => playHoverSfx(navItems.length)}
      aria-label={sfxOn ? 'Mute navbar sound effects' : 'Enable navbar sound effects'}
      title={sfxOn ? 'SFX On (Click to Mute)' : 'SFX Muted (Click to Enable)'}
      class="relative z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 active:scale-90 cursor-pointer motion-reduce:transition-none {sfxOn ? 'bg-red-950/80 border-red-500/45 text-red-300 hover:text-white hover:border-red-400 shadow-[0_0_14px_rgba(239,68,68,0.3)]' : 'bg-black/70 border-white/10 text-neutral-500 hover:text-neutral-300 hover:border-red-900/50'}"
    >
      {#if sfxOn}
        <Volume2 class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      {:else}
        <VolumeX class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      {/if}
    </button>
  </div>
</nav>
