import React, { useRef } from 'react';
import { useFrame, ThreeElements } from '@react-three/fiber';
import * as THREE from 'three';

// Fix JSX intrinsic elements for three.js components
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

interface Props {
  speedMultiplier: number;
}

export const Sun: React.FC<Props> = ({ speedMultiplier }) => {
  const sunRef = useRef<THREE.Mesh>(null);
  const glowRef1 = useRef<THREE.Mesh>(null);
  const glowRef2 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const rotSpeed = 0.05 * speedMultiplier * delta;
    if (sunRef.current) sunRef.current.rotation.y += rotSpeed;
    if (glowRef1.current) glowRef1.current.rotation.y -= rotSpeed * 0.8;
    if (glowRef2.current) glowRef2.current.rotation.y += rotSpeed * 0.5;
  });

  return (
    <group>
      {/* Main Sun Body */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[5, 64, 64]} />
        {/* Using standard material with high emissive for actual geometry base */}
        <meshStandardMaterial 
          color="#ffcc00" 
          emissive="#ffaa00"
          emissiveIntensity={1}
          roughness={0.2}
        />
      </mesh>

      {/* Corona / Glow Layer 1 */}
      <mesh ref={glowRef1}>
        <sphereGeometry args={[5.5, 64, 64]} />
        <meshBasicMaterial
          color="#ff6600"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Corona / Glow Layer 2 (Larger, softer) */}
      <mesh ref={glowRef2}>
        <sphereGeometry args={[6.5, 64, 64]} />
        <meshBasicMaterial
          color="#ff3300"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Primary Light Source mimicking the Sun */}
      <pointLight 
        intensity={800} // High intensity for physically based rendering falloff
        distance={500} 
        decay={2} 
        color="#fff1e0" 
      />
      
      {/* Subtle ambient light to illuminate the dark sides slightly (representing starlight/scattering) */}
      <ambientLight intensity={0.03} color="#ffffff" />
    </group>
  );
};