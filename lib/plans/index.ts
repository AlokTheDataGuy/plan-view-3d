import type { FloorPlan } from '@/types/floor-plan';
import { plan1BHK } from './1bhk';
import { plan2BHK } from './2bhk';
import { plan3BHK } from './3bhk';

export const ALL_PLANS: FloorPlan[] = [plan1BHK, plan2BHK, plan3BHK];

export const PLANS_BY_ID: Record<string, FloorPlan> = {
  '1bhk': plan1BHK,
  '2bhk': plan2BHK,
  '3bhk': plan3BHK,
};

export function getPlanById(id: string): FloorPlan | undefined {
  return PLANS_BY_ID[id];
}

export { plan1BHK, plan2BHK, plan3BHK };
