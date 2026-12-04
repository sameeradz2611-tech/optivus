# Optivus Next.js --- Website Design System

**Reference website:** https://optivus-nextjs.vercel.app/\
**Extraction basis:** Live homepage browser inspection, computed styles,
loaded font information, and observed component classes supplied during
the design-system audit.\
**Status:** Extracted reference specification. Values marked *observed*
came directly from the browser output. Values marked *inferred* are
practical interpretations and should be checked against additional pages
or viewport sizes before claiming pixel-perfect coverage.

------------------------------------------------------------------------

## 1. Design direction

Optivus uses a dark, modern AI/SaaS visual language:

-   Deep navy-black page background.
-   White headings and muted gray body copy.
-   Bright lime as the most prominent accent.
-   Additional green, blue, and yellow accents for supporting highlights
    and visual data.
-   Large, high-impact hero typography.
-   Rounded cards, pills, and controls.
-   Subtle borders, glow layers, and restrained transitions.
-   Generous vertical section spacing.

The system should feel clean, high-contrast, spacious, and contemporary
rather than heavily decorated.

## 2. Color system

### 2.1 Observed colors

The following values were returned by `getComputedStyle()` on visible
homepage elements.

  --------------------------------------------------------------------------------
  Token                      HEX               RGB               Observed / likely
                                                                 role
  -------------------------- ----------------- ----------------- -----------------
  `--color-body`             `#111721`         `17, 23, 33`      Main page
                                                                 background;
                                                                 observed on
                                                                 `body`

  `--color-dark`             `#1B212A`         `27, 33, 42`      Dark
                                                                 card/surface;
                                                                 observed on FAQ
                                                                 card

  `--color-deep-navy`        `#121821`         `18, 24, 33`      Dark text on
                                                                 light/lime
                                                                 controls;
                                                                 observed on
                                                                 buttons

  `--color-text`             `#AAAAAA`         `170, 170, 170`   Muted body text
                                                                 and navigation

  `--color-white`            `#FFFFFF`         `255, 255, 255`   Headings, light
                                                                 surfaces, button
                                                                 background

  `--color-primary`          `#BBF10A`         `187, 241, 10`    Lime accent;
                                                                 observed in text
                                                                 and backgrounds

  `--color-secondary`        `#70DB80`         `112, 219, 128`   Green accent

  `--color-tertiary`         `#2E85FA`         `46, 133, 250`    Blue accent

  `--color-quaternary`       `#FDE44B`         `253, 228, 75`    Yellow accent

  `--color-border-neutral`   `#3E3E3E`         `62, 62, 62`      Neutral border
                                                                 color
  --------------------------------------------------------------------------------

**Important:** The first four accents are confirmed as colors present in
rendered elements. Their exact semantic mapping to every section or
Tailwind token has not yet been verified. Use lime as the primary brand
accent because it is directly confirmed on the primary button.

### 2.2 Recommended semantic CSS tokens

These names are a practical implementation layer, not a claim that the
source uses these exact custom-property names.

``` css
:root {
  /* Backgrounds */
  --color-body: #111721;
  --color-surface: #1B212A;
  --color-surface-deep: #121821;
  --color-surface-light: #FFFFFF;

  /* Text */
  --color-heading: #FFFFFF;
  --color-body-text: #AAAAAA;
  --color-text-dark: #121821;

  /* Accents */
  --color-primary: #BBF10A;
  --color-secondary: #70DB80;
  --color-tertiary: #2E85FA;
  --color-quaternary: #FDE44B;

  /* Borders */
  --color-border: #3E3E3E;
  --color-border-light: rgba(255, 255, 255, 0.08);
  --color-border-subtle: rgba(255, 255, 255, 0.05);

  /* Overlays */
  --color-glow: rgba(255, 255, 255, 0.08);
}
```

### 2.3 Color usage guidance

-   Use `#111721` as the overall page background.
-   Use `#1B212A` for dark elevated surfaces such as FAQ cards.
-   Use `#FFFFFF` for prominent headings and light button surfaces.
-   Use `#AAAAAA` for paragraphs, secondary navigation, and supporting
    text.
-   Use `#BBF10A` for primary actions and selected highlights.
-   Use green, blue, and yellow as supporting accents, not as competing
    primary brand colors.
-   Use `#3E3E3E` for subtle visible borders where needed.
-   Avoid introducing unrelated warm metallic or highly saturated
    colors.

