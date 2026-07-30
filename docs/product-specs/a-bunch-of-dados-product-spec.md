# A Bunch of Dados

## Product and implementation specification

**Status:** Product direction approved; ready for engineering discussion  
**Version:** 1.0  
**Market:** Portugal  
**Public language:** European Portuguese (`pt-PT`)  
**Initial publisher:** One anonymous editor  

---

## 1. Product summary

**A Bunch of Dados** is an independent Portuguese publication that helps curious general readers understand the world through data.

It publishes visual-first posts across unrestricted subjects such as sport, economics, society, culture, history, geography, science and technology. A post begins with a clear visual idea — a chart, diagram, map, comparison or other graphical representation — and may include supporting text and light interaction.

The experience should combine:

- The editorial rigour, context and transparent sourcing associated with *Our World in Data*.
- The curiosity, breadth and visual appeal associated with *Information Is Beautiful*.
- A lighter, more personal publishing rhythm: new posts are published whenever there is something interesting to show.

This is not initially a personal brand. The publication should stand on its own, without displaying the editor's identity.

### One-sentence positioning

> Uma publicação visual portuguesa para descobrir e compreender o mundo através de dados.

This sentence is a positioning statement, not final marketing copy.

---

## 2. Product principles

1. **The visual is the entry point.** A visitor should understand why a post is interesting before reading a long explanation.
2. **Curious, but credible.** Topics can be playful or unexpected, but the data, wording and sourcing must be rigorous.
3. **Context over spectacle.** A beautiful chart is not enough; the post must explain what is being measured and what the reader should notice.
4. **Interaction with restraint.** Controls should answer natural follow-up questions, not turn every post into a dashboard.
5. **Sources are part of the product.** Every published post must identify at least one source.
6. **Discovery should outlive the homepage.** Categories, tags, collections and search must make older posts useful and findable.
7. **Built to travel.** Each post should be easy to adapt into clear, correctly attributed content for Instagram and X.
8. **Portuguese by default.** Interface, editorial copy, metadata and formatting must use European Portuguese.
9. **Accessible beyond the graphic.** Essential meaning cannot depend only on colour, hover behaviour or visual interpretation.
10. **Topics remain open.** The product must not hard-code a small permanent editorial taxonomy.

---

## 3. Goals and non-goals

### Goals for the complete first release

- Publish visual-first posts with optional supporting text.
- Present the most recent posts clearly on the homepage.
- Allow visitors to find specific posts through search, categories, tags and collections.
- Support modest interactivity, such as switching a metric, period, geography, unit or comparison.
- Enforce transparent sources before publication.
- Show publication date, last update date and the date or period represented by the data.
- Produce or prepare reusable visual assets for Instagram and X.
- Establish a distinctive visual identity that feels both curious and journalistic.
- Create a content contract that can support longer data stories later.
- Provide strong responsive behaviour, accessibility, search-engine discoverability and performance.

### Explicit non-goals for the first release

- Reader accounts, profiles or bookmarks.
- Comments or a community discussion system.
- Multiple public authors.
- A public-facing personal profile for the editor.
- User-submitted posts.
- A general-purpose dataset explorer.
- Complex dashboards with many simultaneous filters.
- Automated editorial claims generated from data.
- Full long-form/scrollytelling stories. The architecture should anticipate them, but they are a later product phase.
- A CMS-backed authoring workflow. The current implementation is repository-based and file-driven.

---

## 4. Audience

### Primary audience

Portuguese-speaking general readers who enjoy:

- General knowledge and unexpected facts.
- Understanding current or historical subjects visually.
- Sport, economics and other broad-interest topics.
- Sharing interesting, credible information with others.
- Exploring a question without reading an academic report.

No specialist knowledge of statistics or data visualisation should be assumed.

### Core reader jobs

- “Mostra-me algo interessante que eu consiga perceber rapidamente.”
- “Ajuda-me a perceber o que este número significa e como se compara.”
- “Quero explorar uma variável sem ter de aprender uma ferramenta.”
- “Quero confirmar de onde vieram estes dados.”
- “Quero encontrar outras publicações sobre este assunto.”
- “Quero partilhar esta descoberta de uma forma visual.”

