---
name: Saúl Sosa Salazar — SDET-OS Portfolio
description: Interactive macOS-inspired desktop portfolio demonstrating QA Automation, Playwright CI/CD, and engineering craft.
colors:
  canvas-dark: "#0e1014"
  canvas-light: "#b7beb1"
  ink-primary-dark: "#f2f4f8"
  ink-secondary-dark: "#b7bfcd"
  ink-muted-dark: "#98a2b3"
  ink-primary-light: "#18202b"
  ink-secondary-light: "#3f4d61"
  ink-muted-light: "#4f5c6e"
  accent-dark: "#6ea8fe"
  accent-ink-dark: "#0b111c"
  accent-light: "#316291"
  accent-ink-light: "#ffffff"
  status-online-dark: "#6ea8fe"
  status-online-light: "#16a34a"
  terminal-bg-dark: "#111318"
  terminal-bg-light: "#f4f6f9"
  media-frame-dark: "#11141c"
  media-frame-light: "#e9edf3"
  sticky-muted-dark: "#a8b2c4"
  sticky-muted-light: "#56606e"
  traffic-close: "#ff5f57"
  traffic-minimize: "#febc2e"
  traffic-maximize: "#28c840"
  arcade-bg: "#050507"
  arcade-surface: "#080814"
  arcade-ink: "#f4f4f0"
  arcade-neon-green: "#39ff14"
  arcade-neon-yellow: "#f8d820"
  arcade-neon-red: "#ff3355"
  arcade-neon-cyan: "#00e5ff"
typography:
  display:
    fontFamily: "'Newsreader', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(64px, 8.5vw, 124px)"
    fontWeight: 500
    lineHeight: 0.96
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "'Newsreader', Georgia, 'Times New Roman', serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.01em"
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0em"
rounded:
  xxs: "5px"
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "18px"
  dock: "20px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.accent-ink-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  button-secondary:
    backgroundColor: "{colors.canvas-dark}"
    textColor: "{colors.ink-primary-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  window-shell:
    backgroundColor: "{colors.canvas-dark}"
    textColor: "{colors.ink-primary-dark}"
    rounded: "{rounded.lg}"
  dock-item:
    backgroundColor: "{colors.canvas-dark}"
    textColor: "{colors.ink-primary-dark}"
    rounded: "{rounded.md}"
    size: "42px"
  sticky-note:
    backgroundColor: "{colors.canvas-dark}"
    textColor: "{colors.ink-primary-dark}"
    rounded: "{rounded.lg}"
    padding: "10px 13px"
    width: "228px"
---

# Design System: Saúl Sosa Salazar — SDET-OS Portfolio

## Overview
**Creative North Star: "The Editorial Workstation"**

This portfolio merges the tactile clarity of a macOS glass workstation with the calm editorial authority of a technical dossier. Every surface—floating windows, draggable desktop artifacts, a live terminal, and an auto-hiding Dock—exists to prove real QA Automation and SDET engineering rather than decorate a static landing page.

The visual system rejects neon cyberpunk clichés, generic SaaS card-grid templates, and fabricated telemetry charts. Instead, frosted glass chrome recedes behind real evidence: downloadable ATS and Modern resumes in Spanish and English, verifiable Playwright CI/CD reports, architectural diagrams, and protected certificate previews.

**Key Characteristics:**
- Editorial serif display (`Newsreader`) paired with crisp humanist UI sans (`DM Sans`) and monospace (`JetBrains Mono`) reserved strictly for terminal output, code identifiers, and keycap hints.
- Dual-theme frosted glass architecture (`dark` and `light`) anchored by photographic desktop wallpapers with WCAG AA/AAA text contrast on every canvas-backed surface.
- Recruiter-first conversion chrome (CV download and Contact) immediately visible on the hero while secondary OS chrome (Sticky Note checklist and Desktop Dock) gently tucks away after 4.5 seconds.
- Purpose-built mobile shell (`<768px` and coarse-pointer landscape `<=500px`) that skips WebGL 3D assets entirely, replaces the Dock with a 5-tab thumb-zone bar, and presents apps as full-height sheets.