## 3. Typography

### 3.1 Font family

**Primary typeface: Rethink Sans**

The live page's computed styles for `body`, headings, paragraphs,
buttons, and links reported:

``` css
font-family: "Rethink Sans", sans-serif;
```

The page loaded the Google Fonts stylesheet:

``` text
https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@300;400;600;700&display=swap
```

The browser's `document.fonts` list also included Open Sans, Quill Sans
Display, and Plus Jakarta Sans. Their presence alone does not establish
that they are used for the main interface. Rethink Sans is the verified
computed font for the inspected elements.

### 3.2 Font import

``` css
@import url("https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@300;400;600;700&display=swap");
```

Or use this in the document head:

``` html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@300;400;600;700&display=swap"
/>
```

### 3.3 Observed typography values

  -----------------------------------------------------------------------
  Element /        Font size         Weight    Line height Letter spacing
  sample                                                   
  ----------- -------------- -------------- -------------- --------------
  Hero `h1`          `116px`          `500`        `116px`    `-2px` from
                                                               previously
                                                                inspected
                                                                    class

  `h2`           `47.7757px`          `700`    `59.7196px`   Not verified

  `h3`             `23.04px`          `700`         `36px`   Not verified

  Body                `16px`          `400`         `26px`   Not verified
  element                                                  

  First               `10px`          `400`      `16.25px`   Not verified
  selected                                                 
  paragraph                                                

  Button              `16px`          `600`    Inherited /   Not verified
                                                  computed 
                                                    `26px` 

  Link                `16px`          `400`         `26px`   Not verified
  -----------------------------------------------------------------------

The paragraph sample returned `10px`, while the body returned `16px`.
The paragraph query selected the first `<p>` in document order, which
may be a small label rather than representative body copy. Use
`16px / 26px` as the verified body baseline.

### 3.4 Additional observed font sizes

The page-wide scan found these rendered font sizes:

`10px`, `12px`, `14px`, `16px`, `18px`, `19.2px`, `20px`, `23.04px`,
`24px`, `25.6px`, `27.648px`, `28px`, `32px`, `33.1776px`, and
`47.7757px`, plus the `116px` hero heading.

These are observed values across the page, not a confirmed official type
scale. A practical mapping is:

  Suggested token             Size Typical use
  ------------------ ------------- ----------------------------
  `--text-xs`               `10px` Micro labels / metadata
  `--text-sm`               `14px` Compact supporting text
  `--text-base`             `16px` Body copy and controls
  `--text-lg`               `18px` Emphasized body copy
  `--text-xl`               `20px` Introductory copy
  `--heading-sm`         `23.04px` Small section/card heading
  `--heading-md`        `27.648px` Mid-level heading
  `--heading-lg`       `33.1776px` Large card/section heading
  `--heading-xl`       `47.7757px` H2
  `--heading-hero`         `116px` Desktop hero H1

### 3.5 Font weights

Observed weights across the page:

-   `400` --- regular body and navigation.
-   `500` --- hero H1.
-   `600` --- buttons and medium emphasis.
-   `700` --- H2/H3 and strong headings.
-   `800` --- limited use in stat numerals or emphasis.
-   `100` --- present in the rendered page scan; exact element/role not
    identified.

Recommended usage:

``` css
:root {
  --font-regular: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
  --font-extrabold: 800;
}
```

### 3.6 Typography implementation

``` css
html {
  font-family: "Rethink Sans", sans-serif;
}

body {
  font-family: "Rethink Sans", sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 26px;
  color: #AAAAAA;
  background: #111721;
}

h1 {
  color: #FFFFFF;
  font-size: 116px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -2px;
}

h2 {
  color: #FFFFFF;
  font-size: 47.7757px;
  font-weight: 700;
  line-height: 1.25;
}

h3 {
  color: #FFFFFF;
  font-size: 23.04px;
  font-weight: 700;
  line-height: 36px;
}
```

The desktop hero H1 value is directly observed. Do not apply `116px`
unchanged on mobile; responsive heading values need viewport-specific
verification.

## 4. Layout and spacing

### 4.1 Section spacing

The inspected `.section` element returned:

``` css
padding: 140px 0px 60px;
```

This means:

-   Top padding: `140px`
-   Horizontal padding: `0`
-   Bottom padding: `60px`

