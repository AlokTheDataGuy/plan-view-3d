'use client';

import { useMemo } from 'react';
import { useViewerStore } from '@/lib/store/viewer-store';
import { calculatePrice } from '@/lib/pricing';
import { useCurrentPlan } from './use-current-plan';

export function usePrice() {
  const plan = useCurrentPlan();
  const wall = useViewerStore((s) => s.wall_material_id);
  const floor = useViewerStore((s) => s.floor_material_id);
  const ceiling = useViewerStore((s) => s.ceiling_material_id);
  const furniture = useViewerStore((s) => s.placed_furniture);

  return useMemo(
    () =>
      calculatePrice({
        plan,
        wall_material_id: wall,
        floor_material_id: floor,
        ceiling_material_id: ceiling,
        furniture,
      }),
    [plan, wall, floor, ceiling, furniture]
  );
}
