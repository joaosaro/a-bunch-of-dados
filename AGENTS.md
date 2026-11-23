# Data visualisation conventions

- Inspect existing chart and application patterns before adding abstractions.
- Use `@observablehq/plot` for standard charts and `d3` for transforms, scales, geometry, statistics, or genuinely custom work.
- Keep domain transformations and chart creators in `apps/web/src/lib/`; they should not depend on React and should be usable from vanilla JavaScript or TypeScript.
- Keep React adapters thin: mount into a ref, respond to size/prop changes, and clean up generated DOM. Use the smallest possible Client Component boundary and keep data preparation in Server Components when practical.
- Reuse the shared chart theme (`lib/charts/theme.ts`), formatting utilities (`lib/format.ts`), container, and Plot adapter (`components/charts/`). Prefer purpose-specific chart functions over a universal chart component.
- Reuse the shared article widgets in `components/article/` (`TablesTabs`, `SourceList`, `DownloadList`, `ArticlePhoto`, `ModeToggle`, `GuessQuiz`, `HeroCounter`) instead of copying them into an article folder.
- Prioritise comprehension, restrained colour, responsive layouts, accessible names/descriptions, keyboard-safe controls, and a table or text alternative when exact values matter.
- Avoid decorative complexity, colour-only distinctions, giant chart configurations, and competing chart libraries without a concrete need.


# Editorial workflow

- New articles follow the end-to-end workflow in `.claude/skills/artigo-e2e/SKILL.md`: brief, research, draft, independent review, implementation, final checks, publication.
- Editorial working files (brief, dossier, draft, review reports, status) live in `editorial/<slug>/`; see `editorial/README.md`. They are never published.
- Numbers shown on an article page come from the article's data modules and `lib/` functions, never from literals typed in JSX.

## Codebase map (graphify)

[graphify](https://github.com/Graphify-Labs/graphify) builds a knowledge graph of the code in `graphify-out/` (local only, gitignored). Install once with `brew install uv && uv tool install "graphifyy[mcp]"` (the extra brings a dependency `graphify query` needs); the `/graphify` skill and its hooks are already in `.claude/`.

- Build or refresh the graph with `graphify update .` (code only, parsed locally, no API cost). `/graphify .` also reads the Markdown docs, through the session model.
- When `graphify-out/graph.json` exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts.
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current.
- When the user types `/graphify`, use the installed graphify skill (`.claude/skills/graphify/SKILL.md`) before doing anything else.
