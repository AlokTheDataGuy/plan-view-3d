'use client';

import { Eye, EyeOff, Footprints, Move3D, Sofa, Sun } from 'lucide-react';
import { useViewerStore } from '@/lib/store/viewer-store';
import { cn } from '@/lib/cn';

export function ViewerControls() {
  const cameraMode = useViewerStore((s) => s.camera_mode);
  const setCameraMode = useViewerStore((s) => s.setCameraMode);
  const showCeiling = useViewerStore((s) => s.show_ceiling);
  const toggleCeiling = useViewerStore((s) => s.toggleCeiling);
  const showFurniture = useViewerStore((s) => s.show_furniture);
  const toggleFurniture = useViewerStore((s) => s.toggleFurniture);
  const sunAngle = useViewerStore((s) => s.sun_angle);
  const setSunAngle = useViewerStore((s) => s.setSunAngle);

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 panel px-3 py-2 flex items-center gap-2 z-10">
      <button
        onClick={() => setCameraMode(cameraMode === 'orbit' ? 'walk' : 'orbit')}
        className={cn('btn-ghost text-xs', cameraMode === 'walk' && 'bg-brick-500/20 text-brick-400')}
        title="Toggle walk mode (WASD + mouse). Press Esc to exit."
      >
        {cameraMode === 'orbit' ? (
          <>
            <Move3D className="w-3.5 h-3.5" /> Orbit
          </>
        ) : (
          <>
            <Footprints className="w-3.5 h-3.5" /> Walking
          </>
        )}
      </button>

      <div className="h-5 w-px bg-slate-700" />

      <button
        onClick={toggleCeiling}
        className={cn('btn-ghost text-xs', showCeiling && 'bg-brick-500/20 text-brick-400')}
      >
        {showCeiling ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
        Ceiling
      </button>

      <button
        onClick={toggleFurniture}
        className={cn('btn-ghost text-xs', !showFurniture && 'bg-slate-700/60')}
      >
        <Sofa className="w-3.5 h-3.5" />
        Furniture
      </button>

      <div className="h-5 w-px bg-slate-700" />

      <div className="flex items-center gap-2 px-2">
        <Sun className="w-3.5 h-3.5 text-amber-400" />
        <input
          type="range"
          min={10}
          max={170}
          value={sunAngle}
          onChange={(e) => setSunAngle(Number(e.target.value))}
          className="w-24 accent-brick-500"
          aria-label="Sun angle"
        />
      </div>
    </div>
  );
}
