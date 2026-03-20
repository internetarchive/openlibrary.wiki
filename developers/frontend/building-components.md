---
order: 4
---

# Building Components

This guide covers when and how to build interactive UI components for Open Library. It replaces the previous "Using Vue" page and reflects the current direction: **Lit web components are the standard for new interactive UI**.

## When to Build a Component

Not every interactive element needs to be a web component. Use this decision framework:

**Build a Lit web component when:**

- The UI is interactive and benefits from encapsulation (its own styles, state, events)
- The element will be reused across multiple pages or contexts
- The behavior is complex enough to warrant a clean API (attributes, events, slots)

**Use vanilla JavaScript when:**

- The interaction is a one-off page enhancement (e.g., toggling a section)
- The behavior is simple DOM manipulation tied to a specific template
- There's no need for style encapsulation or reusability

**Use a template change when:**

- The change is purely visual or structural
- No client-side interactivity is needed
- Server-rendered HTML is sufficient

## Lit Web Components

[Lit](https://lit.dev/) is a lightweight library for building web components with declarative templates and reactive properties. Open Library's Lit components use Shadow DOM for style encapsulation.

### Where components live

- Component files: `openlibrary/components/lit/`
- Registry: `openlibrary/components/lit/index.js` — every component must be registered here
- Reference implementation: `OlPagination.js` — a complete example showing properties, events, keyboard navigation, ARIA, and scoped styles

### Naming conventions

- **HTML tag**: `ol-<name>` in kebab-case (e.g., `ol-pagination`, `ol-read-more`)
- **Class name**: PascalCase with `Ol` prefix (e.g., `OlPagination`)
- **File name**: matches the class name (e.g., `OlPagination.js`)

### Basic structure

```js
import { LitElement, html, css } from "lit";

/**
 * Brief description of the component.
 *
 * @element ol-example
 * @fires ol-example-change - Fired when the value changes
 *
 * @example
 * <ol-example label="Click me"></ol-example>
 */
class OlExample extends LitElement {
  static properties = {
    /** The label text to display */
    label: { type: String },
    /** Whether the component is disabled */
    disabled: { type: Boolean, reflect: true },
  };

  static styles = css`
    :host {
      display: block;
    }
    :host([disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }
  `;

  constructor() {
    super();
    this.label = "";
    this.disabled = false;
  }

  render() {
    return html` <button @click=${this._handleClick}>${this.label}</button> `;
  }

  _handleClick() {
    this.dispatchEvent(
      new CustomEvent("ol-example-change", {
        detail: { label: this.label },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

customElements.define("ol-example", OlExample);
```

### Key principles

**Start with a narrow API.** Only expose properties and attributes that are immediately needed. It's easy to add later, hard to remove.

**Use design tokens for styling.** Components should consume semantic tokens (tier 2) from `static/css/tokens/`, not hardcoded values. This keeps components visually consistent and allows global updates.

```css
button {
  background: var(--color-primary);
  border-radius: var(--border-radius-button);
  font-family: var(--font-body);
}
```

**Accessibility is required.** Every component must:

- Use semantic HTML elements (`<button>`, `<nav>`, `<a>`)
- Include ARIA roles and states where needed (`aria-expanded`, `aria-current`, `aria-label`)
- Support keyboard navigation (Tab, Enter, Space, Arrow keys, Escape as appropriate)
- Provide visible focus indicators with `:focus-visible`

**Events follow the `ol-<component>-<action>` pattern.** Use `CustomEvent` with `bubbles: true` and `composed: true` so events cross the Shadow DOM boundary.

```js
"ol-pagination-change"; // ✅ Namespaced, descriptive
"ol-dialog-close"; // ✅
"change"; // ❌ Conflicts with native event
```

**Use slots for composition.** Named slots let consumers inject content without the component needing to know about it.

```html
<ol-card>
  <h3 slot="header">Book Title</h3>
  <p>Description in the default slot.</p>
  <button slot="footer">Borrow</button>
</ol-card>
```

> [!TIP]
> For the full component specification — including detailed accessibility patterns, keyboard navigation requirements, and performance guidelines — see `docs/ai/web-components.md` in the codebase. That file is the authoritative reference for implementation details.

## Vue Components

Vue is used for a few specialized, JavaScript-heavy tools:

- **Librarian merge UI** — complex form interactions for merging book records
- **Reading stats** — rich data visualization of reading activity
- **Library Explorer** — self-contained browsing experience

Vue is **not** the default for new UI. If you're considering Vue for a new feature, discuss it in the issue first. In most cases, a Lit web component is the better choice — it's lighter, uses platform standards, and doesn't require a framework runtime.

For existing Vue components, files live in `openlibrary/components/` as `.vue` files.

## Proposing a New Component

If you think a new component is needed:

1. **Check what exists.** Look in `openlibrary/components/lit/` and the [Design Pattern Library](/designers/design-pattern-library.md). The component might already exist or a similar one could be extended.

2. **Open an issue.** Describe:
   - The use case — where will this component be used and why?
   - A rough API sketch — what properties, events, and slots would it have?
   - A mockup or screenshot if applicable
   - Whether this replaces or enhances existing functionality

3. **Get feedback before building.** Component APIs are hard to change once in use. A quick discussion saves rework.

## Next Steps

- New to the codebase? Start with [Making Your First Frontend Change](/developers/frontend/first-frontend-change.md)
- Need to understand server rendering? See the [Template Rendering Guide](/developers/frontend/template-rendering.md)
- Return to the [Frontend overview](/developers/frontend/index.md)
