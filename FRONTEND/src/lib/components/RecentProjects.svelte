<script>
  import MorphWords from './ui/MorphWords.svelte';
  import { projects } from '../../data';
  import { motionText, motionButton } from '../utils/motion.js';
</script>

<section class="py-20 w-full" id="projects">
  <h1 use:motionText={{ y: 20 }} class="heading text-white mb-4">
    <MorphWords
      segments={[{ text: 'A small selection of recent' }, { text: 'projects', accent: true }]}
      baseWeight="700"
    />
  </h1>
  <p use:motionText={{ y: 16, delay: 0.08 }} class="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-16">
    Exploration of interactive 3D web apps, high-concurrency SaaS platforms, and animated showcase sites.
  </p>

  <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 w-full mx-auto">
    {#each projects as project}
      <div
        class="group relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#160404]/92 p-6 md:p-8 flex flex-col justify-between shadow-2xl shadow-red-950/40 hover:border-red-600/50 hover:shadow-red-900/30 transition-all duration-300"
      >
        <!-- Project Preview Image -->
        <div class="relative w-full h-[220px] md:h-[280px] rounded-2xl overflow-hidden mb-6 flex items-center justify-center bg-[#1c0404]">
          <img
            src="/bg.png"
            alt="background grid"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <img
            src={project.img}
            alt={project.title}
            loading="lazy"
            decoding="async"
            class="relative z-10 max-h-[85%] object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <!-- Project Details -->
        <div use:motionText={{ y: 14, delay: 0.06 }}>
          <h2 class="text-xl md:text-2xl font-bold text-white mb-3 line-clamp-1 group-hover:text-red-400 transition-colors">
            {project.title}
          </h2>
          <p class="text-slate-400 text-sm md:text-base font-light line-clamp-2 leading-relaxed mb-6">
            {project.des}
          </p>
        </div>

        <!-- Tech Stack & Live Link -->
        <div class="flex items-center justify-between pt-4 border-t border-white/[0.08] mt-auto">
          <div class="flex items-center">
            {#each project.iconLists as icon, index}
              <div
                class="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#1c0404] border border-white/[0.2] flex items-center justify-center p-1.5 shadow-md"
                style="margin-left: {index === 0 ? '0' : '-8px'}; z-index: {10 - index};"
              >
                <img src={icon} alt="tech icon" loading="lazy" decoding="async" class="w-full h-full object-contain" />
              </div>
            {/each}
          </div>

          <a
            use:motionButton={{ hoverScale: 1.05, hoverY: -1, tapScale: 0.95 }}
            href={project.link || "https://github.com/Bahrein-LM"}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-red-400 hover:text-red-300 transition-colors"
          >
            <span>Check Live Site</span>
            <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </a>
        </div>
      </div>
    {/each}
  </div>
</section>
