# Cinematic Landing Design

## Goal

Build the ShaturneDev public landing page as a polished cinematic portfolio experience that follows the existing project docs while borrowing the HUD-style presentation from the provided Hubtown reference.

## Source Of Truth

- `README.md`
- `docs/01-design.md`
- `docs/02-requirements.md`
- `docs/03-technical-spec.md`
- `docs/07-project-structure.md`
- `docs/09-content-copywriting.md`

The Hubtown URL, screenshot, and pasted HTML are visual references only. They influence layout mood, HUD framing, navigation density, and motion language. They do not change the product scope, brand, copy domain, or portfolio requirements.

## Visual Direction

The first viewport should feel like a premium sci-fi command interface:

- Dark space background with cyan and violet glow accents.
- Thin HUD frame around the hero viewport.
- Minimal top navigation with ShaturneDev identity, Login, and Menu controls.
- Side rail with themed keywords.
- Center-stage Saturn visual, not Hubtown's cube.
- Large uppercase hero headline from the docs.
- Low-center CTA and scroll affordance.

## Architecture

Use the existing Next.js App Router structure. `app/page.tsx` remains a Server Component that composes section components. Browser-only or animated 3D work lives behind focused Client Components in `components/three`.

Component grouping follows the project docs:

- `components/layout` for navigation and footer.
- `components/sections` for landing page sections.
- `components/shared` for reusable section/card primitives.
- `components/three` for Saturn and space visuals.

## Saturn Implementation

The first implementation uses a procedural Saturn visual instead of downloading a third-party model. The object is built from code using layered circles, rings, gradients, and animation. This avoids licensing risk, keeps the page lightweight, and gives full control over the ShaturneDev color palette.

The component boundary is named so it can later be upgraded to React Three Fiber without changing the public page composition.

## Content

Use copy from `docs/09-content-copywriting.md`:

- Hero: `BUILDING DIGITAL EXPERIENCES BEYOND THE ORBIT`
- Mission Profile
- Tech Arsenal
- Orbit Projects
- Development Services
- Transmission

Initial data is static arrays in section files or a local data module. Database-backed content is deferred to the API/dashboard phase.

## Responsive Behavior

- Desktop: hero is full viewport with HUD frame, side rail, centered Saturn, and large headline.
- Tablet: reduce Saturn scale and keep headline centered.
- Mobile: hide side rail, stack controls, reduce hero type, keep CTA accessible, reduce decorative density.

## Verification

Run:

- `npm run lint`
- `npm run build`

Then open the local app in the browser and verify that the first viewport is nonblank, responsive, and visually aligned with the approved direction.
