# Handoff: Nexidia Portfolio / Marketing Website

## Overview
A single-page, dark-mode marketing + portfolio site for **Nexidia**, a two-engineer software studio (iOS specialist + backend engineer). Its job is to convince companies to hire the studio: it presents capabilities, featured work with real metrics, engineering performance wins, an end-to-end system diagram, a searchable app portfolio, process, testimonials, founder bios, FAQ, and a contact/lead section. High-end SaaS aesthetic in the vein of Linear / Vercel / Stripe.

## About the Design Files
The files in this bundle are **design references created in HTML** — a prototype showing the intended look, layout, and behavior. They are **not** production code to copy directly. The design was authored as a "Design Component" (`.dc.html`) that runs in a custom preview runtime, so it will not run as-is in a normal app.

Your task: **recreate this design in the target codebase's environment** using its established patterns and libraries. If there is no codebase yet, the recommended stack is **Next.js (App Router) + React + TypeScript + Tailwind CSS**, with `framer-motion` for entrance/scroll animations. Everything here maps cleanly to plain semantic HTML + CSS/Tailwind — there is no framework-specific logic to preserve.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, radii, and interactions are all specified below and should be reproduced pixel-accurately. Reproduce the layout and visual treatment exactly; re-implement the small amount of JS behavior (counters, filtering, accordion) idiomatically for your framework.

---

## Global Design Tokens

### Colors
| Token | Hex | Use |
|---|---|---|
| Background | `#09090B` | Page background |
| Surface | `#18181B` | Cards (often at 60–90% opacity over bg) |
| Primary (indigo) | `#4F46E5` | Primary CTAs, accents |
| Primary alt | `#4338CA` / `#7C3AED` | CTA gradient end / violet accent |
| Secondary (cyan) | `#06B6D4` | Accents, gradients |
| Accent (emerald) | `#10B981` | Success, "after" metrics, availability dot |
| Text | `#FFFFFF` | Primary text |
| Text soft | `#E4E4E7` / `#C4C4CD` | Body emphasis |
| Muted | `#A1A1AA` | Body/secondary text |
| Muted deep | `#71717A` | Labels, captions |
| Faint | `#52525B` / `#3F3F46` | Dividers, footer meta |
| Star/warning | `#FBBF24` | Ratings |
| Tint indigo (icon bg) | `#818CF8` | Icon strokes on indigo tiles |
| Tint cyan (icon) | `#22D3EE` | Icon strokes on cyan tiles |
| Tint emerald (icon) | `#34D399` | Icon strokes on emerald tiles |

Common surface fills use translucent white: `rgba(255,255,255,0.02–0.09)`. Common borders: `rgba(255,255,255,0.06–0.14)`.

Signature gradient (headline text + logo): `linear-gradient(110deg,#4F46E5,#06B6D4 55%,#10B981)`.
CTA gradient: `linear-gradient(135deg,#4F46E5,#4338CA)`.
Card gradients: `linear-gradient(160deg, <accent at 0.10–0.20>, rgba(24,24,27,0.4–0.9))`.

### Ambient background
Three fixed, blurred radial glows behind everything (pointer-events: none, z-index 0):
- Top-center indigo `rgba(79,70,229,0.22)`, ~900px, `filter: blur(40px)`, slow opacity pulse (9s).
- Right cyan `rgba(6,182,212,0.14)`, ~600px.
- Left-lower emerald `rgba(16,185,129,0.12)`, ~600px.

### Typography
Google Fonts. Load weights 400/500/600/700.
- **Display / headings:** `Space Grotesk` (700 for H1/H2, 600 for card titles).
- **Body / UI:** `Instrument Sans` (400/500/600).
- **Mono (labels, tech chips, code, metric captions):** `JetBrains Mono` (400/500/600).

