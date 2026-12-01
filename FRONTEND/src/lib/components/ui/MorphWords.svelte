<script>
  import { onMount } from 'svelte';
  import { motionWordMorph, preloadHorrorFonts } from '../../utils/motion.js';

  /**
   * Renders an array of title segments (`{ text, accent?: boolean }`) split per word
   * with Robotic Orbitron base typography and in-place Horror font morph on hover.
   */
  let {
    segments = [],
    accentClass = 'text-red-600',
    baseWeight = '800',
    align = 'center',
    className = '',
  } = $props();

  const words = $derived(
    segments.flatMap((seg) =>
      String(seg.text || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ text: word, accent: Boolean(seg.accent) }))
    )
  );

  onMount(() => {
    preloadHorrorFonts();
  });
</script>

<span
  style="font-family: 'Orbitron', system-ui, sans-serif;"
  class="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 {align === 'center' ? 'justify-center' : 'justify-start'} {className}"
>
  {#each words as item, idx (idx + '-' + item.text)}
    <span
      use:motionWordMorph={{ isAccent: item.accent, baseWeight }}
      class="morph-word relative inline-block cursor-default"
    >
      <span aria-hidden="true" class="morph-word-anchor inline-block invisible pointer-events-none whitespace-nowrap">
        {item.text}
      </span>
      <span class="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span
          class="morph-word-visual inline-block text-center whitespace-nowrap origin-center will-change-transform {item.accent ? accentClass : ''}"
        >
          {item.text}
        </span>
      </span>
    </span>
  {/each}
</span>
