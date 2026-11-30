<script>
  import Spotlight from './Spotlight.svelte';
  import MagicButton from './MagicButton.svelte';
  import GlobeDemo from './GlobeDemo.svelte';
</script>

<div class="relative w-full flex items-center justify-center pt-20 sm:pt-24 lg:pt-24 pb-8 sm:pb-12 overflow-hidden" id="hero">
  <!-- 01. Full-Bleed Ambient Lighting System (100% Seamless, Zero Dividing Lines) -->
  <div class="absolute inset-0 pointer-events-none">
    <!-- Ambient Red Glow on Left (Title side) -->
    <div class="absolute -top-10 left-0 w-[55vw] h-[85vh] bg-[radial-gradient(ellipse_at_25%_45%,rgba(220,38,38,0.18),transparent_70%)]"></div>

    <!-- Ambient Ruby Glow on Right (Globe side) -->
    <div class="absolute -top-10 right-0 w-[55vw] h-[85vh] bg-[radial-gradient(ellipse_at_75%_50%,rgba(239,68,68,0.22),transparent_70%)]"></div>

    <!-- Top Center Horizon Glow -->
    <div class="absolute top-0 inset-x-0 h-[45vh] bg-[radial-gradient(ellipse_at_50%_0%,rgba(185,28,28,0.14),transparent_75%)]"></div>

    <!-- Soft Diffused Overhead Spotlight -->
    <Spotlight className="-top-40 left-0 md:left-10 h-screen w-screen" fill="#ef4444" />
  </div>

  <!-- 02. Full-Width Background Grid Pattern with Seamless Vignette Mask -->
  <div class="absolute inset-0 w-full h-full bg-grid-pattern pointer-events-none opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"></div>

  <!-- 03. Responsive Hero Content Stage (Side-by-side on md+, positioned comfortably above the fold) -->
  <div class="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 relative z-10">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
      
      <!-- Left Column: Title, Subtitle, Gen-Z Badges & CTAs -->
      <div class="md:col-span-6 lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left pr-0 md:pr-4 lg:pr-6">
        <!-- Gen-Z Status Badge -->
        <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/60 border border-red-500/30 backdrop-blur-xl mb-4 lg:mb-5 shadow-[0_0_25px_rgba(239,68,68,0.22)] hover:border-red-500/50 transition duration-300">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span class="text-xs font-mono font-medium tracking-wide text-neutral-200">
            AVAILABLE FOR CONTRACT & FULL-TIME
          </span>
          <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-red-950/80 text-red-300 border border-red-800/40">
            2026
          </span>
        </div>

        <!-- High-Impact Gen-Z Headline (Wide & Expansive) -->
        <h1 class="text-left font-black tracking-[-0.035em] leading-[1.06] text-4xl sm:text-5xl lg:text-[52px] xl:text-[60px] text-white mb-4 lg:mb-5 w-full max-w-2xl xl:max-w-3xl">
          Transforming Ideas & Dreams <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400 drop-shadow-[0_0_45px_rgba(239,68,68,0.75)]">
            Into Reality.
          </span>
        </h1>

        <!-- Subtitle Description (Expansive Left-Right Width) -->
        <p class="text-left text-neutral-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl xl:max-w-3xl mb-5 lg:mb-6 font-normal">
          I&apos;m <span class="text-white font-semibold underline decoration-red-500/60 underline-offset-4">Bahrein Giri F.A.</span> — a full-stack engineer merging high-velocity front-end design, interactive 3D WebGL interfaces, and scalable back-end architecture.
        </p>

        <!-- Modern Tech Chips -->
        <div class="flex items-center gap-2 flex-wrap mb-5 lg:mb-6">
          {#each ['Svelte 5', 'TypeScript', 'Three.js', 'CodeIgniter 4', 'Tailwind v4'] as tag}
            <span class="text-xs font-mono px-3.5 py-1.5 rounded-md bg-[#140202] border border-red-900/40 text-neutral-300 hover:border-red-500/60 hover:text-white transition duration-200">
              #{tag}
            </span>
          {/each}
        </div>

        <!-- Action Button Group -->
        <div class="flex items-center gap-4 flex-wrap">
          <a href="#about" class="inline-block">
            <MagicButton title="Show My Work" position="right" wrapperClass="mt-1" />
          </a>
        </div>
      </div>

      <!-- Right Column: 3D Interactive GitHub Globe (Side-by-side, enlarged) -->
      <div class="md:col-span-6 lg:col-span-6 xl:col-span-6 flex items-center justify-center relative w-full">
        <GlobeDemo />
      </div>

    </div>
  </div>
</div>
