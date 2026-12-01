<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';
  import ThreeGlobe from 'three-globe';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import countries from '../../../data/globe.json';
  import { hexToRgb, genRandomNumbers, darkRedGlobeConfig, globalHubPoints } from './globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = [],
    onEntranceFrame = () => {}
  } = $props();

  let containerRef = $state(null);

  onMount(() => {
    if (!containerRef) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene
    const scene = new THREE.Scene();

    // Dynamic camera distance calculator: provides ample headroom so all arcs & atmosphere stay 100% inside canvas
    function calcCameraZ(w, h) {
      const vFovRad = (50 / 2) * (Math.PI / 180);
      const aspect = w / h || 1;
      const targetDimension = 276; // Headroom for globe radius 100 + atmosphere + flying arc curves
      const required = aspect < 1
        ? (targetDimension / 2) / (Math.tan(vFovRad) * aspect)
        : (targetDimension / 2) / Math.tan(vFovRad);
      return Math.max(296, Math.round(required));
    }

    const initW = containerRef.clientWidth || 600;
    const initH = containerRef.clientHeight || 550;
    const aspect = initW / initH;
    const camera = new THREE.PerspectiveCamera(50, aspect, 10, 2000);
    let cameraZ = calcCameraZ(initW, initH);
    camera.position.z = cameraZ;

    // Renderer setup (cap DPR at 1.5 to prevent excessive fragment work on high-DPI monitors)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0); // Transparent canvas
    containerRef.appendChild(renderer.domElement);

    // OrbitControls for interactive 3D rotation
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = cameraZ;
    controls.maxDistance = cameraZ;
    controls.autoRotate = !prefersReducedMotion && (globeConfig.autoRotate ?? true);
    controls.autoRotateSpeed = prefersReducedMotion ? 0.1 : (globeConfig.autoRotateSpeed ?? 0.75);
    controls.minPolarAngle = Math.PI / 3.5;
    controls.maxPolarAngle = Math.PI - Math.PI / 3;

    // Lighting setup for "dark-red" and "black" executive atmosphere
    const ambientLight = new THREE.AmbientLight(globeConfig.ambientLight || '#ef4444', 1.1);
    scene.add(ambientLight);

    const dirLightLeft = new THREE.DirectionalLight(globeConfig.directionalLeftLight || '#ff2a5f', 1.8);
    dirLightLeft.position.set(-300, 150, 300);
    scene.add(dirLightLeft);

    const dirLightTop = new THREE.DirectionalLight(globeConfig.directionalTopLight || '#ffffff', 1.3);
    dirLightTop.position.set(-100, 450, 250);
    scene.add(dirLightTop);

    const pointLight = new THREE.PointLight(globeConfig.pointLight || '#ff4444', 2.0);
    pointLight.position.set(-150, 400, 250);
    scene.add(pointLight);

    // ThreeGlobe Instance (disable wall-clock internal animateIn tween; entrance is driven smoothly after first warm frame)
    const globe = new ThreeGlobe({
      waitForGlobeReady: false,
      animateIn: false
    });
    scene.add(globe);

    // Configure globe material
    const globeMaterial = globe.globeMaterial();
    globeMaterial.color = new THREE.Color(globeConfig.globeColor || '#080101');
    globeMaterial.emissive = new THREE.Color(globeConfig.emissive || '#1f0303');
    globeMaterial.emissiveIntensity = globeConfig.emissiveIntensity ?? 0.35;
    globeMaterial.shininess = globeConfig.shininess ?? 0.9;

    // Polygons (World continents - Denser, defined hex dots)
    globe
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.56)
      .showAtmosphere(globeConfig.showAtmosphere ?? true)
      .atmosphereColor(globeConfig.atmosphereColor || '#ff3333')
      .atmosphereAltitude(globeConfig.atmosphereAltitude ?? 0.12)
      .hexPolygonColor(() => globeConfig.polygonColor || 'rgba(255, 125, 125, 0.92)');

    // Dual-Layer Arcs:
    // 1) Persistent faint crimson track connecting Point A -> Point B (never vanishes mid-flight)
    // 2) Luminous animated trail beam gliding smoothly end-to-end along the exact same curve
    const baseTrackArcs = data.map((d) => ({ ...d, isBaseTrack: true }));
    const pulseTrailArcs = data.map((d) => ({ ...d, isBaseTrack: false }));
    const combinedArcs = [...baseTrackArcs, ...pulseTrailArcs];

    globe
      .arcsData(combinedArcs)
      .arcStartLat((d) => d.startLat * 1)
      .arcStartLng((d) => d.startLng * 1)
      .arcEndLat((d) => d.endLat * 1)
      .arcEndLng((d) => d.endLng * 1)
      .arcColor((e) =>
        e.isBaseTrack
          ? 'rgba(239, 68, 68, 0.28)'
          : [e.color || '#ff2a5f', '#ffffff']
      )
      .arcAltitude((e) => e.arcAlt * 1)
      .arcStroke((e) => (e.isBaseTrack ? 0.26 : 0.68))
      .arcDashLength((e) => (e.isBaseTrack ? 1.0 : 0.58))
      .arcDashInitialGap((e) => (e.isBaseTrack ? 0 : (e.order % 5) * 0.25))
      .arcDashGap((e) => (e.isBaseTrack ? 0 : 1.15))
      .arcDashAnimateTime((e) =>
        e.isBaseTrack ? 0 : (prefersReducedMotion ? 4500 : (globeConfig.arcTime ?? 2200))
      );

    // Curated Premier Sonar Hubs: Sharp, clean laser pinpoints (no non-sonar clutter)
    globe
      .pointsData(globalHubPoints)
      .pointColor((e) => e.color || '#ffffff')
      .pointsMerge(true)
      .pointAltitude(0.015)
      .pointRadius(0.38);

    // Active Sonar Radar Waves: Pulsing dynamically from premier hub cities
    const RING_PROPAGATION_SPEED = 3.2;
    globe
      .ringsData([])
      .ringColor((e) => e.color || globeConfig.polygonColor || '#ff2a5f')
      .ringMaxRadius(globeConfig.maxRings ?? 4.2)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod(900);

    let isInViewport = true;
    let isTabVisible = document.visibilityState !== 'hidden';

    const updateRings = () => {
      if (!globe || globalHubPoints.length === 0 || !isInViewport || !isTabVisible) return;
      const count = Math.min(16, globalHubPoints.length);
      const ringIndices = genRandomNumbers(0, globalHubPoints.length, count);
      const activeRings = globalHubPoints
        .filter((_, i) => ringIndices.includes(i))
        .map((d) => ({
          lat: d.lat,
          lng: d.lng,
          color: d.color,
        }));
      globe.ringsData(activeRings);
    };
    updateRings();

    const ringInterval = setInterval(updateRings, 1200);

    // Handle initial orientation
    if (globeConfig.initialPosition) {
      globe.rotation.y = -((globeConfig.initialPosition.lng + 90) * Math.PI) / 180;
      globe.rotation.x = (globeConfig.initialPosition.lat * Math.PI) / 180;
    }

    // Animation Loop (strictly paused when scrolled offscreen or tab hidden)
    let animationFrameId = null;
    let lastTime = null;
    let entranceElapsed = prefersReducedMotion ? 1 : 0;
    let entranceDone = prefersReducedMotion;
    const ENTRANCE_DURATION = 1.0;

    if (prefersReducedMotion) {
      onEntranceFrame(1, 1);
    }

    const animate = (now) => {
      if (!isInViewport || !isTabVisible) {
        animationFrameId = null;
        lastTime = null;
        return;
      }

      if (lastTime === null) {
        lastTime = now;
      }
      // Clamp frame dt <= 32ms so startup/shader stalls never skip the scale-up entrance frames
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.012), 0.032);
      lastTime = now;

      if (!entranceDone) {
        entranceElapsed = Math.min(ENTRANCE_DURATION, entranceElapsed + dt);
        const progress = entranceElapsed / ENTRANCE_DURATION;
        const eased = 1 - Math.pow(1 - progress, 3);
        const curScale = 0.14 + 0.86 * eased;
        const curOpacity = Math.min(1, progress * 2.5);
        onEntranceFrame(curScale, curOpacity);
        if (entranceElapsed >= ENTRANCE_DURATION) {
          entranceDone = true;
        }
      }

      controls.update();
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    let resumeTimer = null;
    let readyRaf1 = null;
    let readyRaf2 = null;
    let destroyed = false;

    const syncActivity = (stagger = false) => {
      if (resumeTimer !== null) {
        clearTimeout(resumeTimer);
        resumeTimer = null;
      }
      const shouldRun = isInViewport && isTabVisible;
      if (shouldRun) {
        globe.resumeAnimation?.();
      } else {
        globe.pauseAnimation?.();
      }
      if (shouldRun && animationFrameId === null) {
        if (stagger) {
          resumeTimer = setTimeout(() => {
            resumeTimer = null;
            if (isInViewport && isTabVisible && animationFrameId === null && !destroyed) {
              lastTime = null;
              animationFrameId = requestAnimationFrame(animate);
            }
          }, 60);
        } else {
          lastTime = null;
          animationFrameId = requestAnimationFrame(animate);
        }
      } else if (!shouldRun && animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
        lastTime = null;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        syncActivity(isInViewport);
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(containerRef);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      syncActivity(isTabVisible);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Wait for ThreeGlobe Kapsule mesh digest + initial WebGL shader compilation frame before starting scale-up
    readyRaf1 = requestAnimationFrame(() => {
      if (destroyed) return;
      renderer.render(scene, camera);
      readyRaf2 = requestAnimationFrame(() => {
        if (destroyed) return;
        renderer.render(scene, camera);
        syncActivity(false);
      });
    });

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          cameraZ = calcCameraZ(width, height);
          camera.position.z = cameraZ;
          controls.minDistance = cameraZ;
          controls.maxDistance = cameraZ;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
      }
    });
    resizeObserver.observe(containerRef);

    // Cleanup on destroy
    return () => {
      destroyed = true;
      if (readyRaf1 !== null) cancelAnimationFrame(readyRaf1);
      if (readyRaf2 !== null) cancelAnimationFrame(readyRaf2);
      if (resumeTimer !== null) clearTimeout(resumeTimer);
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      clearInterval(ringInterval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      globe._destructor?.();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  });
</script>

<div
  bind:this={containerRef}
  class="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
  aria-label="Interactive 3D GitHub Globe"
  role="region"
></div>