Type scale (desktop → tablet ≤980 → mobile ≤600):
- H1 hero: `66px` → `52px` → `40px`, line-height `1.02`, letter-spacing `-0.035em`.
- H2 section: `44–46px` → `38px` → `31px`, line-height `1.05`, letter-spacing `-0.03em`.
- Card title (H3): `18–24px`, weight 600–700.
- Body large: `18–19px`, line-height `1.55`.
- Body: `14.5–16px`, line-height `1.5–1.6`.
- Eyebrow label: `12.5px` mono, `letter-spacing: 0.12em`, uppercase, colored, preceded by a 6px colored dot.
- Metric numbers: Space Grotesk 700, `24–34px`.

Global: `-webkit-font-smoothing: antialiased`, `scroll-behavior: smooth`, `text-wrap: pretty` on headings.

### Spacing
8px base system. Section vertical rhythm: `padding: 110px 24px 60px` on a `max-width: 1200px` centered container. Card padding: `26–48px`. Grid gaps: `12–20px`.

### Radii
Chips/pills `7–12px` · buttons `11–13px` · cards `16–24px` · large panels `28–32px` · icon tiles `10–15px` · pill/nav container `18px` · avatars `50%`.

### Shadows
- CTA/button: `0 10px 30px rgba(79,70,229,0.4)`, hover `0 16px 40px rgba(79,70,229,0.55)`.
- Nav: `0 8px 40px rgba(0,0,0,0.4)`.
- Phone mockups: `0 40–50px 80–90px rgba(0,0,0,0.6–0.7)`.
- Cards lift on hover: `translateY(-4 to -5px)` + brighter border.

### Motion
- Scroll reveal: elements start `opacity:0; translateY(28px)`, transition `.7s cubic-bezier(.2,.7,.2,1)`, staggered by a per-item delay (0/60/120/180…ms). Triggered when ~12% in view; run once.
- Counters: count up over `1500ms` with cubic ease-out to a target number, formatted with optional prefix (`−`) and suffix (`%`, `ms`, `K`, `M+`, `fps`, `★`, `.9%`). Fire at 50% visibility, once.
- Bars: width animates from 0 to a target `%` over `1.2–1.4s` (same easing) when 40% visible.
- Float loops (hero): phones bob `translateY` ±16–30px over 5–7s ease-in-out (kept at their base rotation); code chip bobs too.
- Tech marquee: horizontal `translateX(0 → -50%)` over 42s linear, infinite, content duplicated for seamless loop; edges masked with a horizontal linear-gradient mask.
- Hover transitions `.2–.3s` on color/background/border/transform.

---

## Layout / Sections (top to bottom)

Centered `max-width:1200px` column; content sits at `z-index:1` above the fixed ambient glows.

### 0. Sticky Nav (fixed)
Floating glass pill, centered, `max-width:1200px`, `top:14px`. `background: rgba(20,20,23,0.55)`, `backdrop-filter: blur(18px)`, `border: 1px solid rgba(255,255,255,0.08)`, radius 18px.
- Left: logo mark (34px rounded-10 tile, gradient `135deg,#4F46E5,#06B6D4`, small "N/graph" SVG glyph) + "Nexidia" (Space Grotesk 700, 19px).
- Center links (hidden ≤980px): Work, Services, Engineering, Portfolio, About — muted, hover → white + faint bg.
- Right CTA: "Start a Project" — solid white bg, `#09090B` text, radius 11px; hover lifts + white glow.

### 1. Hero
Two columns `1.05fr / 0.95fr` (collapses to 1 col ≤980px), `padding-top:170px`.
- **Left:** availability pill (translucent, emerald pulsing 7px dot, "Available for new partnerships · 2026"); H1 "Engineering exceptional **mobile experiences.**" (last line uses the signature gradient as clipped text); subhead 19px muted with one white-emphasis span; two buttons — **View Our Work** (gradient CTA, right-arrow icon) and **Start Your Project** (translucent outline); stat row with 3 animated counters (`40+` apps, `99.9%` crash-free, `2M+` users) separated by 1px vertical dividers.
- **Right:** a `560px` tall relative box with **two floating iPhone mockups** built purely in HTML/CSS (rounded bezel = padded gradient frame `160deg,#52525b→#1c1c22`; screen = dark rounded rect with a notch pill) — a back phone (finance dashboard: revenue line chart) and a front phone (wallet UI: balance card, transaction list, tab bar), plus a floating **code-snippet chip** (glass card, JetBrains Mono, syntax-colored SwiftUI `struct ContentView`). Phones and chip bob on independent float loops.

