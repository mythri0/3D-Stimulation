import React, { useMemo } from 'react';
import { Text } from '@react-three/drei';
import {
  EXT_WALL_THICKNESS,
  INT_WALL_THICKNESS,
  X_EAST,
  X_WEST_AREA1,
  Z_PARTITION,
  Z_SOUTH
} from './dimensions';
import {
  getDarkWalnutTexture,
  getDashboardTexture,
  getOakWoodTexture
} from './textures';

function CommandVideoWall({ position, rotation = 0, width = 2.6, height = 1.35, variant = 0 }) {
  const dashTex = useMemo(() => getDashboardTexture(variant), [variant]);

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Wall mount frame */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[width + 0.08, height + 0.08, 0.04]} />
        <meshStandardMaterial color="#16191d" metalness={0.8} roughness={0.28} />
      </mesh>
      {/* Thin Bezel */}
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.035]} />
        <meshStandardMaterial color="#0e1013" roughness={0.3} metalness={0.5} />
      </mesh>
      {/* Digital Video Wall Screen */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width - 0.06, height - 0.06]} />
        <meshStandardMaterial
          map={dashTex}
          emissiveMap={dashTex}
          emissive="#ffffff"
          emissiveIntensity={0.85}
          roughness={0.15}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

function StorageCabinet({ position, size = [0.45, 1.1, 1.6], rotation = 0 }) {
  const [w, h, d] = size;
  const walnutTex = useMemo(() => getDarkWalnutTexture(), []);
  const oakTex = useMemo(() => getOakWoodTexture(), []);

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Dark Walnut / Charcoal-Brown Cabinet Body */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial map={walnutTex} roughness={0.48} metalness={0.08} />
      </mesh>
      {/* Light Natural Oak Top Cap */}
      <mesh position={[0, h + 0.015, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.02, 0.03, d + 0.02]} />
        <meshStandardMaterial map={oakTex} roughness={0.42} />
      </mesh>
      {/* Matte Black Handles */}
      <mesh position={[-w / 2 - 0.008, h / 2 + 0.15, -0.15]}>
        <boxGeometry args={[0.015, 0.16, 0.02]} />
        <meshStandardMaterial color="#141619" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-w / 2 - 0.008, h / 2 + 0.15, 0.15]}>
        <boxGeometry args={[0.015, 0.16, 0.02]} />
        <meshStandardMaterial color="#141619" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

export function OfficeDetails() {
  return (
    <group>
      {/* Command Centre Video Wall in Area 02 (North face of internal partition wall) */}
      <CommandVideoWall
        position={[0.45, 1.75, Z_PARTITION - INT_WALL_THICKNESS / 2 - 0.04]}
        rotation={Math.PI}
        variant={1}
      />

      {/* Command Centre Video Wall in Area 01 (North face of South exterior wall) */}
      <CommandVideoWall
        position={[0.45, 1.75, Z_SOUTH - EXT_WALL_THICKNESS / 2 - 0.04]}
        rotation={Math.PI}
        variant={2}
      />

      {/* Storage Cabinets in Area 01 (East wall, South-East corner) */}
      <StorageCabinet
        position={[X_EAST - EXT_WALL_THICKNESS / 2 - 0.25, 0, Z_SOUTH - 1.1]}
        size={[0.45, 1.1, 1.8]}
      />

      {/* Storage Cabinet in Area 01 (West stepped alcove) */}
      <StorageCabinet
        position={[X_WEST_AREA1 + EXT_WALL_THICKNESS / 2 + 0.25, 0, Z_PARTITION + 0.9]}
        size={[0.45, 1.1, 1.4]}
      />

      {/* Architectural Area Labels */}
      <Text
        position={[0.45, 0.012, Z_PARTITION - 0.85]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.22}
        color="#2d3e50"
        anchorX="center"
      >
        WORKSTATION AREA - 02 (26'-8" x 20'-2")
      </Text>

      <Text
        position={[0.45, 0.012, Z_SOUTH - 0.85]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.22}
        color="#2d3e50"
        anchorX="center"
      >
        WORKSTATION AREA - 01 (29'-9" x 18'-2")
      </Text>
    </group>
  );
}
