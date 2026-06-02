import type { FloorPlan } from '@/types/floor-plan';
import type { PlacedFurniture } from '@/types/furniture';
import { getFurnitureById } from './furniture';
import { getMaterialById } from './materials';

export interface PriceBreakdown {
  base_construction: number;
  wall_finish: number;
  floor_finish: number;
  ceiling_finish: number;
  furniture: number;
  total: number;
}

export interface PricingInputs {
  plan: FloorPlan;
  wall_material_id: string;
  floor_material_id: string;
  ceiling_material_id: string;
  furniture: PlacedFurniture[];
}

/**
 * Compute total project cost in INR based on plan area, material choices,
 * and placed furniture. Pure function — easy to test.
 */
export function calculatePrice(inputs: PricingInputs): PriceBreakdown {
  const { plan, wall_material_id, floor_material_id, ceiling_material_id, furniture } = inputs;

  const baseConstruction = plan.total_area_sqft * plan.base_price_per_sqft;

  // Approximate wall surface area: perimeter * average height
  const wallSurfaceArea = estimateWallSurfaceArea(plan);
  const wallMaterial = getMaterialById(wall_material_id);
  const wallFinish = wallMaterial ? wallSurfaceArea * wallMaterial.price_per_sqft : 0;

  const floorMaterial = getMaterialById(floor_material_id);
  const floorFinish = floorMaterial ? plan.total_area_sqft * floorMaterial.price_per_sqft : 0;

  const ceilingMaterial = getMaterialById(ceiling_material_id);
  const ceilingFinish = ceilingMaterial
    ? plan.total_area_sqft * ceilingMaterial.price_per_sqft
    : 0;

  const furnitureCost = furniture.reduce((sum, placed) => {
    const item = getFurnitureById(placed.item_id);
    return sum + (item?.price ?? 0);
  }, 0);

  const total = baseConstruction + wallFinish + floorFinish + ceilingFinish + furnitureCost;

  return {
    base_construction: Math.round(baseConstruction),
    wall_finish: Math.round(wallFinish),
    floor_finish: Math.round(floorFinish),
    ceiling_finish: Math.round(ceilingFinish),
    furniture: Math.round(furnitureCost),
    total: Math.round(total),
  };
}

/**
 * Estimate total wall surface area by summing length of all walls
 * multiplied by their height. Includes interior walls but counts each only once.
 */
export function estimateWallSurfaceArea(plan: FloorPlan): number {
  return plan.walls.reduce((sum, wall) => {
    const length = Math.hypot(wall.end[0] - wall.start[0], wall.end[1] - wall.start[1]);
    return sum + length * wall.height;
  }, 0);
}

/** Format INR with Indian-style comma grouping. */
export function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}
