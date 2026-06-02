import { describe, it, expect } from 'vitest';
import { calculatePrice, estimateWallSurfaceArea, formatINR } from '@/lib/pricing';
import { plan2BHK } from '@/lib/plans/2bhk';

describe('calculatePrice', () => {
  const baseInputs = {
    plan: plan2BHK,
    wall_material_id: 'wall_ivory',
    floor_material_id: 'floor_oak',
    ceiling_material_id: 'ceiling_white',
    furniture: [],
  };

  it('returns a non-zero total for a valid plan', () => {
    const price = calculatePrice(baseInputs);
    expect(price.total).toBeGreaterThan(0);
  });

  it('base construction equals total_area_sqft × base_price_per_sqft', () => {
    const price = calculatePrice(baseInputs);
    expect(price.base_construction).toBe(
      plan2BHK.total_area_sqft * plan2BHK.base_price_per_sqft
    );
  });

  it('total equals the sum of all components', () => {
    const price = calculatePrice(baseInputs);
    const sum =
      price.base_construction +
      price.wall_finish +
      price.floor_finish +
      price.ceiling_finish +
      price.furniture;
    expect(price.total).toBe(sum);
  });

  it('adds furniture cost when items are placed', () => {
    const noFurniturePrice = calculatePrice(baseInputs);
    const withFurniturePrice = calculatePrice({
      ...baseInputs,
      furniture: [
        {
          instance_id: 'a',
          item_id: 'sofa_3seat',
          position: [10, 10],
          rotation: 0,
        },
      ],
    });

    expect(withFurniturePrice.total).toBeGreaterThan(noFurniturePrice.total);
    expect(withFurniturePrice.furniture).toBe(32000);
  });

  it('handles missing material IDs gracefully', () => {
    const price = calculatePrice({
      ...baseInputs,
      wall_material_id: 'nonexistent',
    });
    expect(price.wall_finish).toBe(0);
    expect(price.total).toBeGreaterThan(0);
  });
});

describe('estimateWallSurfaceArea', () => {
  it('returns a positive number for a valid plan', () => {
    const area = estimateWallSurfaceArea(plan2BHK);
    expect(area).toBeGreaterThan(0);
  });

  it('is proportional to wall height (doubling height doubles area)', () => {
    const original = estimateWallSurfaceArea(plan2BHK);
    const doubled = estimateWallSurfaceArea({
      ...plan2BHK,
      walls: plan2BHK.walls.map((w) => ({ ...w, height: w.height * 2 })),
    });
    expect(doubled).toBeCloseTo(original * 2, 5);
  });
});

describe('formatINR', () => {
  it('formats with Indian-style separators', () => {
    expect(formatINR(1200000)).toMatch(/12,00,000/);
  });

  it('includes the rupee symbol', () => {
    expect(formatINR(1000)).toContain('₹');
  });

  it('omits decimal places', () => {
    expect(formatINR(1234.56)).not.toContain('.');
  });
});
