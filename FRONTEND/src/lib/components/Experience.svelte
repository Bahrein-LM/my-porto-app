<script>
  import MorphWords from './ui/MorphWords.svelte';
  import { workExperience } from '../../data';
  import { motionText } from '../utils/motion.js';
</script>

<section class="py-20 w-full" id="experience">
  <h1 use:motionText={{ y: 20 }} class="heading text-white mb-4">
    <MorphWords
      segments={[{ text: 'My' }, { text: 'work experience', accent: true }]}
      baseWeight="700"
    />
  </h1>
  <p use:motionText={{ y: 16, delay: 0.08 }} class="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-16">
    Hands-on engineering across frontend reactivity, API design, and client-centric product deliveries.
  </p>

  <div class="w-full grid lg:grid-cols-4 grid-cols-1 gap-6 lg:gap-8 mx-auto">
    {#each workExperience as card}
      <div
        class="relative overflow-hidden rounded-3xl border border-red-900/40 bg-gradient-to-br from-[#280909]/90 to-[#140303]/95 p-6 md:p-8 flex flex-col justify-between shadow-xl shadow-red-950/40 hover:border-red-600/50 hover:shadow-red-800/25 transition-all duration-300 {card.className}"
      >
        <div class="flex lg:flex-row flex-col lg:items-center gap-6">
          <div class="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl bg-black/40 border border-white/[0.1] p-3 flex items-center justify-center shrink-0">
            <img src={card.thumbnail} alt={card.title} loading="lazy" decoding="async" class="w-full h-full object-contain" />
          </div>

          <div use:motionText={{ y: 14, delay: 0.06 }} class="flex flex-col text-left">
            <h3 class="text-lg md:text-xl font-bold text-white mb-2">
              {card.title}
            </h3>
            <p class="text-slate-300 text-xs md:text-sm font-light leading-relaxed">
              {card.desc}
            </p>
          </div>
        </div>
      </div>
    {/each}
  </div>
</section>
