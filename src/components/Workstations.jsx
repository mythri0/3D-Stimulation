import React, { useMemo } from 'react';
import { X_WEST_AREA1, X_WEST_AREA2, Z_NORTH, Z_PARTITION } from './dimensions';
import {
  getDarkWalnutTexture,
  getDashboardTexture,
  getOakWoodTexture
} from './textures';

function ErgonomicChair({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Contoured Black Seat Cushion */}
      <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.075, 0.46]} />
        <meshStandardMaterial color="#181b1f" roughness={0.78} metalness={0.05} />
      </mesh>

      {/* Black Mesh Backrest Frame */}
      <mesh position={[0, 0.8, -0.21]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.44, 0.58, 0.035]} />
        <meshStandardMaterial color="#141619" roughness={0.6} metalness={0.2} />
      </mesh>
      {/* Breathable Mesh Inner Panel */}
      <mesh position={[0, 0.8, -0.195]} rotation={[-0.08, 0, 0]}>
        <boxGeometry args={[0.38, 0.5, 0.015]} />
        <meshStandardMaterial color="#22262b" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Adjustable Headrest */}
      <mesh position={[0, 1.15, -0.23]} rotation={[-0.05, 0, 0]} castShadow>
        <boxGeometry args={[0.26, 0.11, 0.04]} />
        <meshStandardMaterial color="#181b1f" roughness={0.75} />
      </mesh>

      {/* Pneumatic Gas Lift Cylinder */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.38, 16]} />
        <meshStandardMaterial color="#202428" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* 5-Star Base + Caster Wheels */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        const dx = Math.sin(angle) * 0.23;
        const dz = Math.cos(angle) * 0.23;
        return (
          <group key={i}>
            <mesh
              position={[dx / 2, 0.07, dz / 2]}
              rotation={[0, angle, 0]}
              castShadow
            >
              <boxGeometry args={[0.035, 0.025, 0.26]} />
              <meshStandardMaterial color="#1e2226" metalness={0.75} roughness={0.3} />
            </mesh>
            <mesh position={[dx, 0.028, dz]} rotation={[0, angle, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.026, 0.026, 0.022, 12]} />
              <meshStandardMaterial color="#121417" roughness={0.5} />
            </mesh>
          </group>
        );
      })}

      {/* Adjustable Armrests */}
      {[-0.255, 0.255].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.56, 0]}>
            <boxGeometry args={[0.028, 0.16, 0.04]} />
            <meshStandardMaterial color="#1a1d21" metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[x, 0.645, 0.02]} castShadow>
            <boxGeometry args={[0.055, 0.028, 0.26]} />
            <meshStandardMaterial color="#141619" roughness={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DeskUnit({ position, width = 1.05, depth = 0.6, variant = 0 }) {
  const oakTex = useMemo(() => getOakWoodTexture(), []);
  const walnutTex = useMemo(() => getDarkWalnutTexture(), []);
  const dashTex = useMemo(() => getDashboardTexture(variant), [variant]);

  const halfW = width / 2;
  const legX = halfW - 0.05;
  const legZ = depth / 2 - 0.05;

  return (
    <group position={position}>
      {/* Light Natural Oak / Beige Wooden Tabletop (Ht = 750mm) */}
      <mesh position={[0, 0.735, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.03, depth]} />
        <meshStandardMaterial map={oakTex} roughness={0.42} metalness={0.04} />
      </mesh>

      {/* Frosted Glass / Acoustic Modesty Partition */}
      <mesh position={[0, 0.91, depth / 2 - 0.015]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.02, 0.32, 0.018]} />
        <meshPhysicalMaterial
          color="#cfe2ee"
          transparent
          opacity={0.55}
          roughness={0.25}
          metalness={0.05}
        />
      </mesh>

      {/* Matte Black Metal Legs */}
      {[-legX, legX].map((x) =>
        [-legZ, legZ].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.36, z]} castShadow>
            <boxGeometry args={[0.04, 0.72, 0.04]} />
            <meshStandardMaterial color="#17191c" metalness={0.75} roughness={0.35} />
          </mesh>
        ))
      )}

      {/* Dark Walnut / Charcoal-Brown Under-Desk Drawer Pedestal */}
      <mesh position={[halfW - 0.22, 0.35, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 0.64, depth - 0.1]} />
        <meshStandardMaterial map={walnutTex} roughness={0.48} metalness={0.08} />
      </mesh>

      {/* Subtle Integrated Under-Desk Blue LED Accent Strip */}
      <mesh position={[0, 0.715, -depth / 2 + 0.04]}>
        <boxGeometry args={[width - 0.14, 0.012, 0.015]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00b4ff"
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* Dual-Monitor Operator Console Setup */}
      {[-0.22, 0.22].map((mx, idx) => (
        <group
          key={idx}
          position={[mx, 0, 0.17]}
          rotation={[0, idx === 0 ? 0.12 : -0.12, 0]}
        >
          <mesh position={[0, 1.02, 0]} castShadow>
            <boxGeometry args={[0.42, 0.26, 0.018]} />
            <meshStandardMaterial color="#101215" roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, 1.02, -0.011]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.39, 0.23]} />
            <meshStandardMaterial
              map={dashTex}
              emissiveMap={dashTex}
              emissive="#ffffff"
              emissiveIntensity={0.65}
              roughness={0.18}
              metalness={0.1}
            />
          </mesh>
        </group>
      ))}
      {/* Shared Dual-Monitor Stand */}
      <mesh position={[0, 0.84, 0.19]} castShadow>
        <boxGeometry args={[0.045, 0.18, 0.035]} />
        <meshStandardMaterial color="#17191c" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.755, 0.17]}>
        <boxGeometry args={[0.2, 0.012, 0.12]} />
        <meshStandardMaterial color="#17191c" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Keyboard */}
      <mesh position={[-0.04, 0.758, -0.05]} castShadow>
        <boxGeometry args={[0.32, 0.014, 0.11]} />
        <meshStandardMaterial color="#181a1d" roughness={0.55} />
      </mesh>

      {/* Mouse */}
      <mesh position={[0.19, 0.758, -0.05]} castShadow>
        <boxGeometry args={[0.058, 0.016, 0.092]} />
        <meshStandardMaterial color="#181a1d" roughness={0.45} />
      </mesh>
    </group>
  );
}

