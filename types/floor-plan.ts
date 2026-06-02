/**
 * Core type definitions for floor plans, rooms, walls, and openings.
 * All measurements in feet unless noted. Coordinates: [x, z] (top-down 2D plane).
 */

export type Point2D = [number, number];

export type RoomType =
  | 'living'
  | 'kitchen'
  | 'bedroom'
  | 'master_bedroom'
  | 'bathroom'
  | 'dining'
  | 'balcony'
  | 'corridor';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  /** Closed polygon vertices in [x, z] order, counter-clockwise. */
  vertices: Point2D[];
  area_sqft: number;
  /** Label position for floating room name in 3D. */
  label_position?: Point2D;
}

export interface Wall {
  id: string;
  start: Point2D;
  end: Point2D;
  height: number;
  thickness: number;
}

export type OpeningType = 'door' | 'window';

export interface Opening {
  id: string;
  wall_id: string;
  type: OpeningType;
  /** Fractional position along the wall (0 to 1). */
  position: number;
  width: number;
  height: number;
  /** Distance from floor for windows. */
  sill_height?: number;
}

export interface FloorPlan {
  id: string;
  name: string;
  description: string;
  dimensions: {
    width: number;
    depth: number;
  };
  total_area_sqft: number;
  rooms: Room[];
  walls: Wall[];
  openings: Opening[];
  base_price_per_sqft: number;
}
