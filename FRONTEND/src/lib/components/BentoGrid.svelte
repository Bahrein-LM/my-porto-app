<script>
  import { gridItems } from '../../data';
  import MagicButton from './MagicButton.svelte';
  import { motionText, motionTextGroup } from '../utils/motion.js';

  let copied = $state(false);

  function handleCopy() {
    navigator.clipboard.writeText('bahrein.giri@gmail.com');
    copied = true;
    setTimeout(() => {
      copied = false;
    }, 3000);
  }
</script>

<section class="py-20 w-full" id="about">
  <div class="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-4 lg:gap-8 w-full mx-auto">
    {#each gridItems as item}
      <div
        class="relative overflow-hidden rounded-2xl group/bento shadow-xl shadow-red-950/40 hover:shadow-red-800/30 transition duration-300 justify-between flex flex-col space-y-4 border border-white/[0.1] {item.className}"
        style="background: linear-gradient(135deg, rgba(38, 9, 9, 0.9) 0%, rgba(20, 4, 4, 0.95) 100%);"
      >
        <!-- Background Images -->
        {#if item.img}
          <div class="w-full h-full absolute inset-0 pointer-events-none">
            <img
              src={item.img}
              alt={item.title}
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-center opacity-40 group-hover/bento:scale-105 transition duration-500 {item.imgClassName}"
            />
          </div>
        {/if}

        {#if item.spareImg}
          <div class="absolute right-0 bottom-0 pointer-events-none opacity-40">
            <img src={item.spareImg} alt="decorative" loading="lazy" decoding="async" class="w-full h-full object-cover" />
          </div>
        {/if}

        <!-- Card Content Body -->
        <div class="relative z-10 flex flex-col justify-between h-full p-6 md:p-8 {item.titleClassName}">
          <div use:motionText={{ y: 14 }}>
            {#if item.description}
              <div class="font-mono text-xs uppercase tracking-wider text-red-300/80 mb-2">
                {item.description}
              </div>
            {/if}

            <h3 class="font-bold text-lg md:text-xl lg:text-2xl text-white max-w-sm leading-snug">
              {item.title}
            </h3>
          </div>

          <!-- Card 2: Flexible Time Zone / Radar -->
          {#if item.id === 2}
            <div use:motionText={{ y: 12, delay: 0.08 }} class="mt-6 flex items-center gap-3 p-3.5 rounded-xl bg-black/40 border border-red-900/40 w-fit backdrop-blur-md">
              <span class="relative flex h-3 w-3">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span class="text-xs font-mono text-slate-300">UTC+7 (WIB) • Global Remote Availability</span>
            </div>
          {/if}

          <!-- Card 3: Tech Stack Badges -->
          {#if item.id === 3}
            <div use:motionTextGroup={{ selector: '.bento-tech-badge', staggerDelay: 0.04, startDelay: 0.06 }} class="mt-6 grid grid-cols-2 gap-2 max-w-xs">
              <div class="flex flex-col gap-2">
                {#each ['Svelte 5', 'TypeScript', 'Next.js', 'React'] as tech}
                  <span class="bento-tech-badge py-1.5 px-3 text-xs font-mono rounded-lg text-center bg-[#1c0404] border border-red-900/40 text-red-200">
                    {tech}
                  </span>
                {/each}
              </div>
              <div class="flex flex-col gap-2">
                {#each ['CodeIgniter 4', 'PHP 8.4', 'Tailwind', 'SQLite'] as tech}
                  <span class="bento-tech-badge py-1.5 px-3 text-xs font-mono rounded-lg text-center bg-[#1c0404] border border-red-900/40 text-red-200">
                    {tech}
                  </span>
                {/each}
              </div>
            </div>
          {/if}

          <!-- Card 6: Copy Email CTA -->
          {#if item.id === 6}
            <div use:motionText={{ y: 14, delay: 0.08 }} class="mt-6 flex flex-col items-center justify-center">
              <MagicButton
                title={copied ? "Email Copied! ✓" : "Copy my email"}
                position="left"
                handleClick={handleCopy}
              />
            </div>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</section>
