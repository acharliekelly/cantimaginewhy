# 0001. Use structured artwork metadata

**Status** — Accepted by Charlie, December 28, 2026. The target ownership is not yet fully implemented or migrated.

**Original audit** — December 3, 2026

**Ownership proposal revised** — December 24, 2026. See [ADR 0002](0002-artwork-image-relationships.md) for the relationship decision and experiment.

## Original context (December 2026 audit)

The gallery receives Cloudinary image records and still reads descriptive fields from `context.custom`. The versioned catalog already supplies titles and purchase details for some works. A catalog title can therefore appear in the artwork detail panel while thumbnail labels, zoom captions, and title sorting still use the legacy caption. The [metadata audit](../../CLOUDINARY_METADATA_AUDIT.md) records a public Plein Air response that includes structured metadata, alongside older assets with sparse values and examples where both sources need reconciliation.

## Decision

The December 2 proposal kept catalog titles and purchase information in Git and anticipated retiring all contextual reads. The revised proposal supersedes those two recommendations. Charlie and Studio need to manage artwork from any device without a repository edit or deployment.

**Current behavior.** The [reader](../../src/utils/imageContext.js) gives catalog titles and purchase details precedence where applicable. It uses structured metadata with legacy fallback for other mapped values. Catalog image labels, descriptions, alt text, aliases and watermark rules still affect presentation. Preserve current ownership for each field until its replacement has been reconciled and verified.

**Target.** Cloudinary owns artwork content, including titles, purchase details, image-specific exceptions and relationships. GitHub owns the schema, validation and interpretation rules. Prefer typed fields addressed by stable field ID. Use documented contextual values for relationships and other approved exceptions. Retire obsolete fallback keys individually after verification. Never clear all context to retire legacy fields.

**Transition.** Reconcile conflicting sources with Charlie and Studio before switching readers. Preserve explicit unavailability and intentional blanks so stale fallback values cannot reappear. Verify public delivery and current and historical links before removing catalog dependencies. Album and filter tags continue to control gallery membership independently of relationship retrieval.

## Legacy field mapping

- **`caption` → `metaTitle`.** Preserve the approved catalog image or work title during migration. Use the same resolved title in details, thumbnail labels, zoom, and title sorting.
- **`alt` → `metaCaption`.** Preserve the existing visible caption. Reserve a distinct field for image alt text. Distinguish artwork descriptions, image composition and style, and captions specific to a relationship.
- **`completed`, `year` → `metaDateCompleted`, `metaCompletionYear`.** The public list returns a date string and an integer year. Preserve year-only records and review conflicting values before selecting the authoritative date or year.
- **`location`, `geotag` → `metaLocation`, `metaGeotag`.** Reconcile coordinates with the local lookup, including records where the lookup is the only populated source.
- **`medium`, `size` → `metaMedium`, `metaDimensionNotes`.** Dimension notes matched every populated legacy size in the four public lists. `metaSizeLength` and `metaSizeWidth` are integers. Confirm units before using them to generate display text.
- **`original`, `price`, `faa` → `metaAvailability`, `metaOrigPrice`, `metaPrintReference`.** The `original` option controls original availability. The `products` option is separate, and a print link needs its own reference. Preserve catalog purchase decisions, including distinct print references for individual views, through verified cutover.
- **`alb-order` → `metaGalleryOrder`.** Check assets appearing in more than one manually ordered gallery before assuming one order value fits them all.
- **`key`, `ref` → `metaKey` on the artwork and `metaProcessReference` on the photo.** These keys support legacy discovery. The current panel orders by filename. Review order ties before translating sequences to explicit relationships under ADR 0002.
- **`album` → existing tag-based membership.** Inventory any meaningful album values and reconcile them with gallery tags. Active gallery membership already comes from tags.
- **`framed`.** Three Places assets carried this legacy field. No corresponding field was registered, and the site has no reader for it. Decide whether to preserve the framing information before clearing legacy data.

## Public delivery and catalog coverage (December 3 snapshot)

The Cloudinary Admin API returned the registered field definitions. Every asset in the public [Plein Air album](https://res.cloudinary.com/cantimaginewhy/image/list/plein-air-acrylic.json) (55), [Places filter](https://res.cloudinary.com/cantimaginewhy/image/list/subj-place.json) (160), [Artistic Process list](https://res.cloudinary.com/cantimaginewhy/image/list/onsite.json) (293), and [Cards album](https://res.cloudinary.com/cantimaginewhy/image/list/cards.json) (109) carried a `metadata` array keyed by each entry's `external_id`. Dates are strings, integers are numbers, enums return option objects, and sets return arrays of option objects.

Comparing populated legacy values with blank structured destinations, then checking the [catalog](../../src/catalog/index.js) by current and legacy image ID and archive alias, produced these results. Counts are unique public IDs per field across the four lists.

- **Titles and print references.** The catalog matches all 28 missing `metaTitle` values and all 13 missing `metaPrintReference` values. These gaps need a catalog-aware reader across gallery surfaces.
- **Original availability.** The two Celia Castle faces are cataloged and the catalog already treats their originals as unavailable. Ten uncataloged images with blank `metaAvailability` also have legacy original values that do not offer an original. Preserve that behavior and use the print reference independently when checking product links.
- **Original price.** Autumn Woods (`art/autumn_woods`) was sold. Its structured availability is products-only. The obsolete legacy `price` was removed from Cloudinary and verified through the Admin API. The structured and catalog prices are blank.
- **Process association.** `photos/onsite-the_chemistry-5` has order 5 and lacks both legacy and structured references. Confirm its artwork before filling `metaProcessReference`. Review repeated order values in `cambridge_common`, `footbridge_dam`, and `capitol`.

This comparison covers gaps with a populated legacy value and the observed process exception. Check other galleries, local coordinate fallbacks, and discrepancies between populated values before cutover.

## Outstanding implementation and verification before removing legacy reads

1. Extend the public-response comparison to the remaining gallery entry points. Record missing values, discrepancies, and intentional blanks.
2. Review First Parish for coordinates, Midwinter for overlapping date and coordinate values, a sparse older work for missing fields, a cataloged multi-view card for titles and links, and a complete process series for photo relevance and order.
3. In the running site, compare title and caption display, completion and curated sorting, location, purchase and print controls, process photos, and links using both current and aliased public IDs. Check that a year-only record retains its year and that missing details render sensibly.
4. Confirm the migrated values or intentional blanks for assets that the site will still read at cutover. Check all gallery entry points when verifying retirement, including albums, filters, and featured galleries. Search the production source for remaining legacy context readers and update affected fixtures when switching the code.

Keep legacy source values available during migration so discrepancies can be investigated.
