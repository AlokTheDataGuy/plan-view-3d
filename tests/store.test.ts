import { describe, it, expect, beforeEach } from 'vitest';
import { useViewerStore } from '@/lib/store/viewer-store';

describe('viewer store', () => {
  beforeEach(() => {
    useViewerStore.getState().reset();
  });

  it('starts in orbit mode', () => {
    expect(useViewerStore.getState().camera_mode).toBe('orbit');
  });

  it('toggles camera mode', () => {
    useViewerStore.getState().setCameraMode('walk');
    expect(useViewerStore.getState().camera_mode).toBe('walk');
  });

  it('changes plan and clears furniture', () => {
    useViewerStore.getState().addFurniture('sofa_3seat', [5, 5]);
    expect(useViewerStore.getState().placed_furniture).toHaveLength(1);

    useViewerStore.getState().setPlan('3bhk');
    expect(useViewerStore.getState().current_plan_id).toBe('3bhk');
    expect(useViewerStore.getState().placed_furniture).toHaveLength(0);
  });

  it('adds and removes furniture by instance id', () => {
    useViewerStore.getState().addFurniture('sofa_3seat', [10, 10]);
    const instanceId = useViewerStore.getState().placed_furniture[0].instance_id;

    useViewerStore.getState().removeFurniture(instanceId);
    expect(useViewerStore.getState().placed_furniture).toHaveLength(0);
  });

  it('moves a piece of furniture', () => {
    useViewerStore.getState().addFurniture('armchair', [5, 5]);
    const id = useViewerStore.getState().placed_furniture[0].instance_id;

    useViewerStore.getState().moveFurniture(id, [12, 8]);
    expect(useViewerStore.getState().placed_furniture[0].position).toEqual([12, 8]);
  });

  it('changes material per category', () => {
    useViewerStore.getState().setMaterial('wall', 'wall_terracotta');
    expect(useViewerStore.getState().wall_material_id).toBe('wall_terracotta');

    useViewerStore.getState().setMaterial('floor', 'floor_marble');
    expect(useViewerStore.getState().floor_material_id).toBe('floor_marble');
  });
});
