<script>
  import Globe from './ui/Globe.svelte';
  import { darkRedGlobeConfig, sampleArcs } from './ui/globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = sampleArcs
  } = $props();
</script>

<div class="relative w-full h-[500px] sm:h-[580px] md:h-[620px] lg:h-[700px] xl:h-[760px] flex items-center justify-center">
  <!-- Glowing dark-red ambient radial aura centered directly behind globe -->
  <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
    <div class="w-[380px] sm:w-[480px] md:w-[560px] lg:w-[660px] xl:w-[720px] h-[380px] sm:h-[480px] md:h-[560px] lg:h-[660px] xl:h-[720px] rounded-full bg-red-600/25 blur-[140px]"></div>
  </div>

  <!-- 3D Interactive Globe Canvas with closest-side radial fade to guarantee zero boundary clipping -->
  <div
    class="w-full h-full relative z-10 flex items-center justify-center"
    style="-webkit-mask-image: radial-gradient(circle closest-side at center, rgba(0,0,0,1) 58%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0) 97%); mask-image: radial-gradient(circle closest-side at center, rgba(0,0,0,1) 58%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0) 97%);"
  >
    <Globe {globeConfig} {data} />
  </div>
</div>