### 2. Trusted Technologies (marquee)
Full-bleed band with top/bottom hairline borders. Mono eyebrow "The stack we ship with". One infinite horizontal marquee of pill chips (duplicate the list twice for seamless loop; mask the edges). Each chip: translucent bg, mono 14px label, an 8px rounded color swatch in the brand color of that tech. Techs in order: Swift, SwiftUI, UIKit, Kotlin, Android, Firebase, Supabase, Node.js, Laravel, PostgreSQL, MongoDB, Docker, AWS, GraphQL, Stripe, OpenAI, MapKit, Google Maps, GitHub, CI/CD.

### 3. What We Build (capabilities grid)
Eyebrow "Capabilities" (indigo). H2 "We don't just build apps. We build complete systems." + muted subhead. 4-column grid (→2 cols ≤980, →1 col ≤600) of 8 cards, each: 46px rounded icon tile (accent-tinted bg + line SVG icon), H3 title, one-line muted description. Cards have a faint accent gradient bg and lift + accent border on hover. Cards: Mobile Apps, Backend Systems, Dashboards, Cloud Infrastructure, AI Integrations, Payment Systems, Maps & GPS, Notifications. (Copy in the HTML.)

### 4. Featured Projects (largest section)
Eyebrow "Featured Work" (cyan) + H2 "Products we shipped end to end." + short muted line.
Three large project cards, each a 2-column panel (radius 28px, 1px border, dark gradient bg). Info column and mockup column **alternate sides** per project (project 2 is reversed via order classes; stacks to 1 col ≤980 with the mockup on top). Info column contains, top to bottom:
- App icon (56px rounded-15 gradient tile with letter) + name (Space Grotesk 24px) + subtitle line.
- Description paragraph (16px, `#C4C4CD`).
- Tech chip row (mono chips).
- A 3-up **metrics tile** (radius 16px, translucent) with animated counters.
- Button row: **App Store** badge (black bg, Apple SVG, two-line "Download on the / App Store"), sometimes **Google Play** badge, and a **Case Study** ghost button with an up-right arrow.

Mockup columns are decorative HTML/CSS scenes on a tinted radial-glow bg:
- **Lumen** (finance · iOS, indigo): half-visible iPhone showing a net-worth card + line chart + two stat tiles. Metrics: 320K users, 99.9% crash-free, 42ms API p95. Buttons: App Store + Case Study.
- **Pulse** (health · iOS+Android, emerald): iPhone showing dual activity rings (SVG) + 3 stat tiles. Metrics: 1.2M downloads, 4.9★, 120fps. Buttons: App Store + Google Play + Case Study.
- **Cargo** (logistics · app+dashboard+maps, cyan): a **browser/dashboard window** (traffic-light dots, `ops.cargo.io` label) with two KPI tiles + a dashed route SVG chart. Metrics: 180K deliveries/day, 99.98% uptime, 70% fewer calls. Buttons: App Store + Case Study.

### 5. Performance & Engineering
Eyebrow "Engineering" (emerald). H2 "Performance is a feature. We treat it like one." Faint vertical gradient wash behind the band.
- **Two headline before/after cards** (2-col → 1 col ≤980): title + a "100× faster" / "4× faster" badge; a Before value (grey) and After value (accent) with an arrow between, each above an animated bar (Before fills 100% grey, After fills to a small % in an accent gradient). Cards: **API Response** 2.0s → 20ms; **App Startup** 4.8s → 1.2s.
- **Reduction grid**, 3 cols (→2 ≤980, →1 ≤600), 6 cards: Memory footprint −45%, Network calls −70%, Battery use −30% (each: label + counter + animated accent bar); Scrolling FPS `45 → 120 fps` (arrow); Bundle size −35% (bar); Animation smoothness "Zero dropped frames" + a small static bar-chart glyph.

