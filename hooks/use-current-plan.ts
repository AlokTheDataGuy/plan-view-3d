'use client';

import { useViewerStore } from '@/lib/store/viewer-store';
import { getPlanById } from '@/lib/plans';
import { plan2BHK } from '@/lib/plans/2bhk';

export function useCurrentPlan() {
  const planId = useViewerStore((s) => s.current_plan_id);
  return getPlanById(planId) ?? plan2BHK;
}
