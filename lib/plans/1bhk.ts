import type { FloorPlan } from '@/types/floor-plan';

export const plan1BHK: FloorPlan = {
  id: '1bhk',
  name: '1 BHK · 600 sqft',
  description: 'Compact starter home with living, kitchen, bedroom, and bath.',
  dimensions: { width: 30, depth: 20 },
  total_area_sqft: 600,
  base_price_per_sqft: 1850,
  rooms: [
    {
      id: 'living',
      name: 'Living Room',
      type: 'living',
      vertices: [[0, 0], [18, 0], [18, 12], [0, 12]],
      area_sqft: 216,
      label_position: [9, 6],
    },
    {
      id: 'kitchen',
      name: 'Kitchen',
      type: 'kitchen',
      vertices: [[18, 0], [30, 0], [30, 10], [18, 10]],
      area_sqft: 120,
      label_position: [24, 5],
    },
    {
      id: 'bedroom',
      name: 'Bedroom',
      type: 'bedroom',
      vertices: [[0, 12], [18, 12], [18, 20], [0, 20]],
      area_sqft: 144,
      label_position: [9, 16],
    },
    {
      id: 'bathroom',
      name: 'Bathroom',
      type: 'bathroom',
      vertices: [[18, 10], [30, 10], [30, 20], [18, 20]],
      area_sqft: 120,
      label_position: [24, 15],
    },
  ],
  walls: [
    { id: 'w1', start: [0, 0], end: [30, 0], height: 10, thickness: 0.5 },
    { id: 'w2', start: [30, 0], end: [30, 20], height: 10, thickness: 0.5 },
    { id: 'w3', start: [30, 20], end: [0, 20], height: 10, thickness: 0.5 },
    { id: 'w4', start: [0, 20], end: [0, 0], height: 10, thickness: 0.5 },
    { id: 'w5', start: [18, 0], end: [18, 12], height: 10, thickness: 0.3 },
    { id: 'w6', start: [0, 12], end: [18, 12], height: 10, thickness: 0.3 },
    { id: 'w7', start: [18, 10], end: [30, 10], height: 10, thickness: 0.3 },
  ],
  openings: [
    { id: 'd1', wall_id: 'w1', type: 'door', position: 0.15, width: 3, height: 7 },
    { id: 'w1w', wall_id: 'w1', type: 'window', position: 0.6, width: 4, height: 4, sill_height: 3 },
    { id: 'w3w', wall_id: 'w3', type: 'window', position: 0.3, width: 4, height: 4, sill_height: 3 },
  ],
};
