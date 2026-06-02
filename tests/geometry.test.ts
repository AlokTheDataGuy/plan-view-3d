import { describe, it, expect } from 'vitest';
import {
  isPointInPolygon,
  findRoomAtPoint,
  snapToGrid,
  polygonCentroid,
} from '@/lib/geometry';
import type { Room } from '@/types/floor-plan';

describe('isPointInPolygon', () => {
  const square: [number, number][] = [
    [0, 0],
    [10, 0],
    [10, 10],
    [0, 10],
  ];

  it('returns true for a point inside the polygon', () => {
    expect(isPointInPolygon([5, 5], square)).toBe(true);
  });

  it('returns false for a point outside the polygon', () => {
    expect(isPointInPolygon([15, 5], square)).toBe(false);
  });

  it('handles negative coordinates', () => {
    const offset: [number, number][] = [
      [-5, -5],
      [5, -5],
      [5, 5],
      [-5, 5],
    ];
    expect(isPointInPolygon([0, 0], offset)).toBe(true);
    expect(isPointInPolygon([10, 0], offset)).toBe(false);
  });
});

describe('findRoomAtPoint', () => {
  const rooms: Room[] = [
    {
      id: 'a',
      name: 'A',
      type: 'living',
      vertices: [[0, 0], [10, 0], [10, 10], [0, 10]],
      area_sqft: 100,
    },
    {
      id: 'b',
      name: 'B',
      type: 'kitchen',
      vertices: [[10, 0], [20, 0], [20, 10], [10, 10]],
      area_sqft: 100,
    },
  ];

  it('returns the room containing the point', () => {
    expect(findRoomAtPoint([5, 5], rooms)?.id).toBe('a');
    expect(findRoomAtPoint([15, 5], rooms)?.id).toBe('b');
  });

  it('returns null for points outside all rooms', () => {
    expect(findRoomAtPoint([25, 25], rooms)).toBeNull();
  });
});

describe('snapToGrid', () => {
  it('snaps to default 0.5 grid', () => {
    expect(snapToGrid(1.2)).toBe(1);
    expect(snapToGrid(1.3)).toBe(1.5);
    expect(snapToGrid(1.7)).toBe(1.5);
  });

  it('snaps to custom grid size', () => {
    expect(snapToGrid(1.6, 1)).toBe(2);
    expect(snapToGrid(1.4, 1)).toBe(1);
  });
});

describe('polygonCentroid', () => {
  it('returns centre for a unit square', () => {
    const c = polygonCentroid([[0, 0], [10, 0], [10, 10], [0, 10]]);
    expect(c[0]).toBeCloseTo(5);
    expect(c[1]).toBeCloseTo(5);
  });
});