### 6. Complete Systems (architecture)
Two columns `0.85fr / 1.15fr` (→1 col ≤980). Left: eyebrow "End to end", H2 "One team owns the whole system.", paragraph, and 3 check-bullets (emerald check in a rounded tile). Right: a **layered architecture diagram** panel (radius 24px, radial indigo glow + gradient bg). Vertical flow with 2px gradient connector segments between rows:
1. Clients row: **iOS App** (SwiftUI), **Android App** (Kotlin), **Web** (React) — accent-tinted boxes with a device SVG.
2. **Backend API** — wide gradient box, "Node.js · REST & GraphQL · Auth".
3. Data row: **Database** (PostgreSQL), **Auth** (JWT·OAuth), **Cloud** (AWS·Docker).
4. **Dashboard** (Analytics) + **Admin** (Ops & control) — violet-tinted boxes.
Mark this block to render as a raster image in any PPTX export path (not relevant to web).

### 7. App Portfolio (searchable/filterable)
Eyebrow "Portfolio" (cyan) + H2 "Every app, one place." + subhead.
- **Controls row:** filter pills (All / iOS / Android / Backend / Web — active pill is solid white on dark text, others translucent) and a search input with a magnifier icon (focus → indigo border).
- **Grid** 3 cols (→2 ≤980, →1 ≤600) of 9 app cards. Each card: a 120px gradient "screenshot" header holding a 54px gradient app-icon tile and a category chip (top-right, glass); body with name + year, one-line description, mono tech chips, and a footer row (App Store link · Website link). Card lifts + brighter border on hover.
- **Behavior:** clicking a filter shows only matching-category cards; typing in search matches against a per-card keyword string (name + tech + category); combined (AND) filtering. Show a "No apps match your search." empty state when zero visible. Data for the 9 apps (name, letter, category, year, desc, tech[], keywords, gradient values) is in the logic — see `Nexidia.dc.html`.

### 8. Our Process
Eyebrow "How we work" (indigo), centered H2 "From idea to shipped." + subhead. A horizontal 7-step timeline: a full-width gradient connector line behind numbered nodes (66px rounded-20 tiles, accent border, big number 01–07 that shifts hue indigo→cyan→emerald across the steps), each with a title + tiny caption. Steps: Discovery, Planning, Design, Development, Testing, Deployment, Support. Grid `repeat(7,1fr)` → `repeat(4,1fr)` ≤980 (hide connector line) → `repeat(2,1fr)` ≤600.

### 9. Testimonials
Eyebrow "Clients" (emerald) + H2 "Teams trust us with their product." 3-col grid (→1 ≤980): each card has 5 gold stars, a quote (16px `#E4E4E7`), and an author row (44px gradient avatar + name + role/company). 3 testimonials (copy in HTML).

### 10. About Us (founders)
Eyebrow "The team" (indigo) + H2 "Two engineers. Complete products." + subhead. Two large founder cards (2-col → 1 col ≤980), faint accent gradient bg:
- **Partner One** — Mobile Software Engineer / iOS Specialist. 88px rounded-22 indigo→cyan tile with a person SVG (placeholder for a real photo). Paragraph + skill chips: Swift, SwiftUI, UIKit, Architecture, Performance, App Store.
- **Partner Two** — Backend Engineer / Systems & Infrastructure. Emerald→cyan tile. Paragraph + chips: Node.js, Databases, Cloud, Infrastructure, APIs, Authentication.
(The 88px tiles are photo placeholders — swap for real headshots.)

### 11. FAQ (accordion)
Narrow column (`max-width:820px`). Eyebrow "FAQ" (cyan), centered H2 "Questions, answered." 6 accordion rows (radius 16px, translucent, 1px border). Header = full-width button (17px 600 question + a `+` icon that rotates 45° to an ×). Body max-height animates 0 → content, opacity 0 → 1, `.3s ease`; open row bg brightens slightly. Multiple rows may be open independently. Questions/answers in the HTML.

