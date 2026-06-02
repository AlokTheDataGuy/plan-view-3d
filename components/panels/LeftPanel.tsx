'use client';

import { useViewerStore } from '@/lib/store/viewer-store';
import { ALL_PLANS } from '@/lib/plans';
import { cn } from '@/lib/cn';
import { Home } from 'lucide-react';

export function LeftPanel() {
  const currentPlanId = useViewerStore((s) => s.current_plan_id);
  const setPlan = useViewerStore((s) => s.setPlan);

  return (
    <aside className="w-72 border-r border-slate-800/60 bg-slate-900/50 overflow-y-auto scrollbar-thin p-4 flex flex-col gap-4">
      <section>
        <h2 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-2 flex items-center gap-2">
          <Home className="w-3 h-3" />
          Floor Plans
        </h2>
        <div className="space-y-1.5">
          {ALL_PLANS.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setPlan(plan.id)}
              className={cn(
                'w-full text-left px-3 py-2.5 rounded-lg transition-colors border',
                currentPlanId === plan.id
                  ? 'bg-brick-500/15 border-brick-500/40 text-brick-100'
                  : 'bg-slate-800/40 border-slate-800 hover:bg-slate-800/70 text-slate-300'
              )}
            >
              <div className="font-medium text-sm">{plan.name}</div>
              <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                {plan.description}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="text-xs text-slate-500 leading-relaxed bg-slate-800/30 rounded-lg p-3 border border-slate-800">
        <p className="font-medium text-slate-400 mb-1">Tip</p>
        <p>
          Click any room floor to highlight it. Right-click a piece of furniture
          to remove it.
        </p>
      </section>
    </aside>
  );
}
