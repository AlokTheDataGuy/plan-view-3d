'use client';

import Link from 'next/link';
import { Box, Github, RotateCcw } from 'lucide-react';
import { useViewerStore } from '@/lib/store/viewer-store';

export function TopBar() {
  const reset = useViewerStore((s) => s.reset);

  return (
    <header className="h-14 border-b border-slate-800/60 bg-slate-900/80 backdrop-blur flex items-center justify-between px-4">
      <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
        <Box className="w-5 h-5 text-brick-400" />
        <span className="font-semibold tracking-tight">PlanView 3D</span>
      </Link>

      <div className="flex items-center gap-2">
        <button
          onClick={reset}
          className="btn-ghost text-xs"
          title="Reset everything to defaults"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
        <a
          href="https://github.com/AlokTheDataGuy/planview-3d"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost text-xs"
        >
          <Github className="w-3.5 h-3.5" />
          GitHub
        </a>
      </div>
    </header>
  );
}