Treat this as the observed value for the inspected section class.
Different sections may override it.

### 4.2 Grid and containers

Previously inspected page markup used:

-   `.container`
-   `.row`
-   `.col-10`
-   `lg:col-8`
-   Tailwind-style gap utilities such as `gap-5` and `gap-6`

This indicates a responsive container/row/column layout. The precise
container max-widths, gutter sizes, and breakpoint values have not yet
been extracted.

### 4.3 Observed gap utilities

The source markup previously showed:

-   `gap-5` --- Tailwind spacing utility, normally `20px`.
-   `gap-6` --- Tailwind spacing utility, normally `24px`.
-   `gap-10` --- normally `40px`.
-   `gap-15` --- normally `60px` in the observed spacing convention.

Use these as implementation references, and verify computed gaps on the
exact target component when matching a page.

### 4.4 Spacing tokens

``` css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-15: 60px;

  --section-padding-top: 140px;
  --section-padding-bottom: 60px;
}
```

The base spacing values above are a practical scale aligned to the
observed utilities; not every token has been independently measured from
the original stylesheet.

## 5. Border radius system

### 5.1 Observed radius values

The browser scan found:

               Radius Frequency / interpretation
  ------------------- ----------------------------------
                `8px` Small rounded elements
               `12px` Compact controls and bars
               `14px` Buttons and some components
               `16px` FAQ card
               `24px` Large cards
               `32px` Larger cards
               `40px` Large image/card containers
                `50%` Circular elements
    Very large radius Fully rounded pill/glow elements

The scan also returned `0px` on many elements, which is normal for
unrounded structural elements.

### 5.2 Radius tokens

``` css
:root {
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-button: 14px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-2xl: 32px;
  --radius-3xl: 40px;
  --radius-full: 9999px;
}
```

## 6. Buttons

### 6.1 Observed button styles

The `.btn`, `.btn-primary`, and `.btn-secondary` selectors were
inspected directly.

  -----------------------------------------------------------------------------------------------
  Property          `.btn`                    `.btn-primary`            `.btn-secondary`
  ----------------- ------------------------- ------------------------- -------------------------
  Background        `#FFFFFF`                 `#BBF10A`                 `#FFFFFF`

  Text              `#121821`                 `#121821`                 `#121821`

  Font size         `16px`                    `16px`                    `16px`

  Font weight       `600`                     `600`                     `600`

  Padding           `12px 24px`               `12px 24px`               `12px 24px`

  Border radius     `14px`                    `14px`                    `14px`

  Border            `1px solid transparent`   `1px solid transparent`   `1px solid transparent`

  Shadow            None                      None                      None
  -----------------------------------------------------------------------------------------------

### 6.2 Button CSS

``` css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border: 1px solid transparent;
  border-radius: 14px;
  background: #FFFFFF;
  color: #121821;
  font-family: "Rethink Sans", sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 26px;
  cursor: pointer;
  transition:
    color 0.15s cubic-bezier(0.4, 0, 0.2, 1),
    background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1),
    border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.15s cubic-bezier(0.4, 0, 0.2, 1),
    opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-primary {
  background: #BBF10A;
  color: #121821;
}

.btn-secondary {
  background: #FFFFFF;
  color: #121821;
}
```

The exact primary button computed transition was
`opacity 1.2s, transform 1.2s`; the base and secondary button returned a
longer Tailwind-generated transition list at `0.15s`. The simplified CSS
above is a clean implementation reference, not a byte-for-byte
reproduction of every source rule. Check hover states separately before
implementing them.

## 7. Navbar

### 7.1 Observed navbar styles

The inspected `.navbar` returned:

-   Background: transparent.
-   Text color: `#AAAAAA`.
-   Font size: `16px`.
-   Font weight: `400`.
-   Padding: `0 12px`.
-   Margin: `0 15.5px`.
-   Border radius: `0`.
-   Shadow: none.
-   Transition: `all`.

### 7.2 Navbar structure

Previously inspected markup/class names included:

-   `.navbar`
-   `.nav-link`
-   `.nav-sub-link`
-   Dropdown / mega-menu
-   Dark dropdown surface
-   Rounded dropdown container
-   Light, low-opacity border

Recommended implementation tokens:

``` css
:root {
  --navbar-background: transparent;
  --navbar-text: #AAAAAA;
  --navbar-font-size: 16px;
  --navbar-font-weight: 400;
  --navbar-padding-x: 12px;
  --navbar-margin-x: 15.5px;
  --navbar-dropdown-bg: #1B212A;
  --navbar-dropdown-radius: 12px;
  --navbar-dropdown-border: rgba(255, 255, 255, 0.05);
}
```

The dropdown's exact dimensions, active link color, hover color, and
mobile menu behavior still need direct inspection.

## 8. Cards and surfaces

### 8.1 Observed surfaces

-   `#1B212A` was observed as the background of `.faq-item-fix`.
-   `.faq-item-fix` returned `padding: 24px`, `border-radius: 16px`, and
    no box shadow.
-   Other page scans detected white card backgrounds, but their exact
    component roles were not established from the aggregate scan alone.
-   Larger card radii of `24px`, `32px`, and `40px` were present across
    the page.

### 8.2 Card implementation starting point

``` css
.card-dark {
  background: #1B212A;
  color: #AAAAAA;
  border-radius: 24px;
}

.card-light {
  background: #FFFFFF;
  color: #121821;
  border-radius: 24px;
}
```

These are semantic starter classes based on observed surface colors and
radii. Confirm each card type against the relevant live section before
using them as exact component replicas.

## 9. FAQ accordion

### 9.1 Observed `.faq-item-fix`

  Property        Value
  --------------- -------------------------------------
  Background      `#1B212A`
  Text color      `#AAAAAA`
  Padding         `24px`
  Border radius   `16px`
  Box shadow      None
  Transition      `0.3s cubic-bezier(0.4, 0, 0.2, 1)`

### 9.2 Other FAQ class

The `.faq-item-v1` element returned transparent background, zero
padding, no shadow, and an opacity/transform transition. This appears to
be a different FAQ layout or animation wrapper.

The page markup also showed a plus (`+`) toggle treatment in one FAQ
style. The exact expanded state, icon dimensions, and content spacing
should be checked in the browser.

``` css
.faq-item-fix {
  padding: 24px;
  background: #1B212A;
  border-radius: 16px;
  color: #AAAAAA;
  transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: none;
}
```

## 10. Badges, labels, and pills

Previously inspected markup showed:

-   Skewed section badges using `-skew-x-12`.
-   Small rotation utilities such as `rotate-4` and `rotate-6`.
-   Accent backgrounds cycling through primary, secondary, and tertiary
    colors.
-   A small white corner notch made with `clip-path`.
-   Inner badge text counter-skewed to remain readable.
-   Rounded tag pills using `rounded-full`, `px-4`, `py-1`, white
    background, `text-sm`, and `font-medium`.

### Tag pill reference

``` css
.tag-pill {
  display: inline-flex;
  align-items: center;
  padding: 4px 16px;
  border-radius: 9999px;
  background: #FFFFFF;
  color: #121821;
  font-size: 14px;
  font-weight: 500;
}
```

### Badge guidance

Use the accent colors consistently. Keep badge labels short and maintain
readable text orientation despite the skewed outer shape.

## 11. Effects, gradients, and animation

Previously observed class names and effects included:

-   `.glow-layer`
-   Hero `banner.svg` background
-   `pulse-shadow`
-   `float-diagonal`
-   `bgzoom`
-   `animate-horizontal-expand`
-   Counter animation
-   AOS scroll animations such as `fade-up-sm` and `zoom-in-sm`
-   Swiper testimonial slider
-   Gradient fade at the bottom of image cards (`.bg-gradient`)

### 11.1 Glow layer

The inspected `.glow-layer` returned:

-   Background: white at approximately `8%` opacity.
-   Very large border radius (effectively fully rounded).
-   No shadow.
-   `transition: all`.

``` css
.glow-layer {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  transition: all;
}
```

The blur amount, dimensions, positioning, and blend mode were not
extracted. Do not assume a specific blur value.

### 11.2 Shadows

The page-wide scan found `box-shadow: none` on 597 elements and a
standard Tailwind-like shadow on three elements:

``` css
0 4px 6px -1px rgba(0, 0, 0, 0.1),
0 2px 4px -2px rgba(0, 0, 0, 0.1)
```

This suggests that shadows are restrained and not the primary way
components are separated. Borders and surface contrast are more
prominent.

### 11.3 Motion guidance

Use motion sparingly and preserve the site's subtle feel:

