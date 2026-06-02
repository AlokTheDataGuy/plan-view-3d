'use client';

import { create } from 'zustand';
import type { PlacedFurniture } from '@/types/furniture';
import { DEFAULT_MATERIALS } from '@/lib/materials';
import { plan2BHK } from '@/lib/plans/2bhk';
import { getPlanById } from '@/lib/plans';

export type CameraMode = 'orbit' | 'walk';

interface ViewerState {
  // Selected plan
  current_plan_id: string;
  setPlan: (id: string) => void;

  // Materials
  wall_material_id: string;
  floor_material_id: string;
  ceiling_material_id: string;
  setMaterial: (category: 'wall' | 'floor' | 'ceiling', material_id: string) => void;

  // Furniture
  placed_furniture: PlacedFurniture[];
  addFurniture: (item_id: string, position: [number, number]) => void;
  removeFurniture: (instance_id: string) => void;
  moveFurniture: (instance_id: string, position: [number, number]) => void;
  rotateFurniture: (instance_id: string, rotation: number) => void;

  // View settings
  camera_mode: CameraMode;
  setCameraMode: (mode: CameraMode) => void;
  show_ceiling: boolean;
  toggleCeiling: () => void;
  show_furniture: boolean;
  toggleFurniture: () => void;
  sun_angle: number;
  setSunAngle: (angle: number) => void;

  // Selection
  selected_room_id: string | null;
  setSelectedRoom: (id: string | null) => void;

  // Actions
  reset: () => void;
}

const INITIAL_STATE = {
  current_plan_id: plan2BHK.id,
  wall_material_id: DEFAULT_MATERIALS.wall,
  floor_material_id: DEFAULT_MATERIALS.floor,
  ceiling_material_id: DEFAULT_MATERIALS.ceiling,
  placed_furniture: [] as PlacedFurniture[],
  camera_mode: 'orbit' as CameraMode,
  show_ceiling: false,
  show_furniture: true,
  sun_angle: 45,
  selected_room_id: null as string | null,
};

export const useViewerStore = create<ViewerState>((set) => ({
  ...INITIAL_STATE,

  setPlan: (id) => {
    const plan = getPlanById(id);
    if (!plan) return;
    set({
      current_plan_id: id,
      placed_furniture: [],
      selected_room_id: null,
    });
  },

  setMaterial: (category, material_id) =>
    set((state) => {
      if (category === 'wall') return { ...state, wall_material_id: material_id };
      if (category === 'floor') return { ...state, floor_material_id: material_id };
      return { ...state, ceiling_material_id: material_id };
    }),

  addFurniture: (item_id, position) =>
    set((state) => ({
      placed_furniture: [
        ...state.placed_furniture,
        {
          instance_id: `${item_id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          item_id,
          position,
          rotation: 0,
        },
      ],
    })),

  removeFurniture: (instance_id) =>
    set((state) => ({
      placed_furniture: state.placed_furniture.filter((p) => p.instance_id !== instance_id),
    })),

  moveFurniture: (instance_id, position) =>
    set((state) => ({
      placed_furniture: state.placed_furniture.map((p) =>
        p.instance_id === instance_id ? { ...p, position } : p
      ),
    })),

  rotateFurniture: (instance_id, rotation) =>
    set((state) => ({
      placed_furniture: state.placed_furniture.map((p) =>
        p.instance_id === instance_id ? { ...p, rotation } : p
      ),
    })),

  setCameraMode: (mode) => set({ camera_mode: mode }),
  toggleCeiling: () => set((s) => ({ show_ceiling: !s.show_ceiling })),
  toggleFurniture: () => set((s) => ({ show_furniture: !s.show_furniture })),
  setSunAngle: (angle) => set({ sun_angle: angle }),
  setSelectedRoom: (id) => set({ selected_room_id: id }),

  reset: () => set(INITIAL_STATE),
}));
