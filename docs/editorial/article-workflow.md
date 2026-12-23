# How to make an article

You ask, you decide three times, you merge. Claude Code does the rest.

1. **Ask for it.** In Claude Code, in this repo: «Quero um artigo sobre *tema*».
2. **Decide at three stops.** Which angle? · Are the findings and charts right? · Can we publish?
3. **Merge the pull request.** Vercel deploys the article.

## The flow

Five steps and three ⏸ stops. **Editor** always means you; **revisor** is the automatic reviewer agent. Every step is coordinated by the `artigo-e2e` skill, which calls the other skills for you.

```mermaid
flowchart TD
  ask(["You: «Quero um artigo sobre…»"]) --> S0

  S0["<b>0 · Angles</b><br/>skill: artigo-e2e<br/>Opus · medium"] --> P1
  P1{{"⏸ You iterate and choose the angle"}} --> S1
  P1 -. another round .-> S0

  S1["<b>1 · Research</b><br/>analista-dados + theme skills<br/>Opus · high"] --> S2
  S1 -. "missing data or weak finding:<br/>you decide" .-> P1

  S2["<b>2 · Construction</b><br/>text, charts and page<br/>jornalista-redator + visualizacao-dados<br/>+ theme skills<br/>Opus · high"] --> P2
  P2{{"⏸ You see the working article,<br/>approve findings, pick charts"}} --> S3
  P2 -. changes .-> S2

  S3["<b>3 · Independent review</b><br/>agent: revisor<br/>revisor-dados + theme skills<br/>Sonnet · high"] --> S4
  S3 -. "wrong number in dossier" .-> S1
  S3 -. "text or chart<br/>(max 2 rounds)" .-> S2

  S4["<b>4 · Close</b><br/>tests, build, 360 px, numbers<br/>Sonnet · medium"] --> P3
  P3{{"⏸ You see what changed<br/>and say «publica»"}} --> pub
  P3 -. "number, fact or chart changed" .-> S3

  pub["Commit, PR and archive<br/>Haiku or Sonnet · low"] --> merge
  merge(["You merge the PR → Vercel deploys"])

  classDef you fill:#fbe9e2,stroke:#b4502f,color:#202124
  classDef step fill:#e5edfb,stroke:#1f3c6e,color:#262c35
  class ask,P1,P2,P3,merge you
  class S0,S1,S2,S3,S4,pub step
```

Orange = you. Blue = Claude Code. Dotted arrows = going back a step.

| Step | Skill / agent | Model · effort | Output | You |
|---|---|---|---|---|
| 0 Angles | `artigo-e2e` (main session) | Opus · medium | `pauta.md` | ⏸ iterate, choose |
| 1 Research | `analista-dados` + theme skills | Opus · high | `dossier.md`, `scripts/build-<slug>.py`, CSV | only if there's a data problem |
| 2 Construction | `jornalista-redator` + `visualizacao-dados` + theme skills | Opus · high | `rascunho.md`, `mapa-numeros.md`, page, charts, Dados and Método tabs | ⏸ approve findings, pick charts |
| 2 Change rounds | small: main session; medium or new facts: a fresh sub-agent | small: session's; medium: Opus · medium; new facts, data or counting rules: Opus · high | only what changed is checked; the full check runs before the review | ask for changes |
| 3 Independent review | `revisor` agent (`revisor-dados` + theme skills) | a model different from the construction's (Sonnet if it was Opus) · high | `revisao-<n>.md` | |
| 4 Close | `artigo-e2e` | checks: Sonnet · medium; publishing: Haiku or Sonnet · low | checks in `estado.md`, commit, PR (push only with your OK) | ⏸ see changes, «publica»; merge |

When a step's model or effort differs from the session's, `artigo-e2e` runs it in a sub-agent with that model and effort. The three stops always stay in the main session.

## One article, charts first

Every article has a single version (at most 1800 words), plus the Dados and Método tabs. It is told with charts: the charts are chosen first, and the text only asks the question and explains what each chart shows. Each chart sits right below its question and is never hidden behind a guess; reader guesses are optional, only where the answer is genuinely surprising and can be answered by intuition. The writer picks 3–5 charts for the first version; at stop 2 you see them working and decide which stay. `scripts/count-words.py` checks the limit. Articles published under workflow 3.0 keep their Essencial and Artigo completo; they are not converted.

## Versions

The workflow is versioned (currently 5.2). Articles show the version instead of the AI model. The public explanation is the site page `/como-fazemos`; the rules for changing the number are in [`versoes.md`](../../.claude/skills/artigo-e2e/references/versoes.md).

## What to say

| Say | To |
|---|---|
| «Quero um artigo sobre…» | Start a new one. |
| «Continua o artigo da habitação» | Pick up where it stopped. |
| «Em que ponto está o artigo X?» | See the status and what's missing. |
| «Ângulo B» | Answer stop 1. |
| «Aprovado, mas sem o gráfico V3» | Answer stop 2 (or say what to change). |
| «Publica» | Answer stop 3. |
| «Atualiza os dados do artigo X» | Refresh a published article with new data. |

## Four rules

- **Numbers come from the data,** never typed into the page.
- **Text changes in `rascunho.md` first,** then in the page.
- **The review is done by a different agent and model** from the one that built the article.
- **You merge.** Nothing goes live without you.

## Details

You don't need these to make an article.

### Where the files go

| What | Where |
|---|---|
| Status, angles, research, draft, reviews | `editorial/<slug>/` (never published) |
| Data script | `scripts/build-<slug>.py` |
| CSV downloads | `apps/web/public/data/<slug>/` |
| Page, tabs, charts, article data | `apps/web/src/app/(public)/publicacoes/<slug>/` |
| List of articles | `apps/web/src/app/(public)/content.ts` |

The status file `editorial/<slug>/estado.md` is what lets any session continue an article. While a sub-agent works on a stage, the main session posts a short progress update every 5 minutes.

### All skills and when to use them alone

| Skill | Use it alone to… |
|---|---|
| `artigo-e2e` | Always the entry point for articles. |
| `analista-dados` | Get a checked answer to a data question, no article. |
| `analista-dados-economia` | Added for economics: sources, rules, review checks. |
| `analista-dados-justica` | Added for law and courts. |
| `analista-dados-desporto` | Added for sport. |
| `jornalista-redator` | Write text from a dossier you already have. |
| `visualizacao-dados` | Choose, design or improve a chart, with what past articles taught us. |
| `revisor-dados` | Get a second opinion on any finished text. |
| `dataviz` | General chart guidance, loaded by `visualizacao-dados`. |
| `graphify` | Find an existing chart or widget to reuse. |

A theme skill adds to a core skill; it never replaces it. An article can use more than one. To add a theme, create `.claude/skills/analista-dados-<theme>/SKILL.md` with the same three sections (sources, rigour rules, review checks), then list it in `artigo-e2e`, `analista-dados` and `revisor-dados`.

### Updating a published article

When a source publishes new data, say «Atualiza os dados do artigo X». The script runs again (Sonnet · medium), the changes go through review, and you approve publishing as usual. If the main finding changes, it's treated as a new article from step 1, on Opus.

---

The full rules live in [`.claude/skills/artigo-e2e/SKILL.md`](../../.claude/skills/artigo-e2e/SKILL.md). If this page and the skill disagree, the skill wins.
