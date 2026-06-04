# Docs

Reference material for the Pixel & Byte website rebuild. Positioning: an AI-native development partner for Australian SMEs — AI agents, workflows, integrations, and custom software.

## Files

- **`website-copy.md`** — Source of truth for all site copy: hero, three pillars (agents / workflows / custom AI software), why-us, six services with outcomes and how-it-works, About, process, contact, footer, and reusable taglines. Pull copy from here when editing pages and `content/*.ts`.
- **`website-design-document.html`** — Design blueprint: goals, sitemap, visual direction, section-by-section Home wireframe, page templates, component inventory (mapped to existing components), responsive/a11y notes, and the specific `content/*.ts` changes to make. Open in a browser to read.

## Key implementation notes

- Update `content/site.ts` (hero, about, process, nav, footer) and `content/services.ts` (replace with the six new services).
- Remove the `$2k MVP` offer: `mvpOffer` in `content/site.ts`, the `/mvp` route, and related CTAs.
- Add real case studies to `content/work.ts` — highest priority for credibility.
- Accent colour in the design doc (green) is a placeholder; swap for the real brand colour.
