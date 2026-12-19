# SPEC.md: Hackathon Website ("Crime Saga" Theme)

> Paste this whole file at the start of every AI coding session. Do not let the AI deviate from it. If something is missing, the AI must ask instead of inventing content.

---

## 1. Project summary

A single-page marketing site for a hackathon, themed as an open-world crime-game story mode (inspired by the genre, not branded as any existing game). The page shows all event details and presents the hackathon as a "campaign" with missions and "stunts". A fixed 3D neon city sits behind the page; scrolling moves the camera along a path through it.

**Core rule:** all critical information (dates, venue, registration link, prizes, rules) is real HTML text in the DOM. The 3D scene is decoration. The site must be fully usable with the 3D scene disabled.

---

## 2. Event details (REPLACE ALL `[PLACEHOLDERS]` BEFORE USE)

| Field | Value |
|---|---|
| Event name | `HackOverflow 5.0` |
| Tagline | `[TAGLINE]` |
| Dates | `21 to 23 March` |
| Duration | ` 36h ` |
| Mode | `Offline` |
| Venue / city | `navi mumbai` |
| Team size | `3-4` |
| Registration URL | `[URL]` (external link, opens in new tab) |
| Registration deadline | `31 january` |
| Total prize pool | `200000` |
| Contact email | `[EMAIL]` |
| Socials | `[INSTAGRAM / LINKEDIN / DISCORD / X URLs]` |
| Sponsors | `[NAME + LOGO FILE + TIER, per sponsor]` |
| Organizers | `Team` |
| Judges / mentors | `[NAME, TITLE, COMPANY, PHOTO, per person]` |

### Tracks (each is a "district")
`[TRACK 1 NAME: one-line description + example problem]`
`[TRACK 2 NAME: ...]`
`[TRACK 3 NAME: ...]`

### Prizes
`[1st: AMOUNT + extras]`, `[2nd: ...]`, `[3rd: ...]`, `[Special category prizes]`

### Schedule (real times)
`[Day 1 HH:MM: Opening ceremony]`, `[HH:MM: Hacking starts]`, ... `[Day N HH:MM: Closing / results]`

### Rules and FAQ
`[RULES LIST]`, `[FAQ Q/A PAIRS]`

---

## 3. Legal and branding guardrails (hard rules)

1. Never use the words "GTA", "Grand Theft Auto", "Rockstar", "Vice City", "Los Santos", or "Take-Two" anywhere: page title, meta tags, alt text, copy, filenames, domain, social handles, code comments shipped to production.
2. Do not use any Rockstar logo, font (Pricedown), character, map, trailer footage, soundtrack, or screenshots.
3. Use an original fictional city called `[CITY NAME, e.g. "Neon Harbor"]` and original characters.
4. Copy may say "inspired by open-world crime games". Nothing more specific.
5. Every asset (model, texture, font, audio, image) must have a recorded license in `/docs/ASSETS.md` (source URL, license, attribution text if required). No asset without a recorded license may be committed.
6. AI-generated assets must be checked for commercial-use permission, because sponsors are involved.

---

## 4. Tech stack (fixed)

- **Framework:** Next.js (App Router) + TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **3D:** `three`, `@react-three/fiber`, `@react-three/drei`
- **Post-processing:** `@react-three/postprocessing` (Bloom only on desktop, optional vignette)
- **Scroll:** GSAP + ScrollTrigger (and optionally Lenis for smooth scrolling)
- **Animation (DOM):** GSAP or Framer Motion for text and card reveals; pick one and stay consistent
- **Models:** GLB, Draco-compressed (use `gltf-transform` in the build pipeline)
- **Package manager:** `[pnpm / npm]`
- **Deployment:** `[Coolify (self-hosted) / Cloudflare Pages]`. Prefer static export (`output: 'export'`) unless a server feature is required. Do not use Vercel Hobby (non-commercial terms).

Rules:
- The R3F `<Canvas>` must be loaded with `next/dynamic` and `ssr: false`.
- No new dependencies without stating why and checking that a lighter alternative does not exist.
- No `any` types. No unused dependencies.

---

