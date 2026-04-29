# icomat.co.uk Homepage Analysis

## Section Order (top → bottom)

1. **Navigation (sticky)** — fixed top bar; logo left, menu links center-right, CTA button far-right
2. **Hero** — full-viewport dark background with composite-material imagery; large display heading + supporting paragraph
3. **Key Benefits** — dark bg; benefit items (e.g. "Faster timelines", "Scale-as-you-go") with short descriptions
4. **End-to-End Production (horizontal carousel)** — section heading "End-to-end production"; numbered steps 01–07 in a horizontally scrollable card strip, each with an image + uppercase label
5. **Testimonials / Social Proof** — dark-to-teal gradient bg; left column: bold statement "Our customers have no margin for error."; right column: "Trusted by industry leaders" label + stacked testimonial cards (logo, quote, attribution)
6. **Video Section** — full-bleed dark bg with centered play button ("ENGINEER WITHOUT LIMITS (2:35)")
7. **Business Model** — dark bg; left: bold heading "We don't sell machines. We unlock a new way to build."; center: descriptive paragraphs; right: client benefit bullets (No CapEx, Fully integrated system, Scalable from day one)
8. **Comparison Table** — two-column layout: "OTHERS" (gray header) vs "THE ICOMAT WAY" (amber/gold header) with row items
9. **The Solution** — heading "The ICOMAT solution"; three image cards with captions ("Automated high-speed production", "From design to parts", "Tailored to your needs")
10. **Industries** — large background image with tab bar (DEFENSE, AERONAUTICS, SPACE, AUTOMOTIVE); active tab underlined
11. **Mission / Vision** — white bg section; large italic heading "Building the future humanity deserves." with supporting copy
12. **Technology Features** — white bg; large italic heading "Unlocking radically more efficient structures."; feature cards grid ("A new way to Build", "Steered composites", "Lighter structures")
13. **CTA Image Cards** — two side-by-side large image cards with overlaid labels ("MANIFESTO", "INDUSTRIES")
14. **Footer** — dark bg with diagonal line pattern; large wordmark top-right; nav links row; sub-links (MANIFESTO, CAREERS, WHITEPAPERS); bottom bar: tagline "Engineer Without Limits™", legal links, social icons (LinkedIn, X, YouTube), copyright

---

## Navigation

- **Layout**: horizontal bar, full width, sticky on scroll
- **Left**: logo / wordmark
- **Center-right**: SOLUTIONS · TECH · INDUSTRIES · THE COMPANY (dropdown)
- **Far-right**: CTA button "BUILD W/ ICOMAT" (rounded, dark fill)
- **Mobile**: hamburger menu (MENU label)
- **Contact overlay**: slide-in panel with contact info, address, social links, careers link

---

## Hero

- Full-viewport height (100vh)
- Dark (#0D0D0D) background with large background image (composite materials)
- Left-aligned large display heading, italic emphasis on key words
- Right-aligned supporting paragraph (~2 sentences)
- Scroll indicator at bottom

---

## Color Palette

| Role               | Hex       | Notes                                    |
|---------------------|-----------|------------------------------------------|
| Primary dark bg     | `#0D0D0D` | Near-black, used for hero & dark sections|
| Dark bg alt         | `#141414` | Slightly lighter dark sections           |
| White               | `#FFFFFF` | Primary text on dark, light section bg   |
| Light gray text     | `#999999` | Secondary/muted text                     |
| Mid gray text       | `#666666` | Tertiary text, labels                    |
| Dark gray text      | `#333333` | Text on light backgrounds                |
| Teal gradient       | `#0A3D5C` | Testimonials section bg gradient start   |
| Light teal          | `#2A8BA8` | Testimonials section bg gradient end     |
| Amber / Gold        | `#D4A843` | "THE ICOMAT WAY" table header accent     |
| Light section bg    | `#F5F5F5` | Mission, tech features sections          |
| Card bg (light)     | `#E8E8E8` | Feature card backgrounds                 |
| Card bg (dark)      | `#2A2A2A` | "A new way to Build" card                |

---

## Typography

| Element             | Family                          | Weight  | Size (approx) | Style   |
|---------------------|----------------------------------|---------|----------------|---------|
| Display headings    | Sans-serif (custom / Neue Haas) | 700     | 48–72px        | Normal + italic for emphasis words |
| Section headings    | Same sans-serif                 | 700     | 36–48px        | Normal  |
| Sub-headings        | Same sans-serif                 | 600     | 20–24px        | Normal  |
| Body text           | Same sans-serif                 | 400     | 16–18px        | Normal  |
| Nav links           | Same sans-serif                 | 500     | 14px           | Uppercase, letter-spacing 0.05em |
| Labels / captions   | Monospace / sans-serif          | 400     | 12–14px        | Uppercase, letter-spacing 0.1em  |
| CTA button          | Same sans-serif                 | 600     | 14px           | Normal  |

Primary font stack: `"Inter", "Helvetica Neue", Arial, sans-serif` (or similar geometric sans)

---

## Spacing & Breakpoints

- **Max content width**: ~1200px, centered
- **Section padding**: ~120px vertical (desktop), ~60px (mobile)
- **Grid gap**: 24–32px
- **Card border-radius**: 8–12px
- **Breakpoints** (estimated):
  - Desktop: ≥1024px
  - Tablet: 768–1023px
  - Mobile: <768px

---

## Notable Interactions

1. **Sticky navigation** — nav becomes fixed with slight bg opacity change on scroll
2. **Horizontal scroll carousel** — production steps section scrolls horizontally (numbered 01–07)
3. **Testimonial cards** — stacked/accordion cards that expand on click, each showing company logo + quote + attribution
4. **Video play button** — centered play icon that triggers embedded video
5. **Industry tabs** — clickable tab bar switching the background image per industry
6. **Smooth scroll** — section transitions use smooth scrolling
7. **Hover effects** — CTA buttons and nav links have subtle hover state changes
8. **Parallax-like** — some sections have subtle parallax on background images
9. **Contact overlay** — MENU / contact panel slides in from the side
