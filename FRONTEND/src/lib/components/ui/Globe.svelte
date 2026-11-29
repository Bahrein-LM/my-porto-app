<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';
  import ThreeGlobe from 'three-globe';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import countries from '../../../data/globe.json';
  import { hexToRgb, genRandomNumbers, darkRedGlobeConfig, globalHubPoints } from './globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = []
  } = $props();

  let containerRef = $state(null);

  onMount(() => {
    if (!containerRef) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene
    const scene = new THREE.Scene();

    // Dynamic camera distance calculator: scaled for a prominent, large 3D globe with zero viewport clipping
    function calcCameraZ(w, h) {
      const vFovRad = (50 / 2) * (Math.PI / 180);
      const aspect = w / h || 1;
      const targetDimension = 245; // Perfectly sized for radius 100 + atmosphere halo (diameter ~224)
      const required = aspect < 1
        ? (targetDimension / 2) / (Math.tan(vFovRad) * aspect)
        : (targetDimension / 2) / Math.tan(vFovRad);
      return Math.max(265, Math.round(required));
    }

    const initW = containerRef.clientWidth || 600;
    const initH = containerRef.clientHeight || 550;
    const aspect = initW / initH;
    const camera = new THREE.PerspectiveCamera(50, aspect, 180, 2000);
    let cameraZ = calcCameraZ(initW, initH);
    camera.position.z = cameraZ;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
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

    // ThreeGlobe Instance
    const globe = new ThreeGlobe();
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

    // Animated Flying Arcs: Bright, continuous glowing trails streaming country-to-country
    const arcsData = data;
    globe
      .arcsData(arcsData)
      .arcStartLat((d) => d.startLat * 1)
      .arcStartLng((d) => d.startLng * 1)
      .arcEndLat((d) => d.endLat * 1)
      .arcEndLng((d) => d.endLng * 1)
      .arcColor((e) => [e.color || '#ff2a5f', '#ffffff'])
      .arcAltitude((e) => e.arcAlt * 1)
      .arcStroke(0.65)
      .arcDashLength(globeConfig.arcLength ?? 0.85)
      .arcDashInitialGap(0)
      .arcDashGap(0.35)
      .arcDashAnimateTime(() => (prefersReducedMotion ? 4000 : (globeConfig.arcTime ?? 1600)));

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

    const ringInterval = setInterval(() => {
      if (!globe || globalHubPoints.length === 0) return;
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
    }, 1200);

    // Handle initial orientation
    if (globeConfig.initialPosition) {
      globe.rotation.y = -((globeConfig.initialPosition.lng + 90) * Math.PI) / 180;
      globe.rotation.x = (globeConfig.initialPosition.lat * Math.PI) / 180;
    }

    // Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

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
      cancelAnimationFrame(animationFrameId);
      clearInterval(ringInterval);
      resizeObserver.disconnect();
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
