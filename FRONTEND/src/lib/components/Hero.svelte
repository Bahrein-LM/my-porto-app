<script>
  import Spotlight from './Spotlight.svelte';
  import MagicButton from './MagicButton.svelte';
</script>

<div class="pb-20 pt-32 md:pt-40 relative">
  <!-- Spotlights with Red & White Theme -->
  <div>
    <Spotlight className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen" fill="#ef4444" />
    <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="#dc2626" />
    <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="#ffffff" />
  </div>

  <!-- Background Grid with Faded Radial Mask -->
  <div class="h-screen w-full bg-grid-pattern flex items-center justify-center absolute top-0 left-0 pointer-events-none opacity-40">
    <div class="absolute inset-0 flex items-center justify-center bg-[#110303] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
  </div>

  <!-- Hero Content -->
  <div class="flex justify-center relative my-16 md:my-20 z-10">
    <div class="max-w-[90vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center text-center">
      <p class="uppercase tracking-widest text-xs text-center text-red-300 max-w-80 mb-4 font-semibold">
        Magic Website with Front-End Skills
      </p>

      <h1 class="text-center text-[38px] md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6 text-white">
        Transforming Ideas & Dreams <br class="hidden sm:inline" />
        <span class="text-red-600 drop-shadow-[0_0_25px_rgba(220,38,38,0.5)]">Into Reality...</span>
      </h1>

      <p class="text-center md:tracking-wider mb-8 text-sm md:text-base text-slate-300 max-w-xl">
        I&apos;m <span class="text-white font-medium">Bahrein Giri F.A.</span>, a full‑stack developer specializing in responsive front‑end design and real‑time back‑end integrations.
      </p>

      <a href="#about" class="inline-block">
        <MagicButton title="Show My Work" position="right" />
      </a>
    </div>
  </div>
</div>