---

## 5. Editorial voice

The voice is a mix of **curious** and **journalistic**:

- Clear, informed and approachable.
- Interested in surprising patterns, without manufacturing surprise.
- Confident when the evidence is strong and explicit about uncertainty.
- Neutral in the presentation of facts, while still allowing editorial framing.
- Free from academic jargon, clickbait and exaggerated conclusions.
- Written in European Portuguese, not mechanically translated Brazilian Portuguese.

### Editorial writing guidelines

- Prefer a precise question or conclusion as the title.
- Introduce the visual and the main insight early.
- Define uncommon metrics and units in plain language.
- Distinguish correlation, comparison and causation.
- State important exclusions, assumptions or gaps.
- Use local number and date formats, for example `1 250,5`, `26 de julho de 2026` and `€`.
- Do not imply that the latest available dataset represents the current day; expose the data period explicitly.

---

## 6. Content strategy

### Initial content unit: visual post

A visual post is a self-contained publication built around one main visual question. It may include additional supporting visuals, annotations and text.

Examples:

- A line chart with a country or metric selector.
- A football comparison with a competition and season switcher.
- A map with a year selector.
- A diagram showing the relationship between several concepts.
- A ranked bar chart that can switch between absolute and per-capita values.
- A static visual explanation supported by short contextual paragraphs.

### Future content unit: data story

A data story will combine multiple sections and visualisations in a guided narrative. The first release does not need a story-specific public layout, but the content schema should support ordered content blocks so that this can be added without redesigning the core model.

### Taxonomy

Subjects are deliberately unrestricted.

- **Categories** are broad editorial areas, such as `Desporto`, `Economia` or `Sociedade`.
- **Tags** describe specific concepts, places, entities or events, such as `Benfica`, `habitação`, `Portugal` or `Mundial 2026`.
- **Collections** are curated sequences or thematic packages, such as `Portugal em números`, `Mundial 2026` or `Eleições portuguesas`.

Categories must be created and changed editorially. They must not be defined as a fixed enum in application code.

### Taxonomy rules

- Every published post must have exactly one primary category.
- A post may optionally have secondary categories.
- A post should normally have between two and six tags, but this is guidance rather than a hard technical limit.
- A post may belong to zero or more collections.
- A collection has a manually controlled order; it is not only an automatic category feed.
- Category and tag renaming must preserve old URLs through redirects or stable identifiers.

---

## 7. Information architecture

### Primary navigation

- **Início**
- **Recentes**
- **Explorar**
- **Categorias**
- **Coleções**
- **Pesquisar**
- **Sobre**

On small screens, search should remain immediately accessible even when the remaining navigation is collapsed.

### Proposed public routes

| Route | Purpose |
|---|---|
| `/` | Homepage |
| `/recentes` | Reverse-chronological publication archive |
| `/explorar` | Browse and filter all posts |
| `/pesquisar?q=` | Search results |
| `/categorias` | Category index |
| `/categorias/:slug` | Category landing page |
| `/etiquetas/:slug` | Tag landing page |
| `/colecoes` | Collection index |
| `/colecoes/:slug` | Curated collection page |
| `/publicacoes/:slug` | Individual post |
| `/sobre` | Publication mission, editorial standards and sourcing policy |
| `/metodologia` | General data and visualisation methodology |
| `/privacidade` | Privacy information |

Exact route names can change during implementation, but URLs must be readable, stable and canonical.

---

## 8. Page specifications

### 8.1 Homepage

The homepage answers two questions: “What is new?” and “What else can I discover?”

Required sections:

1. **Brand introduction**
   - Short positioning line.
   - No author biography or portrait.
2. **Latest post**
   - Strong visual preview, title, summary, category and publication date.
   - The latest post is the default hero; an editor may override it with a featured post.
