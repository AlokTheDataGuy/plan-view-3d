'use client';

import { Sofa, Plus } from 'lucide-react';
import { FURNITURE_CATALOG } from '@/lib/furniture';
import { useViewerStore } from '@/lib/store/viewer-store';
import { useCurrentPlan } from '@/hooks/use-current-plan';
import { formatINR } from '@/lib/pricing';

export function FurnitureLibrary() {
  const addFurniture = useViewerStore((s) => s.addFurniture);
  const plan = useCurrentPlan();

  // Default placement: center of the first living-style room
  const defaultPosition: [number, number] = (() => {
    const target =
      plan.rooms.find((r) => r.type === 'living') ?? plan.rooms[0];
    return target.label_position ?? [plan.dimensions.width / 2, plan.dimensions.depth / 2];
  })();

  return (
    <section>
      <h2 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-3 flex items-center gap-2">
        <Sofa className="w-3 h-3" />
        Furniture
      </h2>
      <div className="space-y-1.5 max-h-64 overflow-y-auto scrollbar-thin pr-1">
        {FURNITURE_CATALOG.map((item) => (
          <button
            key={item.id}
            onClick={() => addFurniture(item.id, defaultPosition)}
            className="w-full flex items-center gap-2 p-2 rounded-md border border-slate-800 bg-slate-800/40 hover:bg-slate-800/70 transition text-left group"
          >
            <div
              className="w-7 h-7 rounded shrink-0 border border-slate-700"
              style={{ background: item.color }}
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium truncate">{item.name}</div>
              <div className="text-[10px] text-slate-500">{formatINR(item.price)}</div>
            </div>
            <Plus className="w-3.5 h-3.5 text-slate-500 group-hover:text-brick-400" />
          </button>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-slate-500 leading-relaxed">
        Right-click a placed piece in the scene to remove it.
      </p>
    </section>
  );
}