-   Short color and background transitions for controls.
-   Transform/opacity for hover and entrance effects.
-   Slow floating movement only for decorative hero elements.
-   Avoid adding large, unrelated animation effects.
-   Respect `prefers-reduced-motion`.

The exact keyframes and timing for each named animation have not yet
been recovered.

## 12. Responsive design

The inspected hero H1 was `116px` on the current desktop viewport.
Earlier markup inspection showed responsive utility classes, including a
mobile-specific smaller line-height and large-screen hero sizing.

Responsive behavior must not be inferred from the desktop computed
values alone.

### Responsive implementation recommendations

-   Reduce the hero heading substantially on tablet and mobile.
-   Preserve strong line breaks and balanced heading widths.
-   Reduce section top padding on smaller screens.
-   Stack multi-column cards vertically on mobile.
-   Keep buttons comfortably tappable.
-   Avoid horizontal overflow in mega menus, sliders, and stat cards.
-   Maintain the same color and radius language across breakpoints.

### Suggested starting media queries

These are implementation defaults, **not verified original Optivus
breakpoints**:

``` css
@media (max-width: 1024px) {
  h1 {
    font-size: clamp(64px, 10vw, 96px);
  }

  .section {
    padding-top: 100px;
    padding-bottom: 50px;
  }
}

@media (max-width: 767px) {
  h1 {
    font-size: clamp(44px, 12vw, 64px);
    line-height: 1.05;
    letter-spacing: -1px;
  }

  h2 {
    font-size: clamp(32px, 8vw, 42px);
    line-height: 1.2;
  }

  h3 {
    font-size: 22px;
    line-height: 1.35;
  }

  .section {
    padding-top: 72px;
    padding-bottom: 40px;
  }

  .btn {
    padding: 12px 20px;
  }
}
```

Replace these suggested breakpoints and values with measured values when
inspecting the site at tablet and mobile widths.

## 13. Homepage structure and visual patterns

The homepage structure previously identified during the review was:

1.  Navbar with mega-menu and template CTA.
2.  Hero section with Product Hunt badge, headline, supporting copy, CTA
    buttons, and floating statistic/analytics cards.
3.  Logo strip.
4.  Case-study split section with a prominent statistic.
5.  Four-column industry cards with icons.
6.  Service cards with tag pills.
7.  Four-step numbered process.
8.  Testimonial slider.
9.  Blog cards.
10. FAQ accordion.
11. CTA section with three statistics.
12. Four-column footer.

Additional observed visual patterns:

-   Highlighted phrases or figures inside headings using accent
    treatment.
-   Large statistic numerals.
-   Rounded image cards with bottom gradient fades.
-   Section labels/badges with skew and slight rotation.
-   Decorative glow layers around hero content.
-   Dark surfaces separated from the page background by subtle contrast
    and borders.

This is a homepage structure reference, not a full specification of all
16 template pages.

## 14. Tailwind configuration reference

The source was identified as a Next.js + Tailwind project in the
previous review. The exact original Tailwind config was not retrieved.
The following is a portable Tailwind-style theme extension using the
observed values.

``` js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        body: "#111721",
        dark: "#1B212A",
        "deep-navy": "#121821",
        text: "#AAAAAA",
        "text-light": "#FFFFFF",
        primary: "#BBF10A",
        secondary: "#70DB80",
        tertiary: "#2E85FA",
        quaternary: "#FDE44B",
        border: "#3E3E3E",
      },
      fontFamily: {
        sans: ['"Rethink Sans"', "sans-serif"],
      },
      borderRadius: {
        button: "14px",
        card: "24px",
        "card-lg": "32px",
        "card-xl": "40px",
      },
      spacing: {
        15: "60px",
      },
      boxShadow: {
        subtle: "0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)",
      },
    },
  },
  plugins: [],
};
```

**Tailwind version note:** This is a Tailwind v3-style configuration. If
the project uses Tailwind v4, translate these tokens into the
appropriate CSS `@theme` declarations rather than copying this config
unchanged.

## 15. Consolidated CSS starter

This section combines the highest-confidence extracted values into one
starter stylesheet.

