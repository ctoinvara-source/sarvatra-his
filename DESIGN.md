# SARVATRA — ISRO Mission Control + SITARA Lab Design System

## Aesthetic Direction
ISRO-authentic mission control with Indian space pride. Deep space dark (navy #0A0E1A) + Indian flag colors: saffron #FF9933 (Jarvis AI), white (data), green #138808 (status accents). Orange #FF6B00 for mission elements, cyan #00D4FF for data readouts. Three.js procedural trajectory visualization. Monospace typography throughout (JetBrains Mono display, GeistMono body). Glass-morphism cards, 2px borders, pulsing Jarvis cards with saffron borders. Animated start screen with glowing India map outline and starfield. Loading screen with rocket ascent animation. Footer bears mandatory "DEVELOPED BY INVARA GROUP OF INDUSTRIES" copyright.

## Palette (OKLCH)

| Token               | Dark Value        | Purpose                                  |
|---------------------|--------------------|------------------------------------------|
| background          | 0.08 0 0           | Space dark surface (#0a0e1a)             |
| card                | 0.12 0 0           | Elevated glass card (#0d1117)            |
| foreground          | 0.92 0 0           | Data text (high contrast white)          |
| primary (cyan)      | 0.65 0.22 230      | Mission data readouts (#00d4ff)          |
| accent (lime)       | 0.72 0.27 120      | Operational status, highlights           |
| destructive (red)   | 0.55 0.24 22       | Critical alerts (#ff3333)                |
| orange-isro         | 0.55 0.20 35       | ISRO branding, mission elements (#FF6B00)|
| space-blue          | 0.25 0.15 250      | Secondary depth, trajectory lanes        |
| border              | 0.2 0.05 230       | Subtle cyan glass borders                |
| saffron             | 0.65 0.22 50       | Indian flag accent, Jarvis pulsing (#FF9933)|
| green-india         | 0.45 0.15 150      | Indian flag accent, status (#138808)     |
| white-data          | 0.95 0.01 0        | Clean white for text & accents           |

## Typography
- **Display**: JetBrains Mono 700 — military ISRO headings, data readouts, all-caps labels, mission-critical callouts
- **Body**: GeistMono 400 — mission logs, status text, UI labels, Jarvis suggestions
- **Mono**: GeistMono 400 — tabular telemetry, code snippets, coordinates (tracking-widest)

Type scale: H1: 2rem (SITARA badge), H2: 1.5rem (panel titles), H3: 1.25rem (subsections), Body: 0.875rem, Data: 0.75rem (tabular-nums)

## Shape & Depth
- **Border radius**: 2px (sharp ISRO military precision)
- **Card elevation**: Glassmorphism via `bg-card/80 backdrop-blur-md` + cyan or saffron borders (condition-based)
- **Shadows**: Elevated cards use `box-shadow-elevated` (cyan glow); Jarvis cards use `box-shadow-saffron-glow` (pulsing)
- **Gradients**: SITARA header uses `from-space-blue/20 to-orange-isro/10`; no full-page gradients (flat colors dominate)

## 3D Integration (Three.js Procedural)
- **Trajectory Visualization**: 3D canvas (500px height), space dark backdrop, procedural Earth sphere, orange trajectory line with glow
- **Simulation Lab Canvas**: All three modes (A: 6D graphs, B: scenario replay, C: wind bias) share 3D viewport with mode-specific overlays
- **Procedural Geometry**: Rocket model, Earth sphere, trajectory curves generated via Three.js BufferGeometry; no external models
- **Glow Effects**: Orange trajectory (L:0.60 C:0.22 H:35) and saffron accents (L:0.65 C:0.22 H:50) pulse in 3D materials
- **Start Screen**: Glowing India map outline (saffron + green glow), starfield background, animated constellation points
- **Loading Screen**: Rocket ascent animation (4s), space background, progress bar

## SITARA Branding
- **Header Badge**: "SITARA – 6D Trajectory Simulator" in bold JetBrainsMono, orange accent
- **Attribution**: VSSC reference + Dr. K. Sivan (Principal Architect) in footer
- **Mission Context**: PSLV/GSLV/RLV-TD vehicle types selectable in Simulation Lab

## Structural Zones

| Zone                    | Treatment                                              | Color Palette & Animation |
|-------------------------|--------------------------------------------------------|---------------------------
| SITARA Header           | `sitara-header` gradient, `border-b border-orange-isro/30` | Orange + space blue       |
| 3D Trajectory Viewport  | `.trajectory-3d` canvas, 500px height              | Space dark, orange glows   |
| Master Dashboard        | `bg-background` grid, card-based layout            | Navy primary, cyan/lime    |
| Department Cards        | `card-glass` cyan border, 2px radius               | Navy elevation             |
| Jarvis AI Panel         | `.jarvis-card` saffron pulsing border, animated    | Saffron glow, glass effect |
| Admin Controls          | `card-glass-elevated`, lime accent, no pulsing     | Navy, lime accent          |
| Telemetry Charts        | Military palette (red/lime/cyan), static           | Chart-1/2/3               |
| Status Badges           | Color coded (green/amber/red) + text labels        | Semantic colors            |
| Logs/Data Table         | `.text-data` monospace, tabular-nums               | Cyan text, high contrast   |
| Start Screen            | `.india-map-glow` animated, `.starfield-bg`        | Saffron + green + stars    |
| Loading Screen          | `.rocket-launch` animation, progress bar           | Orange rocket, starfield   |
| Footer (Copyright)      | `.invara-copyright` ISRO badge, all-caps text      | White-data, centered       |

## Component Patterns
- **Data Readout**: `.text-data` — monospace, tracking-widest, tabular-nums for numbers
- **Glass Card**: `.card-glass` cyan border for mission data; `.card-glass-elevated` for overlays
- **Jarvis Card**: `.jarvis-card` saffron pulsing border (2px), animated text, no speech bubbles, Approve/Reject buttons
- **Status Badge**: Color class (`.status-operational` green, `.status-warning` orange, `.status-critical` red) + text label
- **Indian Flag Accent**: `.indian-flag-accent` with `.flag-saffron`, `.flag-white`, `.flag-green` stripes
- **Active/Focus**: Cyan glow (mission cards) or saffron pulse (Jarvis suggestions), inner box-shadow

## Motion & Animation
- **Transition default**: 0.3s cubic-bezier(0.4, 0, 0.2, 1) for state changes
- **Pulse alert**: `animation-pulse-alert` (2s) — opacity 1 → 0.6 on critical items
- **Jarvis border pulse**: `animation-pulse-jarvis-border` (2s) — saffron glow intensifies, shadow expands
- **India map glow**: `animation-glow-pulse` (3s) — saffron + green filter oscillates on start screen
- **Rocket ascent**: `animation-rocket-ascend` (4s) — translateY ascent with fade for loading screen
- **Scan line**: `animation-scan-line` (3s) — CRT effect on telemetry panels (optional)
- **No bounce, no elasticity** — military ISRO precision, no playfulness

## Accessibility & Contrast
- Foreground-on-background: L diff ≥ 0.82 (WCAG AAA)
- Red status on cyan border: sufficient hue separation for color-blind users
- Text always monospace and high-contrast; no low-opacity text except decorative elements
- Status symbols also use shape/text labels, not color alone

## Constraints & Rules
- **Dark mode only** — no light theme variant
- **No arbitrary hex values** — all colors via OKLCH CSS variables
- **Neon accents sparingly** — cyan/lime reserved for active states, focus, and operational status (not decoration)
- **Mono font throughout** — reinforces technical, data-centric identity
- **1–2px borders max** — no thick outlines
- **Glassmorphism only on cards** — no blurred backgrounds behind text

## Signature Details
- **Cyan borders**: Visual thread linking all glass mission cards (`.card-glass`), mission data panels
- **Saffron pulsing**: Jarvis AI suggestions use `.jarvis-card` with `animation-pulse-jarvis-border` (saffron L:0.65 C:0.22 H:50)
- **Orange glow**: ISRO orange accent (0.55 0.20 35) for mission elements and trajectory lines in 3D
- **Space blue accents**: Secondary depth in trajectory rendering and header gradients
- **Indian flag accents**: Saffron #FF9933 (Jarvis), green #138808 (status/India map), white (data text)
- **SITARA badge**: All-caps orange on header with VSSC attribution + Dr. K. Sivan credit
- **India map glow**: Start screen feature with pulsing saffron + green filter (`.india-map-glow`)
- **Rocket ascent**: Loading screen uses `.rocket-launch` animation (4s) with starfield backdrop
- **Copyright footer**: `.invara-copyright` displays "DEVELOPED BY INVARA GROUP OF INDUSTRIES" on all main screens
- **3D trajectory line**: Orange hue with glow effect in Three.js materials; procedural only (no external models)
