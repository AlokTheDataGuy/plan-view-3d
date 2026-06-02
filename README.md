# PlanView 3D

**Browser-native 3D floor plan visualizer — pick a plan, tour it in 3D, swap materials, place furniture, and watch the cost update live.**

Built with Next.js, React Three Fiber, and TypeScript. No backend, no plugins, no install — runs in any modern browser.

[Live demo](https://planview-3d.vercel.app) · [Author](https://www.alokthedataguy.in)

---

## Why this project

Most architecture and construction-tech tools that let a homeowner "see" a floor plan in 3D either require heavyweight desktop software (SketchUp, Revit) or sit behind paid subscriptions. PlanView 3D explores the question: *how far can you take browser-native WebGL before that trade-off bites?*

The answer turns out to be quite far. Real-time material swapping, shadow-casting directional light, room hit-testing for furniture placement, first-person walk mode — all of it runs on a four-year-old laptop with zero install.

## Features

- **Three preset floor plans** — 1 BHK, 2 BHK, 3 BHK, defined as JSON and rendered procedurally
- **Walls extruded from 2D vertices** — Three.js geometry math, no pre-built models
- **Material picker** — swap wall, floor, and ceiling finishes; pricing updates live
- **Furniture catalogue** — 10 placeable items with realistic dimensions and prices
- **Walk mode** — pointer-lock first-person controls, WASD movement
- **Live cost estimator** — base construction + finishes + furniture, formatted in INR
- **Sun position slider** — moves the directional light, changing shadows in real time
- **Room labels** — floating HTML labels in 3D space using drei's `<Html>`

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSR for the marketing page, client-only 3D |
| 3D Engine | React Three Fiber + drei | React-native Three.js with declarative primitives |
| State | Zustand | Lightweight, no boilerplate, perfect for ephemeral viewer state |
| Styling | Tailwind CSS | Utility-first, no global CSS rot |
| Types | TypeScript (strict) | Strong contracts for plans, materials, furniture |
| Testing | Vitest + React Testing Library | Fast, ESM-native, Vite-compatible |
| Icons | Lucide React | Tree-shakeable, consistent stroke weights |

## Architecture

\`\`\`
┌──────────────────────────────────────────────────────────────────┐
│                         DATA LAYER (static)                       │
│  lib/plans/*.ts      Floor plan JSON (walls, rooms, openings)    │
│  lib/materials.ts    Material catalog (color, roughness, price)  │
│  lib/furniture.ts    Furniture catalog (dimensions, price)       │
└────────────────────────────┬─────────────────────────────────────┘
                             ▼
┌──────────────────────────────────────────────────────────────────┐
│                       STATE LAYER (Zustand)                       │
│  current_plan_id, materials, placed_furniture, camera_mode,      │
│  sun_angle, show_ceiling, selected_room_id                       │
└────────────┬─────────────────────────────────────┬───────────────┘
             ▼                                     ▼
┌────────────────────────┐         ┌─────────────────────────────┐
│      3D VIEWPORT       │         │       SIDE PANELS            │
│   <Canvas> (R3F)       │         │   LeftPanel  — plan picker   │
│                        │         │   RightPanel — materials,    │
│   Scene > House        │         │                 furniture,   │
│     ├─ Walls           │         │                 cost         │
│     ├─ RoomFloors      │         │                              │
│     ├─ Ceiling         │         │   All bound to Zustand,      │
│     ├─ RoomLabels      │         │   no prop drilling.          │
│     └─ Furniture       │         │                              │
│                        │         └─────────────────────────────┘
│   Lights, sun arc      │
│   OrbitControls / PLC  │
└────────────────────────┘
\`\`\`

## Key engineering notes

### Wall extrusion math
Each wall is defined as `start: [x, z]` and `end: [x, z]` in floor-plan coordinates. To render it as a box mesh, we:
1. Compute length: `Math.hypot(dx, dz)`
2. Place the box at the midpoint: `[(x1+x2)/2, height/2, (z1+z2)/2]`
3. Rotate around Y by `-atan2(dz, dx)` so the box aligns with the segment

This works for any wall orientation without per-wall configuration. See `components/viewer/Wall.tsx`.

### Room hit-testing
Furniture placement and room highlighting both rely on a ray-casted point-in-polygon test (`lib/geometry.ts`). This works for arbitrary convex or concave room shapes — not just rectangles — making the plan format extensible.

### Why client-only 3D
The `Scene` component is loaded via `next/dynamic` with `ssr: false`. WebGL contexts can't be created during server rendering, and pre-rendering an empty `<Canvas>` adds nothing. The trade-off is a brief loading state on the viewer page — handled with a styled spinner.

## Quick start

\`\`\`bash
git clone https://github.com/AlokTheDataGuy/planview-3d.git
cd planview-3d
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000).

## Testing

\`\`\`bash
npm test
\`\`\`

24 unit tests covering pricing math, geometry helpers, and the Zustand store.

## Limitations (honest version)

- **Single-floor only.** No stairs, no multi-storey. The plan format would need a `floors[]` array.
- **No curved walls.** All walls are straight segments. Curved walls would need a spline-based geometry pass.
- **Furniture is boxes, not GLB models.** The placeholder rendering shows footprints correctly but doesn't look photorealistic. Swap to `useGLTF` once you add `.glb` assets.
- **No collision on furniture drag.** The current implementation lets you drop items anywhere — no overlap check, no room-type validation in the UI.
- **No persistence.** Refresh = reset. Adding localStorage or a share URL is trivial; deliberately left out for simplicity.

## What I'd build next

- GLB furniture loading via `useGLTF` and a small Sketchfab-sourced catalogue
- Click-to-place workflow (raycast on the floor plane, snap to grid, validate room type)
- URL-encoded scene state for sharing designs
- 2D plan view toggle (orthographic top-down camera)
- Multi-floor support with elevator/staircase elements

## License

MIT. Free to use, fork, and adapt.

## Author

**Alok Deep** — Full-stack developer building toward frontend engineering roles.

[Portfolio](https://www.alokthedataguy.in) · [GitHub](https://github.com/AlokTheDataGuy) · [LinkedIn](https://www.linkedin.com/in/alok-deep-3381b027b)
