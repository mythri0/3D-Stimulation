import React from 'react';
import {
  INT_WALL_THICKNESS,
  WALL_HEIGHT,
  X_EAST,
  X_WEST_AREA2,
  Z_PARTITION
} from './dimensions';
import { Door } from './DoorsAndWindows';

export function Partitions() {
  const H = WALL_HEIGHT;
  const T = INT_WALL_THICKNESS;

  // Internal door is on the left (West) side of the partition wall
  const doorX = X_WEST_AREA2 + 0.55;
  const doorW = 0.9;
  const doorH = 2.1;

  // Left segment (from X_WEST_AREA2 to door left edge)
  const leftWidth = doorX - doorW / 2 - X_WEST_AREA2;
  // Right segment (from door right edge to X_EAST)
  const rightStart = doorX + doorW / 2;
  const rightWidth = X_EAST - rightStart;
  const rightCenterX = rightStart + rightWidth / 2;

  const dadoH = 1.05;
  const glassH = H - dadoH - 0.08;
  const mullionCount = 6;

  return (
    <group>
      {/* Left of internal door (solid) */}
      {leftWidth > 0.01 && (
        <mesh
          position={[X_WEST_AREA2 + leftWidth / 2, H / 2, Z_PARTITION]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[leftWidth, H, T]} />
          <meshStandardMaterial color="#efeae0" roughness={0.82} />
        </mesh>
      )}

      {/* Right of internal door: Lower Dado Wall */}
      <mesh
        position={[rightCenterX, dadoH / 2, Z_PARTITION]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[rightWidth, dadoH, T]} />
        <meshStandardMaterial color="#efeae0" roughness={0.82} />
      </mesh>

      {/* Right of internal door: Upper Architectural Glass Partition */}
      <mesh position={[rightCenterX, dadoH + glassH / 2, Z_PARTITION]}>
        <boxGeometry args={[rightWidth - 0.06, glassH, 0.025]} />
        <meshPhysicalMaterial
          color="#b8dceb"
          transparent
          opacity={0.35}
          roughness={0.08}
          metalness={0.1}
          transmission={0.45}
        />
      </mesh>

      {/* Dark Aluminium Top & Bottom Partition Rails */}
      <mesh position={[rightCenterX, dadoH + 0.025, Z_PARTITION]} castShadow>
        <boxGeometry args={[rightWidth, 0.05, T + 0.01]} />
        <meshStandardMaterial color="#1c2126" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[rightCenterX, H - 0.04, Z_PARTITION]} castShadow>
        <boxGeometry args={[rightWidth, 0.08, T + 0.01]} />
        <meshStandardMaterial color="#1c2126" metalness={0.8} roughness={0.28} />
      </mesh>

      {/* Dark Aluminium Vertical Mullions */}
      {Array.from({ length: mullionCount + 1 }, (_, i) => {
        const mx = rightStart + (i / mullionCount) * rightWidth;
        return (
          <mesh
            key={i}
            position={[mx, dadoH + glassH / 2, Z_PARTITION]}
            castShadow
          >
            <boxGeometry args={[0.045, glassH, T + 0.01]} />
            <meshStandardMaterial color="#1c2126" metalness={0.8} roughness={0.28} />
          </mesh>
        );
      })}

      {/* Header above internal door */}
      <mesh
        position={[doorX, doorH + (H - doorH) / 2, Z_PARTITION]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[doorW, H - doorH, T]} />
        <meshStandardMaterial color="#efeae0" roughness={0.82} />
      </mesh>

      {/* Internal Door */}
      <Door position={[doorX, 0, Z_PARTITION]} width={doorW} height={doorH} openAngle={-0.35} />
    </group>
  );
}
