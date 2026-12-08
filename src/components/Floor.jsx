import React, { useMemo } from 'react';
import {
  AREA1_D,
  AREA1_W,
  AREA2_D,
  AREA2_W,
  X_EAST,
  Z_NORTH,
  Z_PARTITION
} from './dimensions';
import { getPolishedTileTexture } from './textures';

export function Floor() {
  const tileTex = useMemo(() => getPolishedTileTexture(), []);

  const area2CenterX = X_EAST - AREA2_W / 2;
  const area2CenterZ = Z_NORTH + AREA2_D / 2;

  const area1CenterX = X_EAST - AREA1_W / 2;
  const area1CenterZ = Z_PARTITION + AREA1_D / 2;

  return (
    <group>
      {/* Workstation Area 02 Polished Tile Floor (8.129m x 6.149m) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[area2CenterX, 0, area2CenterZ]}
        receiveShadow
      >
        <planeGeometry args={[AREA2_W, AREA2_D]} />
        <meshPhysicalMaterial
          map={tileTex}
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.35}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Workstation Area 01 Polished Tile Floor (9.075m x 5.547m) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[area1CenterX, 0, area1CenterZ]}
        receiveShadow
      >
        <planeGeometry args={[AREA1_W, AREA1_D]} />
        <meshPhysicalMaterial
          map={tileTex}
          roughness={0.22}
          metalness={0.05}
          clearcoat={0.35}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Concrete sub-slab / plinth */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[AREA1_W + 0.6, 0.15, AREA1_D + AREA2_D + 0.6]} />
        <meshStandardMaterial color="#a6adb5" roughness={0.9} />
      </mesh>
    </group>
  );
}
