# Stitch Prompt — Longlong Personal Website Prototype

Use this document as the full brief to generate a **high-fidelity UI prototype** (wireframe-to-visual) for a personal portfolio website. Output **four linked screens** in English UI copy. **Do not use real photos** — use geometric placeholders, empty frames, or illustrated avatar blocks only.

---

## Project Overview

**Site name:** Longlong's Personal Website (personal portfolio)

**Purpose:** A friendly personal homepage to showcase creative work and make it easy for visitors to learn about Longlong and get in touch.

**Deliverable:** A clickable multi-screen prototype with consistent navigation, page transitions, and a cohesive visual system across Home, About Me, Works, and Contact Me.

**Language:** All visible UI text in **English** (navigation labels may mirror the structure below).

---

## Design System to Apply (Required)

Implement the **Playful Geometric** design system — optimistic, tactile, Memphis-inspired but clean for modern screens. **Do not** use the mind map’s original “geek / black + neon green” palette.

### Philosophy
- **Stable Grid, Wild Decoration** — readable content areas with energetic geometric decoration around them.
- **Vibe:** Friendly, tactile, pop, energetic — like a sticker book or playground.

### Color Tokens (Light Mode)
| Token | Hex | Usage |
|-------|-----|--------|
| background | `#FFFDF5` | Warm cream page base |
| foreground | `#1E293B` | Primary text |
| muted | `#F1F5F9` | Subtle surfaces |
| mutedForeground | `#64748B` | Secondary text |
| accent | `#8B5CF6` | Primary actions, brand |
| accentForeground | `#FFFFFF` | Text on accent |
| secondary | `#F472B6` | Decorative pop |
| tertiary | `#FBBF24` | Decorative pop |
| quaternary | `#34D399` | Decorative pop |
| border | `#E2E8F0` | Dividers, card borders |
| card | `#FFFFFF` | Card surfaces |
| ring | `#8B5CF6` | Focus rings |

Rotate **secondary / tertiary / quaternary** across decorative shapes, badges, and section accents for a “confetti” feel. Use **accent** for primary CTAs.

### Typography
- **Headings:** Outfit — Bold (700) or ExtraBold (800), geometric and friendly.
- **Body:** Plus Jakarta Sans — Regular (400) / Medium (500).
- **Type scale:** Major third ratio (~1.25).

### Shape, Border & Shadow
- Default **border:** 2px solid `#1E293B` on interactive and card elements.
- **Radii:** 8px / 16px / 24px / full pill; mix sharp and rounded for blob/speech-bubble accents.
- **Hard shadows (no blur):**
  - Default: `4px 4px 0 #1E293B`
  - Hover lift: `6px 6px 0 #1E293B`
  - Active press: `2px 2px 0 #1E293B`
  - Sticker cards: `8px 8px 0 #E2E8F0` or pink `#F472B6` for featured items

### Patterns & Decoration
- Dot grids, diagonal stripes, polka fills on background shapes.
- Floating primitives: circles, triangles, squares, squiggles (SVG) behind content — never blocking readability.
- Dashed connector lines between feature cards where appropriate.

### Core Components
**Primary button (“Candy Button”):**
- Pill shape, accent fill, white bold label, 2px dark border, 4px hard shadow.
- Optional circular white icon chip (e.g. arrow) inside the button.
- Hover: slight translate up-left + larger shadow; active: press down + smaller shadow.

**Secondary button:**
- Transparent, 2px dark border, pill shape; hover fill `#FBBF24`.

**Sticker card:**
- White surface, 2px border, rounded-xl, hard shadow; optional slight rotate on hover.
- Optional icon circle half-overlapping top edge.

**Inputs (Contact page if needed):**
- White, 2px border, rounded-lg; focus = accent border + `4px 4px 0` accent hard shadow.
- Bold uppercase small labels.

### Layout
- Max content width ~`1152px` (`max-w-6xl` feel).
- Generous vertical rhythm (~96px section padding).
- 12-column logic grouped into 6/6 or 4/4/4 blocks.

### Motion & Interaction (Prototype States)
- **Page transition:** Fade in / fade out between screens (subtle, ~300–400ms).
- **Loading state:** “Old TV” style loader — retro scanlines / static / vignette on warm cream — then fade into content.
- **No scroll-triggered animations** — static scroll only.
- Hover: bouncy easing; optional wiggle on icons; respect reduced-motion (show static fallback in notes).
- Entrance: elements **pop in** (scale + slight overshoot), not plain fade-only.

### Icons
- Bold rounded stroke icons (~2.5px), often inside colored circles (violet, pink, yellow, mint).

### Responsive
- **Desktop:** Full decoration, multi-column grids.
- **Mobile:** Stack sections; reduce shadows to ~2px; hide overlapping background shapes; nav becomes compact (hamburger or wrapped pills); buttons min **48px** touch height.

### Accessibility
- AAA contrast for body text on cream/white.
- Never rely on color alone — use labels and shapes.
- Strong visible focus: thick accent border + hard shadow.

---

## Information Architecture (4 Screens)

### Global Chrome (All Pages)
- **Site logo:** Large capital **“L”** — top-left, bold Outfit, can sit inside a geometric badge (circle or squircle) with hard shadow.
- **Navigation:** Fixed **top-right** on every screen.
  - Items: **Home** | **About Me** | **Works** | **Contact Me**
  - Style: pill links or compact sticker nav; active state clearly marked (accent underline, filled pill, or bold + dot).