3. **Recent posts**
   - Reverse chronological order.
   - Visual cards with title, image/visual preview, category, date and short description.
   - Pagination or a “Ver mais” pattern; do not require infinite scroll.
4. **Explore by category**
   - Dynamic list based on currently active categories.
5. **Featured collections**
   - Curated by the editor.
6. **Optional discovery prompt**
   - A lightweight “Surpreende-me” action may open a random published post.

The homepage must remain credible and useful with as few as three published posts and scale to hundreds.

### 8.2 Recent posts

- Reverse-chronological archive.
- Clear year/month grouping when the archive becomes long.
- Paginated URLs that can be linked and indexed.
- No popularity ranking should displace the chronological default.

### 8.3 Explore

The main discovery surface for readers who do not know an exact title.

Required filters:

- Category.
- Tag.
- Collection.
- Content type, when stories are introduced.
- Publication date range.
- Data geography, if available in metadata.

Required sorting:

- Most recent, default.
- Oldest.
- Most viewed, only after reliable analytics exist.

Filter state must be reflected in the URL so results can be shared and browser navigation works correctly.

### 8.4 Search

- Search titles, summaries, main text, category names, tags, collection names and source names.
- Use accent-insensitive matching where appropriate, for example `eleicoes` should find `eleições`.
- Support common partial terms and minor spelling differences.
- Display the matched context where useful.
- Allow category and date filtering within results.
- Provide a helpful empty state with alternative terms and category links.
- Search state must be represented in the URL.

### 8.5 Category and tag pages

- Name and optional short description.
- Reverse-chronological list of associated posts.
- Related tags or categories when enough content exists.
- Category pages may feature one manually selected post.
- Tag pages should remain simpler and primarily support discovery.

### 8.6 Collection page

- Collection title, description and cover visual.
- Optional explanation of the collection's purpose.
- Manually ordered post sequence.
- Clear progress/count, for example `3 de 8 publicações`.
- Support ongoing collections without implying that they are finished.
- Show the collection’s last update date.

### 8.7 Post page

The post page is the core product experience.

Required structure:

1. Breadcrumb or category context.
2. Title and concise standfirst/summary.
3. Primary category and tags.
4. Publication date, last updated date and data period.
5. Main visualisation.
6. Lightweight controls, where applicable.
7. A plain-language “O que mostram os dados” summary.
8. Optional contextual text and supporting visuals.
9. Notes/methodology.
10. Sources.
11. Correction/update note when materially changed.
12. Share actions and downloadable social assets where public download is enabled.
13. Related posts based on curated relationships first, taxonomy second.
14. Previous/next navigation when the post belongs to a collection.

### 8.8 About and methodology

The publication does not reveal the editor’s identity in the first release.

The About page should explain:

- What A Bunch of Dados is.
- Its editorial intent.
- How subjects are selected.
- Its standards for sources, corrections and updates.
- A generic contact channel when one becomes available.

The methodology page should explain, in reader-friendly language:

- How data is collected and transformed.
- How rounding and missing values are handled.
- The difference between source data and editorial calculations.
- Why visual encodings may change between desktop and mobile.
- How errors can be reported.

---

## 9. Visualisation experience

### Supported presentation types

The platform must support both standard and custom visual blocks:

- Bar, line, area, dot and scatter charts.
- Maps.
- Tables.
- Timelines.
- Diagrams and relationship graphics.
- Ranked lists and visual comparisons.
- Static images or SVG graphics.
- Custom interactive visualisations.

This list is a capability direction, not a requirement to build a universal chart builder in the first release.

### Interaction guidelines

- A visualisation should usually expose no more than one to three primary controls.
- Typical controls: metric, geography, time period, unit or comparison group.
- Controls must use clear labels and sensible defaults.
- The default state must already communicate the post's main editorial point.
- A selected state should be linkable when technically reasonable, using URL parameters or a fragment.
- The currently selected state should be available to the social-export system.
- Hover may provide detail, but essential information must also be available by keyboard and touch.
- Animations must be short, purposeful and respect reduced-motion preferences.
- Avoid three-dimensional charts and misleading truncated axes unless clearly justified and disclosed.

