---
name: Scholarly Integrity
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#48454e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#79757f'
  outline-variant: '#c9c4d0'
  surface-tint: '#605889'
  primary: '#130939'
  on-primary: '#ffffff'
  primary-container: '#28204e'
  on-primary-container: '#9187bc'
  inverse-primary: '#cabff8'
  secondary: '#614db7'
  on-secondary: '#ffffff'
  secondary-container: '#a28efd'
  on-secondary-container: '#371d8b'
  tertiary: '#00170b'
  on-tertiary: '#ffffff'
  tertiary-container: '#002e1b'
  on-tertiary-container: '#36a071'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e6deff'
  primary-fixed-dim: '#cabff8'
  on-primary-fixed: '#1c1442'
  on-primary-fixed-variant: '#484070'
  secondary-fixed: '#e6deff'
  secondary-fixed-dim: '#cabeff'
  on-secondary-fixed: '#1d0061'
  on-secondary-fixed-variant: '#49339e'
  tertiary-fixed: '#90f7c1'
  tertiary-fixed-dim: '#74daa6'
  on-tertiary-fixed: '#002112'
  on-tertiary-fixed-variant: '#005234'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  charcoal: '#374151'
  integrity-blue: '#E0E7FF'
  academic-white: '#FFFFFF'
  success-sage: '#66CC99'
  warning-ochre: '#FFB86C'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  editor-text:
    fontFamily: Source Serif 4
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 28px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  baseline: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  sidebar-width: 320px
  max-content-width: 1280px
---

## Brand & Style

This design system is built on the principles of academic rigor and ethical transparency. The brand personality is professional, trustworthy, and scholarly, moving away from typical "tech-first" aesthetics toward an editorial and refined sensibility. 

The design style is **Minimalist** with a focus on high-contrast clarity. It avoids "robotic" tropes like neon glows or heavy shadows, instead using subtle borders and structured whitespace to create a focused environment for intensive reading and analysis. The goal is to evoke the feeling of a high-end digital publishing house or a prestigious academic journal—where the user's content is the primary focus, supported by clean, authoritative data sidebars.

## Colors

The palette is anchored by **Deep Navy** (`#28204E`) and **Charcoal**, which establish a foundation of authority and trust. These are contrasted against **Academic White**, ensuring the interface remains crisp and legible for long-form reading.

- **Primary & Secondary:** Use the Deep Navy for primary headers and navigation. The secondary purple-blue is reserved for active states and subtle branding.
- **Accents:** "Integrity Blue" is used for light background fills to highlight analysis zones without creating visual fatigue.
- **Status States:** To maintain a "non-alarmist" tone, we avoid bright reds. Success is signaled with a **Soft Sage Green**, while risks or warnings are represented by a **Sophisticated Ochre**. This ensures the feedback feels helpful and corrective rather than punitive.

## Typography

This design system utilizes a dual-font strategy to differentiate the UI from the user's content.

- **Interface (Plus Jakarta Sans):** A contemporary sans-serif chosen for its clarity in data-dense sidebars and navigation menus. Use tighter letter spacing for headlines to maintain a modern, professional look.
- **Content (Source Serif 4):** This serif font is applied exclusively to the editor and content areas. It mimics the aesthetic of scholarly papers and traditional publishing, providing a warm, legible experience for intensive editing.
- **Labels:** Use `label-caps` for metadata, sidebar headers, and small data points to provide structural hierarchy without needing heavy color blocks.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. The main editor window is centered with a maximum width to ensure optimal line lengths for reading (approximately 70-80 characters), while analysis sidebars are fixed to the right.

- **Grid:** A 12-column grid is used for dashboard views. In the main editor view, the layout splits into a primary content area (8 columns) and an analytical sidebar (4 columns).
- **Rhythm:** A 4px baseline grid ensures vertical alignment. Use generous padding (32px+) between the editor and the sidebar to prevent visual clutter.
- **Mobile:** Sidebars reflow to bottom sheets or full-screen overlays to prioritize the text-entry area.

## Elevation & Depth

To maintain a clean, academic feel, this design system eschews heavy shadows in favor of **Tonal Layers** and **Subtle Outlines**.

- **Surface Tiers:** The primary background uses `academic-white`. Sidebars and secondary panels use a very light neutral gray or "Integrity Blue" to create depth without physical projection.
- **Borders:** Use 1px solid borders in a low-contrast gray (`#E5E7EB`) to define containers. This reinforces the "editorial" look of a structured document.
- **Focus States:** High-contrast outlines in the primary navy color indicate active text areas. This provides clear feedback for users during intensive focus work.

## Shapes

The shape language is **Soft** but disciplined. 

- **Corners:** A standard radius of 4px (`0.25rem`) is applied to buttons, input fields, and cards. This creates a professional, modern feel that isn't as aggressive as sharp corners but avoids the "playfulness" of highly rounded or pill-shaped designs.
- **Interactive Elements:** Maintain consistent corner radii across all components to ensure the UI feels like a single, cohesive tool.

## Components

- **Buttons:** Primary buttons use the Deep Navy background with White text. Secondary buttons use a subtle border. Avoid gradients; use flat colors to maintain the "scholarly" aesthetic.
- **The Editor:** A large, distraction-free text area using the `editor-text` serif typography. It should feature a "minimalist" toolbar that only appears on hover or selection.
- **Analysis Sidebars:** Data-rich panels using `label-caps` for headers. Use small "Integrity Blue" tags for categories and the Success/Warning palette for risk scores.
- **Progress Indicators:** Use thin, linear loaders at the top of the sidebar or editor to indicate background scans. Avoid bulky spinners.
- **Split-View:** When comparing documents, use a vertical split with synced scrolling. The "Difference" markers should use the Soft Sage and Ochre highlights as subtle background washes behind text.
- **Input Fields:** Use minimal styling—a bottom border or a very light 4-sided border—to keep the interface feeling like a clean sheet of paper.