import type { Material } from '@/types/materials';

export const MATERIALS: Material[] = [
  // Wall materials
  {
    id: 'wall_ivory',
    name: 'Ivory White',
    category: 'wall',
    color: '#F5F0E8',
    roughness: 0.85,
    metalness: 0,
    price_per_sqft: 28,
    preview_color: '#F5F0E8',
  },
  {
    id: 'wall_sage',
    name: 'Sage Green',
    category: 'wall',
    color: '#B5C4A7',
    roughness: 0.8,
    metalness: 0,
    price_per_sqft: 32,
    preview_color: '#B5C4A7',
  },
  {
    id: 'wall_terracotta',
    name: 'Terracotta',
    category: 'wall',
    color: '#C8755A',
    roughness: 0.85,
    metalness: 0,
    price_per_sqft: 42,
    preview_color: '#C8755A',
  },
  {
    id: 'wall_charcoal',
    name: 'Charcoal',
    category: 'wall',
    color: '#3A3A3D',
    roughness: 0.7,
    metalness: 0,
    price_per_sqft: 38,
    preview_color: '#3A3A3D',
  },

  // Floor materials
  {
    id: 'floor_oak',
    name: 'Oak Wood',
    category: 'floor',
    color: '#A87852',
    roughness: 0.6,
    metalness: 0,
    price_per_sqft: 180,
    preview_color: '#A87852',
  },
  {
    id: 'floor_marble',
    name: 'Italian Marble',
    category: 'floor',
    color: '#E8E4DC',
    roughness: 0.2,
    metalness: 0.05,
    price_per_sqft: 320,
    preview_color: '#E8E4DC',
  },
  {
    id: 'floor_tile_grey',
    name: 'Grey Tile',
    category: 'floor',
    color: '#8A8C8E',
    roughness: 0.4,
    metalness: 0.1,
    price_per_sqft: 95,
    preview_color: '#8A8C8E',
  },
  {
    id: 'floor_walnut',
    name: 'Walnut',
    category: 'floor',
    color: '#5C3A1E',
    roughness: 0.55,
    metalness: 0,
    price_per_sqft: 240,
    preview_color: '#5C3A1E',
  },

  // Ceiling
  {
    id: 'ceiling_white',
    name: 'White Ceiling',
    category: 'ceiling',
    color: '#FAFAFA',
    roughness: 0.9,
    metalness: 0,
    price_per_sqft: 22,
    preview_color: '#FAFAFA',
  },
];

export function getMaterialById(id: string): Material | undefined {
  return MATERIALS.find((m) => m.id === id);
}

export function getMaterialsByCategory(
  category: Material['category']
): Material[] {
  return MATERIALS.filter((m) => m.category === category);
}

export const DEFAULT_MATERIALS = {
  wall: 'wall_ivory',
  floor: 'floor_oak',
  ceiling: 'ceiling_white',
} as const;
