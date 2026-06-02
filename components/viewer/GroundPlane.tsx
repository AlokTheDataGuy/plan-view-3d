'use client';

import { useCurrentPlan } from '@/hooks/use-current-plan';

export function GroundPlane() {
  const plan = useCurrentPlan();
  const size = Math.max(plan.dimensions.width, plan.dimensions.depth) * 4;

  return (
    <mesh
      receiveShadow
      rotation={[-Math.PI / 2, 0, 0]}
      position={[plan.dimensions.width / 2, -0.01, plan.dimensions.depth / 2]}
    >
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial color="#1A1F26" roughness={0.95} />
    </mesh>
  );
}