### Responsive behaviour

- Every visual requires an intentional mobile layout; simple desktop scaling is insufficient.
- Labels may be shortened or repositioned, but meaning must be preserved.
- When a visual cannot remain legible on mobile, use an alternative composition or a horizontally scrollable detail view with clear affordance.
- Social export layouts are separate compositions and must not be screenshots of the responsive webpage.

### Accessibility

Every main visual must include:

- A concise textual summary of the main finding.
- A descriptive accessible name.
- Sufficient colour contrast.
- A palette that does not rely on red/green distinction alone.
- Keyboard-operable controls.
- A data table or equivalent structured representation when the underlying information is tabular.
- Units and time periods in visible labels.

---

## 10. Post content model

The model below is conceptual. The current implementation maps it to local TypeScript/React files; a database or CMS is not required for the current public site.

### Post

| Field | Required | Notes |
|---|---:|---|
| `id` | Yes | Stable internal identifier |
| `slug` | Yes | Human-readable, unique and redirectable |
| `status` | Yes | `draft`, `scheduled`, `published`, `unlisted`, `archived` |
| `type` | Yes | Initially `visual_post`; later `data_story` |
| `title` | Yes | pt-PT |
| `summary` | Yes | Used on cards, search and metadata |
| `primary_category_id` | Yes | Exactly one |
| `secondary_category_ids` | No | Optional |
| `tag_ids` | No | Flexible taxonomy |
| `collection_memberships` | No | Includes manual order |
| `published_at` | For publication | Public publication date |
| `updated_at` | Yes | Automatically maintained |
| `data_period` | Yes | Human-readable period represented |
| `featured_visual_id` | Yes | Main page/card visual |
| `content_blocks` | Yes | Ordered visual, text, callout and media blocks |
| `key_takeaway` | Yes | Plain-language main finding |
| `methodology` | Conditional | Required when transformations or non-obvious choices affect interpretation |
| `source_ids` | For publication | At least one source |
| `related_post_ids` | No | Manual editorial relationships |
| `seo` | No | Override title, description and canonical data |
| `social_config` | No | Platform-specific overrides |
| `revision_note` | Conditional | Required for material published changes |

### Source

| Field | Required | Notes |
|---|---:|---|
| `id` | Yes | Stable identifier |
| `name` | Yes | Organisation, publication or dataset |
| `title` | Yes | Specific dataset/report/page |
| `url` | Yes | Link to the most direct available source |
| `publisher` | No | When different from name/title |
| `published_at` | No | Source publication date |
| `accessed_at` | Yes | Date checked by the editor |
| `data_period` | No | Period covered by this source |
| `licence` | No | Include when known |
| `notes` | No | Limitations or interpretation notes |

### Visualisation

| Field | Required | Notes |
|---|---:|---|
| `id` | Yes | Stable identifier |
| `kind` | Yes | Standard chart, map, diagram, custom, image, table |
| `title` | Yes | Visible title |
| `subtitle` | No | Metric/context |
| `data_reference` | Yes | Embedded data, dataset ID or query reference |
| `default_state` | Yes | Editorially selected initial view |
| `available_controls` | No | Allowed variables and values |
| `annotations` | No | Editorial highlights |
| `unit` | Conditional | Required for quantified values |
| `note` | No | Caveats visible near the visual |
| `source_ids` | Yes | May inherit post sources but must be traceable |
| `accessibility_summary` | Yes | Describes the main meaning |
| `table_representation` | Conditional | Required where applicable |
| `social_export_rules` | No | Crop, focus and platform overrides |

### Content blocks

The ordered block structure should anticipate:

- `visualisation`
- `text`
- `heading`
- `callout`
- `quote`
- `image`
- `table`
- `methodology_note`
- `source_list`
- Future: `story_step`

Unknown block types should fail safely in preview rather than silently disappearing after publication.

---

## 11. Editorial validation and publishing rules

A post cannot move to `published` unless:

