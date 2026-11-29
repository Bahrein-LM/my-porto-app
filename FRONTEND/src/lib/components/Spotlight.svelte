<script>
  let { className = '', fill = 'white' } = $props();
</script>

<svg
  class="overflow-visible animate-spotlight pointer-events-none absolute z-[1] h-[169%] w-[138%] lg:w-[84%] opacity-0 {className}"
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 3787 2842"
  fill="none"
>
  <g filter="url(#filter-spotlight-{fill})">
    <ellipse
      cx="1924.71"
      cy="273.501"
      rx="1924.71"
      ry="273.501"
      transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
      fill={fill}
      fill-opacity="0.18"
    ></ellipse>
  </g>
  <defs>
    <filter
      id="filter-spotlight-{fill}"
      x="-500"
      y="-500"
      width="4787"
      height="3842"
      filterUnits="userSpaceOnUse"
      color-interpolation-filters="sRGB"
    >
      <feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood>
      <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
      <feGaussianBlur stdDeviation="220" result="effect1_foregroundBlur"></feGaussianBlur>
    </filter>
  </defs>
</svg>
