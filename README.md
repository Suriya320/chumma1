# AURA — Premium Smartphone Experience

An immersive, scroll-driven 3D website showcasing a premium smartphone. Built with React, Vite, TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP, and Framer Motion.

## Features

- Cinematic scroll-driven narrative with GSAP ScrollTrigger
- Pinned sections for each scene
- Interactive 3D phone with exploded view, component highlights, color variants, and display power-on
- Glassmorphism UI, premium typography, and studio lighting
- Smooth scrolling with Lenis
- GPU-optimized Three.js rendering with post-processing bloom
- Procedural phone fallback until a custom GLB model is provided

## Getting Started

```bash
npm install
npm run dev
```

## 3D Model

Place your custom `phone.glb` file in `public/models/phone.glb`. The `Phone` component will automatically detect it and load it instead of the procedural fallback.

## Scripts

- `npm run dev` — start development server
- `npm run build` — build for production
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Architecture

```
src/
  components/
    3d/          # Three.js scene, phone, lighting, particles
    ui/          # Glass navigation, progress bar, animated text
    layout/      # Layout components
    sections/    # Scroll-driven page sections
  hooks/         # Reusable scroll and parallax hooks
  lib/           # Utilities, scroll state, phone config
  styles/        # Global styles
  assets/        # Static assets
public/
  models/        # 3D models
```