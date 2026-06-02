'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import type { Room } from '@/types/floor-plan';
import { useViewerStore } from '@/lib/store/viewer-store';
import { getMaterialById } from '@/lib/materials';

interface RoomFloorProps {
  room: Room;
}

/**
 * Render a single room's floor as a Shape -> extruded geometry.
 * The shape is built from the room's polygon vertices.
 */
export function RoomFloor({ room }: RoomFloorProps) {
  const floorMaterialId = useViewerStore((s) => s.floor_material_id);
  const setSelectedRoom = useViewerStore((s) => s.setSelectedRoom);
  const selectedRoomId = useViewerStore((s) => s.selected_room_id);
  const material = getMaterialById(floorMaterialId);

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    room.vertices.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    });
    shape.closePath();

    const geom = new THREE.ShapeGeometry(shape);
    return geom;
  }, [room.vertices]);

  const isSelected = selectedRoomId === room.id;

  return (
    <mesh
      geometry={geometry}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.01, 0]}
      receiveShadow
      onClick={(e) => {
        e.stopPropagation();
        setSelectedRoom(room.id === selectedRoomId ? null : room.id);
      }}
    >
      <meshStandardMaterial
        color={material?.color ?? '#A87852'}
        roughness={material?.roughness ?? 0.6}
        metalness={material?.metalness ?? 0}
        emissive={isSelected ? '#E8743C' : '#000000'}
        emissiveIntensity={isSelected ? 0.15 : 0}
      />
    </mesh>
  );
}
