---
order: 2
---

# Frontend

Open Library's frontend has evolved over many years. Today the codebase is a mix of server-rendered [Templetor](http://webpy.org/docs/0.3/templetor) templates, jQuery, scattered inline styles, and a handful of [Vue](https://vuejs.org/) apps for specialized tools. The goal for 2026 is a complete visual refresh — replacing ad-hoc styles with a two-tier design token system and building new interactive UI as [Lit](https://lit.dev/) web components.

## How We Work

Open Library is maintained largely by volunteers, many early in their careers. Given the mix of legacy and new patterns in the codebase, these principles help contributors make good decisions:

- **Build toward the future.** The codebase has legacy patterns (jQuery, inline styles, ad-hoc CSS) that we're actively moving away from. Before picking up an issue, understand the direction we're headed. If a task involves updating a jQuery component, consider whether the right move is to convert it to a Lit web component rather than extending code we plan to replace.
- **Think in systems.** When you encounter a bug — say a misalignment on mobile — don't just fix the one instance. Look for every place the same problem occurs, fix it broadly, and ask what would prevent it from happening again.
- **Show, don't tell.** Proposing a new component or a visual change? A working prototype is the gold standard — even a rough one. Screenshots and mockups help too. The more tangible your proposal, the easier it is for reviewers to give useful feedback.

## Learning Path

Whether you're making your first open source contribution or proposing a new component, start at the top and go as deep as you need.

### Orientation

- [Understanding the Frontend](/developers/frontend/understanding-the-frontend.md) — How the frontend is structured, the technology choices, and how to think about changes

### Your First Contribution

- [Making Your First Frontend Change](/developers/frontend/first-frontend-change.md) — Practical guide to finding files, running dev mode, and submitting a PR

### Deep Dives

- [Template Rendering Guide](/developers/frontend/template-rendering.md) — Server-side rendering, the site wrapper, and Templetor syntax
- [Building Components](/developers/frontend/building-components.md) — When and how to build Lit web components and work with Vue
- [Design Token Guide](/developers/frontend/design-tokens.md) — The two-tier token system for colors, spacing, radii, and fonts

### Related

- [Design Pattern Library](/designers/design-pattern-library.md)
