import React, { useState } from 'react';
import { Canvas, ThreeElements } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { SolarSystem } from './components/SolarSystem';
import { UIOverlay } from './components/UIOverlay';
import { DataPanel } from './components/DataPanel';

// Fix JSX intrinsic elements for three.js components
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

const App: React.FC = () => {
  const [speed, setSpeed] = useState<number>(1);
  const [showOrbits, setShowOrbits] = useState<boolean>(true);

  return (
    <div className="w-full h-full relative font-sans antialiased selection:bg-blue-500/30">
      
      {/* 3D Canvas */}
      <Canvas 
        camera={{ position: [0, 80, 120], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]} // Support high-DPI displays safely
      >
        {/* Deep space background color */}
        <color attach="background" args={['#020205']} />
        
        {/* Realistic procedural starfield background */}
        <Stars 
          radius={300} 
          depth={60} 
          count={8000} 
          factor={6} 
          saturation={0.5} 
          fade 
          speed={0.5} 
        />
        
        <SolarSystem speedMultiplier={speed} showOrbits={showOrbits} />
        
        {/* Allow user to freely pan, zoom, and rotate the camera */}
        <OrbitControls
           enablePan={true}
           enableZoom={true}
           enableRotate={true}
           maxDistance={400} // Prevent zooming out into the void
           minDistance={10}  // Prevent clipping into the sun
           zoomSpeed={0.8}
           panSpeed={0.8}
           rotateSpeed={0.5}
           makeDefault
        />
      </Canvas>

      {/* UI Overlays */}
      <DataPanel />
      <UIOverlay
        speed={speed}
        setSpeed={setSpeed}
        showOrbits={showOrbits}
        setShowOrbits={setShowOrbits}
      />
      
      {/* Simple instructional overlay */}
      <div className="absolute top-6 left-6 text-white/40 text-xs tracking-widest uppercase pointer-events-none hidden md:block">
        Scroll to Zoom • Drag to Rotate • Right-click to Pan
      </div>
    </div>
  );
};

export default App;