- Title and summary are present.
- It has a primary category.
- It has a featured visual.
- It includes a key takeaway.
- A data period is specified.
- At least one valid source URL exists.
- Every main visual has a source relationship.
- Every main visual has an accessibility summary.
- Required units are present.
- Social/SEO preview metadata can be generated.
- Broken internal references have been detected.

Recommended pre-publication checks:

- Links respond successfully.
- Source access dates are recent enough for the topic.
- The mobile visual layout has been reviewed.
- The data table matches the visual.
- Number, currency and date formatting use pt-PT conventions.
- Claims in title, summary and takeaway are supported by the data.

### Updates and corrections

- Minor spelling or layout changes update the technical timestamp but do not require a public revision note.
- A data refresh updates `updated_at`, the data period and affected social assets.
- A change that materially alters the conclusion requires a visible revision note.
- Existing URLs must remain stable.
- Previous values or post revisions should remain recoverable internally.

---

## 12. Social media support

The first release should incorporate social preparation without attempting to automate the complete Instagram or X publishing workflow.

### Product outcome

For each post, the editor can create downloadable, platform-ready visual assets that retain the publication’s visual identity, core insight and source attribution.

### Initial output presets

Presets must be configurable rather than permanently hard-coded, because platform guidance can change.

| Preset | Initial composition |
|---|---|
| Instagram portrait | One self-contained vertical visual |
| Instagram carousel | Cover, one or more insight slides, context/method slide and sources/final slide |
| X landscape | One concise landscape visual with a strong title and legible chart |
| Link preview | Open Graph/social card for the post URL |

### Social export requirements

- Use purpose-built templates, not browser screenshots.
- Pull title, summary, visual, source label, publication mark and URL from structured post data.
- Allow short platform-specific title and caption overrides.
- Allow the editor to choose the default or a selected interactive state.
- Preserve adequate font sizes and contrast at export dimensions.
- Include discreet but legible source attribution.
- Include the A Bunch of Dados brand/URL.
- Preview safe areas before export.
- Export at high quality in PNG; optionally SVG where the visual and licensing allow it.
- Generate deterministic file names.
- Mark an asset stale when the post data, title, visual or source changes.
- Store a lightweight export manifest so future Instagram and X skills can identify:
  - Platform and preset.
  - Post and visualisation identifiers.
  - Selected visual state.
  - Caption suggestion.
  - Source text.
  - Generated file path or asset reference.
  - Generation timestamp and content version.

### Caption assistance

The system may prepare, but must not automatically publish:

- A concise opening hook.
- One or two sentences of context.
- Source attribution.
- Post URL.
- Optional topic hashtags.

Captions must remain editable and should not introduce claims absent from the post.

### Public sharing

- Native share sheet on supported mobile devices.
- Copy-link action with confirmation.
- Direct intent links where stable and useful.
- Correct Open Graph metadata and preview image.
- Sharing analytics must not expose personal reader data unnecessarily.

---

## 13. Visual and brand direction

### Desired character

**Curious + journalistic.**

The site should feel like a contemporary publication, not a business intelligence dashboard, academic portal or personal blog.

### Directional design rules

- Editorial typography with excellent support for Portuguese characters.
- Strong visual hierarchy and generous reading space.
- A restrained neutral base with a more expressive data palette.
- Colour should communicate categories or data meaning consistently, not decorate every surface.
- Cards should resemble editorial objects and show enough of the visual to inspire curiosity.
- Data labels, axes, legends and source notes are first-class typography.
- Rounded or playful details are acceptable in moderation; credibility should remain intact.
- Avoid a wall of equally weighted cards.
- Avoid dense dashboard navigation, neon “tech” aesthetics and generic corporate illustration.
- Dark mode is optional, not required for initial launch; visualisations must define behaviour before it is enabled.

### Core reusable components

- Site header and compact mobile navigation.
- Search overlay/page.
- Post card variants: hero, standard, compact and related.
- Category and tag chips.
- Collection card and collection progress.
- Editorial metadata row.
- Visualisation frame.
- Visual controls.
- Accessible data table disclosure.
- Key-takeaway callout.
- Source list and methodology disclosure.
- Share/export actions.
- Empty, error, loading and no-JavaScript states.

