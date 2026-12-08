import React from 'react';

export function Window({ position, rotation = 0, width = 1.6, height = 1.2 }) {
  const halfW = width / 2;
  const halfH = height / 2;

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Glass pane */}
      <mesh>
        <boxGeometry args={[width - 0.06, height - 0.06, 0.03]} />
        <meshPhysicalMaterial
          color="#9ad4eb"
          transparent
          opacity={0.45}
          roughness={0.08}
          metalness={0.1}
          transmission={0.35}
        />
      </mesh>

      {/* Vertical dark aluminium frame & center mullion */}
      {[-halfW, 0, halfW].map((x) => (
        <mesh key={x} position={[x, 0, 0]} castShadow>
          <boxGeometry args={[0.05, height + 0.04, 0.14]} />
          <meshStandardMaterial color="#1f2429" metalness={0.75} roughness={0.28} />
        </mesh>
      ))}

      {/* Horizontal top & bottom dark aluminium frame */}
      {[-halfH, halfH].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[width + 0.05, 0.05, 0.14]} />
          <meshStandardMaterial color="#1f2429" metalness={0.75} roughness={0.28} />
        </mesh>
      ))}

      {/* Window sill */}
      <mesh position={[0, -halfH - 0.02, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.12, 0.04, 0.24]} />
        <meshStandardMaterial color="#d2cdc4" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function Door({ position, rotation = 0, width = 0.9, height = 2.1, openAngle = 0.25 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Door frame - left, right, top */}
      <mesh position={[-width / 2 - 0.03, height / 2, 0]} castShadow>
        <boxGeometry args={[0.06, height, 0.18]} />
        <meshStandardMaterial color="#4a382b" roughness={0.6} />
      </mesh>
      <mesh position={[width / 2 + 0.03, height / 2, 0]} castShadow>
        <boxGeometry args={[0.06, height, 0.18]} />
        <meshStandardMaterial color="#4a382b" roughness={0.6} />
      </mesh>
      <mesh position={[0, height + 0.03, 0]} castShadow>
        <boxGeometry args={[width + 0.12, 0.06, 0.18]} />
        <meshStandardMaterial color="#4a382b" roughness={0.6} />
      </mesh>

      {/* Hinged door leaf */}
      <group position={[-width / 2, 0, 0]} rotation={[0, openAngle, 0]}>
        <mesh position={[width / 2, height / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[width - 0.02, height - 0.02, 0.05]} />
          <meshStandardMaterial color="#7d5336" roughness={0.5} />
        </mesh>

        {/* Door handle (both sides) */}
        <mesh position={[width - 0.12, 1.0, 0.045]} castShadow>
          <boxGeometry args={[0.12, 0.025, 0.04]} />
          <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[width - 0.12, 1.0, -0.045]} castShadow>
          <boxGeometry args={[0.12, 0.025, 0.04]} />
          <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
