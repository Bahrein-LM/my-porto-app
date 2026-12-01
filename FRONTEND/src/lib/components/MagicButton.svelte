<script>
  import { motionButton } from '../utils/motion.js';

  let {
    title = '',
    position = 'right',
    handleClick = () => {},
    otherClasses = '',
    wrapperClass = 'md:mt-10'
  } = $props();
</script>

<button
  use:motionButton={{ hoverScale: 1.035, hoverY: -2, tapScale: 0.95 }}
  class="relative inline-flex h-12 w-full overflow-hidden rounded-lg p-[1px] focus:outline-none md:w-60 {wrapperClass} cursor-pointer"
  onclick={handleClick}
>
  <span
    class="absolute inset-[-150%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#FFCBCB_0%,#5C1111_50%,#FFCBCB_100%)]"
  ></span>
  <span
    class="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 font-medium text-white gap-2 hover:bg-slate-900 transition-colors {otherClasses}"
  >
    {#if position === 'left'}
      <svg class="w-4 h-4 text-red-300" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
      </svg>
    {/if}
    
    <span>{title}</span>

    {#if position === 'right'}
      <svg class="w-4 h-4 text-red-300" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
      </svg>
    {/if}
  </span>
</button>
