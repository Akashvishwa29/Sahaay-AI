# Accessibility — Sahaay AI

## Implemented WCAG 2.2 AA Controls

- **Skip to Main Content Links:** Added visually hidden focusable skip links targeting `#main-content` on both the landing page (`src/app/page.tsx`) and application shell (`src/components/AppShell.tsx`).
- **Keyboard Navigation & Focus Rings:** High-visibility `:focus-visible` outlines (`2px solid #1d4ed8`), keyboard-activatable SVG pins/nodes (`role="button"`, `tabIndex={0}`, `Enter`/`Space`), and `Escape`-to-close on the `SahaayRobot` assistant dialog.
- **Reduced Motion:** All orbital, radar, pulse, float, blink, wave, fade-up, and skeleton animations are disabled under `@media (prefers-reduced-motion: reduce)`.
- **Semantic Structure & Accessible Names:** Distinct `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer>` landmarks; explicit `aria-label` on icon-only buttons, collapsed sidebar controls, and scenario tabs; `role="alert"` on validation and offline banners.
- **Color-Independent Urgency Indicators:** Urgency badges display explicit uppercase text labels (`CRITICAL`, `HIGH`, `MODERATE`, `LOW`) in addition to color.
- **Multimodal Equivalence:** Voice recording is strictly optional; full text reporting remains available on every device.

## Honest Verification Limitations

- Automated Playwright / `axe-core` / Lighthouse browser runs were **NOT VERIFIED** in this environment because no headless Chromium binary or Chrome DevTools remote debugging endpoint is installed on the host.
- Manual screen-reader testing (VoiceOver / NVDA / TalkBack) should be performed before claiming full WCAG 2.2 AA conformance.
