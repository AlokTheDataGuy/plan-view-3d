'use client';

import { IndianRupee } from 'lucide-react';
import { usePrice } from '@/hooks/use-price';
import { formatINR } from '@/lib/pricing';

export function CostEstimator() {
  const price = usePrice();

  return (
    <section className="panel p-4 mt-auto">
      <h2 className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-3 flex items-center gap-2">
        <IndianRupee className="w-3 h-3" />
        Cost Estimate
      </h2>

      <div className="space-y-1.5 text-xs">
        <Row label="Base construction" value={price.base_construction} />
        <Row label="Wall finish" value={price.wall_finish} />
        <Row label="Floor finish" value={price.floor_finish} />
        <Row label="Ceiling finish" value={price.ceiling_finish} />
        <Row label="Furniture" value={price.furniture} />
      </div>

      <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-baseline justify-between">
        <span className="text-xs text-slate-400">Total</span>
        <span className="font-mono text-base font-semibold text-brick-400 tabular-nums">
          {formatINR(price.total)}
        </span>
      </div>

      <p className="mt-2 text-[10px] text-slate-500 leading-relaxed">
        Estimate updates live with material and furniture changes.
      </p>
    </section>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-slate-300">
      <span className="text-slate-500">{label}</span>
      <span className="font-mono tabular-nums">{formatINR(value)}</span>
    </div>
  );
}
