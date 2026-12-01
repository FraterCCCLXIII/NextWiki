# Cosmographica Minimal Architecture and Migration Plan

Status: proposed. This is a documentation-only plan; it does not change the current application.

## 1. Target shape

Cosmographica should have four durable record types and one rendering model:

| Record | Meaning | Current implementation to reuse or adapt |
| --- | --- | --- |
| **Thing** | A named referent: object, person, event, period, tradition, lesson, or concept. | `packages/db/src/schema/kosmo.ts` → `kosmo_entities`; existing `kind`, `type`, `summary`, `data`, time fields, and external IDs remain useful. |
| **Statement** | A typed assertion about one or more Things, including literal values, dates, relations, qualifiers, and stance. | `kosmo_claims` plus `kosmo_claim_sources`; improve read/write contracts before changing storage. |
| **Source** | A citable work, dataset, inscription, archive, URL, or edition with provenance and trust metadata. | `kosmo_sources` and `packages/db/src/seeds/kosmo/sources-registry.ts`; expand locators and bibliographic fields as needed. |
| **Collection** | A named, ordered, reusable set of Things/Statements with scope and presentation metadata: dataset, saved research set, or page layout. | Currently represented by timeline dataset fields, taxa, hard-coded route data, and wiki pages. Introduce a first-class collection abstraction gradually rather than treating every route or widget as a collection. |

The UI should render a **widget** from a shared typed query contract. A custom page is a saved arrangement of widgets and their configuration, not a new page type with bespoke data behavior.

## 2. Shared query contract

Every reusable widget consumes the same conceptual contract, whether the query is served by SQL, a static adapter, or a future API:

```ts
type QueryContract<TQuery, TConfig, TSelection, TResult> = {
  scope: {
    collection?: string;
    thingIds?: string[];
    statementTypes?: string[];
    sourceIds?: string[];
    permissions?: string[];
  };
  query: TQuery;
  configuration: TConfig;
  selection?: TSelection;
};

type QueryResult<TResult> = {
  data: TResult;
  facets?: Record<string, unknown>;
  provenance?: unknown[];
  warnings?: string[];
};
```

The exact TypeScript shapes should live in a shared Kosmo contract module, not inside a widget. The required conceptual fields are:

- `scope`: which collection, Things, Statements, Sources, permissions, or time domain are eligible;
- `query`: the semantic request, such as a search, time window, relation traversal, or entity lookup;
- `configuration`: presentation-independent options such as sort, limit, grouping, and field selection;
- `selection`: the current user focus, such as selected Thing IDs, a time range, or a selected relation;
- result metadata: stable IDs, warnings, facets, and provenance sufficient for a widget to explain what it rendered.

### Widget rules

1. A widget owns rendering, interaction, and local view state only.
2. A widget must not own a unique database table, seed, source registry, business rule, or hidden query language.
3. Query semantics belong in a shared server-side query module; configuration is validated before execution.
4. Widgets receive typed results and callbacks; they do not infer historical meaning from display strings.
5. A widget may provide a default configuration, but a saved page stores the configuration explicitly.
6. Provenance and warnings travel with query results so a compact view cannot silently discard evidence quality.

### Review state is not confidence

Do not use one label for both data stewardship and historical judgment. A record may be **under research** because its source has not been checked, while the underlying event remains plausible; conversely, a reviewed source may still support a low-confidence claim. Store these separately:

- `reviewStatus`: `under-research`, `in-review`, `reviewed`, or `rejected`;
- `sourceBasis`: primary, contemporary external, later literary, scholarly secondary, structured dataset, or generated;
- `confidence`: only when a reviewer has made an explicit claim-level epistemic assessment, with a rationale.

Agents and widgets must not infer “false,” “discard,” or “unsupported” from `reviewStatus: under-research`. They should surface the status and request source review instead.

## 3. Recommended boundaries

These are target boundaries, not existing directories to create all at once.

### Data and contracts

