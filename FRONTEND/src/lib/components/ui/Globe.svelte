<script>
  import { onMount } from 'svelte';
  import * as THREE from 'three';
  import ThreeGlobe from 'three-globe';
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
  import countries from '../../../data/globe.json';
  import { hexToRgb, genRandomNumbers, darkRedGlobeConfig } from './globe-utils';

  let {
    globeConfig = darkRedGlobeConfig,
    data = []
  } = $props();

  let containerRef = $state(null);

  onMount(() => {
    if (!containerRef) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050000, 350, 1600);

    // Camera setup
    const aspect = containerRef.clientWidth / containerRef.clientHeight || 1.2;
    const camera = new THREE.PerspectiveCamera(50, aspect, 180, 1800);
    const cameraZ = 280;
    camera.position.z = cameraZ;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(containerRef.clientWidth, containerRef.clientHeight);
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
    const ambientLight = new THREE.AmbientLight(globeConfig.ambientLight || '#ef4444', 1.0);
    scene.add(ambientLight);

    const dirLightLeft = new THREE.DirectionalLight(globeConfig.directionalLeftLight || '#ff2a5f', 1.5);
    dirLightLeft.position.set(-400, 100, 400);
    scene.add(dirLightLeft);

    const dirLightTop = new THREE.DirectionalLight(globeConfig.directionalTopLight || '#ffffff', 1.2);
    dirLightTop.position.set(-200, 500, 200);
    scene.add(dirLightTop);

    const pointLight = new THREE.PointLight(globeConfig.pointLight || '#ff4444', 1.8);
    pointLight.position.set(-200, 500, 200);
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

    // Polygons (World continents)
    globe
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.7)
      .showAtmosphere(globeConfig.showAtmosphere ?? true)
      .atmosphereColor(globeConfig.atmosphereColor || '#ef4444')
      .atmosphereAltitude(globeConfig.atmosphereAltitude ?? 0.16)
      .hexPolygonColor(() => globeConfig.polygonColor || 'rgba(239, 68, 68, 0.72)');

    // Arcs
    const arcsData = data;
    globe
      .arcsData(arcsData)
      .arcStartLat((d) => d.startLat * 1)
      .arcStartLng((d) => d.startLng * 1)
      .arcEndLat((d) => d.endLat * 1)
      .arcEndLng((d) => d.endLng * 1)
      .arcColor((e) => e.color)
      .arcAltitude((e) => e.arcAlt * 1)
      .arcStroke(() => [0.35, 0.3, 0.25][Math.floor(Math.random() * 3)])
      .arcDashLength(globeConfig.arcLength ?? 0.85)
      .arcDashInitialGap((e) => e.order * 1)
      .arcDashGap(15)
      .arcDashAnimateTime(() => (prefersReducedMotion ? 4000 : (globeConfig.arcTime ?? 1200)));

    // Points
    const rawPoints = [];
    for (let i = 0; i < arcsData.length; i++) {
      const arc = arcsData[i];
      rawPoints.push({
        size: globeConfig.pointSize ?? 3.5,
        order: arc.order,
        color: arc.color,
        lat: arc.startLat,
        lng: arc.startLng,
      });
      rawPoints.push({
        size: globeConfig.pointSize ?? 3.5,
        order: arc.order,
        color: arc.color,
        lat: arc.endLat,
        lng: arc.endLng,
      });
    }

    const filteredPoints = rawPoints.filter(
      (v, i, a) => a.findIndex((v2) => v2.lat === v.lat && v2.lng === v.lng) === i
    );

    globe
      .pointsData(filteredPoints)
      .pointColor((e) => e.color)
      .pointsMerge(true)
      .pointAltitude(0.0)
      .pointRadius(2.2);

    // Rings Animation
    const RING_PROPAGATION_SPEED = 3;
    globe
      .ringsData([])
      .ringColor(() => globeConfig.polygonColor || '#ef4444')
      .ringMaxRadius(globeConfig.maxRings ?? 3)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod(
        ((globeConfig.arcTime ?? 1200) * (globeConfig.arcLength ?? 0.85)) / (globeConfig.rings ?? 1)
      );

    const ringInterval = setInterval(() => {
      if (!globe || arcsData.length === 0) return;
      const count = Math.max(1, Math.floor((arcsData.length * 4) / 5));
      const ringIndices = genRandomNumbers(0, arcsData.length, count);
      const activeRings = arcsData
        .filter((_, i) => ringIndices.includes(i))
        .map((d) => ({
          lat: d.startLat,
          lng: d.startLng,
          color: d.color,
        }));
      globe.ringsData(activeRings);
    }, 2000);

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
