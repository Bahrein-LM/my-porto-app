/**
 * Utility functions and configurations for Aceternity 3D Github Globe
 * Palette: "Dark-Red" and "Black" Executive Theme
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
  while (arr.length < count) {
    const r = Math.floor(Math.random() * (max - min)) + min;
    if (!arr.includes(r)) arr.push(r);
  }
  return arr;
}

/**
 * Executive Dark-Red and Black Globe Configuration
 */
export const darkRedGlobeConfig = {
  pointSize: 4.0,
  globeColor: "#050101",                    // Pure obsidian black with subtle crimson core
  showAtmosphere: true,
  atmosphereColor: "#ff3b3b",               // Radiant Neon Crimson atmosphere
  atmosphereAltitude: 0.20,
  emissive: "#2a0404",                      // Deep Dark-Red Emissive glow
  emissiveIntensity: 0.4,
  shininess: 0.95,
  polygonColor: "rgba(255, 130, 130, 0.85)", // High-contrast crimson-tinted country dots
  ambientLight: "#ef4444",                  // Red Ambient
  directionalLeftLight: "#ff2a5f",          // Vivid Rose Directional Light
  directionalTopLight: "#ffffff",           // Pure White Rim Light
  pointLight: "#ff4444",                    // Radiant Red Point Highlight
  arcTime: 1200,
  arcLength: 0.9,
  rings: 2,
  maxRings: 4,
  initialPosition: { lat: -7.9839, lng: 112.6214 }, // Malang, East Java, Indonesia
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

export const sampleArcs = [
  // Connecting Indonesia (Malang / Jakarta) to global tech hubs
  {
    order: 1,
    startLat: -7.9839,
    startLng: 112.6214, // Malang, Indonesia
    endLat: 35.6762,
    endLng: 139.6503,   // Tokyo, Japan
    arcAlt: 0.25,
    color: "#ef4444",
  },
  {
    order: 1,
    startLat: -6.2088,
    startLng: 106.8456, // Jakarta, Indonesia
    endLat: 1.3521,
    endLng: 103.8198,   // Singapore
    arcAlt: 0.1,
    color: "#ff2a5f",
  },
  {
    order: 1,
    startLat: -7.9839,
    startLng: 112.6214, // Malang, Indonesia
    endLat: -33.8688,
    endLng: 151.2093,   // Sydney, Australia
    arcAlt: 0.3,
    color: "#ffffff",
  },
  {
    order: 2,
    startLat: 1.3521,
    startLng: 103.8198, // Singapore
    endLat: 22.3193,
    endLng: 114.1694,   // Hong Kong
    arcAlt: 0.2,
    color: "#dc2626",
  },
  {
    order: 2,
    startLat: 35.6762,
    startLng: 139.6503, // Tokyo
    endLat: 37.7749,
    endLng: -122.4194,  // San Francisco, USA
    arcAlt: 0.45,
    color: "#ef4444",
  },
  {
    order: 3,
    startLat: 37.7749,
    startLng: -122.4194,// San Francisco
    endLat: 40.7128,
    endLng: -74.006,    // New York
    arcAlt: 0.2,
    color: "#f87171",
  },
  {
    order: 3,
    startLat: 40.7128,
    startLng: -74.006,  // New York
    endLat: 51.5072,
    endLng: -0.1276,    // London, UK
    arcAlt: 0.35,
    color: "#ff2a5f",
  },
  {
    order: 4,
    startLat: 51.5072,
    startLng: -0.1276,  // London
    endLat: 52.52,
    endLng: 13.405,     // Berlin
    arcAlt: 0.15,
    color: "#ef4444",
  },
  {
    order: 4,
    startLat: 52.52,
    startLng: 13.405,   // Berlin
    endLat: 25.2048,
    endLng: 55.2708,    // Dubai, UAE
    arcAlt: 0.3,
    color: "#dc2626",
  },
  {
    order: 5,
    startLat: 25.2048,
    startLng: 55.2708,  // Dubai
    endLat: 28.6139,
    endLng: 77.209,     // New Delhi, India
    arcAlt: 0.2,
    color: "#ffffff",
  },
  {
    order: 5,
    startLat: 28.6139,
    startLng: 77.209,   // New Delhi
    endLat: -7.9839,
    endLng: 112.6214,   // Malang, Indonesia
    arcAlt: 0.35,
    color: "#ef4444",
  },
  {
    order: 6,
    startLat: -22.9068,
    startLng: -43.1729, // Rio de Janeiro
    endLat: 40.7128,
    endLng: -74.006,    // New York
    arcAlt: 0.45,
    color: "#b91c1c",
  },
  {
    order: 6,
    startLat: 48.8566,
    startLng: 2.3522,   // Paris
    endLat: 35.6762,
    endLng: 139.6503,   // Tokyo
    arcAlt: 0.5,
    color: "#ff2a5f",
  },
  {
    order: 7,
    startLat: 37.5665,
    startLng: 126.978,  // Seoul
    endLat: -7.9839,
    endLng: 112.6214,   // Malang
    arcAlt: 0.35,
    color: "#ef4444",
  },
  {
    order: 7,
    startLat: 34.0522,
    startLng: -118.2437,// Los Angeles
    endLat: 1.3521,
    endLng: 103.8198,   // Singapore
    arcAlt: 0.6,
    color: "#ffffff",
  },
];