- `packages/db/src/schema/kosmo.ts`: persistence for Things, Statements, Sources, and eventual Collections. Keep foreign keys and indexes here.
- `packages/db/src/seeds/kosmo/`: domain importers and source registries. Importers normalize external data into the four records; they do not encode widget layout.
- `packages/types/src/kosmo/` or an equivalent shared package: public query contracts, result types, widget/page configuration schemas, and discriminated unions. Avoid duplicating these types in `apps/web`.

### Server query layer

- `apps/web/src/lib/kosmo/queries.ts`: entity/catalogue reads already live here; evolve it into stable Thing/Statement/Source/Collection query functions.
- `apps/web/src/lib/kosmo/timeline-queries.ts`: retain the timeline SQL as an adapter behind the shared contract; do not let timeline-specific SQL leak into components.
- `apps/web/src/lib/kosmo/`: add narrowly scoped modules only when a real boundary is needed, for example `query-contracts`, `collections`, and `provenance`. Keep authorization and validation at this layer/API boundary.

### Rendering layer

- `apps/web/src/components/timeline/`: migrate `TimelineApp`, `TimelineCanvas`, `Views`, and `TimelineStrip` to consume query results/configuration rather than constructing SQL assumptions.
- `apps/web/src/components/kosmo/`: keep entity blocks, pedia, navigation, and embeds as presentation components. `kosmo-block.tsx` should become a thin widget host over the shared contract.
- `apps/web/src/components/layout/`: continue to own `MainLayout`, `WidgetLayout`, and site chrome; do not put Kosmo data rules here.

### Routes and saved pages

- `apps/web/src/app/kosmo/*`: retain existing routes as compatibility entry points. Each route should resolve a saved layout or a built-in layout definition and render the same widget host.
- `apps/web/src/app/[...path]/page.tsx`: keep ordinary wiki pages ordinary. A page containing `{{kosmo:...}}` remains a compatibility path for widget embeds.
- `apps/web/src/app/widget/page/[...path]/page.tsx`: remains the constrained presentation route for embeddable wiki pages, not a second data model.
- `apps/web/src/app/api/kosmo/`: expose typed read endpoints only after their server query functions exist; route handlers should validate contracts and delegate.

## 4. Saved custom pages

A saved page should contain identity, access control, an ordered layout, and widget configurations. It should not contain executable code or a new page kind:

```ts
type SavedKosmoPage = {
  collection: string;
  slug: string;
  title: string;
  widgets: Array<{
    id: string;
    widget: "entity" | "table" | "timeline" | "graph" | "text";
    contract: QueryContract<unknown, unknown, unknown, unknown>;
    layout: { x: number; y: number; width: number; height: number };
  }>;
};
```

The first version may store this as versioned JSON attached to an existing wiki page or Collection record. Do not add a bespoke route for each page. Validate widget names, contract versions, limits, and referenced collections on read and write. A later migration can normalize widget rows if queryable editing or sharing requires it.

## 5. Incremental migration sequence

### Phase 0 — inventory and invariants

- Record the current entry points: `/kosmo`, `/kosmo/timeline`, `/kosmo/pedia`, `/kosmo/domain/[slug]`, `/kosmo/tools/[tool]`, Markdown `kosmo` blocks, `/api/kosmo/entity/[slug]`, and `/api/kosmo/timeline`.
- Freeze current response shapes with fixture tests for `getEntityBySlug`, `getClaims`, `queryTimelineWindow`, `timelineExtent`, and `timelineDatasets`.
- Define the contract version, maximum query limits, permission behavior, and provenance requirements before moving callers.

### Phase 1 — shared read contracts, no storage migration

- Add shared types and runtime validation around the existing `kosmo` query functions.
- Implement adapters: entity lookup, claim lookup, catalogue table, and timeline window.
- Keep current routes and components unchanged except for typed adapter calls.
- Return warnings when data lacks source IDs, confidence, or a stable collection identifier.

### Phase 2 — first widget host and vertical slice

