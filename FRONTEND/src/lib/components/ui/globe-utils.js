/**
 * Utility functions and configurations for Aceternity 3D Github Globe
 * Palette: "Dark-Red" and "Black" Executive Theme
 * Synchronized Premier Sonar Hubs & Highly Visible Beaming Arc Trails
 */

export function hexToRgb(hex) {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

export function genRandomNumbers(min, max, count) {
  const arr = [];
  while (arr.length < count && arr.length < (max - min)) {
    const r = Math.floor(Math.random() * (max - min)) + min;
    if (!arr.includes(r)) arr.push(r);
  }
  return arr;
}

/**
 * Executive Dark-Red and Black Globe Configuration
 */
export const darkRedGlobeConfig = {
  pointSize: 3.5,
  globeColor: "#080101",                    // Pure obsidian black matching page background
  showAtmosphere: true,
  atmosphereColor: "#dc2626",               // Rich dark-red glowing atmospheric rim
  atmosphereAltitude: 0.15,                 // Soft outer crimson halo safely inside canvas bounds
  emissive: "#160202",                      // Deep Dark-Red Emissive glow
  emissiveIntensity: 0.35,
  shininess: 0.95,
  polygonColor: "rgba(255, 125, 125, 0.92)",// High-contrast crimson-tinted country dots
  ambientLight: "#ef4444",                  // Red Ambient
  directionalLeftLight: "#ff2a5f",          // Vivid Rose Directional Light
  directionalTopLight: "#ffffff",           // Pure White Rim Light
  pointLight: "#ff4444",                    // Radiant Red Point Highlight
  arcTime: 1800,
  arcLength: 0.85,                          // Long, prominent glowing trail
  rings: 3,
  maxRings: 5,
  initialPosition: { lat: 10, lng: 110 },   // Southeast Asia / Indonesia facing subtly inward
  autoRotate: true,
  autoRotateSpeed: 0.75,
};

export const darkRedColors = [
  "#ef4444", // Bright Crimson
  "#dc2626", // Deep Red
  "#ff2a5f", // Vivid Rose
  "#b91c1c", // Dark Ruby
  "#f87171", // Coral Red
  "#ffffff", // Crystal White
];

/**
 * Curated Premier Sonar Hubs (Reduced clutter, 100% synchronized with sonar rings)
 * Only key world tech capitals with active radar beacons
 */
export const globalHubPoints = [
  // Southeast Asia (HQ focus)
  { name: "Malang", lat: -7.9839, lng: 112.6214, size: 0.45, color: "#ffffff" },
  { name: "Jakarta", lat: -6.2088, lng: 106.8456, size: 0.42, color: "#ff2a5f" },
  { name: "Singapore", lat: 1.3521, lng: 103.8198, size: 0.42, color: "#ffffff" },

  // East Asia
  { name: "Tokyo", lat: 35.6762, lng: 139.6503, size: 0.45, color: "#ffffff" },
  { name: "Seoul", lat: 37.5665, lng: 126.978, size: 0.40, color: "#ff2a5f" },
  { name: "Hong Kong", lat: 22.3193, lng: 114.1694, size: 0.40, color: "#ef4444" },

  // Australia
  { name: "Sydney", lat: -33.8688, lng: 151.2093, size: 0.42, color: "#ffffff" },

  // South Asia & Middle East
  { name: "Bangalore", lat: 12.9716, lng: 77.5946, size: 0.40, color: "#ff2a5f" },
  { name: "Dubai", lat: 25.2048, lng: 55.2708, size: 0.44, color: "#ffffff" },

  // Europe
  { name: "London", lat: 51.5072, lng: -0.1276, size: 0.45, color: "#ffffff" },
  { name: "Paris", lat: 48.8566, lng: 2.3522, size: 0.42, color: "#ff2a5f" },
  { name: "Berlin", lat: 52.52, lng: 13.405, size: 0.40, color: "#ef4444" },
  { name: "Amsterdam", lat: 52.3676, lng: 4.9041, size: 0.40, color: "#ffffff" },

  // North America
  { name: "San Francisco", lat: 37.7749, lng: -122.4194, size: 0.48, color: "#ffffff" },
  { name: "Seattle", lat: 47.6062, lng: -122.3321, size: 0.40, color: "#ff2a5f" },
  { name: "Los Angeles", lat: 34.0522, lng: -118.2437, size: 0.42, color: "#ef4444" },
  { name: "New York", lat: 40.7128, lng: -74.006, size: 0.48, color: "#ffffff" },
  { name: "Toronto", lat: 43.6532, lng: -79.3832, size: 0.40, color: "#ff2a5f" },

  // South America & Africa
  { name: "Sao Paulo", lat: -23.5505, lng: -46.6333, size: 0.40, color: "#ff2a5f" },
  { name: "Cape Town", lat: -33.9249, lng: 18.4241, size: 0.40, color: "#ffffff" },
  { name: "Cairo", lat: 30.0444, lng: 31.2357, size: 0.40, color: "#ef4444" },
];

/**
 * 32 Vibrant Flying Arc Trails
 * Direct point-to-point connections with vivid color gradients
 */
export const sampleArcs = [
  // Southeast Asia & Asia-Pacific
  { order: 1, startLat: -7.9839, startLng: 112.6214, endLat: 1.3521, endLng: 103.8198, arcAlt: 0.08, color: "#ff2a5f" }, // Malang -> Singapore
  { order: 1, startLat: -6.2088, startLng: 106.8456, endLat: 35.6762, endLng: 139.6503, arcAlt: 0.18, color: "#ffffff" }, // Jakarta -> Tokyo
  { order: 1, startLat: -7.9839, startLng: 112.6214, endLat: -33.8688, endLng: 151.2093, arcAlt: 0.16, color: "#ff2a5f" }, // Malang -> Sydney
  { order: 1, startLat: -6.2088, startLng: 106.8456, endLat: 22.3193, endLng: 114.1694, arcAlt: 0.12, color: "#ef4444" }, // Jakarta -> Hong Kong
  { order: 1, startLat: -7.9839, startLng: 112.6214, endLat: 37.5665, endLng: 126.978, arcAlt: 0.18, color: "#ffffff" }, // Malang -> Seoul
  { order: 1, startLat: -6.2088, startLng: 106.8456, endLat: 12.9716, endLng: 77.5946, arcAlt: 0.14, color: "#ff2a5f" }, // Jakarta -> Bangalore
  { order: 1, startLat: -7.9839, startLng: 112.6214, endLat: 25.2048, endLng: 55.2708, arcAlt: 0.22, color: "#ffffff" }, // Malang -> Dubai

  // East Asia & Pacific Transcontinental
  { order: 2, startLat: 1.3521, startLng: 103.8198, endLat: 35.6762, endLng: 139.6503, arcAlt: 0.17, color: "#ff2a5f" }, // Singapore -> Tokyo
  { order: 2, startLat: 35.6762, startLng: 139.6503, endLat: 37.5665, endLng: 126.978, arcAlt: 0.08, color: "#ef4444" }, // Tokyo -> Seoul
  { order: 2, startLat: 35.6762, startLng: 139.6503, endLat: 22.3193, endLng: 114.1694, arcAlt: 0.11, color: "#ffffff" }, // Tokyo -> Hong Kong
  { order: 2, startLat: 35.6762, startLng: 139.6503, endLat: 37.7749, endLng: -122.4194, arcAlt: 0.25, color: "#ffffff" }, // Tokyo -> SF
  { order: 2, startLat: 37.5665, startLng: 126.978, endLat: 47.6062, endLng: -122.3321, arcAlt: 0.25, color: "#ff2a5f" }, // Seoul -> Seattle
  { order: 2, startLat: -33.8688, startLng: 151.2093, endLat: 34.0522, endLng: -118.2437, arcAlt: 0.34, color: "#ef4444" }, // Sydney -> LA

  // North America Network
  { order: 3, startLat: 37.7749, startLng: -122.4194, endLat: 47.6062, endLng: -122.3321, arcAlt: 0.08, color: "#ffffff" }, // SF -> Seattle
  { order: 3, startLat: 37.7749, startLng: -122.4194, endLat: 40.7128, endLng: -74.006, arcAlt: 0.16, color: "#ff2a5f" }, // SF -> NYC
  { order: 3, startLat: 34.0522, startLng: -118.2437, endLat: 40.7128, endLng: -74.006, arcAlt: 0.15, color: "#ef4444" }, // LA -> NYC
  { order: 3, startLat: 40.7128, startLng: -74.006, endLat: 43.6532, endLng: -79.3832, arcAlt: 0.07, color: "#ffffff" }, // NYC -> Toronto

  // Trans-Atlantic Backbone (North America -> Europe)
  { order: 4, startLat: 40.7128, startLng: -74.006, endLat: 51.5072, endLng: -0.1276, arcAlt: 0.19, color: "#ffffff" }, // NYC -> London
  { order: 4, startLat: 40.7128, startLng: -74.006, endLat: 48.8566, endLng: 2.3522, arcAlt: 0.19, color: "#ff2a5f" }, // NYC -> Paris
  { order: 4, startLat: 43.6532, startLng: -79.3832, endLat: 52.52, endLng: 13.405, arcAlt: 0.21, color: "#ef4444" }, // Toronto -> Berlin

  // Europe Internal
  { order: 5, startLat: 51.5072, startLng: -0.1276, endLat: 48.8566, endLng: 2.3522, arcAlt: 0.06, color: "#ff2a5f" }, // London -> Paris
  { order: 5, startLat: 51.5072, startLng: -0.1276, endLat: 52.3676, endLng: 4.9041, arcAlt: 0.07, color: "#ffffff" }, // London -> Amsterdam
  { order: 5, startLat: 52.3676, startLng: 4.9041, endLat: 52.52, endLng: 13.405, arcAlt: 0.07, color: "#ef4444" }, // Amsterdam -> Berlin
  { order: 5, startLat: 48.8566, startLng: 2.3522, endLat: 52.52, endLng: 13.405, arcAlt: 0.08, color: "#ffffff" }, // Paris -> Berlin

  // Europe -> Middle East & South Asia
  { order: 6, startLat: 51.5072, startLng: -0.1276, endLat: 25.2048, endLng: 55.2708, arcAlt: 0.19, color: "#ffffff" }, // London -> Dubai
  { order: 6, startLat: 52.52, startLng: 13.405, endLat: 25.2048, endLng: 55.2708, arcAlt: 0.17, color: "#ff2a5f" }, // Berlin -> Dubai
  { order: 6, startLat: 25.2048, startLng: 55.2708, endLat: 12.9716, endLng: 77.5946, arcAlt: 0.12, color: "#ef4444" }, // Dubai -> Bangalore
  { order: 6, startLat: 25.2048, startLng: 55.2708, endLat: 30.0444, endLng: 31.2357, arcAlt: 0.11, color: "#ffffff" }, // Dubai -> Cairo

  // Americas & Africa
  { order: 7, startLat: 40.7128, startLng: -74.006, endLat: -23.5505, endLng: -46.6333, arcAlt: 0.24, color: "#ff2a5f" }, // NYC -> Sao Paulo
  { order: 7, startLat: 51.5072, startLng: -0.1276, endLat: -33.9249, endLng: 18.4241, arcAlt: 0.28, color: "#ffffff" }, // London -> Cape Town
  { order: 7, startLat: -23.5505, startLng: -46.6333, endLat: -33.9249, endLng: 18.4241, arcAlt: 0.21, color: "#ef4444" }, // Sao Paulo -> Cape Town
  { order: 7, startLat: 35.6762, startLng: 139.6503, endLat: -33.8688, endLng: 151.2093, arcAlt: 0.25, color: "#ffffff" }, // Tokyo -> Sydney
];
