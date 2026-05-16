---
name: Longlong
colors:
  surface: '#fef7ff'
  surface-dim: '#ded7e4'
  surface-bright: '#fef7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f1fe'
  surface-container: '#f3ebf8'
  surface-container-high: '#ede5f3'
  surface-container-highest: '#e7e0ed'
  on-surface: '#1d1a23'
  on-surface-variant: '#494454'
  inverse-surface: '#322f39'
  inverse-on-surface: '#f5eefb'
  outline: '#7b7486'
  outline-variant: '#cbc3d7'
  surface-tint: '#6d3bd7'
  primary: '#6b38d4'
  on-primary: '#ffffff'
  primary-container: '#8455ef'
  on-primary-container: '#fffbff'
  inverse-primary: '#d0bcff'
  secondary: '#a43073'
  on-secondary: '#ffffff'
  secondary-container: '#fc79bd'
  on-secondary-container: '#76014e'
  tertiary: '#765700'
  on-tertiary: '#ffffff'
  tertiary-container: '#956e00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#ffd8e7'
  secondary-fixed-dim: '#ffafd3'
  on-secondary-fixed: '#3d0026'
  on-secondary-fixed-variant: '#85145a'
  tertiary-fixed: '#ffdf9f'
  tertiary-fixed-dim: '#f9bd22'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#fef7ff'
  on-background: '#1d1a23'
  surface-variant: '#e7e0ed'
typography:
  display:
    fontFamily: Outfit
    fontSize: 3.052rem
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 2.441rem
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Outfit
    fontSize: 1.953rem
    fontWeight: '700'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Outfit
    fontSize: 1.563rem
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.25rem
    fontWeight: '500'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Outfit
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  display-mobile:
    fontFamily: Outfit
    fontSize: 2.25rem
    fontWeight: '800'
    lineHeight: '1.1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: auto
---

## Brand & Style
The design system is built on the philosophy of "Stable Grid, Wild Decoration." It transforms the portfolio experience into a digital sticker-book or playground—an environment that feels both curated and energetic. The brand personality is friendly, tactile, and unapologetically "pop," utilizing a geometric foundation to maintain professional stability while layering expressive, whimsical elements to showcase personality. 

The aesthetic draws from **Neo-Brutalism** and **Pop Art**, characterized by thick strokes, high-contrast hard shadows, and a vibrant secondary palette. The goal is to evoke a sense of creative confidence and approachability, ensuring the user feels invited to interact with every "tactile" element on the screen.

## Colors
The palette is anchored by a warm cream background (`#FFFDF5`) to prevent the high-contrast elements from feeling sterile. While the primary action color is a bold Violet, the system relies heavily on a "quad-accent" strategy (Pink, Yellow, Mint) to create the playground vibe. 

**Usage Guidelines:**
- **Primary Text:** Always use `#1E293B` for maximum legibility against the cream background.
- **Borders:** All structural borders must use the foreground color (`#1E293B`) at a 2px width.
- **Accents:** Use Violet for functional actions (buttons, links). Use Pink, Yellow, and Mint for decorative backgrounds, category tags, and SVG primitives to distribute visual energy evenly across the layout.

## Typography
This design system utilizes a **Major Third (1.25)** type scale to create dramatic hierarchy, essential for the "Wild Decoration" philosophy. 

**Outfit** is used for all headings and labels to reinforce the geometric theme. Its circular forms provide a friendly but structured feel. **Plus Jakarta Sans** handles body copy, offering high readability with a contemporary, soft touch that complements the geometric headlines. Large display type should use `ExtraBold` weight to anchor the page, while labels should use `SemiBold` or `Bold` with slight tracking for a "badge" aesthetic.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy on desktop (max-width 1200px) to provide the "Stable" foundation required by the brand. 

- **Grid:** 12-column system with 24px gutters.
- **Rhythm:** All spacing (padding, margins) must be increments of the 4px base unit. 
- **Sticker Placement:** While the content sits on the grid, decorative "primitives" (circles, squiggles) should be positioned using absolute coordinates, often breaking the grid boundaries or overlapping containers to enhance the "Wild Decoration" feel.
- **Breakpoints:** 
  - Mobile: < 640px (1 column, 20px margins)
  - Tablet: 641px - 1024px (Fluid 6/8 columns, 40px margins)
  - Desktop: > 1025px (Fixed 12 columns).

## Elevation & Depth
Depth is created through **Physicality**, not light simulation. This design system rejects blurs and gradients in favor of **Hard Shadows**.

- **Surface Tiers:** Background is the lowest level. Elements "rest" on the background with a 4px hard shadow.
- **Hard Shadows:** Use hex `#1E293B` at 100% opacity. The offset is always uniform (e.g., 4px right, 4px down).
- **Interactivity:** Shadow depth serves as the primary state indicator. Increasing shadow depth simulates the object lifting off the page (hover), while decreasing it simulates a physical press (active).
- **Outlines:** Every elevated surface must have a 2px solid border in the foreground color to define its shape against the cream or muted surfaces.

## Shapes
The shape language is diverse but disciplined. While the "roundedness" level is set to `2` (8px base) for standard containers, the system frequently employs extremes to create a playful contrast.

- **Base Radius:** 8px for standard cards and input fields.
- **Large Radius:** 16px or 24px for featured sections or "Sticker Cards."
- **Pill:** Reserved for "Candy Buttons," tags, and navigation links.
- **Geometric Primitives:** Decorative SVGs should include perfect circles, 45-degree rotated squares (diamonds), and equilateral triangles to reinforce the "Geometric" name.

## Components
- **Candy Buttons:** Pill-shaped, background in Primary (Violet) or Quaternary (Mint). They feature a 2px border and a 4px hard shadow. Text is bold Outfit. On hover, the shadow grows to 6px; on click, it shrinks to 2px with a slight translate transform.
- **Sticker Cards:** White (`#FFFFFF`) or Muted (`#F1F5F9`) backgrounds with a 2px border. Often include a "decorative header" (a colored strip or a dot-grid pattern). They must use the 4px hard shadow.
- **Input Fields:** 8px border radius, 2px border. On focus, the border color remains the same, but the hard shadow changes from `#1E293B` to the Primary Violet.
- **Chips/Tags:** Small pill shapes with colored backgrounds (Pink/Yellow/Mint) and 2px borders. No shadows, to keep them visually "flatter" than buttons.
- **Logo Badge:** A large 'L' (Outfit Bold) inside a 2px bordered square or circle with a Tertiary Yellow background and a 4px hard shadow.
- **Dot Grids:** Used as a background pattern for containers or as a floating "sticker" element behind cards to add texture without adding weight.