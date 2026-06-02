'use client';

import { useMemo } from 'react';
import type { Wall as WallType } from '@/types/floor-plan';
import { useViewerStore } from '@/lib/store/viewer-store';
import { getMaterialById } from '@/lib/materials';

interface WallProps {
  wall: WallType;
}

/**
 * Render a wall as an extruded box.
 *
 * Math: given start = [x1, z1] and end = [x2, z2] in floor-plan coordinates,
 * we compute length, midpoint, and rotation around Y. The box geometry is
 * always created along the local X axis, and we rotate it into place.
 */
export function Wall({ wall }: WallProps) {
  const wallMaterialId = useViewerStore((s) => s.wall_material_id);
  const material = getMaterialById(wallMaterialId);

  const { length, position, rotation } = useMemo(() => {
    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const len = Math.hypot(dx, dz);
    const midX = (wall.start[0] + wall.end[0]) / 2;
    const midZ = (wall.start[1] + wall.end[1]) / 2;
    const angle = Math.atan2(dz, dx);

    return {
      length: len,
      position: [midX, wall.height / 2, midZ] as [number, number, number],
      rotation: [0, -angle, 0] as [number, number, number],
    };
  }, [wall]);

  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={[length, wall.height, wall.thickness]} />
      <meshStandardMaterial
        color={material?.color ?? '#F5F0E8'}
        roughness={material?.roughness ?? 0.85}
        metalness={material?.metalness ?? 0}
      />
    </mesh>
  );
}
