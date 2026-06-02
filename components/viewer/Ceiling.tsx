'use client';

import type { FloorPlan } from '@/types/floor-plan';
import { useViewerStore } from '@/lib/store/viewer-store';
import { getMaterialById } from '@/lib/materials';

interface CeilingProps {
  plan: FloorPlan;
}

export function Ceiling({ plan }: CeilingProps) {
  const ceilingMaterialId = useViewerStore((s) => s.ceiling_material_id);
  const material = getMaterialById(ceilingMaterialId);
  const height = Math.max(...plan.walls.map((w) => w.height));

  return (
    <mesh
      position={[plan.dimensions.width / 2, height, plan.dimensions.depth / 2]}
      rotation={[Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[plan.dimensions.width, plan.dimensions.depth]} />
      <meshStandardMaterial
        color={material?.color ?? '#FAFAFA'}
        roughness={material?.roughness ?? 0.9}
        side={2}
      />
    </mesh>
  );
}
