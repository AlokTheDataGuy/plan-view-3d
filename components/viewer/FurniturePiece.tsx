'use client';

import type { PlacedFurniture } from '@/types/furniture';
import { getFurnitureById } from '@/lib/furniture';
import { useViewerStore } from '@/lib/store/viewer-store';

interface FurniturePieceProps {
  placed: PlacedFurniture;
}

/**
 * Placeholder furniture renderer. Replace the simple box with <useGLTF>
 * once you add real .glb assets to /public/models/.
 */
export function FurniturePiece({ placed }: FurniturePieceProps) {
  const item = getFurnitureById(placed.item_id);
  const removeFurniture = useViewerStore((s) => s.removeFurniture);

  if (!item) return null;

  const [w, d] = item.footprint;

  return (
    <mesh
      position={[placed.position[0], item.height / 2, placed.position[1]]}
      rotation={[0, placed.rotation, 0]}
      castShadow
      receiveShadow
      onContextMenu={(e) => {
        e.stopPropagation();
        removeFurniture(placed.instance_id);
      }}
    >
      <boxGeometry args={[w, item.height, d]} />
      <meshStandardMaterial color={item.color} roughness={0.7} />
    </mesh>
  );
}
