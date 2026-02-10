import React, { useRef, useMemo } from 'react';
import { useFrame, ThreeElements } from '@react-three/fiber';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import { PlanetData } from '../types';

// Fix JSX intrinsic elements for three.js components
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

interface PlanetProps {
  data: PlanetData;
  speedMultiplier: number;
  showOrbits: boolean;
  children?: React.ReactNode;
}

export const Planet: React.FC<PlanetProps> = ({ data, speedMultiplier, showOrbits, children }) => {
  const orbitGroupRef = useRef<THREE.Group>(null);
  const planetMeshRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);

  // Memoize orbit path calculation to prevent regeneration on every render
  const orbitPoints = useMemo(() => {
    const pts = [];
    const segments = 128; // High enough for smooth curves
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(theta) * data.distance, 0, Math.sin(theta) * data.distance));
    }
    return pts;
  }, [data.distance]);

  useFrame((_, delta) => {
    const adjustedDelta = delta * speedMultiplier;
    
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += data.orbitSpeed * adjustedDelta;
    }
    if (planetMeshRef.current) {
      planetMeshRef.current.rotation.y += data.rotationSpeed * adjustedDelta;
    }
    // Atmospheres rotate slightly faster or slower to simulate wind/clouds
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += (data.rotationSpeed * 1.2) * adjustedDelta;
    }
  });

  return (
    <group>
      {/* Orbit Line */}
      {showOrbits && (
        <Line 
          points={orbitPoints} 
          color="#ffffff" 
          opacity={0.12} 
          transparent 
          lineWidth={1} 
        />
      )}

      {/* Orbiting Group containing the planet and its children (moons) */}
      <group ref={orbitGroupRef}>
        {/* Offset by distance to place it on the orbit path */}
        <group position={[data.distance, 0, 0]}>
          
          {/* Main Planet Mesh */}
          <mesh ref={planetMeshRef}>
            <sphereGeometry args={[data.radius, 64, 64]} />
            <meshStandardMaterial
              color={data.color}
              roughness={data.roughness ?? 0.7}
              metalness={0.1}
            />
          </mesh>

          {/* Optional Atmospheric/Gas Layer */}
          {data.atmosphereColor && (
             <mesh ref={atmosphereRef} scale={[1.025, 1.025, 1.025]}>
                <sphereGeometry args={[data.radius, 64, 64]} />
                <meshStandardMaterial 
                  color={data.atmosphereColor} 
                  transparent 
                  opacity={0.25} 
                  blending={THREE.AdditiveBlending} 
                  depthWrite={false} 
                />
             </mesh>
          )}

          {/* Optional Rings (Saturn) */}
          {data.hasRings && (
            <mesh rotation-x={Math.PI / 2.1}>
              {/* Inner radius, outer radius, theta segments */}
              <ringGeometry args={[data.radius * 1.4, data.radius * 2.6, 128]} />
              <meshStandardMaterial
                 color="#e3d5a4"
                 transparent
                 opacity={0.8}
                 side={THREE.DoubleSide}
                 roughness={0.6}
              />
            </mesh>
          )}

          {/* Render children (like moons) relative to this planet's center */}
          {children}
        </group>
      </group>
    </group>
  );
};