---

## 14. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The homepage lists recent published posts in reverse chronological order. |
| FR-02 | An editor can optionally feature a post without changing publication dates. |
| FR-03 | Readers can browse all active categories. |
| FR-04 | Readers can open category, tag and collection landing pages. |
| FR-05 | Readers can search across structured metadata and post content. |
| FR-06 | Readers can filter the explore and search views. |
| FR-07 | Search/filter state is represented in the URL. |
| FR-08 | A post supports ordered visual, textual and supporting content blocks. |
| FR-09 | A post can display light interactive controls defined by its visualisation. |
| FR-10 | Visualisation state can be linkable when supported by that visual. |
| FR-11 | Every published post displays sources. |
| FR-12 | Publication validation blocks posts without required source information. |
| FR-13 | Every post displays publication date, last update and data period. |
| FR-14 | Every main visual provides an accessible summary and equivalent data where applicable. |
| FR-15 | Post URLs and canonical metadata are stable. |
| FR-16 | The application generates social/link preview metadata for every post. |
| FR-17 | The editor can prepare Instagram, X and link-preview assets from structured post content. |
| FR-18 | Social assets are flagged for regeneration after relevant content changes. |
| FR-19 | Posts can be related manually and automatically by taxonomy. |
| FR-20 | Collections support manual post order and ongoing status. |
| FR-21 | The system supports drafts, scheduled publication, published, unlisted and archived states. |
| FR-22 | Material post changes support a public revision note. |
| FR-23 | Category/tag slug changes preserve inbound links. |
| FR-24 | The public experience contains no visible personal editor identity. |
| FR-25 | All public interface copy is pt-PT. |

---

## 15. Non-functional requirements

### Accessibility

- Target WCAG 2.2 AA.
- Full keyboard navigation.
- Visible focus states.
- Semantic headings and landmarks.
- Text alternatives and summaries for visuals.
- Minimum target sizes suitable for touch.
- Reduced-motion support.

### Performance

- Prioritise the main post visual and essential editorial content.
- Lazy-load below-the-fold interactive visualisations.
- Avoid loading a complete charting library for static diagrams.
- Set explicit media dimensions to minimise layout shift.
- Target “good” Core Web Vitals on representative mobile devices.
- Post text, sources and key takeaway should remain readable if non-essential JavaScript fails.

### SEO and discoverability

- Server-render or statically render indexable public content.
- Unique page title and description.
- Canonical URLs.
- Open Graph and social metadata.
- XML sitemap and RSS feed for new posts.
- Structured data appropriate to an article, including publication and modification dates.
- Category and collection pages should be indexable; internal search result pages should normally not be indexed.
- Redirect history for changed slugs.

### Security and privacy

- Publishing and social-export tools require authentication even with one editor.
- Draft and preview URLs must not become publicly indexable.
- Sanitize rich text and embedded content.
- Restrict allowed data/file types and validate uploaded assets.
- Use privacy-conscious analytics and a consent model appropriate to the selected tooling.
- Do not expose unpublished datasets or private source notes through public application payloads.

### Reliability

- A failure in one interactive visual should not make the complete post unreadable.
- Broken or missing social assets must fall back to a valid generic preview.
- Preserve published versions or revision history sufficiently to recover accidental changes.
- Back up content and metadata according to the chosen storage architecture.

---

## 16. Analytics

Analytics should answer whether readers discover, understand and continue exploring content.

### Core events

| Event | Key properties |
|---|---|
| `post_viewed` | Post, category, collection referral, entry source |
| `visual_interacted` | Post, visual, control, previous/new value |
| `data_table_opened` | Post, visual |
| `search_performed` | Normalised query, result count |
| `explore_filter_changed` | Filter type/value |
| `post_shared` | Post, channel/action |
| `source_opened` | Post, source |
| `related_post_opened` | Source post, destination post |
| `collection_post_opened` | Collection, position, post |
| `social_asset_exported` | Internal editor event: platform, preset, content version |

