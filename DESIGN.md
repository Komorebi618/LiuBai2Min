---
name: Zenith Void
colors:
  surface: '#141317'
  surface-dim: '#141317'
  surface-bright: '#3a383d'
  surface-container-lowest: '#0f0e11'
  surface-container-low: '#1c1b1f'
  surface-container: '#211f23'
  surface-container-high: '#2b292d'
  surface-container-highest: '#363438'
  on-surface: '#e6e1e7'
  on-surface-variant: '#cac4d0'
  inverse-surface: '#e6e1e7'
  inverse-on-surface: '#323034'
  outline: '#948f9a'
  outline-variant: '#49454f'
  surface-tint: '#cfbcff'
  primary: '#e8ddff'
  on-primary: '#36265e'
  primary-container: '#cfbcff'
  on-primary-container: '#594983'
  inverse-primary: '#655590'
  secondary: '#cdc0e9'
  on-secondary: '#342b4c'
  secondary-container: '#4b4163'
  on-secondary-container: '#bbafd7'
  tertiary: '#ffdf8f'
  on-tertiary: '#3e2e00'
  tertiary-container: '#e6c264'
  on-tertiary-container: '#664f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#210f48'
  on-primary-fixed-variant: '#4d3d76'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4163'
  tertiary-fixed: '#ffdf92'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#141317'
  on-background: '#e6e1e7'
  surface-variant: '#363438'
typography:
  h1-display:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '300'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2-elegant:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: '1.7'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  gutter: 16px
  safe-margin: 24px
  section-gap: 48px
---

## Brand & Style
Zenith Void is a "digital wellness" design system designed to reduce cognitive load and encourage mindful disconnection. The aesthetic is rooted in **Glassmorphism** and **Minimalism**, utilizing deep, atmospheric backgrounds and ethereal glowing elements to create a sense of calm and introspection. 

The brand personality is empathetic, quiet, and premium. It avoids the aggressive, attention-grabbing tactics of modern social media, instead opting for a "breathing" UI that feels alive yet unobtrusive. Visual interest is generated through subtle light play, backdrop blurs, and expansive whitespace, rather than heavy borders or solid fills.

## Colors
The palette is centered on a "Midnight Lavender" theme. The base is a deep, near-black neutral (`#141218`) that allows translucent layers to pop. 

- **Primary & Secondary:** Soft, desaturated lavenders and violets. These are used sparingly for icons and key status indicators to maintain a low-energy visual profile.
- **Surface Strategy:** Instead of solid grays, surfaces use semi-transparent white overlays (3% to 5% opacity) with heavy backdrop blurs. This creates a "frosted glass" effect that feels light and airy despite the dark mode.
- **Accents:** A muted gold (Tertiary) is reserved for subtle highlights, while a deep red (Error) is used for high-friction status alerts like "Mental Overload."

## Typography
The system uses **Inter** exclusively to maintain a utilitarian, Swiss-inspired clarity that contrasts with the ethereal visual style.

- **Display Text:** Large headings use a light weight (300) and tight letter spacing to appear sophisticated and editorial.
- **Labels:** Small labels use all-caps with wide letter spacing (10%) to create a distinct architectural feel, often at lower opacities.
- **Body Text:** Generous line heights (1.6x - 1.7x) are used to ensure readability and "breathing room" within the UI.

## Layout & Spacing
The layout follows a **Fixed Canvas** model optimized for focus-task mobile screens. It relies on a vertical "Stack" philosophy:

- **Vertical Rhythm:** Large section gaps (48px) are used to separate major content areas, creating a slow, deliberate scrolling or viewing experience.
- **Safe Zones:** A 24px safe margin ensures content does not feel cramped against the screen edges.
- **Grid:** A simple 2-column grid is used for metrics and cards, with 16px (gutter) spacing to maintain structural integrity within the glass containers.

## Elevation & Depth
Elevation is expressed through **transparency and light**, not traditional drop shadows.

- **Glassmorphism:** All containers use `backdrop-blur` (16px to 24px) combined with a very thin (1px) white border at low opacity (8-10%). This creates a "physical" glass pane effect.
- **Breathing Glows:** Instead of shadows, use large, extremely diffused radial gradients (`blur-2xl`) behind primary elements to simulate a soft light source.
- **Shadows:** Where shadows are used, they are "Inner Shadows" or extremely low-opacity white glows (e.g., `rgba(255,255,255,0.05)`) to suggest volume without adding visual weight.

## Shapes
The system uses a **Hyper-Rounded** shape language to evoke softness and safety.

- **Primary Containers:** Metrics and small cards use a 1rem (16px) radius.
- **Interactive Elements:** Buttons and large decorative containers (like the central halo) use a full pill-shape or "Maximum Roundedness" (2rem+) to feel approachable and tactile.
- **Icons:** Icons should be "Light" weight and "Rounded" style to match the typography and shape language.

## Components
- **Glass Cards:** Background `rgba(255,255,255,0.03)`, border `1px rgba(255,255,255,0.08)`, backdrop-blur `16px`. Used for metrics and secondary info.
- **Action Buttons:** Large, pill-shaped, using `backdrop-blur-xl` and a slightly higher surface opacity (5%) to distinguish from static cards. High-transition duration (300ms) for hover/active states.
- **Environmental Bars:** Top and bottom bars should be fully transparent or use a 20% black tint with high backdrop blur to let background colors bleed through.
- **Halo Indicators:** Central focus elements featuring a double-layer glass circle (inset shadow + backdrop blur) and a primary-colored glow behind it.
- **Metric Grids:** 2x2 layouts with uniform padding (16px) and left-aligned text for rapid but calm data scanning.