- Use the existing timeline as the first slice because `timeline-queries.ts`, `/api/kosmo/timeline`, and `components/timeline/` already form a coherent boundary.
- Define a `timeline` widget configuration for `from`, `to`, datasets, search text, limit, view, and selected item.
- Make `/kosmo/timeline` resolve a built-in layout containing one timeline widget.
- Keep `TimelineApp` responsible for interaction and visualization only; the host supplies query results and selection updates.
- Verify the existing lanes, branches, selection drawer, dataset filters, and `/api/kosmo/entity/[slug]` links behave identically.

### Phase 3 — migrate entity widgets

- Convert `infobox`, `children`, and `links` in `kosmo-block.tsx` into registered widgets backed by the entity query contract.
- Preserve the Markdown directive parser in `remarkKosmoBlocks.ts` as a compatibility adapter that emits a widget configuration.
- Extend entity payloads to include Source/Statement provenance without changing the directive syntax.

### Phase 4 — page layouts and collections

- Add a saved layout representation associated with an existing wiki page or new Collection record, with optimistic versioning and access checks.
- Migrate `/kosmo`, `/kosmo/pedia`, and domain pages from route-local composition to built-in saved layouts.
- Treat tools under `/kosmo/tools/[tool]` as explicitly legacy/isolated embeds until they can satisfy the shared contract; do not force simulators into the historical data model.
- Add page duplication, preview, and rollback before exposing arbitrary user editing.

### Phase 5 — canonicalize imports and storage

- Map importer outputs to Thing, Statement, Source, and Collection IDs; preserve existing slugs and external IDs.
- Move dataset/lane metadata out of opaque `data` JSON only when a query or editor requires it.
- Backfill Statement source links and collection membership in batches, recording migration version and unresolved rows.
- Remove direct component/API assumptions only after old and new adapters produce equivalent fixtures.

## 6. Compatibility and migration safeguards

- Use additive schema changes and nullable foreign keys first; never rename or reinterpret existing slugs in place.
- Preserve `kosmo_entities`, `kosmo_claims`, `kosmo_sources`, external IDs, wiki page links, and timeline dataset IDs during the transition.
- Version saved layouts and query contracts. Unknown future versions must fail closed with a readable fallback, not execute arbitrary configuration.
- Keep static `apps/web/public/timeline/timeline.json` as a read-only legacy source until the database adapter is verified; label it as a snapshot.
- Run dual reads or fixture comparisons for timeline/entity endpoints before switching production routes.
- Make imports idempotent, retain source retrieval dates, and record skipped/unresolved rows rather than silently dropping them.
- Enforce collection and source permissions server-side; do not trust widget configuration from the browser.
- Bound limits, relation depth, time spans, and selected IDs to prevent expensive or unbounded queries.
- Provide a rollback flag or route-level feature switch for each migrated page.

## 7. Acceptance criteria

The migration is acceptable when:

- every migrated widget consumes the shared contract and has no widget-owned business/data source;
- `/kosmo/timeline` and entity Markdown blocks retain current behavior under fixture comparison;
- saved pages are data/configuration, not new route/page types or executable code;
- a query result identifies its collection scope and exposes source/provenance warnings where available;
- old entity slugs, external IDs, wiki links, timeline dataset IDs, and source records remain resolvable;
- invalid contracts, unauthorized collections, excessive limits, and unknown widget types are rejected server-side;
- import/reseed operations are idempotent and report skipped or unresolved records;
- a user can select a Thing in the first widget slice and open the same canonical entity endpoint/page as today;
- rollback to the legacy route is possible without data loss.

## 8. First vertical slice checklist

1. Add the shared `timeline` contract and runtime validator in the shared type boundary.
2. Wrap `queryTimelineWindow`, `timelineExtent`, and `timelineDatasets` with that contract in `apps/web/src/lib/kosmo/timeline-queries.ts`.
3. Add a single timeline widget host around `apps/web/src/components/timeline/TimelineApp.tsx`.
4. Make `/kosmo/timeline` load a built-in one-widget layout while retaining its URL and query-string compatibility.
5. Return a selected Thing reference and provenance fields through the existing entity route.
6. Add fixture tests for filtering, selection, empty scope, invalid limits, and legacy response equivalence.

This slice proves the architecture with the most mature existing query path while avoiding an early database rewrite or changes to the independent simulator tools.
