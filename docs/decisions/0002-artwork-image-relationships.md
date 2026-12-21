# 0002. Artwork image relationships

**Status** — Draft for Charlie and Studio review, December 21, 2026

**Related work** — [#130](https://github.com/acharliekelly/cantimaginewhy/issues/130), [#87](https://github.com/acharliekelly/cantimaginewhy/issues/87), [#100](https://github.com/acharliekelly/cantimaginewhy/issues/100), [#118](https://github.com/acharliekelly/cantimaginewhy/issues/118), [#119](https://github.com/acharliekelly/cantimaginewhy/issues/119)

## Context

An artwork can have several finished faces or views, photographs of work in progress, and reference photographs. A reference image may also be deliberately selected as the first process image. These relationships must not require copying a Cloudinary asset, changing existing gallery membership, or replacing existing deep links.

The [catalog](../../src/catalog/index.js) already groups some finished images under a work ID, with primary and alternate roles, ordering, and per-image alt text in some records. It maps current and legacy image IDs to catalog entries; archive aliases also participate in canonical image ID resolution. The Artwork page resolves a `work` query parameter as an **image** ID, not a work ID. Cloudinary tag lists currently determine gallery membership, so a card's published faces can each appear as entries.

Process photos follow a separate path. The artwork's structured `metaKey` or legacy `key` is matched against each photo's structured `metaProcessReference`, legacy `ref`, or, if neither is present, its public ID. The `onsite` list supplies the candidates. The current code sorts by public ID filename segments, not `metaProcessOrder`; its lookup can match a filename substring. A failed process-list request produces no Process tab. [Decision 0001](0001-use-structured-artwork-metadata.md) describes a possible metadata migration and remains **proposed**, not accepted.

## Proposed decision

For explicitly curated relationships, the versioned catalog would own a stable work ID, finished-view relationships and their order, and references to supporting assets. Cloudinary would remain the asset store and the source for fields not assigned to the catalog. Existing catalog titles and purchase fields keep their present ownership. This proposal does not assign authority for other artwork metadata or change the current reader.

Use the existing `images` records for finished views. As an illustrative extension, a cataloged work could have a `supportingImages` list. Each entry identifies one Cloudinary asset, its role (`reference` or `process`), optional caption and image-specific alt text. An optional `processOrder` places that asset in the Process sequence: a reference with an order is intentionally shown in both Location and Process; a reference without one is not. A process-role entry requires a process order. An optional `locationReference` flag identifies which reference, if any, is offered in Location. Asset IDs are references to one existing asset, not copies. The names and shape are examples for review, not an implemented schema.

The existing work location and coordinates remain independent of a selected reference or a curated panorama viewpoint. This proposal does not define panorama metadata. A Location tool may be available without a reference image and a reference may exist without a recorded location.

### Ownership and editing

- Studio decides what each photograph represents, its intended order, whether a reference belongs in Process, and the caption and accurate image-specific alternative text. Studio proposes additions or corrections with the work ID and Cloudinary asset IDs; Engineering reviews and updates the versioned catalog. The precise handoff method remains to be agreed.
- For cataloged supporting images, the proposal puts relationship, caption and alt-text values in the catalog. Existing structured and legacy Cloudinary process references remain the compatibility path for works without an explicit list; do not copy both sources into competing authoritative records. Confirm this division with Studio before adopting it.
- An absent `supportingImages` list means use the existing process lookup. An explicitly present empty list means the reviewed work has no supporting images and suppresses the legacy lookup. A nonempty list is authoritative for that work; do not append legacy results. These are proposed semantics and need review before implementation.
- Existing current and legacy public-ID aliases continue resolving image links. Asset renames require the relationship references and any relevant aliases to be reviewed together; direct Cloudinary URLs are a separate concern. A work ID must remain stable through asset renames.

### Publication, errors and conflicts

- A relationship alone does not publish an asset. Supporting photos should be absent from standalone gallery results unless deliberately published as works, but the existing gallery implementation uses Cloudinary tags; this goal requires a separate tag or delivery validation procedure and is not currently enforced by the catalog.
- Before offering any supporting image, verify that it is intended for public delivery and is not private or retired. Do not infer public permission from a catalog entry. The source of publication status and the treatment of links to retired assets remain open decisions.
- A missing, inaccessible or broken supporting image must not remove the finished artwork or other valid tools. Omit the unavailable image and provide an appropriate nonblocking indication or diagnostic; the exact user-facing behavior and delivery check require design and testing. A Cloudinary default image response alone is not proof that the requested asset exists.
- Within one work, duplicate supporting IDs, duplicate process positions, more than one selected Location reference, missing required alt text, and unresolved alias collisions should be reported for review rather than silently resolved. Reusing one reference in both tools is intentional and is represented by one entry. Existing filename-order ties and historical duplicate process orders require review before conversion.
- A process-list fetch failure currently results in an empty list; preserving the main artwork in that case is existing behavior. Per-asset failure handling for explicit relationships is proposed and has not been implemented or demonstrated.

## Examples and verification

The [illustrative fixtures](../examples/artwork-relationships.json) use fictitious identifiers and do not describe real assets. They cover a single coaster, a front/inside card, a landscape with a reference only, and a landscape with ordered process images including one shared reference. Expected gallery entries refer to the explicitly published finished-image IDs in each example; actual current membership remains tag-driven. The examples do not create assets or change the catalog.

Existing automated tests exercise process reference precedence and legacy filename fallback in [onsiteUtils.test.js](../../src/utils/onsiteUtils.test.js), and image aliases, legacy deep links and process navigation in [Artwork.test.js](../../src/views/Artwork/Artwork.test.js). They use fixtures and mocks; they do not prove current Cloudinary delivery or the proposed contract. On December 21, 2026, those two suites passed with 624 tests. A future implementation must separately test the four examples, sequence ordering, deliberate reuse, missing and inaccessible references, duplicate conflicts, tag-based publication boundaries, and unchanged deep links and legacy process sequences.

## Alternatives and consequences

Keeping all relationships in Cloudinary would fit the existing process workflow but requires a practical way to represent work-level ordered, shared relationships and reconcile current catalog-owned finished views. Keeping all existing process records in the catalog immediately would require a forced migration and review. The proposed per-work opt-in preserves the existing lookup while giving explicitly curated relationships one authority; it also requires a clear Studio-to-Engineering editing workflow and a later implementation of validation and viewer behavior.

## Review before acceptance

Charlie and Studio should review the examples, catalog ownership, absence versus empty-list behavior, process ordering and shared reference semantics. Agree on supporting-image text ownership, publication and retirement checks, broken-image feedback, alias handling and the Studio editing handoff. Confirm how a curated panorama relates to, but remains distinct from, recorded location and the Location reference. No new fields or tags, bulk migration, asset edits, viewer changes or storage service are authorized by this draft. Record the accepted decision only after review.
