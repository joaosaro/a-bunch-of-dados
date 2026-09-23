# Data visualisation conventions

- Inspect existing chart and application patterns before adding abstractions.
- Use `@observablehq/plot` for standard charts and `d3` for transforms, scales, geometry, statistics, or genuinely custom work.
- Keep domain transformations and chart creators in `apps/web/src/lib/`; they should not depend on React and should be usable from vanilla JavaScript or TypeScript.
- Keep React adapters thin: mount into a ref, respond to size/prop changes, and clean up generated DOM. Use the smallest possible Client Component boundary and keep data preparation in Server Components when practical.
- Reuse the shared chart theme, formatting utilities, container, and Plot adapter. Prefer purpose-specific chart functions over a universal chart component.
- Prioritise comprehension, restrained colour, responsive layouts, accessible names/descriptions, keyboard-safe controls, and a table or text alternative when exact values matter.
- Avoid decorative complexity, colour-only distinctions, giant chart configurations, and competing chart libraries without a concrete need.