Do not send raw sensitive search text to third parties without review. Define retention and consent behaviour before enabling analytics in production.

### Initial success indicators

No numeric targets are set yet. Establish a baseline for:

- Published posts and publishing frequency.
- Organic and social traffic per post.
- Returning readers.
- Search success rate.
- Movement from one post to another.
- Visual interaction rate.
- Source-link usage.
- Social click-through to the original post.
- Share/export usage by platform.

Page views alone should not be treated as the primary measure of product quality.

---

## 17. Authoring-system boundary

The current authoring workflow is repository-based. Articles, metadata, datasets and visual components are committed as code and static assets.

Deferred alternatives may include:

- Repository-based Markdown/MDX plus structured data files.
- A headless CMS.
- A custom editor backed by a database.
- A hybrid approach for prose, datasets and bespoke visual code.

### Contract required from any selected solution

It must:

- Implement the post/source/visualisation model or a compatible mapping.
- Validate publication rules.
- Preview unpublished and scheduled content.
- Support structured content blocks.
- Preserve source relationships.
- Store or reference visual data safely.
- Trigger site rebuild/revalidation as necessary.
- Trigger or mark social exports after relevant changes.
- Preserve stable IDs and revisions.
- Avoid coupling all visualisations to one generic chart schema; custom visuals must remain possible.

The current ADR records the file-driven baseline. A CMS decision should be revisited only if the editorial workflow needs non-developer publishing, draft review outside Git, scheduled publishing, uploaded media management or database-backed search.

---

## 18. Suggested delivery plan

The requested first version is complete rather than a minimal landing page. Delivery can still be split into coherent increments.

### Increment 1: publication foundation

- Brand foundations and responsive shell.
- Post, source and taxonomy models.
- Homepage, recent archive and post page.
- Standard visualisation frame with one representative interactive chart.
- Publication validation.
- Basic SEO, accessibility and analytics.
- Initial content workflow selected with engineering.

### Increment 2: discovery

- Search.
- Explore filters.
- Category and tag indexes/pages.
- Collections and curated ordering.
- Related posts.
- RSS and complete sitemap.

### Increment 3: social preparation

- Social template system.
- Instagram portrait and carousel presets.
- X landscape preset.
- Export manifest for future skills.
- Caption preparation.
- Stale-asset detection and regeneration.

### Increment 4: production hardening

- Scheduled/unlisted/archived states.
- Revision notes and recovery.
- Redirect management.
- Performance and accessibility audit.
- Analytics validation.
- Empty/error/fallback states.

### Later: data stories

- Story-specific content blocks.
- Guided narrative navigation.
- Scrollytelling only where editorially justified.
- Shared visual state across story steps.
- Story-aware social carousel generation.

---

## 19. Launch readiness

The complete first release is ready to launch when:

- All required public routes work on mobile and desktop.
- Recent posts, categories, tags, collections and search are populated and usable.
- At least one post demonstrates each important visual capability selected for launch.
- Publication is blocked when mandatory sources or accessibility information are missing.
- Every live post has working metadata and a social preview.
- Instagram and X export presets have been tested with real post content.
- Core flows pass keyboard and screen-reader review.
- Broken links and source links have been checked.
- Performance has been measured on representative mobile conditions.
- Analytics events have been verified without duplicate firing.
- Draft content cannot be indexed or retrieved publicly.
- Redirects, error pages, backups and recovery procedures exist.
- Legal/privacy text matches the tools actually deployed.

### Recommended launch content

Aim for **six to ten strong posts**, distributed across at least three categories, plus one curated collection. This is editorial guidance, not a technical launch blocker.

---

## 20. Acceptance scenarios

### Discover the latest post

**Given** several posts are published  
**When** a reader opens the homepage  
**Then** the newest post is prominent and the remaining recent posts appear in reverse chronological order.

### Find a specific subject

**Given** posts exist about football in Portugal  
**When** a reader searches for `futebol portugal` or opens the relevant tag  
**Then** matching posts are shown with enough context to choose one.

