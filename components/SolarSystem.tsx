import React from 'react';
import { Planet } from './Planet';
import { Sun } from './Sun';
import { AsteroidBelt } from './AsteroidBelt';
import { PLANETS, MOON_DATA } from '../constants';
import { ThreeElements } from '@react-three/fiber';

// Fix JSX intrinsic elements for three.js components
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

interface Props {
  speedMultiplier: number;
  showOrbits: boolean;
}

export const SolarSystem: React.FC<Props> = ({ speedMultiplier, showOrbits }) => {
  return (
    <group>
      <Sun speedMultiplier={speedMultiplier} />
      
      <AsteroidBelt speedMultiplier={speedMultiplier} />

      {PLANETS.map((planetData) => (
        <Planet
          key={planetData.name}
          data={planetData}
          speedMultiplier={speedMultiplier}
          showOrbits={showOrbits}
        >
          {/* Specifically attach the Moon as a child to Earth */}
          {planetData.name === 'Earth' && (
            <Planet
              data={MOON_DATA}
              speedMultiplier={speedMultiplier}
              showOrbits={showOrbits}
            />
          )}
        </Planet>
      ))}
    </group>
  );
};