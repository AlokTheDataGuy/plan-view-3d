'use client';

import dynamic from 'next/dynamic';
import { TopBar } from './TopBar';
import { LeftPanel } from '../panels/LeftPanel';
import { RightPanel } from '../panels/RightPanel';
import { ViewerControls } from '../viewer/ViewerControls';

// 3D scene must be client-only to avoid SSR issues with WebGL
const Scene = dynamic(() => import('../viewer/Scene').then((m) => m.Scene), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-900">
      <div className="flex flex-col items-center gap-3 text-slate-400">
        <div className="w-8 h-8 border-2 border-brick-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm">Loading 3D scene…</span>
      </div>
    </div>
  ),
});

export function ViewerShell() {
  return (
    <div className="h-screen flex flex-col bg-slate-950">
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <LeftPanel />
        <div className="flex-1 relative">
          <Scene />
          <ViewerControls />
        </div>
        <RightPanel />
      </div>
    </div>
  );
}
