import React from 'react';
import {
  AREA1_D,
  AREA1_W,
  AREA2_D,
  AREA2_W,
  EXT_WALL_THICKNESS,
  WALL_HEIGHT,
  X_EAST,
  X_WEST_AREA1,
  X_WEST_AREA2,
  Z_NORTH,
  Z_PARTITION,
  Z_SOUTH
} from './dimensions';
import { Door, Window } from './DoorsAndWindows';

function Wall({ position, size, color = '#f3efe6' }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.82} />
    </mesh>
  );
}

export function ExteriorWalls() {
  const H = WALL_HEIGHT;
  const T = EXT_WALL_THICKNESS;

  // North wall center & window
  const northCenterX = (X_WEST_AREA2 + X_EAST) / 2;
  const northWinX = northCenterX - 0.8;
  const winW = 1.6;
  const winH = 1.2;
  const winY = 1.6;

  // South wall Main Door
  const mainDoorX = X_WEST_AREA1 + 1.45;
  const doorW = 0.95;
  const doorH = 2.1;

  // East wall windows
  const eastWin2Z = Z_NORTH + AREA2_D / 2;
  const eastWin1Z = Z_PARTITION + AREA1_D / 2;

  // West wall windows
  const westWin2Z = Z_NORTH + AREA2_D / 2;
  const westWin1Z = Z_PARTITION + AREA1_D / 2;

  return (
    <group>
      {/* ================= NORTH WALL (Area 02) ================= */}
      {/* Left of North Window */}
      <Wall
        position={[(X_WEST_AREA2 + (northWinX - winW / 2)) / 2, H / 2, Z_NORTH]}
        size={[northWinX - winW / 2 - X_WEST_AREA2, H, T]}
      />
      {/* Right of North Window */}
      <Wall
        position={[(northWinX + winW / 2 + X_EAST) / 2, H / 2, Z_NORTH]}
        size={[X_EAST - (northWinX + winW / 2), H, T]}
      />
      {/* Above & Below North Window */}
      <Wall position={[northWinX, 2.6, Z_NORTH]} size={[winW, 0.8, T]} />
      <Wall position={[northWinX, 0.5, Z_NORTH]} size={[winW, 1.0, T]} />
      <Window position={[northWinX, winY, Z_NORTH]} width={winW} height={winH} />

      {/* ================= SOUTH WALL (Area 01 - Main Entrance) ================= */}
      {/* Left of Main Door */}
      <Wall
        position={[(X_WEST_AREA1 + (mainDoorX - doorW / 2)) / 2, H / 2, Z_SOUTH]}
        size={[mainDoorX - doorW / 2 - X_WEST_AREA1, H, T]}
      />
      {/* Right of Main Door */}
      <Wall
        position={[(mainDoorX + doorW / 2 + X_EAST) / 2, H / 2, Z_SOUTH]}
        size={[X_EAST - (mainDoorX + doorW / 2), H, T]}
      />
      {/* Above Main Door */}
      <Wall
        position={[mainDoorX, doorH + (H - doorH) / 2, Z_SOUTH]}
        size={[doorW, H - doorH, T]}
      />
      <Door position={[mainDoorX, 0, Z_SOUTH]} width={doorW} height={doorH} openAngle={0.35} />

      {/* ================= WEST WALL - AREA 02 (Stepped Inward) ================= */}
      <Wall
        position={[X_WEST_AREA2, H / 2, (Z_NORTH + (westWin2Z - winW / 2)) / 2]}
        size={[T, H, westWin2Z - winW / 2 - Z_NORTH]}
      />
      <Wall
        position={[X_WEST_AREA2, H / 2, (westWin2Z + winW / 2 + Z_PARTITION) / 2]}
        size={[T, H, Z_PARTITION - (westWin2Z + winW / 2)]}
      />
      <Wall position={[X_WEST_AREA2, 2.6, westWin2Z]} size={[T, 0.8, winW]} />
      <Wall position={[X_WEST_AREA2, 0.5, westWin2Z]} size={[T, 1.0, winW]} />
      <Window
        position={[X_WEST_AREA2, winY, westWin2Z]}
        rotation={Math.PI / 2}
        width={winW}
        height={winH}
      />

      {/* ================= STEPPED CONNECTOR WALL ================= */}
      <Wall
        position={[(X_WEST_AREA1 + X_WEST_AREA2) / 2, H / 2, Z_PARTITION]}
        size={[X_WEST_AREA2 - X_WEST_AREA1 + T, H, T]}
      />

      {/* ================= WEST WALL - AREA 01 ================= */}
      <Wall
        position={[X_WEST_AREA1, H / 2, (Z_PARTITION + (westWin1Z - winW / 2)) / 2]}
        size={[T, H, westWin1Z - winW / 2 - Z_PARTITION]}
      />
      <Wall
        position={[X_WEST_AREA1, H / 2, (westWin1Z + winW / 2 + Z_SOUTH) / 2]}
        size={[T, H, Z_SOUTH - (westWin1Z + winW / 2)]}
      />
      <Wall position={[X_WEST_AREA1, 2.6, westWin1Z]} size={[T, 0.8, winW]} />
      <Wall position={[X_WEST_AREA1, 0.5, westWin1Z]} size={[T, 1.0, winW]} />
      <Window
        position={[X_WEST_AREA1, winY, westWin1Z]}
        rotation={Math.PI / 2}
        width={winW}
        height={winH}
      />

      {/* ================= EAST WALL (Full Length with 2 Windows) ================= */}
      {/* North of Area 02 window */}
      <Wall
        position={[X_EAST, H / 2, (Z_NORTH + (eastWin2Z - winW / 2)) / 2]}
        size={[T, H, eastWin2Z - winW / 2 - Z_NORTH]}
      />
      {/* Between Area 02 window and Area 01 window */}
      <Wall
        position={[X_EAST, H / 2, (eastWin2Z + winW / 2 + (eastWin1Z - winW / 2)) / 2]}
        size={[T, H, eastWin1Z - winW / 2 - (eastWin2Z + winW / 2)]}
      />
      {/* South of Area 01 window */}
      <Wall
        position={[X_EAST, H / 2, (eastWin1Z + winW / 2 + Z_SOUTH) / 2]}
        size={[T, H, Z_SOUTH - (eastWin1Z + winW / 2)]}
      />
      {/* Area 02 East Window */}
      <Wall position={[X_EAST, 2.6, eastWin2Z]} size={[T, 0.8, winW]} />
      <Wall position={[X_EAST, 0.5, eastWin2Z]} size={[T, 1.0, winW]} />
      <Window
        position={[X_EAST, winY, eastWin2Z]}
        rotation={Math.PI / 2}
        width={winW}
        height={winH}
      />
      {/* Area 01 East Window */}
      <Wall position={[X_EAST, 2.6, eastWin1Z]} size={[T, 0.8, winW]} />
      <Wall position={[X_EAST, 0.5, eastWin1Z]} size={[T, 1.0, winW]} />
      <Window
        position={[X_EAST, winY, eastWin1Z]}
        rotation={Math.PI / 2}
        width={winW}
        height={winH}
      />
    </group>
  );
}

