import type { Point2D, Room } from '@/types/floor-plan';

/**
 * Test whether a 2D point lies inside a polygon using ray-casting.
 * Used for room hit-testing when placing furniture.
 */
export function isPointInPolygon(point: Point2D, polygon: Point2D[]): boolean {
  const [x, y] = point;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;

    if (intersect) inside = !inside;
  }

  return inside;
}

/** Find which room (if any) contains the given world position. */
export function findRoomAtPoint(point: Point2D, rooms: Room[]): Room | null {
  return rooms.find((room) => isPointInPolygon(point, room.vertices)) ?? null;
}

/** Snap a coordinate to a grid for tidy furniture placement. */
export function snapToGrid(value: number, gridSize = 0.5): number {
  return Math.round(value / gridSize) * gridSize;
}

/** Compute geometric centroid of a polygon. Used for room labels. */
export function polygonCentroid(vertices: Point2D[]): Point2D {
  let cx = 0;
  let cy = 0;
  let area = 0;

  for (let i = 0; i < vertices.length; i++) {
    const [x0, y0] = vertices[i];
    const [x1, y1] = vertices[(i + 1) % vertices.length];
    const cross = x0 * y1 - x1 * y0;
    area += cross;
    cx += (x0 + x1) * cross;
    cy += (y0 + y1) * cross;
  }

  area /= 2;
  return [cx / (6 * area), cy / (6 * area)];
}
