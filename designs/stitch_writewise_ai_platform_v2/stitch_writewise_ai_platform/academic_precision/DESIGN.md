---
name: Academic Precision
colors:
  surface: '#fbf8ff'
  surface-dim: '#dad9e2'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2fc'
  surface-container: '#efedf6'
  surface-container-high: '#e9e7f0'
  surface-container-highest: '#e3e1ea'
  on-surface: '#1a1b21'
  on-surface-variant: '#454652'
  inverse-surface: '#2f3037'
  inverse-on-surface: '#f1eff9'
  outline: '#757684'
  outline-variant: '#c5c5d4'
  surface-tint: '#4156b9'
  primary: '#0f2a90'
  on-primary: '#ffffff'
  primary-container: '#2e44a7'
  on-primary-container: '#afbbff'
  inverse-primary: '#b9c3ff'
  secondary: '#006e2c'
  on-secondary: '#ffffff'
  secondary-container: '#86f898'
  on-secondary-container: '#00722f'
  tertiary: '#5f2500'
  on-tertiary: '#ffffff'
  tertiary-container: '#833600'
  on-tertiary-container: '#ffab7f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dee1ff'
  primary-fixed-dim: '#b9c3ff'
  on-primary-fixed: '#001258'
  on-primary-fixed-variant: '#263da0'
  secondary-fixed: '#89fa9b'
  secondary-fixed-dim: '#6ddd81'
  on-secondary-fixed: '#002108'
  on-secondary-fixed-variant: '#005320'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#ffb691'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#793100'
  background: '#fbf8ff'
  on-background: '#1a1b21'
  surface-variant: '#e3e1ea'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  container-max: 1440px
  sidebar-width: 280px
  panel-width: 360px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

The design system is built for an audience that values academic integrity and professional growth. The personality is "The Empathetic Expert"—authoritative and precise, yet encouraging and accessible. It avoids the coldness of traditional enterprise software, opting instead for a clean, modern aesthetic that feels like a premium workspace.

The style leverages **Modern Minimalism** with a focus on **Tonal Layering**. By using a sophisticated off-white base and soft, layered surfaces, the UI directs focus toward the user's content. Visual clarity is prioritized over decorative elements to reduce cognitive load during the writing and reviewing process.

## Colors

The palette is anchored by a deep Indigo primary color to establish trust and professional authority. A "Growth Green" serves as the secondary color, used strategically to highlight improvements and successful analyses. 

- **Primary (Indigo):** Used for main actions, active navigation states, and brand-defining moments.
- **Secondary (Green):** Reserved for "Improved" states, positive scores, and success feedback.
- **Functional (Amber/Red):** Utilized strictly for risk assessment and system warnings.
- **Neutrals:** A range of cool grays provides structure. The background uses a very light gray (`#F9FAFB`) to reduce glare compared to pure white, making long reading sessions more comfortable.

## Typography

This design system utilizes **Inter** for its exceptional legibility and neutral, systematic feel. The type hierarchy is strictly defined to help users distinguish between UI controls and their own written content.

- **Headlines:** Use tighter letter-spacing and heavier weights to provide a strong anchor for page sections.
- **Body Text:** Optimized for long-form reading with a generous line height (1.5x).
- **Labels:** Used for metadata, badges, and small UI hints. Captions and labels often use a medium weight to maintain legibility at small sizes.

## Layout & Spacing

The layout philosophy follows a **Modular Grid System** with a focus on high-focus work environments.

- **Editor Layout:** Uses a three-pane approach: 
    1. A collapsible global sidebar (Navigation).
    2. A centered, clean writing canvas (Main content).
    3. A contextual right-hand panel (AI analysis and Score-based cards).
- **Reports:** Utilize a 12-column fluid grid for data-heavy dashboard views.
- **Spacing Rhythm:** Based on an 8px scale. Padding and margins should be consistent (e.g., 16px, 24px, 32px) to maintain a professional, organized structure.

## Elevation & Depth

Depth is used sparingly to maintain the clean, academic feel. This design system avoids heavy drop shadows, opting instead for **Soft Tonal Elevation**.

- **Level 0 (Background):** `#F9FAFB` - The base canvas.
- **Level 1 (Cards/Sidebar):** White surface with a 1px border (`#E5E7EB`) and a very soft, diffused shadow (4px blur, 2% opacity).
- **Level 2 (Modals/Toasts):** White surface with a more pronounced shadow (12px blur, 8% opacity) to signify interaction priority.
- **Interactive States:** On hover, cards may shift from Level 1 to a slightly more defined shadow or a subtle border color change to the primary indigo.

## Shapes

The shape language is "Soft Professional." Standard UI elements like buttons and inputs use a **0.5rem (8px)** corner radius. Larger containers like cards and panels use **1rem (16px)** to create a more welcoming, modern silhouette. This balance ensures the UI feels contemporary without appearing overly "bubbly" or informal.

## Components

### Buttons
- **Primary:** Solid Indigo with white text. High emphasis.
- **Secondary:** Solid Soft Green with white text. Used for "Approve" or "Apply Improvement" actions.
- **Outline:** 1px gray border with Indigo text. Used for secondary actions like "Save Draft."
- **Ghost:** No background or border. Used for tertiary actions and navigation.

### Inputs & Textareas
- Background is pure white with a light gray border. On focus, the border transitions to Indigo with a subtle 2px outer glow.
- Labels sit above the input in `label-md` style.

### Cards & Score Gauges
- **Score Cards:** Utilize a circular progress indicator. High scores use Secondary Green; low scores use Danger Red.
- **Interactive Cards:** Analysis cards in the sidebar should have a colored left-border accent corresponding to the risk level (Amber for warnings, Red for high risk).

### Badges
- Small, rounded pills with low-saturation backgrounds and high-saturation text.
- *Draft:* Gray. *Analysed:* Indigo. *Improved:* Green. *High Risk:* Red.

### Feedback Elements
- **Alerts:** Inline banners with light-tinted backgrounds (e.g., light red for danger).
- **Toasts:** Floating notifications in the bottom-right corner, utilizing Level 2 elevation.
- **Empty States:** Centered illustrations in a monochromatic gray palette with a clear Primary action button.