import type { Point2D } from './floor-plan';

export type FurnitureCategory =
  | 'seating'
  | 'bed'
  | 'table'
  | 'storage'
  | 'lighting'
  | 'decor';

export interface FurnitureItem {
  /** Catalog item definition. */
  id: string;
  name: string;
  category: FurnitureCategory;
  /** Bounding box footprint [width, depth] in feet. */
  footprint: [number, number];
  height: number;
  /** Optional GLB model URL. If absent, render a placeholder box. */
  model_url?: string;
  /** Fallback color for placeholder rendering. */
  color: string;
  price: number;
  /** Allowed room types for this item. */
  allowed_rooms?: string[];
}

export interface PlacedFurniture {
  /** Unique instance ID for this placement. */
  instance_id: string;
  item_id: string;
  position: Point2D;
  /** Rotation in radians around the Y axis. */
  rotation: number;
}