## Colors
A restrained dual-theme palette built around slate obsidian in dark mode and warm sage-stone daylight in light mode, accented by a single calibrated steel-blue family.

### Primary
- **Electric Sky (`#6ea8fe`, dark mode)** / **Steel Slate (`#316291`, light mode):** Primary action fills, active states, Dock open/minimized indicators, focus outlines, and interactive links.
- **Accent Ink (`#0b111c`, dark mode / `#ffffff`, light mode):** High-contrast foreground paired exclusively with Primary accent surfaces (`7.83:1` dark, `6.39:1` light).

### Neutral
- **Obsidian Canvas (`#0e1014`, dark)** / **Sage Canvas (`#b7beb1`, light):** Root desktop canvas backing photographic wallpapers and translucent glass surfaces.
- **Glass Window Surface (`rgba(22, 24, 30, 0.88)` dark / `rgba(250, 251, 250, 0.92)` light):** Primary reading plane for application windows and native `<dialog>` modals.
- **Primary Ink (`#f2f4f8` dark / `#18202b` light):** Headlines, active controls, and body copy (`16.27:1` dark, `15.13:1` light).
- **Secondary & Muted Ink (`#b7bfcd` / `#98a2b3` dark; `#3f4d61` / `#4f5c6e` light):** Metadata, subtitles, captions, and secondary badges (minimum `5.78:1` on window/sidebar surfaces).
- **Sticky Note Surface (`rgba(26, 28, 35, 0.9)` dark / `rgba(246, 244, 236, 0.9)` light):** Warm paper-tinted glass card with dedicated `--sticky-ink` and `--sticky-muted` (`#a8b2c4` dark / `#56606e` light) tokens.

### Named Rules
**The Paired Accent Ink Rule.** Never hard-code dark or white text on `--accent` surfaces; always pair `--accent` with `--accent-ink` so both dark and light themes exceed WCAG AA (`>= 4.5:1`).
**The Real Evidence Palette Rule.** Reserve semantic green (`#16a34a` / `--status-dot`) and accent badges for verified availability, live QA status, and active state indicators—never decorative sparklines or fake metrics.

## Typography
**Display / Body / Mono Fonts:** `Newsreader` (serif) brings editorial weight to the hero title and window headings; `DM Sans` delivers clean scannability across dense UI chrome; `JetBrains Mono` signals authentic CLI, code, and keyboard affordances.

### Hierarchy
- **Display** (`500`, `clamp(64px, 8.5vw, 124px)`, line-height `0.96`, tracking `-0.03em`): Centered desktop hero wordmark (`portafolio.` / `portfolio.`) with Liquid Glass reveal.
- **Heading** (`600`, `18px–22px`, line-height `1.25`, tracking `-0.015em`): `Newsreader` section headings inside `.window-body` and `.cv-dialog-title`.
- **Body** (`400`, `13.5px–14px`, line-height `1.55`): Experience descriptions, case studies, and bio paragraphs.
- **Label** (`600`, `12px–12.5px`, line-height `1.2`): TopBar buttons, Dock tooltips, window titlebars, and action buttons.
- **Mono** (`500`, `12px–13px`, line-height `1.55`): Terminal prompt/output, quick-command chips, email address, and `.kbd-hint` keycaps—always via `var(--font-mono)`.

## Layout
A full-viewport (`100% × 100%`, `overflow: hidden`) desktop canvas anchored by a fixed `34px` TopBar (`46px` on mobile), centered hero cluster, collapsible top-left Sticky Note (`228px` expanded / `172px` collapsed), right-aligned free-draggable icon columns with height-aware row spacing (`rowStep`: `86px` under `660px` height, `102px` otherwise), and a centered bottom Dock pill.

- **Breakpoints:**
  - `>= 1150px`: Wide desktop with multi-window `About` auto-tiling and auto-hiding Dock.
  - `768px–1149px`: Medium desktop/tablet using unified `<AboutApp />` window to avoid crowding.
  - `<= 767px` or `(max-height: 500px) and (pointer: coarse)`: Mobile layout with 3-column icon grid, persistent 5-tab bottom bar (`48px` height), full-height sheets, and `inert` background chrome while a sheet is open.

