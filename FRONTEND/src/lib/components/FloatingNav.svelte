<script>
  import { onMount } from 'svelte';

  let { navItems = [] } = $props();
  let visible = $state(true);
  let lastScrollY = 0;

  onMount(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 50) {
        visible = true;
      } else {
        visible = currentScrollY < lastScrollY;
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  });
</script>

<nav
  class="fixed top-6 md:top-10 inset-x-0 mx-auto border rounded-full shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.3),0px_0px_0px_1px_rgba(255,255,255,0.1)] z-[5000] px-6 py-3 md:px-10 md:py-4 flex items-center justify-center space-x-3 md:space-x-6 border-white/[0.2] bg-[#260303]/90 backdrop-blur-md max-w-fit transition-all duration-300 {visible ? 'translate-y-0 opacity-100' : '-translate-y-28 opacity-0'}"
>
  {#each navItems as item}
    <a
      href={item.link}
      class="text-xs md:text-sm font-medium text-neutral-300 hover:text-white transition-colors duration-200 cursor-pointer"
    >
      {item.name}
    </a>
  {/each}
</nav>
