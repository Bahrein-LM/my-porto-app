<script>
  import Globe from './ui/Globe.svelte';
  import { darkRedGlobeConfig, sampleArcs } from './ui/globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = sampleArcs
  } = $props();
</script>

<div class="relative w-full h-[380px] sm:h-[460px] md:h-[520px] lg:h-[580px] flex items-center justify-center">
  <!-- Glowing dark-red radial aura behind globe -->
  <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
    <div class="w-[260px] sm:w-[340px] md:w-[420px] h-[260px] sm:h-[340px] md:h-[420px] rounded-full bg-red-600/20 blur-[100px]"></div>
  </div>

  <!-- 3D Interactive Globe Canvas -->
  <div class="w-full h-full relative z-10 flex items-center justify-center">
    <Globe {globeConfig} {data} />
  </div>

  <!-- Subtle Bottom Vignette Mask to blend with background -->
  <div class="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#080101] to-transparent pointer-events-none z-20"></div>
</div>
