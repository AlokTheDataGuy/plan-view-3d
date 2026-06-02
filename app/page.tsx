import Link from 'next/link';
import { ArrowRight, Box, Github, Sparkles } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="h-screen overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-32">
        <div className="flex items-center gap-2 text-brick-400 mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs uppercase tracking-widest font-medium">
            Browser-Native 3D
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight animate-fade-in">
          Floor plans,
          <br />
          <span className="bg-gradient-to-r from-brick-400 to-brick-600 bg-clip-text text-transparent">
            in three dimensions.
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl animate-fade-in">
          Walk through a 1, 2, or 3 BHK home in your browser. Swap materials,
          place furniture, and watch the cost update live — no server, no
          plugins, no install.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 animate-slide-up">
          <Link href="/viewer" className="btn-primary text-base px-6 py-3">
            <Box className="w-4 h-4" />
            Open the viewer
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://github.com/AlokTheDataGuy/planview-3d"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-base px-6 py-3"
          >
            <Github className="w-4 h-4" />
            View source
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-4">
          <FeatureCard
            title="2D → 3D"
            body="Plans defined as JSON, walls extruded with Three.js geometry primitives."
          />
          <FeatureCard
            title="Walk mode"
            body="Switch from orbit to first-person and tour the house at eye level."
          />
          <FeatureCard
            title="Live pricing"
            body="Every material swap updates the cost estimate in real time."
          />
        </div>

        <footer className="mt-24 pt-8 border-t border-slate-800 text-sm text-slate-500">
          <p>
            Built by{' '}
            <a
              href="https://www.alokthedataguy.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brick-400 hover:text-brick-300"
            >
              Alok Deep
            </a>{' '}
            · React Three Fiber · Next.js · TypeScript
          </p>
        </footer>
      </div>
    </main>
  );
}

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="panel p-6">
      <h3 className="font-semibold text-slate-100">{title}</h3>
      <p className="mt-2 text-sm text-slate-400 leading-relaxed">{body}</p>
    </div>
  );
}
