'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, PointerLockControls, Sky } from '@react-three/drei';
import { Suspense } from 'react';
import { House } from './House';
import { GroundPlane } from './GroundPlane';
import { SceneLighting } from './SceneLighting';
import { useViewerStore } from '@/lib/store/viewer-store';
import { useCurrentPlan } from '@/hooks/use-current-plan';

export function Scene() {
  const cameraMode = useViewerStore((s) => s.camera_mode);
  const plan = useCurrentPlan();

  // Center camera over the floor plan
  const center: [number, number, number] = [
    plan.dimensions.width / 2,
    0,
    plan.dimensions.depth / 2,
  ];

  return (
    <Canvas
      shadows
      camera={{
        position: [center[0] + 30, 35, center[2] + 40],
        fov: 50,
        near: 0.1,
        far: 500,
      }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0B0F14']} />
      <fog attach="fog" args={['#0B0F14', 80, 200]} />

      <Suspense fallback={null}>
        <Sky sunPosition={[100, 20, 100]} turbidity={8} />
        <Environment preset="apartment" />
        <SceneLighting />
        <GroundPlane />
        <House />
      </Suspense>

      {cameraMode === 'orbit' ? (
        <OrbitControls
          target={center}
          enableDamping
          dampingFactor={0.08}
          maxPolarAngle={Math.PI / 2.1}
          minDistance={10}
          maxDistance={120}
        />
      ) : (
        <PointerLockControls />
      )}
    </Canvas>
  );
}