## Elevation & Depth
Layered translucent glass (`backdrop-filter: blur(20px–28px) saturate(150%–170%)`) paired with crisp `1px` specular borders (`--border-glass`) and deep ambient drop shadows to separate overlapping windows without heavy opaque chrome.

### Shadow Vocabulary
- **Window Elevation (`--shadow-window`):** `0 28px 70px rgba(0, 0, 0, 0.64), 0 1px 0 rgba(255, 255, 255, 0.09) inset` (dark) / `0 24px 58px rgba(18, 26, 38, 0.2), 0 1px 0 rgba(255, 255, 255, 0.8) inset` (light) for active windows and dialogs.
- **Dock & Widget Float:** `0 18px 42px rgba(0, 0, 0, 0.34)` (Dock) and `0 16px 34px rgba(0, 0, 0, 0.24)` (Sticky Note) for persistent desktop chrome.

## Shapes
Consistently soft, hardware-inspired radii scale by container size: compact buttons and controls (`6px`), cards, inputs, and Dock tiles (`10px–11px`), floating windows and dialogs (`14px–16px`), Dock pill (`20px`), and status pills/handles (`999px`). Corners animate only between compatible numeric radii (`14px` ↔ `18px` on Sticky Note) to prevent capsule distortion.

## Components
- **Action Buttons (`.action-btn`, `.is-primary`):** Tactile, compact controls (`10px` radius, `8px 14px` padding) with subtle press feedback (`scale(0.97)`), `2px solid var(--accent)` `:focus-visible` ring, and `--accent`/`--accent-ink` primary fill.
- **Window Chrome (`.os-window`, `.window-titlebar`):** Frosted `14px` glass frame with macOS traffic-light dots (`12px` visual / `24px` hit target via `::after`) revealing `×`, `−`, `+` glyphs on hover/focus, pointer-captured drag/resize handles, and automatic focus move/restore on open/close.
- **Desktop Dock (`.os-dock`, `.dock-item`):** Auto-hiding glass pill (`20px` radius) with `42×42px` icon buttons, hover/focus tooltips, solid vs. hollow dots differentiating open vs. minimized windows, and a `64×4px` bottom pill handle inside a `20px` reveal hotzone.
- **Sticky Note (`.sticky-note`):** Collapsible progress checklist (`Explorar X/9`) with fixed-width interpolation (`228px` ↔ `172px`), CSS grid-row collapse (`0.45s` open / `0.52s` close), and auto-collapse pause on hover or keyboard focus.
- **Native Dialogs (`CvModal`, `ImageLightbox`):** Native `<dialog>` elements using `showModal()`, Safari backdrop light-dismiss, `@starting-style` entrance motion, and explicit PDF format/size cues (`~245 KB` ATS / `~1.2 MB` Modern).
- **Terminal (`TerminalApp`):** Authentic monospace CLI (`var(--font-mono)`) with ES/EN parity, `Tab` autocomplete, `ArrowUp`/`ArrowDown` history, and clickable quick-command chips (`whoami`, `open projects`, `report`, `contact`, `help`).

## Do's and Don'ts

### Do:
- **Do** use CSS custom properties from `src/styles/theme.css` (`--accent`, `--accent-ink`, `--window-bg`, `--font-mono`) so dark and light themes stay synchronized.
- **Do** maintain strict ES/EN bilingual parity across every visible string, window title, terminal command output, and ARIA label.
- **Do** pair every interactive dialog or mobile sheet with focus management (`tabIndex={-1}`, focus restore, `Escape` close, and `inert` on occluded background layers).
- **Do** respect `prefers-reduced-motion: reduce` by skipping WebGL 3D intro/animations and keeping short `0.16s` opacity/color feedback.

### Don't:
- **Don't** transition `width` to `auto` or morph `border-radius` from `12px` to `999px` on tall collapsible panels; use fixed numeric widths and compatible radii.
- **Don't** hard-code `'JetBrains Mono', monospace` or raw hex text colors outside `src/styles/theme.css` tokens.
- **Don't** load the Three.js / MacBook 3D bundle on mobile viewports (`<768px`) or when `prefers-reduced-motion: reduce` is active.
- **Don't** render disabled non-functional window chrome buttons or block text selection on certificate metadata headers.
