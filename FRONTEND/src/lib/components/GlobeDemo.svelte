<script>
  import Globe from './ui/Globe.svelte';
  import { darkRedGlobeConfig, sampleArcs } from './ui/globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = sampleArcs
  } = $props();
</script>

<div class="relative w-full h-[450px] md:h-[580px] lg:h-[650px] flex items-center justify-center overflow-hidden">
  <!-- Glowing dark-red radial aura behind globe -->
  <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
    <div class="w-[320px] md:w-[500px] h-[320px] md:h-[500px] rounded-full bg-red-600/15 blur-[120px]"></div>
  </div>

  <!-- 3D Interactive Globe Canvas -->
  <div class="w-full h-full relative z-10">
    <Globe {globeConfig} {data} />
  </div>

  <!-- Top Vignette Mask -->
  <div class="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#080101] to-transparent pointer-events-none z-20"></div>

  <!-- Bottom Vignette Mask to blend with next section -->
  <div class="absolute bottom-0 inset-x-0 h-32 md:h-44 bg-gradient-to-t from-[#080101] via-[#080101]/80 to-transparent pointer-events-none z-20"></div>
</div>
