import { PlanetData } from './types';

// Distances and sizes are non-linear to make the simulation visually pleasing and navigable
// while still retaining the general structure of the solar system.
export const PLANETS: PlanetData[] = [
  { 
    name: 'Mercury', 
    radius: 0.38, 
    distance: 10, 
    orbitSpeed: 4.15, 
    rotationSpeed: 0.01, 
    color: '#8c8c8c',
    roughness: 0.9 
  },
  { 
    name: 'Venus', 
    radius: 0.95, 
    distance: 15, 
    orbitSpeed: 1.62, 
    rotationSpeed: -0.005, 
    color: '#e0cda4',
    roughness: 0.6,
    atmosphereColor: '#ffebc2'
  },
  { 
    name: 'Earth', 
    radius: 1, 
    distance: 21, 
    orbitSpeed: 1, // Baseline
    rotationSpeed: 2, 
    color: '#1a5b9c',
    roughness: 0.4, // Shinier due to oceans
    atmosphereColor: '#4db8ff'
  },
  { 
    name: 'Mars', 
    radius: 0.53, 
    distance: 28, 
    orbitSpeed: 0.53, 
    rotationSpeed: 1.9, 
    color: '#c1440e',
    roughness: 0.8 
  },
  { 
    name: 'Jupiter', 
    radius: 2.8, 
    distance: 42, 
    orbitSpeed: 0.08, 
    rotationSpeed: 5, 
    color: '#c88b3a',
    roughness: 0.5 
  },
  { 
    name: 'Saturn', 
    radius: 2.2, 
    distance: 58, 
    orbitSpeed: 0.03, 
    rotationSpeed: 4.5, 
    color: '#e3d5a4',
    hasRings: true,
    roughness: 0.5 
  },
  { 
    name: 'Uranus', 
    radius: 1.5, 
    distance: 74, 
    orbitSpeed: 0.01, 
    rotationSpeed: -3, 
    color: '#4b70dd',
    roughness: 0.4 
  },
  { 
    name: 'Neptune', 
    radius: 1.4, 
    distance: 88, 
    orbitSpeed: 0.006, 
    rotationSpeed: 3.2, 
    color: '#274687',
    roughness: 0.4 
  },
];

export const MOON_DATA: PlanetData = {
  name: 'Moon', 
  radius: 0.25, 
  distance: 2.5, 
  orbitSpeed: 13.3, 
  rotationSpeed: 0.5, 
  color: '#d9d9d9',
  roughness: 1.0
};
