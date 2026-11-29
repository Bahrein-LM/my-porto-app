<script>
  import Spotlight from './Spotlight.svelte';
  import MagicButton from './MagicButton.svelte';
  import GlobeDemo from './GlobeDemo.svelte';
</script>

<div class="relative min-h-[85vh] lg:min-h-[90vh] flex items-center pt-24 pb-12 md:pt-28 md:pb-16 overflow-hidden" id="hero">
  <!-- Spotlights with Focused Dark-Red and Black Theme -->
  <div class="pointer-events-none">
    <!-- Spotlight 1: Focused directly over Title on the Left -->
    <Spotlight className="-top-32 -left-10 md:-left-20 md:-top-16 h-[85vh] w-[50vw]" fill="#ef4444" />
    <!-- Spotlight 2: Focused directly over 3D Globe on the Right -->
    <Spotlight className="-top-20 right-0 md:-right-10 h-[80vh] w-[50vw]" fill="#dc2626" />
    <!-- Spotlight 3: Subtle deep crimson glow in the center-top -->
    <Spotlight className="top-10 left-1/3 h-[65vh] w-[40vw]" fill="#991b1b" />
  </div>

  <!-- Background Grid with Faded Radial Mask -->
  <div class="h-full w-full bg-grid-pattern flex items-center justify-center absolute top-0 left-0 pointer-events-none opacity-25">
    <div class="absolute inset-0 flex items-center justify-center bg-[#080101] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
  </div>

  <!-- 2-Column Hero Stage: Left = Title & Bio, Right = 3D Globe -->
  <div class="relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
    <!-- Left Column: Title, Subtitle, CTA (Left-aligned) -->
    <div class="lg:col-span-7 flex flex-col items-start text-left pr-0 lg:pr-4">
      <!-- Live Global Badge -->
      <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-800/60 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(239,68,68,0.25)]">
        <span class="relative flex h-2.5 w-2.5">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
        </span>
        <span class="uppercase tracking-widest text-[11px] font-mono text-red-300 font-semibold">
          Worldwide Interactive 3D Platform
        </span>
      </div>

      <!-- Main Headline -->
      <h1 class="text-left text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] tracking-tight mb-5 text-white">
        Transforming Ideas & Dreams <br />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-600 drop-shadow-[0_0_35px_rgba(239,68,68,0.65)]">
          Into Reality...
        </span>
      </h1>

      <!-- Subtitle Description -->
      <p class="text-left mb-8 text-base md:text-lg text-neutral-300 max-w-xl leading-relaxed">
        I&apos;m <span class="text-white font-semibold">Bahrein Giri F.A.</span>, a full‑stack developer specializing in responsive front‑end design, 3D WebGL interfaces, and high-performance back‑end integrations.
      </p>

      <!-- CTA Button -->
      <div class="flex items-center gap-4 flex-wrap">
        <a href="#about" class="inline-block">
          <MagicButton title="Show My Work" position="right" />
        </a>
      </div>
    </div>

    <!-- Right Column: 3D Interactive GitHub Globe -->
    <div class="lg:col-span-5 flex items-center justify-center relative w-full">
      <GlobeDemo />
    </div>
  </div>
</div>
