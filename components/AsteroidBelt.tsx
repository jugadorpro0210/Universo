import React, { useRef, useMemo } from 'react';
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

export const AsteroidBelt: React.FC<Props> = ({ speedMultiplier }) => {
  const count = 3000;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  
  // We use useMemo to generate the initial positions and sizes only once
  useMemo(() => {
    if (!meshRef.current) return;
    
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    
    for (let i = 0; i < count; i++) {
      // Distribute mainly between Mars (28) and Jupiter (42)
      const radius = THREE.MathUtils.randFloat(31, 38);
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      
      // Slight vertical variance
      const y = THREE.MathUtils.randFloatSpread(1.5);

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      dummy.position.set(x, y, z);

      // Random scale for realistic varied sizes
      const scale = THREE.MathUtils.randFloat(0.01, 0.06);
      dummy.scale.set(scale, scale, scale);

      // Random rotation
      dummy.rotation.set(
        THREE.MathUtils.randFloat(0, Math.PI),
        THREE.MathUtils.randFloat(0, Math.PI),
        THREE.MathUtils.randFloat(0, Math.PI)
      );

      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      
      // Slightly vary the gray color for asteroids
      const shade = THREE.MathUtils.randFloat(0.3, 0.7);
      color.setRGB(shade, shade, shade);
      meshRef.current.setColorAt(i, color);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [count]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      // Asteroids orbit relatively slowly
      groupRef.current.rotation.y += 0.02 * speedMultiplier * delta;
    }
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        {/* Dodecahedron provides a nice irregular rocky shape with few polygons */}
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.9} metalness={0.1} />
      </instancedMesh>
    </group>
  );
};