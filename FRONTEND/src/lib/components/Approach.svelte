<script>
  import MorphWords from './ui/MorphWords.svelte';
  import { motionText, motionButton } from '../utils/motion.js';
  const phases = [
    {
      order: "Phase 1",
      title: "Planning & Strategy",
      description: "We'll collaborate to map out your website's goals, target audience, and key functionalities. We'll discuss things like site structure, navigation, and content requirements.",
      color: "from-emerald-950/80 to-black/90",
      accent: "text-emerald-400"
    },
    {
      order: "Phase 2",
      title: "Development & Progress Update",
      description: "Once we agree on the plan, I cue my lofi playlist and dive into coding. From initial sketches to polished code, I keep you updated every step of the way.",
      color: "from-pink-950/80 to-black/90",
      accent: "text-pink-400"
    },
    {
      order: "Phase 3",
      title: "Development & Launch",
      description: "This is where the magic happens! Based on the approved design, I'll translate everything into functional code, building your website from the ground up.",
      color: "from-sky-950/80 to-black/90",
      accent: "text-sky-400"
    }
  ];
</script>

<section class="w-full py-20" id="approach">
  <h1 use:motionText={{ y: 20 }} class="heading text-white mb-4">
    <MorphWords
      segments={[{ text: 'My' }, { text: 'approach', accent: true }]}
      baseWeight="700"
    />
  </h1>
  <p use:motionText={{ y: 16, delay: 0.08 }} class="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-16">
    A disciplined 3-phase methodology ensuring strategic alignment, transparent progress, and bulletproof deployment.
  </p>

  <div class="py-6 grid grid-cols-1 lg:grid-cols-3 gap-6 w-full mx-auto">
    {#each phases as phase}
      <div
        class="group/card relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#160404]/92 p-8 flex flex-col items-center justify-center text-center min-h-[30rem] shadow-2xl shadow-red-950/40 hover:border-red-600/50 transition-all duration-300"
      >
        <!-- Corner Plus Icons -->
        <span class="absolute top-4 left-4 text-white/20 font-mono text-sm">+</span>
        <span class="absolute top-4 right-4 text-white/20 font-mono text-sm">+</span>
        <span class="absolute bottom-4 left-4 text-white/20 font-mono text-sm">+</span>
        <span class="absolute bottom-4 right-4 text-white/20 font-mono text-sm">+</span>

        <!-- Phase Badge Button (Default View) -->
        <div class="transition-all duration-300 group-hover/card:-translate-y-4 group-hover/card:opacity-0 absolute">
          <button use:motionButton={{ hoverScale: 1.05, hoverY: -2, tapScale: 0.95 }} class="relative inline-flex h-14 overflow-hidden rounded-full p-[1px] focus:outline-none">
            <span class="absolute inset-[-250%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#FFCBCB_0%,#B23939_50%,#FFCBCB_100%)]"></span>
            <span class="relative z-10 inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-6 py-2 text-white text-xl font-bold font-mono">
              {phase.order}
            </span>
          </button>
        </div>

        <!-- Hover Content (Revealed on Hover or Tap) -->
        <div class="opacity-0 group-hover/card:opacity-100 transition-all duration-300 flex flex-col items-center z-10">
          <span class="text-xs font-mono uppercase tracking-widest {phase.accent} mb-2">
            {phase.order}
          </span>
          <h3 class="text-2xl font-bold text-white mb-4">
            {phase.title}
          </h3>
          <p class="text-slate-300 text-sm leading-relaxed max-w-xs font-light">
            {phase.description}
          </p>
        </div>
      </div>
    {/each}
  </div>
</section>
