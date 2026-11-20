---
order: 6
---

# Design Token Guide

A deep dive into Open Library's design token system — how it works, why we use it, and how to apply tokens in your code.

## Why Tokens?

In a large codebase maintained by many contributors, it's common for one-off CSS values to drift over time. One developer writes `color: #1264a3`, another writes `color: #1366a8`, and a third writes `color: rgb(18, 100, 163)`. All three intended the same blue, but now there are three slightly different values to maintain.

Design tokens solve this by defining shared values in one place. Instead of three slightly different blues, every link uses `var(--color-link)` — one value to find, one value to update.

Beyond consistency, tokens make the codebase manageable at scale: site-wide visual changes come from editing a small set of token files, and theming (dark mode, brand refreshes) is a matter of swapping token values rather than touching every component.

Tokens are [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) — native to the browser, no build tool required.

## The Two-Tier Architecture

Open Library organizes tokens into two tiers:

### Tier 1: Primitives

Raw values with no semantic meaning. These are the palette — a curated set of base values that the design system is built from.

```css
/* Colors */
--blue-500: hsl(210, 82%, 40%);
--neutral-200: hsl(47, 27%, 86%);

/* Spacing */
--spacing-sm: 0.5rem;
--spacing-lg: 1rem;
--spacing-2xl: 1.5rem;

/* Border radius */
--border-radius-sm: 4px;
--border-radius-md: 8px;
--border-radius-lg: 12px;
```

Primitives describe _what the value is_ (`--blue-500` is a specific shade of blue), but not _what it's for_. You should rarely use primitives directly in component or template styles.

### Tier 2: Semantic Tokens

Semantic tokens reference primitives and give them contextual meaning. They describe _what something is for_, not _what it looks like_.

```css
/* These map primitives to intent */
--color-link: var(--blue-600);
--color-surface: var(--white);
--color-border-subtle: var(--neutral-200);
--spacing-inset-card: var(--spacing-inset-lg);
--border-radius-button: var(--border-radius-md);
--border-radius-card: var(--border-radius-md);
--border-radius-avatar: var(--border-radius-circle);
```

This indirection is what makes the system powerful:

- **Visual redesign**: Change `--color-link` once, every link updates.
- **Dark mode**: Remap `--color-surface` from white to dark grey. Components don't change.
- **Brand refresh**: Update the primitives, and the entire semantic layer follows.

### Which tier to use

```css
/* ✅ Semantic token — describes intent */
.my-card {
  border-radius: var(--border-radius-card);
}

/* ❌ Primitive — describes the value, not the purpose */
.my-card {
  border-radius: var(--border-radius-md);
}

/* ❌ Hardcoded — no connection to the system at all */
.my-card {
  border-radius: 8px;
}
```

Always use semantic tokens in your styles. If a semantic token doesn't exist for your use case, that's a signal to create one rather than reaching for a primitive or hardcoded value.

## Where Tokens Live

Token files are in [`static/css/tokens/`](https://github.com/internetarchive/openlibrary/tree/master/static/css/tokens). Each file covers a category:

- `colors.css` — Color primitives (`--neutral-*`, `--blue-*` and others) and semantic color tokens (`--color-*`)
- `spacing.css` — The spacing scale (`--spacing-xs` to `--spacing-7xl`) and semantic spacing (`--spacing-inset-*`, `--spacing-stack-*`, `--spacing-inline-*`)
- `border-radius.css` — Border radius primitives and semantic tokens
- `typography.css` — Font families, sizes, weights and line heights
- `borders.css`, `breakpoints.css`, `control-heights.css`, `icon-sizes.css`, `motion.css`, `press.css` and `z-index.css` — the other categories

To see every token with its value, browse the Foundations section of the [Design System](https://openlibrary.org/developers/design). For the rules on using tokens, see [`docs/frontend/design.md`](https://github.com/internetarchive/openlibrary/blob/master/docs/frontend/design.md) in the codebase.

## Using Tokens in Practice

### In template CSS (BEM classes)

```css
.book-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--border-radius-card);
  padding: var(--spacing-inset-card);
}
```

### In Lit web components

Lit components use Shadow DOM, but design tokens (CSS custom properties) inherit through the shadow boundary. Use them directly in your component's `static styles`:

```js
static styles = css`
  :host {
    display: block;
    padding: var(--spacing-inset-md);
  }
  button {
    background: var(--color-primary);
    border-radius: var(--border-radius-button);
    font-family: var(--font-family-button);
  }
`;
```

## Current Status

Stylelint enforces tokens: hex colors and named colors (like `red`) fail the [pre-commit](/developers/tools/pre-commit.md) check, and it warns on new hard-coded font sizes and weights.

Some older CSS still uses hard-coded values. When you work in an area like that, consider moving them to tokens as part of your change.
