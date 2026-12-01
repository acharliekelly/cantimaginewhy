# Cloudinary metadata inventory

This is the first, read-only pass for [issue #100](https://github.com/acharliekelly/cantimaginewhy/issues/100). It covers the current code, checked-in gallery snapshots, and a targeted Cloudinary library sample. The supplied Plein Air export verifies the public response for one album. Library queries and repository snapshots provide additional comparisons. Sample coverage is illustrative.

## What the site reads today

- **Gallery membership.** [Album config](src/config/albums.js) and [filter config](src/config/filters.js) supply tags to [fetchGallery](src/utils/cloudinaryApi.js), which requests a public tag list and reads its `resources`. Home uses `favorite`, the logo gallery uses `cant-imagine`, and Artistic Process uses `onsite`. Cover IDs and browse labels come from local configuration. The legacy context field `album` is present in snapshots, while gallery membership comes from tags.
- **Identity and image delivery.** `public_id` identifies a Cloudinary asset, is used in image URLs, and is the value stored in shareable work links. Image dimensions are used by zoom. An asset identifier currently doubles as the identifier for the work being viewed.
- **Ordering.** [imageApi.js](src/utils/imageApi.js) reads contextual `completed`, `year`, `caption`, and `alb-order` for configured sorts. It also supports price and location comparators. The default sort uses asset `created_at`. Missing fields can fall back to placeholder values or filename sorting. The context getter can return `undefined` when the context object exists but the particular key is absent, so check missing-field behavior before changing sort rules.
- **Artwork details.** [imageContext.js](src/utils/imageContext.js) reads `caption` as title and `alt` as displayed description, plus `location`, `medium`, `size`, `year`, `completed`, `original`, `price`, and `faa`. `original === 'available'` controls original-sale display, while presence of `faa` controls the print link. The lightbox uses `alt` as its visible caption. [DisplayImage](src/components/DisplayImage/index.jsx) does not explicitly pass it as HTML alt text.
- **Artistic Process.** The [Artwork page](src/views/Artwork/index.jsx) reads contextual `key`. [onsiteUtils.js](src/utils/onsiteUtils.js) finds photos by substring matching that key against their public IDs and orders them by filename segments. A contextual `ref` lookup also exists, but the panel uses filename matching by default. A narrower match or an explicit link would avoid accidental substring matches.
- **Location.** The Artwork page prefers contextual `geotag` and falls back to [a local coordinate lookup](src/utils/geoUtils.js) keyed by public ID. The visitor-facing location name comes from contextual `location`. Place tags are a separate input to filter membership.

## What representative records show

These four artwork assets and the process-photo examples were read through Cloudinary's asset search. The app source consumes contextual fields from `context.custom` and has no corresponding reader for these structured metadata fields.

- **First Parish (`art/first_parish`).** Has both `plein-air-acrylic` and `album:plein-air`, and both `subj-place` and `subject:place`. Context and structured metadata both carry completion data and a lookup key. The sampled context has no `geotag`, although the asset has structured `metaGeotag` and the repository has a local coordinate fallback. This is a concrete example of why checking only the app's metadata or only Cloudinary's structured fields gives an incomplete picture.
- **Midwinter (`art/midwinter`).** Has contextual `year` and structured `metaDateCompleted`, as well as contextual `geotag` and structured `metaGeotag`. Reconcile values before choosing which copy should be authoritative. The [stored scenery snapshot](data/scenery.json) is historical and has fewer contextual fields for this asset than the library query returned.
- **Sparse older asset (`nfs/rose_27119178175_o_rxptp5`).** The library returned contextual `caption` and `year`, but only `metaProtected` in structured metadata. The checked-in monogram snapshot has no context for that asset. Preserve a valid display and a sensible sort when older records lack complete dates or descriptions.
- **Candlemas (`nfs/candlemas-front`).** The library returned `cards` and `album:cards`, a `card-front` tag, contextual `alt` of “card front”, and structured date, dimensions, medium, and key. The example JSON describes that view much more fully. The prefix search returned the front image only, so use this as evidence of a named view, not a verified multi-asset relationship.
- **Process photo (`photos/onsite-the_chemistry-5`).** Tagged `onsite`, with no contextual relationship field returned. The filename carries the series name and sequence. Several sampled process photos have the same structured date and tiny nominal dimensions. Treat repeated values as possible defaults pending confirmation rather than as reliable facts about a work.

In the historical [Plein Air snapshot](data/plein-air-acrylic.json), all 43 records have a contextual year, 37 have a completion date, and 38 have contextual `alt`. That is enough to establish that a date-only or description-required migration would need explicit handling for incomplete records.

## Public Plein Air response

The supplied `plein-air-acrylic.json` contains 55 resources. All 55 include a populated structured `metadata` array, separate from `context.custom`. Each structured entry includes an `external_id`, label, type, and value. For example, First Parish delivers `metaGeotag` even though its custom context has no `geotag`. A reader could identify structured fields by `external_id` and normalize enum and set values for the app.

All 55 resources have contextual `completed` and `year`. Of those, 43 have `context.custom.alt` and 15 have contextual `geotag`. The older snapshot covers a different set of records. The public response has no separate `context.description` field. Treat `context.custom.alt` as the legacy description to preserve, and verify its mapping to the library UI before migration.

## Visual descriptions

Use [sample-descriptions.json](sample-descriptions.json) to test the schema against three distinct needs.

- **Image-level short alt text.** Describe the specific view. A card's front and inside can use different text. Review existing `alt` values before treating them as accessible alternatives, since the current UI uses them as visible descriptions and captions.
- **Work-level subject and composition.** Preserve the sample's ordered paragraphs about what is depicted and how it is arranged.
- **Work-level visual style.** Preserve a separate ordered set of paragraphs about color, texture, technique, and treatment. Allow a view-specific description when it conveys information the shared work description cannot.

All three can be absent on older records. Keep them distinct from title, medium, and subject tags. Verify how sample IDs map to assets before import. For example, the sample uses `nfs/candlemas-front.jpg` while Cloudinary returns `nfs/candlemas-front` as its public ID and `jpg` separately as the format.

## Simplification candidates

1. **Define one source for each fact.** Compare contextual and structured date, medium, size, availability, price, key, and location values before choosing precedence. Keep year-only data representable. Avoid manufacturing a full date from a year.
2. **Separate browse tags from descriptive facts.** Map the legacy and namespaced tags that coexist before consolidating them. Keep existing gallery tags and shareable URLs working through any migration. Determine which namespaced tags are actually delivered or used.
3. **Distinguish a work from its images and process photos.** Test an explicit work identifier, asset roles, and process order against a genuine multi-view work and a full process series. Preserve the existing public IDs for image delivery and shared links.
4. **Verify the delivery path before deciding where descriptions live.** Check whether a filter tag and `onsite` deliver structured metadata in the same shape as Plein Air, and whether ordered paragraphs fit a practical read path. Compare the resulting shape with a work-level companion record before choosing storage.
5. **Use representative records as acceptance checks.** Cover a richly described work, a sparse older work, multiple images of one work, and a process series. Check sort order, panel relevance, text alternatives, and shared links before editing existing metadata.