export function Ceiling({ visible }) {
  if (!visible) return null;

  const area2CenterX = X_EAST - AREA2_W / 2;
  const area2CenterZ = Z_NORTH + AREA2_D / 2;
  const area1CenterX = X_EAST - AREA1_W / 2;
  const area1CenterZ = Z_PARTITION + AREA1_D / 2;

  return (
    <group>
      {/* Area 02 Ceiling */}
      <mesh position={[area2CenterX, WALL_HEIGHT + 0.04, area2CenterZ]} receiveShadow>
        <boxGeometry args={[AREA2_W, 0.08, AREA2_D]} />
        <meshStandardMaterial color="#f2f4f7" roughness={0.9} />
      </mesh>
      {/* Area 01 Ceiling */}
      <mesh position={[area1CenterX, WALL_HEIGHT + 0.04, area1CenterZ]} receiveShadow>
        <boxGeometry args={[AREA1_W, 0.08, AREA1_D]} />
        <meshStandardMaterial color="#f2f4f7" roughness={0.9} />
      </mesh>

      {/* Recessed Warm-White Linear Ceiling Lights */}
      {[
        [-1.8, -3.5],
        [1.8, -3.5],
        [-1.8, -1.2],
        [1.8, -1.2],
        [-1.8, 2.0],
        [1.8, 2.0],
        [-1.8, 4.2],
        [1.8, 4.2]
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, WALL_HEIGHT - 0.01, z]}>
          <boxGeometry args={[1.4, 0.02, 0.18]} />
          <meshStandardMaterial
            color="#fff6e8"
            emissive="#ffe8c2"
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}

      {/* Blue LED Accent Strips around Ceiling Recesses */}
      {[
        [0, Z_NORTH + 0.35, AREA2_W - 0.8, 0.04],
        [0, Z_PARTITION - 0.35, AREA2_W - 0.8, 0.04],
        [0, Z_PARTITION + 0.35, AREA1_W - 0.8, 0.04],
        [0, Z_SOUTH - 0.35, AREA1_W - 0.8, 0.04]
      ].map(([x, z, w, d], i) => (
        <mesh key={`led-${i}`} position={[x, WALL_HEIGHT - 0.015, z]}>
          <boxGeometry args={[w, 0.015, d]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00b4ff"
            emissiveIntensity={1.8}
          />
        </mesh>
      ))}
    </group>
  );
}