## 5. Architecture

**Layering:**
- Layer 0 (back): fixed, full-viewport `<Canvas>` with the 3D city. `pointer-events: none`.
- Layer 1 (front): normal HTML sections in the document flow. This is what scrolls and what users read, click and tab through.

**Camera path:** a `CatmullRomCurve3` through hand-authored waypoints. Scroll progress (0 to 1, from ScrollTrigger over the whole page) maps to a position `t` on the curve; the camera moves to `curve.getPointAt(t)` and looks at `lookAtCurve.getPointAt(t)`. Smooth with damping (`THREE.MathUtils.damp`), not raw assignment.

**Section-to-location mapping:** each page section has a camera waypoint. Waypoints live in a single config file (`/src/config/cameraPath.ts`) so they can be tuned without touching components.

**Capability tiers** (detected once on load, stored in a React context):
- `full`: desktop GPU, full scene with Bloom
- `lite`: mid-range or mobile, reduced polycount, no post-processing, lower DPR (max 1.5)
- `none`: low-power device, `prefers-reduced-motion`, no WebGL, or Save-Data on. Render a 2D layered parallax background (CSS only). No Canvas mounted at all.

---

## 6. Page structure (story mode)

Every section is a "mission". Sections use real semantic HTML (`<section>`, `<h2>`, etc.).

| # | Mission title | Content | Camera location |
|---|---|---|---|
| 0 | Navbar | Pause-menu style nav, with a persistent "Register" button | n/a |
| 1 | PROLOGUE: Welcome to `[CITY]` | Hero: event name, tagline, dates, venue, primary CTA, wanted-level countdown | Skyline at sunset |
| 2 | MISSION 1: Assemble the Crew | About the event, who can join, team formation rules, register CTA | Rooftop |
| 3 | MISSION 2: Casing the Joint | Tracks displayed as map districts | Street level through districts |
| 4 | MISSION 3: The Heist | Timeline / schedule, mentors | Highway |
| 5 | STUNTS | Stunt cards (see section 7) | Stunt ramp area |
| 6 | MISSION 4: The Getaway | Submission guidelines, judging criteria | Tunnel / bridge |
| 7 | FINAL MISSION: The Big Score | Prizes, judges | Downtown towers |
| 8 | SPONSORS: "The Backers" | Sponsor logos by tier (static, high-contrast, not inside 3D) | Neutral |
| 9 | FAQ: "Intel" | Accordion FAQ | Neutral |
| 10 | Footer | Contact, socials, organizers, asset credits, legal disclaimer | n/a |

Footer legal line (required): "This event is independent and is not affiliated with or endorsed by any video game publisher."

---

## 7. Stunts

Rendered as cards. Each card has: title, description, reward, an icon or short looping preview (3D mini-scene on hover for `full` tier; a static image or CSS animation otherwise).

`[STUNT 1 NAME: e.g. "Stunt Jump", high-risk bonus challenge, REWARD]`
`[STUNT 2 NAME: e.g. "Street Race", timed sprint round, REWARD]`
`[STUNT 3 NAME: e.g. "Wanted Level", escalating challenge, REWARD]`
`[STUNT 4 NAME: e.g. "Getaway Driver", best deployment/demo, REWARD]`

Only one 3D preview may be active at a time. Cards must work with keyboard focus (focus triggers the same state as hover).

---

## 8. Hero details

- Giant event title in a bold display font; subtle glitch/neon flicker animation (CSS, not JS).
- Wanted-level countdown: five stars; stars fill as the registration deadline or event start approaches. Underneath, a plain-text countdown (`DD:HH:MM:SS`) for accessibility. All dates computed client-side from `[EVENT START ISO DATETIME with timezone]`.
- Primary CTA button "Start Mission" linking to the registration URL. Secondary CTA scrolls to Tracks.

---

## 9. Visual design system

