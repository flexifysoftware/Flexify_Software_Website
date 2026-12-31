---
name: "Flexify Software — Enterprise 3D Engineering"
description: "A dark-mode, futuristic enterprise software engineering design system built on deep midnight navy surfaces, electric blue and violet accents, soft cyan highlights, and crisp geometric typography."
---

## Overview

Flexify Software's visual identity communicates senior engineering rigor, architectural clarity, and forward-looking AI capability. Designed for technical founders, CTOs, and enterprise decision-makers, the interface pairs deep midnight-navy surfaces (`#07111F` and `#0B1728`) with elevated card surfaces (`#102443` and `#142C4C`), restrained primary/electric blue (`#145BDB` / `#168BFF`), and cyan (`#19C6E8`) accents.

The aesthetic blends **Modern Minimalism** with **Selective Glassmorphism**, **Thin Illuminated Borders**, and **Interactive 3D Depth**. Generous negative space, subtle radial lighting, and interactive WebGL spatial structures establish authority without visual clutter or excessive neon.

## Colors

Deep midnight navy (`#07111F`) and secondary navy (`#0B1728`) anchor the dark-mode canvas, while stepped card (`#102443`) and elevated (`#142C4C`) surfaces separate content tiers comfortably for extended viewing.

- **Primary (`#168BFF` / Container `#145BDB`):** Electric blue and primary blue drive primary actions, active navigation states, and key interactive focal points.
- **Secondary (`#8FA8FF` / Container `#243B73`):** Cool periwinkle-blue supports secondary accents and layered depth gradients.
- **Tertiary (`#19C6E8` / Container `#0B4A62`):** Cyan highlights technical telemetry, active 3D nodes, and interactive status indicators.
- **Surfaces (`#07111F` → `#142C4C`):** Stepped navy tonal tiers separate sections and cards with thin `rgba(120,160,220,0.18)`-calibrated borders (`#223B5C`).

```yaml
colors:
  primary: "#168BFF"
  on-primary: "#04132B"
  primary-container: "#145BDB"
  on-primary-container: "#F5F8FF"
  secondary: "#8FA8FF"
  on-secondary: "#08142E"
  secondary-container: "#243B73"
  on-secondary-container: "#E2EAFF"
  tertiary: "#19C6E8"
  on-tertiary: "#041A24"
  tertiary-container: "#0B4A62"
  on-tertiary-container: "#D8F7FF"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  background: "#07111F"
  on-background: "#F5F8FF"
  surface: "#07111F"
  surface-dim: "#07111F"
  surface-bright: "#1A365D"
  surface-container-lowest: "#050D18"
  surface-container-low: "#0B1728"
  surface-container: "#102443"
  surface-container-high: "#142C4C"
  surface-container-highest: "#1A365D"
  on-surface: "#F5F8FF"
  surface-variant: "#223B5C"
  on-surface-variant: "#A9B8CC"
  outline: "#6E84A3"
  outline-variant: "#223B5C"
  inverse-surface: "#F5F8FF"
  inverse-on-surface: "#0B1728"
  inverse-primary: "#145BDB"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

A three-role geometric and technical type system pairs **Space Grotesk** for authoritative, tight-tracked display and section headings with **Geist** for high-legibility body copy and **Geist Mono** for process indices, technical tags, and tabular metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Space Grotesk"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -1.0px
  display-md-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.75px
```

## Layout & Spacing

A **12-column Fixed-Max-Width Grid** (`max-w-7xl` / `1280px` container) anchors desktop viewports, collapsing cleanly to a **Fluid Single-Column Grid** with `20px`–`24px` page margins on mobile (`390px`). A strict `8px` base rhythm governs all section padding and component gaps, separating internal card padding (`24px`–`32px`) from inter-section breathing room (`96px`–`128px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **Tonal Surface Layering** (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`), paired with **1px Low-Contrast Structural Borders** (`outline-variant` at subtle opacity) and **Restrained Glassmorphism** (`backdrop-blur-md` on sticky navigation and floating 3D HUD overlays). Heavy drop shadows and excessive neon outer glows are avoided in favor of crisp border illumination on hover.

## Shapes

Architectural precision calls for controlled, modern corner radii: `12px` (`md`) for interactive cards and service panels, `16px` (`lg`) for featured portfolio showcases, `8px` (`DEFAULT`) for inputs and buttons, and `9999px` (`full`) reserved for compact status pills and technology filter chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is engineered to feel crisp, responsive, and respectful of `prefers-reduced-motion`. Micro-interactions (button hovers, nav underlines, border highlights) resolve within `150ms`–`200ms`, while section reveals and modal transitions decelerate smoothly over `300ms`–`450ms`. Only `transform` and `opacity` are animated to preserve 60fps performance alongside the WebGL 3D canvas.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-hover:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Authoritative, direct, and engineering-led. Avoid hollow marketing buzzwords ("revolutionize", "seamlessly", "synergy"); speak in concrete architectural outcomes, systems, and capabilities.
- **Capitalisation:** Title Case for major section headlines and navigation links; Sentence case for descriptions, capabilities, and form labels.
- **Action Labels:** Verb-first, outcome-oriented CTAs (`Explore Our Capabilities`, `Let's Build Together`, `Send Project Inquiry`, `Learn More`, `View Project`).
- **Truthfulness:** Only verified company metrics, client quotes, and contact details from Flexify Software are presented. Demonstration portfolio items are clearly labeled as illustrative capability showcases.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
