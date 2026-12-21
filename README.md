# Morven Lobo — Interactive 3D Developer Portfolio

Dark-mode "technical luxury" portfolio built with **Vite + React 18 + TypeScript**, rendered over a
single fixed fullscreen **React Three Fiber** canvas, driven by **Lenis** smooth scroll,
**GSAP ScrollTrigger** and **Framer Motion**.

## Install & Run

```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing \
  gsap framer-motion lenis lucide-react react react-dom

npm install -D vite @vitejs/plugin-react typescript @types/react @types/react-dom \
  @types/three tailwindcss postcss autoprefixer
```

Then:

```bash
npm run dev        # start dev server (http://localhost:5173)
npm run build      # typecheck (tsc -b) + production build
npm run preview    # serve the production build
```

## Architecture

```
src/
├── App.tsx                       # wires canvas, sections, palette, cursor, toaster
├── lib/
│   ├── state.ts                  # render-free scene state, quality profile, toast bus, scroll API
│   ├── scroll.ts                 # Lenis ↔ ScrollTrigger sync, anchors → continuous sectionFloat (0→4)
│   ├── anim.ts                   # keyframe sampling + frame-rate-independent damping
│   └── data.ts                   # projects, milestones, domains, nav
├── hooks/
│   ├── useLenis.ts               # Lenis on GSAP's ticker (lagSmoothing 0)
│   ├── useMagnetic.ts            # magnetic hover pull
│   └── useScramble.ts            # text-scramble hover effect
├── components/
│   ├── three/
│   │   ├── SceneCanvas.tsx       # single fixed fullscreen <Canvas>, eventSource bound to app root
│   │   ├── HeroArtifact.tsx      # CPU-morphing glass icosahedron + wireframe shell + orbital rings
│   │   ├── ParticleField.tsx     # 1,500 (520 mobile) InstancedMesh galaxy
│   │   ├── CameraRig.tsx         # scroll-synced camera keyframes + pointer parallax
│   │   └── SceneLights.tsx       # accent-reactive lighting (project hover shifts the scene)
│   └── ui/                       # Preloader, Navbar, Hero, BentoAbout, ProjectShowcase,
│                                 # Timeline, Contact, CommandPalette, MagneticCursor, Toaster
└── styles/global.css             # Tailwind + theme variables + glassmorphism
```

### Key rules honored

1. **No external 3D assets** — all geometry is procedural (`IcosahedronGeometry`,
   `torusGeometry`, `octahedronGeometry` instancing); the environment map is built from drei
   `Lightformer`s (no `.hdr`/`.glb`/`.gltf`).
2. **Unified canvas** — one `position: fixed; inset: 0; z-index: 0; pointer-events: none` canvas;
   DOM sections sit at `z-index: 10`; `eventSource` points at the app root so pointer input still
   reaches the 3D scene.
3. **Scroll-synced rig** — Lenis drives native scroll → ScrollTrigger updates → a continuous
   `sectionFloat` (0→4) keyframe timeline consumed every frame in `useFrame` (damped camera,
   artifact position/morph, galaxy rotation).
4. **Performance & fallbacks** — `dpr: [1, 2]`, `InstancedMesh` particles, geometry/material
   disposal on unmount, mobile profile at load (`max-width: 768px` or touch): 520 particles,
   half-rate instance updates, lighter transmission sampling, bloom disabled; static gradient
   fallback when WebGL is unavailable.

### Interactions

- Preloader `00% → 100%` counter → GSAP curtain reveal → elastic artifact entrance
- Magnetic cursor with trailing ring (`[data-magnetic]` targets)
- Nav link text scramble, live IST clock, availability badge
- Pinned horizontal project showcase (desktop) / vertical stack (mobile) with 3D tilt + accent lighting shift
- Self-drawing SVG timeline spline with travelling light head
- Copy-to-clipboard email with toast, `Cmd/Ctrl + K` command palette
