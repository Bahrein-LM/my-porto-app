<script>
  import Globe from './ui/Globe.svelte';
  import { darkRedGlobeConfig, sampleArcs } from './ui/globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = sampleArcs
  } = $props();
</script>

<div class="relative w-full h-[420px] sm:h-[500px] md:h-[540px] lg:h-[600px] xl:h-[650px] flex items-center justify-center">
  <!-- Glowing dark-red ambient radial aura centered directly behind globe -->
  <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
    <div class="w-[340px] sm:w-[440px] md:w-[500px] lg:w-[580px] xl:w-[640px] h-[340px] sm:h-[440px] md:h-[500px] lg:h-[580px] xl:h-[640px] rounded-full bg-red-600/25 blur-[130px]"></div>
  </div>

  <!-- 3D Interactive Globe Canvas with closest-side radial fade to guarantee zero boundary clipping -->
  <div
    class="w-full h-full relative z-10 flex items-center justify-center"
    style="-webkit-mask-image: radial-gradient(circle closest-side at center, rgba(0,0,0,1) 58%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0) 97%); mask-image: radial-gradient(circle closest-side at center, rgba(0,0,0,1) 58%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0) 97%);"
  >
    <Globe {globeConfig} {data} />
  </div>
</div>