- **Footer (optional):** Minimal — copyright “© Longlong” + small decorative squiggle.

---

### Screen 1 — Home

**Hero (above the fold):**
- Headline (large, ExtraBold Outfit): **`HI HERE IS LONGLONG`**
- Subline (optional, Plus Jakarta Sans): one short welcoming line about design / creativity / building things.
- **Primary CTA:** Candy button **`Contact Me`** — links to Contact screen.
- **Layout:** Text left; right side = **image placeholder only** — empty blob-shaped frame with dotted pattern behind it (no photo).
- **Decoration:** Large yellow (`#FBBF24`) circle behind headline; small confetti shapes; dot grid in corner.

**Below hero (light content):**
- 3 small “sticker” teaser cards pointing to About / Works / Contact (icon + title + one line each).
- Optional marquee strip of keywords: e.g. `DESIGN · CODE · CREATE · PLAY`

---

### Screen 2 — About Me

Creative freedom within the design system. Suggested structure:

- **Page title:** `About Me`
- **Intro block:** 2–3 short paragraphs in a sticker card (placeholder copy about who Longlong is).
- **Skills / interests:** Row of pill tags (violet, pink, yellow, mint borders).
- **Timeline or “Fun facts”:** 3–4 horizontal cards with alternating accent headers.
- **Decoration:** Dashed SVG path connecting cards; squiggle underline under title.
- **No portrait photo** — if a “face” area is needed, use a geometric avatar placeholder (circle + initials `LL`).

---

### Screen 3 — Works (Portfolio)

Creative freedom within the design system. Suggested structure:

- **Page title:** `Works`
- **Filter chips (optional):** All · Design · Dev · Other
- **Project grid:** 6 cards (2×3 desktop / 1 column mobile)
  - Each card: **empty thumbnail rectangle** (pattern fill or gray block + “Project” label), project title, one-line description, small tag pills.
  - One **featured** card slightly larger (1.05–1.1 scale) with pink hard shadow and a rotated “FEATURED” star badge.
- **Hover:** Card wiggle / lift shadow (note in prototype).
- **No screenshots or real imagery** — placeholders only.

---

### Screen 4 — Contact Me

- **Page title:** `Contact Me`
- **Avatar area:** **Placeholder only** — circle frame with border + initials or generic user icon (no real photo).
- **Short line:** e.g. `Let’s connect!` or `Say hello — I’d love to hear from you.`
- **Contact methods** (three prominent sticker cards or list rows):
  1. **WeChat** — label + placeholder ID field or “WeChat ID” text
  2. **GitHub** — label + handle placeholder (e.g. `@longlong`)
  3. **Xiaohongshu (RED)** — label + account placeholder
- Each row: bold icon in colored circle + platform name + muted secondary line.
- Optional: simple message form (Name, Email, Message) using input styles above — **or** contact links only.
- **Decoration:** Mint and pink floating shapes; dot grid band behind avatar block.

---

## Prototype Linking & States

Please define these **interaction flows** in the prototype:

1. **Nav clicks** → fade transition to corresponding screen; update active nav item.
2. **Home “Contact Me” CTA** → Contact screen.
3. **Home teaser cards** → About / Works / Contact respectively.
4. **Initial load** → show **Old TV loader** full-screen once, then fade to Home.
5. **Button hovers** → show lifted hard-shadow state on key components (at least one example per screen).

**Explicitly exclude:**
- Real photography, stock faces, or avatar images.
- Scroll-jacking or scroll-triggered reveal animations.
- Dark “hacker terminal” / neon-green geek aesthetic.

---

## Copy Deck (English UI Text)

| Element | Text |
|---------|------|
| Site / brand mark | `L` |
| Home headline | `HI HERE IS LONGLONG` |
| Home CTA | `Contact Me` |
| Nav | `Home` · `About Me` · `Works` · `Contact Me` |
| About title | `About Me` |
| Works title | `Works` |
| Contact title | `Contact Me` |
| Platforms | `WeChat` · `GitHub` · `Xiaohongshu` |
| Placeholder project | `Project Title` / `Short description goes here.` |
| Loader (optional) | `TUNING IN...` or `LOADING...` with TV static visual |

---

## Quality Bar

- Prototype should feel **designed**, not generic: deliberate asymmetry, pattern fills, and playful geometry while keeping text highly readable.
- Every screen should immediately read as the **same brand** through shared tokens, nav, and shadow language.
- Prefer **desktop frames** plus **one mobile frame** for Home to prove responsive stacking.

---

## Summary for Stitch

> Generate a 4-page personal portfolio prototype for **Longlong** using the **Playful Geometric** design system (warm cream `#FFFDF5`, slate text, violet primary, pink/yellow/mint accents, 2px borders, hard offset shadows, Outfit + Plus Jakarta Sans). Include fixed top-right nav (Home, About Me, Works, Contact Me) and top-left **L** logo. Home hero: **“HI HERE IS LONGLONG”** + **Contact Me** candy button; no real images anywhere. Contact page: avatar placeholder + WeChat, GitHub, Xiaohongshu. About and Works: creative but on-brand layouts with sticker cards and project placeholders. Add fade page transitions, an old-TV loading screen, pop-in entrances, and mobile-responsive variants. English UI only.
