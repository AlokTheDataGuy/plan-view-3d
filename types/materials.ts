export type MaterialCategory = 'wall' | 'floor' | 'ceiling';

export interface Material {
  id: string;
  name: string;
  category: MaterialCategory;
  color: string;
  /** Optional texture URL (relative path under /public). */
  texture_url?: string;
  roughness: number;
  metalness: number;
  /** Price per square foot in INR. */
  price_per_sqft: number;
  preview_color: string;
}
