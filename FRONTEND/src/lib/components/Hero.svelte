<script>
  import Spotlight from './Spotlight.svelte';
  import MagicButton from './MagicButton.svelte';
  import GlobeDemo from './GlobeDemo.svelte';
</script>

<div class="pb-10 pt-28 md:pt-36 relative overflow-hidden" id="hero">
  <!-- Spotlights with Dark-Red and Black Theme -->
  <div>
    <Spotlight className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen" fill="#ef4444" />
    <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="#991b1b" />
    <Spotlight className="top-24 left-1/3 h-[75vh] w-[45vw]" fill="#ffffff" />
  </div>

  <!-- Background Grid with Faded Radial Mask -->
  <div class="h-full w-full bg-grid-pattern flex items-center justify-center absolute top-0 left-0 pointer-events-none opacity-25">
    <div class="absolute inset-0 flex items-center justify-center bg-[#080101] [mask-image:radial-gradient(ellipse_at_center,transparent_15%,black)]"></div>
  </div>

  <!-- Hero Content -->
  <div class="flex justify-center relative mt-6 mb-4 z-20">
    <div class="max-w-[90vw] md:max-w-2xl lg:max-w-[65vw] flex flex-col items-center justify-center text-center">
      <!-- Live Global Badge -->
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-800/60 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(239,68,68,0.25)]">
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
        </span>
        <span class="uppercase tracking-widest text-[11px] font-mono text-red-300 font-semibold">
          Worldwide Interactive 3D Platform
        </span>
      </div>

      <h1 class="text-center text-[38px] md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-5 text-white">
        Transforming Ideas & Dreams <br class="hidden sm:inline" />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 drop-shadow-[0_0_35px_rgba(239,68,68,0.6)]">
          Into Reality...
        </span>
      </h1>

      <p class="text-center md:tracking-wider mb-8 text-sm md:text-base text-neutral-300 max-w-xl">
        I&apos;m <span class="text-white font-medium">Bahrein Giri F.A.</span>, a full‑stack developer specializing in responsive front‑end design, 3D WebGL interfaces, and high-performance back‑end integrations.
      </p>

      <div class="flex items-center justify-center gap-4 flex-wrap">
        <a href="#about" class="inline-block">
          <MagicButton title="Show My Work" position="right" />
        </a>
      </div>
    </div>
  </div>

  <!-- 3D Interactive Github Globe Section -->
  <div class="relative z-10 -mt-6 md:-mt-10 w-full">
    <GlobeDemo />
  </div>
</div>
