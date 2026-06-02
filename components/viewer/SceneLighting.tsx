'use client';

import { useMemo } from 'react';
import { useViewerStore } from '@/lib/store/viewer-store';
import { useCurrentPlan } from '@/hooks/use-current-plan';

export function SceneLighting() {
  const sunAngle = useViewerStore((s) => s.sun_angle);
  const plan = useCurrentPlan();

  // Position the sun on an arc above the house based on sun_angle (0-180°)
  const sunPosition = useMemo<[number, number, number]>(() => {
    const radians = (sunAngle * Math.PI) / 180;
    const radius = 80;
    return [
      plan.dimensions.width / 2 + Math.cos(radians) * radius,
      Math.sin(radians) * radius,
      plan.dimensions.depth / 2,
    ];
  }, [sunAngle, plan.dimensions]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={sunPosition}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        shadow-camera-far={200}
      />
      <hemisphereLight args={['#E0E8F0', '#3A2D1F', 0.35]} />
    </>
  );
}