export function Workstations() {
  const desks = useMemo(() => {
    const list = [];

    // AREA 02: 12 workstations (2 rows x 6 cols, 1050mm x 600mm)
    const a2W = 1.05;
    const a2D = 0.6;
    const a2StartX = X_WEST_AREA2 + 0.929 + a2W / 2;
    const a2Row1Z = Z_NORTH + 1.328 + a2D / 2;
    const a2Row2Z = a2Row1Z + a2D + 1.2;

    [a2Row1Z, a2Row2Z].forEach((z, rowIdx) => {
      for (let col = 0; col < 6; col++) {
        const aisleOffset = col >= 3 ? 0.9 : 0;
        const x = a2StartX + col * a2W + aisleOffset;
        list.push({
          key: `a2-${rowIdx}-${col}`,
          x,
          z,
          width: a2W,
          depth: a2D,
          variant: rowIdx * 6 + col
        });
      }
    });

    // AREA 01: 8 workstations (2 rows x 4 cols, 1200mm x 600mm)
    const a1W = 1.2;
    const a1D = 0.6;
    const a1StartX = X_WEST_AREA1 + 1.444 + a1W / 2;
    const a1Row1Z = Z_PARTITION + 1.098 + a1D / 2;
    const a1Row2Z = a1Row1Z + a1D + 1.2;

    [a1Row1Z, a1Row2Z].forEach((z, rowIdx) => {
      for (let col = 0; col < 4; col++) {
        const aisleOffset = col >= 2 ? 0.9 : 0;
        const x = a1StartX + col * a1W + aisleOffset;
        list.push({
          key: `a1-${rowIdx}-${col}`,
          x,
          z,
          width: a1W,
          depth: a1D,
          variant: 12 + rowIdx * 4 + col
        });
      }
    });

    return list;
  }, []);

  return (
    <group>
      {desks.map((d) => (
        <group key={d.key}>
          <DeskUnit
            position={[d.x, 0, d.z]}
            width={d.width}
            depth={d.depth}
            variant={d.variant}
          />
          <ErgonomicChair position={[d.x, 0, d.z - 0.52]} rotation={0} />
        </group>
      ))}
    </group>
  );
}
