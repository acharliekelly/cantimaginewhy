# 0001. Use structured artwork metadata

**Status** — Proposed, December 2, 2026

**Evidence updated** — December 3, 2026

## Context

The gallery receives Cloudinary image records and still reads descriptive fields from `context.custom`. The versioned catalog already supplies titles and purchase details for some works. A catalog title can therefore appear in the artwork detail panel while thumbnail labels, zoom captions, and title sorting still use the legacy caption. The [metadata audit](../../CLOUDINARY_METADATA_AUDIT.md) records a public Plein Air response that includes structured metadata, alongside older assets with sparse values and examples where both sources need reconciliation.

## Proposed decision

Move meaningful legacy context values into typed fields and give each fact one authoritative source. Keep the catalog as the authority for the titles and purchase details it already owns. Use structured Cloudinary fields for those facts on uncataloged works and for descriptive facts the catalog does not own. Resolve values by Cloudinary field ID, since that identifies the field in the delivery response independently of its display label. Once the replacement data reaches the gallery and the behavior below has been verified, remove site reads of legacy context.

Cloudinary tags still determine gallery membership, and image public IDs and catalog aliases still resolve artwork links. Review retirement candidates manually across nametags, knotwork, people, and archive galleries. Retired works stay in Cloudinary and should be unreachable from public galleries. Add new visual descriptions after metadata migration and gallery pruning, then audit the React components before making layout changes.

## Legacy field mapping

- **`caption` → `metaTitle`.** Use the catalog image title or work title where defined. Use the same resolved title in details, thumbnail labels, zoom, and title sorting.
- **`alt` → `metaCaption`.** Preserve the existing visible caption. Reserve a distinct field for image alt text. Work-level subject, composition, and visual style belong to the later description work.
- **`completed`, `year` → `metaDateCompleted`, `metaCompletionYear`.** The public list returns a date string and an integer year. Preserve year-only records and review conflicting values before selecting the authoritative date or year.
- **`location`, `geotag` → `metaLocation`, `metaGeotag`.** Reconcile coordinates with the local lookup, including records where the lookup is the only populated source.
- **`medium`, `size` → `metaMedium`, `metaDimensionNotes`.** Dimension notes matched every populated legacy size in the four public lists. `metaSizeLength` and `metaSizeWidth` are integers. Confirm units before using them to generate display text.
- **`original`, `price`, `faa` → `metaAvailability`, `metaOrigPrice`, `metaPrintReference`.** The `original` option controls original availability. The `products` option is separate, and a print link needs its own reference. Keep existing catalog purchase records authoritative where the app uses them.
- **`alb-order` → `metaGalleryOrder`.** Check assets appearing in more than one manually ordered gallery before assuming one order value fits them all.
- **`key`, `ref` → `metaKey` on the artwork and `metaProcessReference` on the photo.** Use `metaProcessOrder` to sequence photos once ties are reviewed. The current panel matches artwork keys against photo filenames.
- **`album` → existing tag-based membership.** Inventory any meaningful album values and reconcile them with gallery tags. Active gallery membership already comes from tags.
- **`framed`.** Three Places assets carried this legacy field. No corresponding field was registered, and the site has no reader for it. Decide whether to preserve the framing information before clearing legacy data.

## Public delivery and catalog coverage

The Cloudinary Admin API returned the registered field definitions. Every asset in the public [Plein Air album](https://res.cloudinary.com/cantimaginewhy/image/list/plein-air-acrylic.json) (55), [Places filter](https://res.cloudinary.com/cantimaginewhy/image/list/subj-place.json) (160), [Artistic Process list](https://res.cloudinary.com/cantimaginewhy/image/list/onsite.json) (293), and [Cards album](https://res.cloudinary.com/cantimaginewhy/image/list/cards.json) (109) carried a `metadata` array keyed by each entry's `external_id`. Dates are strings, integers are numbers, enums return option objects, and sets return arrays of option objects.

Comparing populated legacy values with blank structured destinations, then checking the [catalog](../../src/catalog/index.js) by current and legacy image ID and archive alias, produced these results. Counts are unique public IDs per field across the four lists.

- **Titles and print references.** The catalog matches all 28 missing `metaTitle` values and all 13 missing `metaPrintReference` values. These gaps need a catalog-aware reader across gallery surfaces.
- **Original availability.** The two Celia Castle faces are cataloged and the catalog already treats their originals as unavailable. Ten uncataloged images with blank `metaAvailability` also have legacy original values that do not offer an original. Preserve that behavior and use the print reference independently when checking product links.
- **Original price.** Autumn Woods (`art/autumn_woods`) was sold. Its structured availability is products-only. The obsolete legacy `price` was removed from Cloudinary and verified through the Admin API. The structured and catalog prices are blank.
- **Process association.** `photos/onsite-the_chemistry-5` has order 5 and lacks both legacy and structured references. Confirm its artwork before filling `metaProcessReference`. Review repeated order values in `cambridge_common`, `footbridge_dam`, and `capitol`.

This comparison covers gaps with a populated legacy value and the observed process exception. Check other galleries, local coordinate fallbacks, and discrepancies between populated values before cutover.

## Verification before removing legacy reads

1. Extend the public-response comparison to the remaining gallery entry points. Record missing values, discrepancies, and intentional blanks.
2. Review First Parish for coordinates, Midwinter for overlapping date and coordinate values, a sparse older work for missing fields, a cataloged multi-view card for titles and links, and a complete process series for photo relevance and order.
3. In the running site, compare title and caption display, completion and curated sorting, location, purchase and print controls, process photos, and links using both current and aliased public IDs. Check that a year-only record retains its year and that missing details render sensibly.
4. Confirm the migrated values or intentional blanks for assets that the site will still read at cutover. Check all gallery entry points when verifying retirement, including albums, filters, and featured galleries. Search the production source for remaining legacy context readers and update affected fixtures when switching the code.

Keep legacy source values available during migration so discrepancies can be investigated.
