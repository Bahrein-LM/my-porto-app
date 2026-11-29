<script>
  import MagicButton from './MagicButton.svelte';
  import { socialMedia } from '../../data';
</script>

<footer class="w-full pb-16 pt-20 relative" id="contact">
  <!-- Subtle Background Glow -->
  <div class="w-full absolute left-0 -bottom-36 min-h-96 pointer-events-none opacity-50">
    <img src="/footer-grid.svg" alt="grid" class="w-full h-full opacity-30" />
  </div>

  <div class="flex flex-col items-center text-center max-w-3xl mx-auto relative z-10 px-4">
    <h1 class="heading text-white max-w-2xl leading-tight">
      Ready to take <span class="text-red-600">your</span> digital presence to the next level?
    </h1>
    <p class="text-red-300 md:mt-8 my-5 text-center text-sm md:text-base max-w-lg">
      Reach out to me today and let&apos;s discuss how I can help you achieve your goals.
    </p>

    <a href="mailto:bahrein.giri@gmail.com" class="inline-block mt-4">
      <MagicButton title="Let's get in touch" position="right" />
    </a>
  </div>

  <!-- Bottom Bar: Copyright & Socials -->
  <div class="flex mt-20 md:flex-row flex-col justify-between items-center gap-6 border-t border-white/[0.08] pt-8 max-w-6xl mx-auto relative z-10 px-4">
    <p class="text-slate-400 text-xs md:text-sm font-light">
      Copyright © 2024 Little-M • Bahrein Giri F.A.
    </p>

    <div class="flex items-center gap-4">
      {#each socialMedia as profile}
        <a
          href={profile.link}
          target="_blank"
          rel="noopener noreferrer"
          title={profile.title}
          class="w-10 h-10 flex justify-center items-center backdrop-blur-md bg-red-950/70 hover:bg-red-900 rounded-xl border border-red-800/60 shadow-lg shadow-red-950/50 hover:scale-110 transition-all duration-200"
        >
          <img src={profile.img} alt={profile.title} class="w-5 h-5 object-contain" />
        </a>
      {/each}
    </div>
  </div>
</footer>
