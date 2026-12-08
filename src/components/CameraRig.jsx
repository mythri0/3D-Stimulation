import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export const CAMERA_VIEWS = {
  perspective: {
    label: 'Perspective',
    position: [11, 11, 13],
    target: [0, 0.8, 0]
  },
  top: {
    label: 'Top Plan',
    position: [0, 17, 0.01],
    target: [0, 0, 0]
  },
  front: {
    label: 'Front',
    position: [0, 4.5, 14],
    target: [0, 1.2, 0]
  },
  side: {
    label: 'Side',
    position: [14, 4.5, 0],
    target: [0, 1.2, 0]
  },
  area2: {
    label: 'Area 02 (12 WS)',
    position: [4.5, 5.5, -7.5],
    target: [0.4, 0.8, -2.8]
  },
  area1: {
    label: 'Area 01 (8 WS)',
    position: [4.5, 5.5, 8.5],
    target: [0.2, 0.8, 3.0]
  },
  isometric: {
    label: 'Isometric',
    position: [-12, 12, 12],
    target: [0, 0.6, 0]
  },
  ceiling: {
    label: 'Ceiling',
    position: [0, 0.6, 0.1],
    target: [0, 3.0, 0]
  }
};

export function CameraRig({ viewKey, triggerId }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_VIEWS.perspective.position));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_VIEWS.perspective.target));
  const isTransitioning = useRef(false);

  useEffect(() => {
    const view = CAMERA_VIEWS[viewKey] || CAMERA_VIEWS.perspective;
    desiredPos.current.set(...view.position);
    desiredTarget.current.set(...view.target);
    isTransitioning.current = true;
  }, [viewKey, triggerId]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    const step = Math.min(1, delta * 5);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.05 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.05
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={3}
      maxDistance={28}
      maxPolarAngle={Math.PI / 2.02}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}
