<script>
  import FloatingNav from './lib/components/FloatingNav.svelte';
  import Hero from './lib/components/Hero.svelte';
  import About from './lib/components/About.svelte';
  import BentoGrid from './lib/components/BentoGrid.svelte';
  import RecentProjects from './lib/components/RecentProjects.svelte';
  import Certifications from './lib/components/Certifications.svelte';
  import Experience from './lib/components/Experience.svelte';
  import Approach from './lib/components/Approach.svelte';
  import Footer from './lib/components/Footer.svelte';
  import BackgroundBeamsWithCollision from './lib/components/ui/BackgroundBeamsWithCollision.svelte';
  import { navItems } from './data';
</script>

<main class="relative bg-[#080101] min-h-screen text-white w-full overflow-x-hidden selection:bg-red-900 selection:text-white">
  <!-- 01. Floating Navigation Bar -->
  <FloatingNav {navItems} />

  <!-- 02. Hero Section with Animated Moving Dark-Red Fog & 3D Globe -->
  <Hero />

  <!-- Blood Rain Effect: Starts at Hero/About Me border & collides/drips at Footer -->
  <BackgroundBeamsWithCollision>
    <!-- Content Container for Lower Sections (Expanded Max-Width matching Hero Section) -->
    <div class="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 flex flex-col items-center">
      <!-- 03. About Me Section with Profile Card -->
      <About />

      <!-- 04. Bento Grid (Skills, Timezone, AI Knowledge & Copy Email) -->
      <BentoGrid />

      <!-- 05. Recent Projects Showcase -->
      <RecentProjects />

      <!-- 06. Certification Experiences -->
      <Certifications />

      <!-- 07. Work Experience Cards with Glowing Borders -->
      <Experience />

      <!-- 08. 3-Phase Approach Methodology -->
      <Approach />

      <!-- 09. Footer & Social Contacts -->
      <Footer />
    </div>
  </BackgroundBeamsWithCollision>
</main>