### 12. Contact + Footer
Eyebrow-less large panel (radius 32px, radial indigo glow, gradient bg), 2-col (→1 col ≤980; right column border switches from left to top):
- **Left:** H2 "Let's build something great." + subhead; then contact tiles — **Email** (`hello@nexidia.dev`), **Book a call · Calendly** (placeholder link), and a 2-up row of **LinkedIn** and **GitHub** buttons (brand SVGs). Tiles brighten border on hover.
- **Right:** a contact form — Name + Email (2-col), Project type `<select>` (iOS app / Android app / Backend·API / Complete system / Something else), Message `<textarea>`, and a gradient **Start Your Project** submit button. On submit: prevent default, show a "Thanks — we'll be in touch shortly." confirmation and reset the form. (Wire this to your real backend / form service.)
- **Footer:** hairline top border; logo + tagline "Complete digital products, engineered.", link row (Work/Services/Portfolio/About/Contact), and "© 2026 Nexidia" in mono.

---

## Interactions & Behavior (re-implement idiomatically)
- **Scroll reveal:** IntersectionObserver at 0.12 threshold; on first intersect set opacity/transform to final and unobserve. Per-element stagger delay. (In React: a small `useInView` hook or `framer-motion`'s `whileInView` with `viewport={{ once: true }}`.)
- **Animated counters:** IntersectionObserver at 0.5; `requestAnimationFrame` cubic-ease from 0 to target over 1500ms; format with prefix/suffix and 0 or 1 decimals.
- **Animated bars:** IntersectionObserver at 0.4; set width to target on first view; CSS transition does the rest.
- **Portfolio filter/search:** category filter (AND) + case-insensitive keyword search; toggle card visibility; active-pill styling; empty state.
- **FAQ accordion:** independent open/close; animate max-height + opacity; rotate the `+`.
- **Contact form:** basic required validation (Name, Email), submit → success message + reset.
- **Nav anchors:** smooth-scroll to `#work`, `#build`, `#performance`, `#portfolio`, `#about`, `#contact`, etc.
- **Hover states:** buttons lift + intensify shadow; cards lift + brighten border; links muted→white.

## State
Minimal, all local/UI state: active filter category (default "All"), search query string, per-FAQ open booleans, form fields + submitted flag. No data fetching in the prototype (all content is static placeholder data). Wire the contact form to a real endpoint (e.g. Resend/Formspree) and swap the Calendly link.

## Responsive
Breakpoints at **≤980px** (tablet) and **≤600px** (mobile). Column collapses and type down-scaling are enumerated per section above and encoded in the media queries in `Nexidia.dc.html`. Mobile-first is fine; the hero phone scene shrinks; nav center links hide below 980px (add a mobile menu if desired — the prototype simply hides them).

## Assets
- **Fonts:** Space Grotesk, Instrument Sans, JetBrains Mono (Google Fonts).
- **Icons:** all inline SVGs drawn in the markup (device, globe, chart, cloud, chip, card, pin, bell, check, arrow, search, mail, calendar, Apple, Google Play, LinkedIn, GitHub) — reproduce with your icon library (e.g. lucide-react) or copy the inline SVGs.
- **Images:** none. Phone/dashboard mockups are pure HTML/CSS. **Photo placeholders:** founder avatar tiles and app "screenshot" headers are gradient placeholders — replace with real headshots and real app screenshots.
- **Logos:** tech-stack chips use colored swatches, not real brand logos — swap in official SVG logos if you have license to.
- **All copy, project names ("Lumen/Pulse/Cargo" etc.), metrics, testimonials, and the `hello@nexidia.dev` email are placeholders** — replace with real content.

## Files
- `Nexidia.dc.html` — the full design reference (all 12 sections, all copy, all inline SVGs, the responsive media queries, and the JS behavior for counters/bars/reveal/filter/search/accordion/form). This is the single source of truth for exact markup, colors, and values.
