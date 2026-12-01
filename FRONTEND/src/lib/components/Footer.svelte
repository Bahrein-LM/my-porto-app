<script>
  import MagicButton from './MagicButton.svelte';
  import MorphWords from './ui/MorphWords.svelte';
  import { socialMedia } from '../../data';
  import { motionText, motionButton } from '../utils/motion.js';
</script>

<footer class="w-full min-h-[75vh] flex flex-col justify-between pt-28 sm:pt-36 lg:pt-40 pb-8 sm:pb-10 relative overflow-hidden" id="contact">
  <!-- Subtle Background Glow (Contained within footer bounds) -->
  <div class="w-full h-full absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
    <img src="/footer-grid.svg" alt="grid" loading="lazy" decoding="async" class="w-full h-full object-cover opacity-25" />
  </div>

  <div class="flex flex-col items-center text-center max-w-3xl mx-auto relative z-10 px-4 my-auto">
    <h1 use:motionText={{ y: 22 }} class="heading text-white max-w-2xl leading-tight">
      <MorphWords
        segments={[
          { text: 'Ready to take' },
          { text: 'your', accent: true },
          { text: 'digital presence to the next level?' }
        ]}
        baseWeight="700"
      />
    </h1>
    <p use:motionText={{ y: 16, delay: 0.08 }} class="text-red-300 md:mt-8 my-5 text-center text-sm md:text-base max-w-lg">
      Reach out to me today and let&apos;s discuss how I can help you achieve your goals.
    </p>

    <div use:motionText={{ y: 14, delay: 0.14 }}>
      <a href="mailto:bahrein.giri@gmail.com" class="inline-block mt-4">
        <MagicButton title="Let's get in touch" position="right" />
      </a>
    </div>
  </div>

  <!-- Bottom Bar: Copyright & Socials (Full width matching 1440px container, cleanly positioned at bottom) -->
  <div class="flex mt-auto md:flex-row flex-col justify-between items-center gap-6 border-t border-white/[0.08] pt-6 sm:pt-8 w-full relative z-10 px-2 sm:px-4">
    <p class="text-slate-400 text-xs md:text-sm font-light">
      Copyright © 2024 Little-M • Bahrein Giri F.A.
    </p>

    <div class="flex items-center gap-4">
      {#each socialMedia as profile}
        <a
          use:motionButton={{ hoverScale: 1.12, hoverY: -2, tapScale: 0.92 }}
          href={profile.link}
          target="_blank"
          rel="noopener noreferrer"
          title={profile.title}
          class="w-10 h-10 flex justify-center items-center backdrop-blur-md bg-red-950/70 hover:bg-red-900 rounded-xl border border-red-800/60 shadow-lg shadow-red-950/50 transition-colors duration-200"
        >
          <img src={profile.img} alt={profile.title} loading="lazy" decoding="async" class="w-5 h-5 object-contain" />
        </a>
      {/each}
    </div>
  </div>
</footer>
