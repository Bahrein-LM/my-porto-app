<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';

  let {
    highlightColor = '#cf1d1d',
    midtoneColor = '#6e0a0a',
    lowlightColor = '#280202',
    baseColor = '#080101',
    speed = 1.1,
    zoom = 1.15,
    blurFactor = 0.62,
    mouseControls = true,
    className = ''
  } = $props();

  let containerRef = $state(null);

  onMount(() => {
    if (!containerRef) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let scene;
    let camera;
    let mesh;
    let material;
    let geometry;

    try {
      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const width = containerRef.clientWidth || window.innerWidth;
      const height = containerRef.clientHeight || window.innerHeight;

      // Volumetric fog is soft/blurred by design; rendering at 0.45x scale cuts fragment GPU load by ~10x vs 1.5x DPR with identical smooth mist look
      const FOG_RENDER_SCALE = 0.45;
      const calcRenderSize = (w, h) => ({
        rw: Math.max(1, Math.round(w * FOG_RENDER_SCALE)),
        rh: Math.max(1, Math.round(h * FOG_RENDER_SCALE)),
      });

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      });
      const { rw: initRw, rh: initRh } = calcRenderSize(width, height);
      renderer.setPixelRatio(1);
      renderer.setSize(initRw, initRh, false);
      renderer.setClearColor(0x080101, 1);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      containerRef.appendChild(renderer.domElement);

      const uniforms = {
        uTime: { value: 12.5 },
        uResolution: { value: new THREE.Vector2(initRw, initRh) },
        uMouse: { value: new THREE.Vector2(0.0, 0.0) },
        uHighlightColor: { value: new THREE.Color(highlightColor) },
        uMidtoneColor: { value: new THREE.Color(midtoneColor) },
        uLowlightColor: { value: new THREE.Color(lowlightColor) },
        uBaseColor: { value: new THREE.Color(baseColor) },
        uZoom: { value: zoom },
        uBlur: { value: blurFactor },
      };

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `;

      // Volumetric 4-Octave Domain-Warped fBM Fog Shader (Vanta.FOG aesthetic)
      const fragmentShader = `
        precision highp float;

        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform vec3 uHighlightColor;
        uniform vec3 uMidtoneColor;
        uniform vec3 uLowlightColor;
        uniform vec3 uBaseColor;
        uniform float uZoom;
        uniform float uBlur;

        varying vec2 vUv;

        float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);

          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));

          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        // 3-Octave warp noise for lightweight domain warping + 4-Octave detail pass
        float fbm3(vec2 p) {
          float value = 0.0;
          float amplitude = 0.52;
          mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);

          for (int i = 0; i < 3; i++) {
            value += amplitude * noise(p);
            p = rot * p * 2.02 + vec2(17.1, 31.7);
            amplitude *= 0.5;
          }
          return value;
        }

        // 4-Octave Fractional Brownian Motion for smooth rolling fog layers
        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.52;
          mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);

          for (int i = 0; i < 4; i++) {
            value += amplitude * noise(p);
            p = rot * p * 2.02 + vec2(17.1, 31.7);
            amplitude *= 0.5;
          }
          return value;
        }

        void main() {
          vec2 st = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
          st *= (1.95 * uZoom);

          float t = uTime * 0.18;
          vec2 mouseDrift = uMouse * 0.25;

          // First domain-warp layer (slow drifting mist currents across full canvas)
          vec2 q = vec2(
            fbm3(st + vec2(0.0, 0.0) + 0.35 * t),
            fbm3(st + vec2(5.2, 1.3) - 0.28 * t)
          );

          // Second domain-warp layer (swirling volumetric tendrils)
          vec2 r = vec2(
            fbm3(st + 1.9 * q + vec2(1.7, 9.2) + 0.45 * t + mouseDrift),
            fbm3(st + 1.9 * q + vec2(8.3, 2.8) - 0.38 * t - mouseDrift * 0.6)
          );

          float f = fbm(st + 1.7 * r + 0.12 * t);

          // Remap fBM range so billowing fog fills left, center, top, and right evenly
          float softFloor = mix(0.24, 0.14, uBlur);
          float density = clamp((f - softFloor) / 0.62, 0.0, 1.0);

          // Rich Dark-Red & Obsidian Black volumetric layering
          vec3 col = mix(uBaseColor, uLowlightColor, smoothstep(0.0, 0.38, density));
          col = mix(col, uMidtoneColor, smoothstep(0.28, 0.72, density * 0.85 + 0.25 * length(q)));
          col = mix(col, uHighlightColor, smoothstep(0.58, 0.98, density * 0.85 + 0.28 * r.x) * 0.78);

          // Gentle bottom seam fade only (keeps full-width edge-to-edge fog everywhere else)
          float bottomFade = smoothstep(0.0, 0.09, vUv.y);
          col = mix(uBaseColor, col, bottomFade);

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      geometry = new THREE.PlaneGeometry(2, 2);
      material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        depthWrite: false,
        depthTest: false,
      });

      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      // Smooth mouse parallax target
      let isInViewport = true;
      let isTabVisible = document.visibilityState !== 'hidden';
      let animationFrameId = null;
      let lastTime = performance.now();

      const targetMouse = new THREE.Vector2(0, 0);
      const handlePointerMove = (e) => {
        if (!mouseControls || prefersReducedMotion || !isInViewport || !isTabVisible) return;
        const rect = containerRef.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        targetMouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2.0;
        targetMouse.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2.0;
      };

      if (mouseControls) {
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
      }

      const animate = (now) => {
        if (!isInViewport || !isTabVisible || prefersReducedMotion) {
          animationFrameId = null;
          return;
        }
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        uniforms.uTime.value = (uniforms.uTime.value + dt * speed) % 10000;
        uniforms.uMouse.value.lerp(targetMouse, 0.04);
        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      const syncActivity = () => {
        const shouldRun = isInViewport && isTabVisible && !prefersReducedMotion;
        if (shouldRun && animationFrameId === null) {
          lastTime = performance.now();
          animationFrameId = requestAnimationFrame(animate);
        } else if (!shouldRun && animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      };

      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isInViewport = entries[0]?.isIntersecting ?? true;
          syncActivity();
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(containerRef);

      const handleVisibilityChange = () => {
        isTabVisible = document.visibilityState !== 'hidden';
        syncActivity();
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);

      let lastW = width;
      let lastH = height;
      const handleResize = () => {
        if (!containerRef || !renderer) return;
        const w = containerRef.clientWidth || window.innerWidth;
        const h = containerRef.clientHeight || window.innerHeight;
        if (w === lastW && h === lastH) return;
        lastW = w;
        lastH = h;
        const { rw, rh } = calcRenderSize(w, h);
        renderer.setSize(rw, rh, false);
        uniforms.uResolution.value.set(rw, rh);
        renderer.render(scene, camera);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(containerRef);

      // Render initial frame immediately (important for reduced-motion or instant load)
      renderer.render(scene, camera);
      syncActivity();

      return () => {
        if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        if (mouseControls) window.removeEventListener('pointermove', handlePointerMove);
        intersectionObserver.disconnect();
        resizeObserver.disconnect();
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
        if (renderer?.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Fallback gracefully to underlying dark-red CSS gradient if WebGL fails
    }
  });
</script>

<div
  bind:this={containerRef}
  aria-hidden="true"
  class="absolute inset-0 w-full h-full pointer-events-none overflow-hidden bg-[radial-gradient(ellipse_at_60%_40%,#3d0606_0%,#140202_45%,#080101_85%)] {className}"
></div>
