'use client';

import { Html } from '@react-three/drei';
import { useMemo } from 'react';
import type { Room } from '@/types/floor-plan';
import { polygonCentroid } from '@/lib/geometry';

interface RoomLabelProps {
  room: Room;
}

export function RoomLabel({ room }: RoomLabelProps) {
  const position = useMemo<[number, number, number]>(() => {
    const [cx, cz] = room.label_position ?? polygonCentroid(room.vertices);
    return [cx, 0.5, cz];
  }, [room]);

  return (
    <Html position={position} center distanceFactor={20} occlude="blending">
      <div className="pointer-events-none select-none px-2 py-0.5 rounded bg-slate-900/85 backdrop-blur text-slate-200 text-[11px] font-medium border border-slate-700/60 whitespace-nowrap">
        {room.name}
        <span className="ml-1.5 text-slate-500">{room.area_sqft} sqft</span>
      </div>
    </Html>
  );
}
