'use client';

import { MaterialPicker } from './MaterialPicker';
import { FurnitureLibrary } from './FurnitureLibrary';
import { CostEstimator } from './CostEstimator';

export function RightPanel() {
  return (
    <aside className="w-80 border-l border-slate-800/60 bg-slate-900/50 overflow-y-auto scrollbar-thin p-4 flex flex-col gap-5">
      <MaterialPicker />
      <FurnitureLibrary />
      <CostEstimator />
    </aside>
  );
}
