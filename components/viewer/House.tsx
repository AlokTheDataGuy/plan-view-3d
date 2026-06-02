'use client';

import { useViewerStore } from '@/lib/store/viewer-store';
import { useCurrentPlan } from '@/hooks/use-current-plan';
import { Wall } from './Wall';
import { RoomFloor } from './RoomFloor';
import { RoomLabel } from './RoomLabel';
import { Ceiling } from './Ceiling';
import { FurniturePiece } from './FurniturePiece';

export function House() {
  const plan = useCurrentPlan();
  const showCeiling = useViewerStore((s) => s.show_ceiling);
  const showFurniture = useViewerStore((s) => s.show_furniture);
  const placedFurniture = useViewerStore((s) => s.placed_furniture);
  const cameraMode = useViewerStore((s) => s.camera_mode);

  return (
    <group>
      {plan.rooms.map((room) => (
        <RoomFloor key={room.id} room={room} />
      ))}

      {plan.walls.map((wall) => (
        <Wall key={wall.id} wall={wall} />
      ))}

      {showCeiling && <Ceiling plan={plan} />}

      {cameraMode === 'orbit' &&
        plan.rooms.map((room) => <RoomLabel key={`label-${room.id}`} room={room} />)}

      {showFurniture &&
        placedFurniture.map((placed) => (
          <FurniturePiece key={placed.instance_id} placed={placed} />
        ))}
    </group>
  );
}
