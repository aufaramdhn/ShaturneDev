# R3F Saturn Hero Design

## Goal

Upgrade the ShaturneDev hero from a CSS-only procedural Saturn visual to a real React Three Fiber scene while keeping the existing cinematic HUD layout and safe fallback.

## Design

The 3D scene is decorative and lives behind the hero text. It should not block interaction, navigation, or accessibility. The current CSS Saturn remains as a low-opacity fallback/background layer, while the R3F canvas renders the primary planet, rings, orbit lines, star points, lighting, and slow motion.

## Component Boundaries

- `components/three/saturn-scene.tsx` is a Client Component because it uses WebGL, hooks, and React Three Fiber.
- `components/three/saturn-stage.tsx` remains the public stage wrapper used by `HeroSection`.
- `components/sections/hero-section.tsx` continues to own copy, CTA, and layout only.

## Behavior

- Saturn rotates slowly.
- Rings drift at a slightly different speed.
- Pointer movement creates subtle parallax on desktop.
- `prefers-reduced-motion` pauses frame-driven motion.
- The scene uses procedural geometry and materials only, so no external 3D model or texture license is needed.

## Verification

Run `npm run lint`, `npm run build`, then inspect the page in the browser at desktop and mobile widths. Confirm the canvas renders nonblank, the fallback does not dominate, and no horizontal overflow appears.
