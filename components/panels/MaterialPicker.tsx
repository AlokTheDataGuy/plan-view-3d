'use client';

import { Palette } from 'lucide-react';
import { useViewerStore } from '@/lib/store/viewer-store';
import { MATERIALS, getMaterialsByCategory } from '@/lib/materials';
import { formatINR } from '@/lib/pricing';
import { cn } from '@/lib/cn';
import type { Material, MaterialCategory } from '@/types/materials';

export function MaterialPicker() {
  return (
    <section>
      <h2 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-3 flex items-center gap-2">
        <Palette className="w-3 h-3" />
        Materials
      </h2>
      <div className="space-y-3">
        <CategoryRow label="Walls" category="wall" />
        <CategoryRow label="Floor" category="floor" />
        <CategoryRow label="Ceiling" category="ceiling" />
      </div>
    </section>
  );
}

interface CategoryRowProps {
  label: string;
  category: MaterialCategory;
}

function CategoryRow({ label, category }: CategoryRowProps) {
  const setMaterial = useViewerStore((s) => s.setMaterial);
  const selectedId = useViewerStore((s) => {
    if (category === 'wall') return s.wall_material_id;
    if (category === 'floor') return s.floor_material_id;
    return s.ceiling_material_id;
  });

  const options = getMaterialsByCategory(category);

  return (
    <div>
      <div className="text-xs text-slate-400 mb-1.5">{label}</div>
      <div className="grid grid-cols-2 gap-1.5">
        {options.map((m) => (
          <MaterialSwatch
            key={m.id}
            material={m}
            selected={selectedId === m.id}
            onClick={() => setMaterial(category, m.id)}
          />
        ))}
      </div>
    </div>
  );
}

function MaterialSwatch({
  material,
  selected,
  onClick,
}: {
  material: Material;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 p-2 rounded-md border text-left transition',
        selected
          ? 'border-brick-500 bg-brick-500/10'
          : 'border-slate-800 bg-slate-800/40 hover:bg-slate-800/70'
      )}
    >
      <div
        className="w-6 h-6 rounded shrink-0 border border-slate-700"
        style={{ background: material.preview_color }}
      />
      <div className="min-w-0">
        <div className="text-xs font-medium truncate">{material.name}</div>
        <div className="text-[10px] text-slate-500">
          {formatINR(material.price_per_sqft)}/sqft
        </div>
      </div>
    </button>
  );
}
