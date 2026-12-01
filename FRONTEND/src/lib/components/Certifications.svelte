<script>
  import MorphWords from './ui/MorphWords.svelte';
  import { certifications } from '../../data';
  import { motionText, motionButton } from '../utils/motion.js';

  let selectedCert = $state(null);

  function openCert(cert) {
    selectedCert = cert;
  }

  function closeCert() {
    selectedCert = null;
  }

  function handleKeydown(e, cert) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCert(cert);
    }
  }

  function handleModalKeydown(e) {
    if (e.key === 'Escape') {
      closeCert();
    }
  }
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) {
      closeCert();
    }
  }
</script>

<section class="py-20 w-full" id="certifications">
  <h1 use:motionText={{ y: 20 }} class="heading text-white mb-4">
    <MorphWords
      segments={[{ text: 'My' }, { text: 'Certification', accent: true }, { text: 'Experiences' }]}
      baseWeight="700"
    />
  </h1>
  <p use:motionText={{ y: 16, delay: 0.08 }} class="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-16">
    Verified credentials in modern frontend engineering, backend architecture, and AI integration.
  </p>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mx-auto">
    {#each certifications as cert}
      <div
        role="button"
        tabindex="0"
        class="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#160404]/92 p-5 md:p-6 flex flex-col shadow-xl shadow-red-950/40 hover:border-red-600/40 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
        onclick={() => openCert(cert)}
        onkeydown={(e) => handleKeydown(e, cert)}
      >
        <!-- Certificate Image Preview -->
        <div class="relative w-full h-52 md:h-64 rounded-xl overflow-hidden mb-4 bg-black/50 border border-white/[0.05]">
          <img
            src={cert.src}
            alt={cert.name}
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
            <span class="text-xs font-mono text-red-300 flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-full border border-red-900/40">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
              Klik untuk memperbesar
            </span>
          </div>
        </div>

        <div use:motionText={{ y: 14, delay: 0.06 }}>
          <h3 class="font-bold text-lg text-white mb-1 group-hover:text-red-400 transition-colors">
            {cert.name}
          </h3>
          <p class="text-xs font-mono text-red-400 mb-2">{cert.designation}</p>
          <p class="text-slate-400 text-xs md:text-sm font-light leading-relaxed">
            {cert.description}
          </p>
        </div>
      </div>
    {/each}
  </div>

  <!-- Certificate Zoom Modal -->
  {#if selectedCert}
    <div
      role="dialog"
      aria-modal="true"
      tabindex="-1"
      class="fixed inset-0 z-[6000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 focus:outline-none"
      onclick={handleBackdropClick}
      onkeydown={handleModalKeydown}
    >
      <div
        use:motionText={{ immediate: true, y: 18, duration: 0.35 }}
        class="relative max-w-4xl w-full bg-[#1c0404] border border-red-800/60 rounded-2xl p-4 overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          use:motionButton={{ hoverScale: 1.08, hoverY: 0, tapScale: 0.92 }}
          aria-label="Tutup pratinjau sertifikat"
          class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/80 text-white flex items-center justify-center border border-white/20 hover:bg-red-600 transition-colors cursor-pointer"
          onclick={closeCert}
        >
          ✕
        </button>
        <img
          src={selectedCert.src}
          alt={selectedCert.name}
          class="w-full max-h-[80vh] object-contain rounded-lg"
        />
        <div class="mt-4 px-2">
          <h4 class="text-xl font-bold text-white">{selectedCert.name}</h4>
          <p class="text-sm font-mono text-red-300">{selectedCert.designation}</p>
        </div>
      </div>
    </div>
  {/if}
</section>