- **Palette (CSS variables):** `--bg: #0a0614`, `--surface: #140c26`, `--pink: #ff2e93`, `--cyan: #19e3ff`, `--purple: #8a3ffc`, `--sunset-orange: #ff8a3d`, `--text: #f3eefc`, `--muted: #a99fc4`
- **Text contrast:** body text must meet WCAG AA (4.5:1) against its background. Never put body text directly over bright 3D regions; use a dark translucent panel with backdrop blur.
- **Fonts (Google Fonts, license-safe):** display `Bebas Neue` or `Orbitron`; body `Inter` or `Rubik`. Self-host via `next/font`. Do not use Pricedown or lookalikes.
- **UI motifs:** game-HUD corners, mission-complete banners, minimap-style section indicator, thin neon borders, scanline overlay (CSS, subtle, disabled for reduced motion).
- **Motion:** every animation respects `prefers-reduced-motion`.

---

## 10. 3D scene requirements

- Style: low-poly neon city, sunset sky gradient, emissive window lights, fog for depth and performance.
- Source: CC0 kits (e.g. Kenney, Poly Pizza) merged and optimized in Blender. Record each in `/docs/ASSETS.md`.
- **Budgets:**
  - `full` tier: max 150k triangles visible, max 50 draw calls, textures max 1024px, total GLB payload under 8 MB
  - `lite` tier: max 50k triangles, total GLB payload under 3 MB, no post-processing
  - First contentful paint must not wait on 3D. The HTML renders first; the Canvas fades in when assets are ready (with `Suspense` and a lightweight loader).
- Use instancing for repeated objects (buildings, lamps, cars).
- Avoid real-time shadows; bake lighting or use fake blob shadows.
- Dispose of geometries/materials on unmount. Pause rendering (`frameloop="demand"` or via visibility API) when the tab is hidden or the Canvas is offscreen.

---

## 11. Accessibility and SEO

- All content is available as semantic HTML. Heading hierarchy is logical (one `h1`).
- Keyboard-navigable; visible focus styles; skip-to-content link.
- Decorative 3D canvas has `aria-hidden="true"`.
- Meta tags: title and description with the event's name only (no game names), Open Graph image (static PNG, 1200x630), favicon.
- Structured data: schema.org `Event` JSON-LD with real dates, location and organizer.

---

## 12. Folder structure

```
/src
  /app            (layout.tsx, page.tsx, globals.css)
  /components
    /sections     (Hero, About, Tracks, Timeline, Stunts, Submission, Prizes, Sponsors, Faq, Footer)
    /ui           (Button, Card, Navbar, WantedStars, Countdown, Accordion)
    /three        (Scene, CityModel, CameraRig, StuntPreview, Effects)
  /config         (event.ts, cameraPath.ts)
  /hooks          (useCapabilityTier, useScrollProgress, useReducedMotion)
/public
  /models         (compressed .glb)
  /images
  /fonts
/docs
  ASSETS.md
```

All event content lives in `/src/config/event.ts` as typed data. Components must not hardcode event copy.

---

## 13. Build order (one step per AI session or prompt; commit to Git after each)

1. Scaffold project, Tailwind, fonts, design tokens, `event.ts` with placeholder data.
2. Build all HTML sections with no 3D. Fully responsive and styled. Deploy a first version.
3. Add capability-tier detection and the `none` tier 2D parallax background.
4. Add the Canvas with a basic city model and fog (static camera). Check performance.
5. Add the camera rig: scroll-driven path along waypoints.
6. Add wanted-level countdown and hero animations.
7. Add stunt card 3D previews.
8. Add post-processing (`full` tier only).
9. Performance pass: compress models and textures, test the budgets, test on a real mid-range phone.
10. Accessibility and SEO pass, Lighthouse run (target: Performance 70+ on mobile in `lite`/`none` tier, Accessibility 95+).
11. Replace placeholders with final event content and deploy.

---

## 14. Rules for the AI assistant

1. Work on one step at a time. Do not build ahead.
2. Output complete files, not fragments, unless I ask for a diff.
3. Never invent event details, sponsor names, dates, or prizes. Use placeholders and tell me what is missing.
4. If a requested change conflicts with this spec, say so before changing anything.
5. State assumptions explicitly. If something is ambiguous, ask.
6. Do not touch files outside the scope of the current step.
7. After each step, list how to run and verify it, and what could break.