``` css
@import url("https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@300;400;600;700&display=swap");

:root {
  color-scheme: dark;

  --color-body: #111721;
  --color-surface: #1B212A;
  --color-deep-navy: #121821;
  --color-white: #FFFFFF;
  --color-text: #AAAAAA;

  --color-primary: #BBF10A;
  --color-secondary: #70DB80;
  --color-tertiary: #2E85FA;
  --color-quaternary: #FDE44B;

  --color-border: #3E3E3E;
  --color-border-subtle: rgba(255, 255, 255, 0.08);

  --font-primary: "Rethink Sans", sans-serif;

  --font-regular: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-button: 14px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-2xl: 32px;
  --radius-3xl: 40px;
  --radius-full: 9999px;

  --section-padding-top: 140px;
  --section-padding-bottom: 60px;

  --button-padding: 12px 24px;
  --button-font-size: 16px;
  --button-font-weight: 600;

  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
}

* {
  box-sizing: border-box;
}

html {
  font-family: var(--font-primary);
  background: var(--color-body);
}

body {
  margin: 0;
  background: var(--color-body);
  color: var(--color-text);
  font-family: var(--font-primary);
  font-size: 16px;
  font-weight: var(--font-regular);
  line-height: 26px;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  color: var(--color-white);
  font-family: var(--font-primary);
}

h1 {
  font-size: 116px;
  font-weight: var(--font-medium);
  line-height: 1;
  letter-spacing: -2px;
}

h2 {
  font-size: 47.7757px;
  font-weight: var(--font-bold);
  line-height: 1.25;
}

h3 {
  font-size: 23.04px;
  font-weight: var(--font-bold);
  line-height: 36px;
}

a {
  color: inherit;
  text-decoration: none;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--button-padding);
  border: 1px solid transparent;
  border-radius: var(--radius-button);
  background: var(--color-white);
  color: var(--color-deep-navy);
  font: var(--button-font-weight) var(--button-font-size)/26px var(--font-primary);
  cursor: pointer;
  transition: var(--transition-fast);
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-deep-navy);
}

.btn-secondary {
  background: var(--color-white);
  color: var(--color-deep-navy);
}

.navbar {
  padding: 0 12px;
  color: var(--color-text);
  font-size: 16px;
  font-weight: 400;
}

.section {
  padding: var(--section-padding-top) 0 var(--section-padding-bottom);
}

.faq-item-fix {
  padding: 24px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: none;
  transition: 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.glow-layer {
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.08);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 16. Verification checklist

Use this checklist before calling a recreation pixel-accurate:

-   [x] Main page background sampled.
-   [x] Main body text color sampled.
-   [x] Heading color sampled.
-   [x] Lime primary accent sampled.
-   [x] Supporting green, blue, and yellow accents sampled.
-   [x] Rethink Sans confirmed on inspected interface elements.
-   [x] Desktop hero H1 computed style captured.
-   [x] H2 and H3 computed styles captured.
-   [x] Default, primary, and secondary button styles captured.
-   [x] Navbar computed style captured.
-   [x] Section padding captured.
-   [x] FAQ card style captured.
-   [x] Common border radii identified.
-   [x] Glow layer opacity identified.
-   [ ] Exact source `:root` / `@theme` token definitions retrieved.
-   [ ] All card variants inspected individually.
-   [ ] Button hover, focus, active, and disabled states inspected.
-   [ ] Navbar dropdown and mobile navigation inspected.
-   [ ] Tablet and mobile typography measured.
-   [ ] Exact responsive breakpoints and container widths measured.
-   [ ] Gradient definitions and glow blur/position measured.
-   [ ] Animation keyframes and timings inspected.
-   [ ] Inner pages compared against the homepage.

## 17. Accuracy notes

This document is a reliable working design specification based on the
supplied live-browser measurements. It is not a full extraction of the
original source CSS.

In particular:

1.  The aggregate color scan counts rendered elements; frequency does
    not prove a color's intended semantic role.
2.  The `document.fonts` list includes fonts that may be loaded but not
    used by the main interface. Computed styles confirm Rethink Sans on
    the inspected elements.
3.  The page-wide scan samples only the currently loaded page and
    viewport. Lazy-loaded, hidden, hover, expanded, and below-the-fold
    states may not all be represented.
4.  Responsive breakpoints and mobile sizes are not confirmed by the
    desktop measurements.
5.  The Tailwind configuration and consolidated CSS are implementation
    references created from observed values, not copies of the original
    theme configuration.
6.  The exact source CSS files and their full token definitions have not
    yet been retrieved.

**Use the observed values as the source of truth, and keep inferred
implementation choices easy to adjust.**
