<script>
  import MorphWords from './ui/MorphWords.svelte';
  import { motionText, motionTextGroup } from '../utils/motion.js';
  const words = "I'm Bahrein Giri Fillahi A'rof, a full‑stack developer in Malang, Indonesia. I specialize in crafting beautiful, responsive front-ends and connecting them to real‑time back‑end systems. If you'd like to build something together, let's connect.";
</script>

<section class="py-20 w-full" id="aboutme">
  <h1 use:motionText={{ y: 20 }} class="heading text-white mb-12">
    <MorphWords
      segments={[{ text: 'About' }, { text: 'Me', accent: true }]}
      baseWeight="700"
    />
  </h1>

  <div class="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#160404]/92 p-8 md:p-14 shadow-2xl shadow-red-950/40">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <!-- Profile Card -->
      <div class="flex justify-center items-center">
        <div class="relative group p-2 rounded-full bg-gradient-to-tr from-red-600 via-rose-500 to-amber-500 shadow-2xl shadow-red-600/30">
          <img
            src="/pp-2.webp"
            alt="Bahrein Giri F.A. - Profile"
            loading="lazy"
            decoding="async"
            class="w-[200px] h-[200px] md:w-[260px] md:h-[260px] lg:w-[300px] lg:h-[300px] rounded-full object-cover border-4 border-[#110303] transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      <!-- Bio / Description -->
      <div class="flex flex-col justify-center text-left lg:pr-10">
        <div use:motionText={{ y: 12, delay: 0.05 }} class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/40 text-red-300 text-xs font-semibold mb-4 w-fit">
          <span class="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          BASED IN MALANG, INDONESIA
        </div>
        <h2 use:motionText={{ y: 16, delay: 0.1 }} class="text-2xl md:text-3xl font-bold text-white mb-4">
          Full‑Stack Developer & Interface Craftsman
        </h2>
        <p use:motionText={{ y: 16, delay: 0.16 }} class="text-slate-300 text-base md:text-lg leading-relaxed mb-6 font-light">
          {words}
        </p>
        <div use:motionTextGroup={{ selector: '.about-chip', staggerDelay: 0.05, startDelay: 0.2 }} class="flex flex-wrap gap-3">
          <span class="about-chip px-3.5 py-1.5 rounded-lg bg-[#280909] border border-red-900/40 text-xs font-mono text-red-200">TypeScript / Svelte</span>
          <span class="about-chip px-3.5 py-1.5 rounded-lg bg-[#280909] border border-red-900/40 text-xs font-mono text-red-200">React / Next.js</span>
          <span class="about-chip px-3.5 py-1.5 rounded-lg bg-[#280909] border border-red-900/40 text-xs font-mono text-red-200">PHP / CodeIgniter 4</span>
          <span class="about-chip px-3.5 py-1.5 rounded-lg bg-[#280909] border border-red-900/40 text-xs font-mono text-red-200">Tailwind CSS</span>
        </div>
      </div>
    </div>
  </div>
</section>
