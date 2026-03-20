---
order: 1
---

# Understanding the Frontend

This page is your orientation to Open Library's frontend — what it's made of, why we chose these technologies, and how to think about making changes. Read this before writing code.

## Architecture at a Glance

Open Library's frontend has three layers:

**Templates** — Server-rendered HTML using Python and the Templetor template engine.

**Components** — Interactive UI built as Lit web components, with vanilla JavaScript for wiring up components and page-level controller logic. The codebase also has existing interactive UI in jQuery and Vue, and we're actively moving toward Lit web components as the standard.

**Design tokens** — CSS custom properties that define the visual language (colors, spacing, radii). Both components and templates consume these tokens, so the look and feel can be updated globally.

## Technology Choices

Each technology in the stack exists for a specific reason:

### Templetor (server-side templates)

Open Library uses [Templetor](http://webpy.org/docs/0.3/templetor), the templating engine from the web.py framework. Templates live in `openlibrary/templates/` and render HTML on the server with Python data.

See the [Template Rendering Guide](/developers/frontend/template-rendering.md) for a deep dive.

### Lit (web components)

[Lit](https://lit.dev/) is the standard for new interactive components. It produces native web components with Shadow DOM, which means:

- **Styles are scoped** — CSS doesn't leak in or out of the component
- **Standard API** — attributes, properties, events, and slots follow web platform conventions
- **Small footprint** — Lit adds minimal overhead on top of the web components standard

All new interactive UI should be built as Lit web components with the `ol-` prefix (e.g., `<ol-pagination>`, `<ol-read-more>`). See [Building Components](/developers/frontend/building-components.md).

### Vue (specialized tools only)

Vue is used for a few specialized, JavaScript-heavy tools like the librarian merge UI and reading stats. It is **not** the default choice for new UI. If you're building something interactive, start with Lit unless there's a specific reason Vue is better suited.

### jQuery (legacy)

jQuery exists in the codebase but should not be used in new code. When modifying existing jQuery code, consider whether migrating to vanilla JS or a web component would be worthwhile.

## The Design Token System

Instead of writing one-off CSS values throughout the codebase (e.g. `color: #1264a3;` or `border-radius: 8px;`), Open Library uses [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) — also known as CSS variables — to define shared values for colors, spacing, radii, and fonts. These shared values are called **design tokens**.

```css
/* Instead of this: */
.my-card {
  border-radius: 8px;
}

/* We use a token: */
.my-card {
  border-radius: var(--border-radius-card);
}
```

This means visual values are defined once and reused everywhere. When a value changes — say, the border radius for cards — it updates across the entire site from a single place.

Open Library organizes tokens into two tiers: **primitives** (raw values like `--blue-500`) and **semantic tokens** (contextual names like `--color-link` that reference primitives). Components should always use semantic tokens.

See the [Design Token Guide](/developers/frontend/design-tokens.md) for a full explanation of the two-tier system and how to use tokens in your code.

> [!NOTE]
> The two-tier token system is being implemented incrementally. See [tracking issue #11555](https://github.com/internetarchive/openlibrary/issues/11555) for progress.

## How to Think About Changes

Before writing code, always ask:

1. **Does this already exist?** Check the [Design Pattern Library](/designers/design-pattern-library.md), existing components in `openlibrary/components/lit/`, and the design tokens in `static/css/tokens/`. Reuse before you create.

2. **What layer does this belong to?** A visual change (color, spacing, radius) probably belongs in the token system. A template content change belongs in `openlibrary/templates/`. An interactive behavior belongs in a component.

3. **Is this consistent with the rest of the site?** Use semantic tokens rather than hardcoded values. Follow BEM naming in templates. Use the established component patterns.

## Next Steps

- Ready to make a change? See [Making Your First Frontend Change](/developers/frontend/first-frontend-change.md)
- Need to understand template rendering? See the [Template Rendering Guide](/developers/frontend/template-rendering.md)
- Building something interactive? See [Building Components](/developers/frontend/building-components.md)
