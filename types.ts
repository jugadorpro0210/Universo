export interface PlanetData {
  name: string;
  radius: number;
  distance: number;
  orbitSpeed: number;
  rotationSpeed: number;
  color: string;
  hasRings?: boolean;
  roughness?: number;
  atmosphereColor?: string;
}