### Explore a visual

**Given** a post supports switching between absolute and per-capita values  
**When** the reader changes the metric  
**Then** the visual, labels, accessible summary and linkable state remain consistent.

### Verify a claim

**Given** a reader reaches the end of a post  
**When** they inspect its sources  
**Then** they can see the source title, publisher, direct link, access date and relevant data period.

### Prevent unsupported publication

**Given** a draft has a chart but no source  
**When** the editor attempts to publish it  
**Then** publication is blocked and the missing source is identified clearly.

### Prepare an Instagram carousel

**Given** a complete published or previewable post  
**When** the editor selects the Instagram carousel preset  
**Then** the system prepares editable slides using the post’s structured title, visual state, context and sources, and exports a manifest that future automation skills can consume.

### Update published data

**Given** a post receives a newer dataset  
**When** the editor updates the data period and visual  
**Then** the page shows the new update date, affected social assets are marked stale and a revision note is requested if the conclusion changed materially.

---

## 21. Decisions already made

| Decision | Outcome |
|---|---|
| Market and language | Portuguese market; European Portuguese |
| Audience | Curious general readers |
| Subject scope | Open; sport and economics are expected |
| Editorial tone | Mix of curious and journalistic |
| Initial format | Visual-first posts with optional text |
| Interactivity | Light, mainly switching variables and context |
| Stories | Later phase, anticipated in the model |
| Publishers | One editor initially |
| Public editor identity | Not shown initially |
| Sources | Required for every published post |
| Discovery | Categories, tags, search and collections |
| Data freshness | Publication, update and data-period information |
| Social media | Instagram and X preparation included; dedicated skills later |
| Authoring workflow | Deferred to an engineering discussion |
| Release ambition | Complete first version, delivered incrementally |

---

## 22. Open engineering and design decisions

These do not block product specification but must be resolved before implementation of the affected area:

1. Application framework and hosting architecture.
2. Authoring and preview workflow.
3. Content/data storage and dataset size limits.
4. Standard visualisation library or libraries.
5. Boundary between reusable charts and custom visual code.
6. Search implementation and indexing strategy.
7. Social rendering technology and asset storage.
8. Analytics provider and consent requirements.
9. Authentication for the private editor surface.
10. Brand identity: logo, final palette, typography and final tagline.
11. Licensing policy for original visualisations, transformed data and downloadable assets.
12. Contact and correction-reporting channel.

---

## 23. Instructions for Codex

When using this specification for implementation:

1. Treat sections 1–17 as product requirements and section 18 as the preferred delivery order.
2. Keep categories derived from the currently published local content until a dynamic authoring system exists.
3. Do not expose the editor’s personal identity in public UI or metadata.
4. Do not add a CMS or database silently. Present the authoring/storage trade-offs and record the agreed decision.
5. Build one complete representative post path before generalising the chart system.
6. Keep visualisations extensible: standard charts and bespoke visual components must coexist.
7. Use pt-PT for all public-facing interface copy, examples, dates and formatting.
8. Treat sources and visual accessibility data as publication requirements, not optional decorations.
9. Keep social templates independent from webpage screenshots and expose a stable export manifest.
10. For every increment, implement responsive, error, empty, loading, accessibility and metadata states alongside the happy path.
11. Add automated tests around publication validation, taxonomy routing, search/filter URL state and social-manifest generation.
12. If a technical choice conflicts with a product requirement, surface the conflict before narrowing the requirement.

---

## 24. Benchmark notes

The product direction borrows patterns, not branding or layout:

- [Our World in Data](https://ourworldindata.org/) demonstrates the value of separating recent editorial work, topic exploration, interactive charts and source context.
- [Information Is Beautiful](https://informationisbeautiful.net/) demonstrates broad subject coverage, visual-first discovery, interactive graphics, visible datasets and continuously updated/revisioned work.

A Bunch of Dados should remain smaller, Portuguese-first and more editorially personal in topic choice, while presenting itself as an independent publication rather than a personal profile.
