<script>
  import Globe from './ui/Globe.svelte';
  import { darkRedGlobeConfig, sampleArcs } from './ui/globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = sampleArcs
  } = $props();

  let globeStageRef = $state(null);

  function handleEntranceFrame(scale, opacity) {
    if (!globeStageRef) return;
    if (scale >= 1 && opacity >= 1) {
      globeStageRef.style.opacity = '1';
      globeStageRef.style.transform = 'none';
      globeStageRef.style.willChange = 'auto';
    } else {
      globeStageRef.style.opacity = opacity.toFixed(3);
      globeStageRef.style.transform = `scale(${scale.toFixed(4)})`;
    }
  }
</script>

<div
  bind:this={globeStageRef}
  class="relative w-full h-[420px] sm:h-[500px] md:h-[540px] lg:h-[600px] xl:h-[650px] flex items-center justify-center will-change-transform"
  style="container-type: size; opacity: 0; transform: scale(0.14);"
>
  <!-- Layered Dark-Red Glowing Shadow hugging the 3D Globe perimeter (scales dynamically with sphere via cqmin) -->
  <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
    <!-- Wide Soft Dark-Red Outer Glow Shadow -->
    <div
      class="rounded-full blur-[38px]"
      style="width: 96cqmin; height: 96cqmin; background: radial-gradient(circle at center, rgba(153, 27, 27, 0.44) 40%, rgba(127, 29, 29, 0.26) 68%, rgba(8, 1, 1, 0) 92%);"
    ></div>
  </div>
  <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
    <!-- Tight Dark-Red Rim Glow Shadow directly hugging sphere edge (~72.5cqmin diameter) -->
    <div
      class="rounded-full blur-[16px]"
      style="width: 80cqmin; height: 80cqmin; background: radial-gradient(circle at center, rgba(40, 2, 2, 0.25) 54%, rgba(220, 38, 38, 0.56) 76%, rgba(153, 27, 27, 0.34) 90%, rgba(8, 1, 1, 0) 100%);"
    ></div>
  </div>

  <!-- 3D Interactive Globe Canvas: 100% opaque across globe + arc peaks (up to 90%), soft outer feather -->
  <div
    class="w-full h-full relative z-10 flex items-center justify-center"
    style="-webkit-mask-image: radial-gradient(circle closest-side at center, rgba(0,0,0,1) 88%, rgba(0,0,0,0.65) 95%, rgba(0,0,0,0) 99.5%); mask-image: radial-gradient(circle closest-side at center, rgba(0,0,0,1) 88%, rgba(0,0,0,0.65) 95%, rgba(0,0,0,0) 99.5%);"
  >
    <Globe {globeConfig} {data} onEntranceFrame={handleEntranceFrame} />
  </div>
</div>
