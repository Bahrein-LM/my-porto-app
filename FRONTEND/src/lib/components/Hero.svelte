<script>
  import FogBackground from './ui/FogBackground.svelte';
  import MagicButton from './MagicButton.svelte';
  import GlobeDemo from './GlobeDemo.svelte';
  import MorphWords from './ui/MorphWords.svelte';
  import { motionText, motionTextGroup } from '../utils/motion.js';
</script>

<div class="relative w-full min-h-[92vh] lg:min-h-screen flex items-start justify-center pt-20 sm:pt-24 pb-20 sm:pb-28 overflow-hidden bg-[#080101]" id="hero">
  <!-- 01. Animated Volumetric Moving Fog Background (Dark-Red & Black Theme) -->
  <FogBackground
    highlightColor="#dc2626"
    midtoneColor="#7f1d1d"
    lowlightColor="#2b0303"
    baseColor="#080101"
    speed={1.15}
    zoom={1.15}
    blurFactor={0.62}
    mouseControls={true}
  />

  <!-- Soft long bottom transition veil so fog melts invisibly into lower sections -->
  <div class="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080101] via-[#080101]/70 to-transparent pointer-events-none z-[1]"></div>

  <!-- 03. Responsive Hero Content Stage (Side-by-side on md+, positioned comfortably above the fold) -->
  <div class="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 relative z-10">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
      
      <!-- Left Column: Title, Subtitle, Gen-Z Badges & CTAs -->
      <div class="md:col-span-6 lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left pr-0 md:pr-4 lg:pr-6">
        <!-- Gen-Z Status Badge -->
        <div
          use:motionText={{ immediate: true, y: 12, duration: 0.45, delay: 0.04 }}
          class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/60 border border-red-500/30 backdrop-blur-xl mb-4 lg:mb-5 shadow-[0_0_25px_rgba(239,68,68,0.22)] hover:border-red-500/50 transition-colors duration-300"
        >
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

        <!-- High-Impact Gen-Z Headline (Robotic Hacker default -> upright & 180deg inverted Horror fonts on per-word hover) -->
        <h1
          use:motionText={{ immediate: true, y: 20, duration: 0.6, delay: 0.12 }}
          class="text-left font-black tracking-[-0.02em] leading-[1.14] text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] text-white mb-4 lg:mb-5 w-full max-w-2xl xl:max-w-3xl"
        >
          <MorphWords
            segments={[{ text: 'Transforming Ideas & Dreams' }]}
            align="left"
            baseWeight="900"
          />
          <MorphWords
            segments={[{ text: 'Into Reality.', accent: true }]}
            accentClass="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400 drop-shadow-[0_0_45px_rgba(239,68,68,0.75)]"
            align="left"
            baseWeight="900"
            className="mt-1"
          />
        </h1>

        <!-- Subtitle Description (Expansive Left-Right Width) -->
        <p
          use:motionText={{ immediate: true, y: 16, duration: 0.55, delay: 0.22 }}
          class="text-left text-neutral-300 text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl xl:max-w-3xl mb-5 lg:mb-6 font-normal"
        >
          I&apos;m <span class="text-white font-semibold underline decoration-red-500/60 underline-offset-4">Bahrein Giri F.A.</span> — a full-stack engineer merging high-velocity front-end design, interactive 3D WebGL interfaces, and scalable back-end architecture.
        </p>

        <!-- Modern Tech Chips -->
        <div
          use:motionTextGroup={{ immediate: true, selector: '.hero-chip', staggerDelay: 0.05, startDelay: 0.28 }}
          class="flex items-center gap-2 flex-wrap mb-5 lg:mb-6"
        >
          {#each ['Svelte 5', 'TypeScript', 'Three.js', 'CodeIgniter 4', 'Tailwind v4'] as tag}
            <span class="hero-chip text-xs font-mono px-3.5 py-1.5 rounded-md bg-[#140202] border border-red-900/40 text-neutral-300 hover:border-red-500/60 hover:text-white transition-colors duration-200">
              #{tag}
            </span>
          {/each}
        </div>

        <!-- Action Button Group -->
        <div
          use:motionText={{ immediate: true, y: 14, duration: 0.5, delay: 0.36 }}
          class="flex items-center gap-4 flex-wrap"
        >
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
