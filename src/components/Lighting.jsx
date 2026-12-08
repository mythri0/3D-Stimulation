import React from 'react';
import { ContactShadows } from '@react-three/drei';

export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.65} color="#f5f8fc" />
      <hemisphereLight args={['#e8f1fa', '#b8b0a4', 0.45]} />

      {/* Primary Natural Daylight */}
      <directionalLight
        position={[9, 14, 8]}
        intensity={1.9}
        color="#fffaf0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={35}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0004}
      />

      {/* Soft Fill Light */}
      <directionalLight position={[-8, 10, -6]} intensity={0.55} color="#d9e8f7" />

      {/* Subtle Ceiling LED Interior Fill */}
      <pointLight position={[0, 2.7, -3.0]} intensity={0.4} distance={10} color="#f7fbff" />
      <pointLight position={[0, 2.7, 3.0]} intensity={0.4} distance={10} color="#f7fbff" />

      <ContactShadows
        position={[0, 0.004, 0]}
        opacity={0.35}
        scale={18}
        blur={1.8}
        far={4}
      />
    </>
  );
}
