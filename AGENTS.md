# A Bunch of Dados

A file-driven data publication in European Portuguese: Next.js App Router, React and TypeScript in `apps/web`, the only npm workspace. There is no database or CMS. Setup and content model: `README.md`. Architecture: `docs/technical-specs/a-bunch-of-dados-technical-architecture.md`.

## Commands

Run from the repository root.

- `npm run dev` (http://localhost:3000)
- `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`
- `npm run format`
- `npm run storybook` (brand foundations, data visualisation and components)

Check for a running dev server (`pgrep -fl "next dev"`) before `npm run build`: the build overwrites `.next` and the dev pages lose their CSS.

## Layout

| Path | Holds |
| --- | --- |
| `apps/web/src/app/(public)/content.ts` | Published posts, series and collections |
| `apps/web/src/app/(public)/publicacoes/<slug>/` | One article: page, optional `completo/`, `dados/` and `metodo/` tabs, `article-data.ts`, generated `*-data.ts` |
| `apps/web/src/lib/` | Domain logic, formatting and chart creators, with tests |
| `apps/web/src/lib/catalog/categories.ts` | The site's categories |
| `apps/web/src/components/` | `article/`, `charts/`, `home/`, `social/`, `brand/` |
| `apps/web/public/data/<slug>/` | CSV downloads |
| `scripts/` | Python data pipelines |
| `brand/` | Brand decisions, tokens and logo generators (`brand/README.md`) |
| `editorial/<slug>/` | Editorial working files, never published |

## Data and numbers

- Numbers shown on an article page come from the article's data modules and `lib/` functions, never from literals typed in JSX.
- `scripts/build-<slug>.py` uses the standard library only and writes the CSV downloads and `*-data.ts` modules. Run it with `python3 -I`.
- Don't edit files with a "Do not edit by hand" header. Change the generator and rerun it. This includes the brand tokens and logo files (see `brand/README.md`).

## Data visualisation

- Inspect existing chart and application patterns before adding abstractions.
- Use `@observablehq/plot` for standard charts and `d3` for transforms, scales, geometry, statistics, or genuinely custom work. Don't add competing chart libraries without a concrete need.
- Keep domain transformations and chart creators in `apps/web/src/lib/`. Runtime code there doesn't depend on React and is usable from plain TypeScript.
- Keep React adapters thin: mount into a ref, respond to size and prop changes, and clean up generated DOM. Use the smallest possible Client Component boundary and keep data preparation in Server Components when practical.
- Reuse the chart theme (`lib/charts/theme.ts`), fill patterns (`lib/charts/patterns.ts`), formatting (`lib/format.ts`) and the container and Plot adapter (`components/charts/`). Prefer purpose-specific chart functions over a universal chart component.
- Reuse the widgets in `components/article/` (for example `TablesTabs`, `SourceList`, `DownloadList`, `ModeToggle`, `GuessQuiz`, `HeroCounter`, `TabNote`) instead of copying them into an article folder.
- Prioritise comprehension, restrained colour, responsive layouts, accessible names and descriptions, keyboard-safe controls, and a table or text alternative when exact values matter. No colour-only distinctions or decorative complexity.

## Editorial workflow

- Never research or write a site article outside the `artigo-e2e` skill. It covers the brief, research, construction (text, charts and page), independent review and close (final checks and publication). "Editor" always means the human; "revisor" is the automatic reviewer agent.
- Skills live in `.claude/skills/` and the reviewer agent in `.claude/agents/revisor.md`:
  - Core, any theme: `analista-dados` (research and dossier), `jornalista-redator` (text and construction), `visualizacao-dados` (charts), `revisor-dados` (review).
  - Themes, added on top of the core: `analista-dados-economia`, `analista-dados-justica`, `analista-dados-desporto` (sources, rigour rules, review checks).
- Put method in a core skill and anything specific to a subject in its theme skill. Don't repeat one in the other.
- Working files (brief, dossier, draft, review reports, status) live in `editorial/<slug>/`; see `editorial/README.md`.
- The workflow is versioned. Articles credit the workflow version, not the AI model, and `/como-fazemos` explains each version and links the public skills. After changing a skill or the reviewer agent, follow `.claude/skills/artigo-e2e/references/versoes.md`.
- Publication requirements: `docs/editorial/publication-gate.md`.

## Codebase map (graphify)

[graphify](https://github.com/Graphify-Labs/graphify) builds a knowledge graph of the code in `graphify-out/` (local only, gitignored). Install once with `brew install uv && uv tool install "graphifyy[mcp]"` (the extra brings a dependency `graphify query` needs); the `/graphify` skill and its hooks are already in `.claude/`.

- Build or refresh the graph with `graphify update .` (code only, parsed locally, no API cost). `/graphify .` also reads the Markdown docs, through the session model.
- When `graphify-out/graph.json` exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts.
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current.
- When the user types `/graphify`, use the installed graphify skill (`.claude/skills/graphify/SKILL.md`) before doing anything else.
