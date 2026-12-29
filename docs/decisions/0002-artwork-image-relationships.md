# 0002. Artwork image relationships

**Status** — Accepted by Charlie, December 28, 2026. The experiment tested storage and retrieval; implementation and rollout remain outstanding. The gallery has not adopted this model.

**Related work** — [#130 relationships](https://github.com/acharliekelly/cantimaginewhy/issues/130), [#144 discovery](https://github.com/acharliekelly/cantimaginewhy/issues/144), [#145 reader](https://github.com/acharliekelly/cantimaginewhy/issues/145), [#132 publishing](https://github.com/acharliekelly/cantimaginewhy/issues/132), [#134 descriptions](https://github.com/acharliekelly/cantimaginewhy/issues/134), [#136 validation](https://github.com/acharliekelly/cantimaginewhy/issues/136), [ADR 0001](0001-use-structured-artwork-metadata.md)

## Why change ownership?

Studio must be able to publish and edit artwork from any device without changing the repository or deploying the site. The December 21 draft made Engineering responsible for editing curated relationships in Git. This revision replaces that proposal with Cloudinary ownership. Charlie retains curatorial approval. Studio manages the records and Engineering defines how the gallery reads and validates them.

Today the [catalog](../../src/catalog/index.js) still groups finished views and supplies some titles, purchase details, descriptions, alt text, labels and watermark preferences. Keep those decisions authoritative until individually migrated and verified. Preserve archive aliases and current links. The Artwork page's `work` parameter identifies an **image by public ID**, even when the artwork has multiple views. Album and filter tags still determine which faces appear independently.

## Decision: ownership

| Record | What it owns |
| --- | --- |
| Artwork | A permanent ID assigned automatically at ingestion, title, artist, medium, support, physical dimensions, completion, classifications, artwork description, depicted location and shared purchase details |
| Photograph | Immutable Cloudinary asset ID, current public ID, capture date and GPS, pixel dimensions, watermark choice, alt text, subject and composition, and visual style |
| Relationship | What this photograph means to this work, including role, view or variant label, order, context-specific caption and selection for Location |

One primary photograph holds the artwork facts and outgoing relationships. A single-image work requires one upload and no separate catalog entry or work-list fetch. Renaming or replacing a photograph never changes the work ID. Keep existing process keys separate from identity.

Alternate finished views inherit shared facts. Preserve explicit view titles, print references and purchase overrides, including unavailable options. A supporting photo keeps its own photographic facts. Never infer an artwork's medium, location or publication permission for that photo. Depicted coordinates, a selected reference and a panorama viewpoint remain independent.

## Decision: Cloudinary representation

The [six illustrative examples](../examples/artwork-relationships.json) show decoded contextual values. The experiment used short test work IDs and isolated tags. The conventions below describe the accepted target, not deployed fields.

- On the primary, store `ciw_work_id` as a stable string and `ciw_primary` as the string `true`. Prefer [structured fields](0001-use-structured-artwork-metadata.md) for artwork facts. The experiment's contextual test title was a transfer check.
- Store one `ciw_rel_<asset_id>` value on the primary per linked photograph. The suffix is the target's immutable Cloudinary asset ID. The value is a compact JSON string. The same asset can have different roles, captions and orders on different works. All links target specific photographs. Defer artwork-to-artwork links.
- An `alternate` has a unique integer `order` starting at 2 after the primary. A `process` photo requires an integer `processOrder` of zero or greater. A `reference` can have `location: true` and can independently have a `processOrder`. One entry can therefore serve both tools. Allow gaps, reject duplicate process positions and select at most one Location reference per work. Optional `caption` belongs to the link. Keep alt text separate.
- The untested `ciw_relationship_mode` of `curated` makes the explicit supporting set authoritative, including an empty set. Absence means unreviewed and retains legacy discovery. Alternate views alone do not imply review. Flag unknown modes or supporting links without a mode for reconciliation. Never silently mix explicit and inferred sequences.

## Retrieval and publication

For multi-image works, assign a dedicated work tag (illustratively `ciw-work-<work-id>`) to the primary and approved targets. Check **public eligibility before tagging**. Public lists expose photographs and metadata even outside albums. Keep private or retired material and sensitive metadata out. Removing a tag alone cannot revoke direct delivery.

Fetch the public list for that work, match the primary by work ID and primary flag, then resolve only its outgoing links by asset ID. Ignore another work's outgoing links even when its primary is a candidate. The tag retrieves candidates and the relationship determines presentation. Removing a shared target from one work must preserve its other memberships. Keep discovery tags independent.

The experiment supplied the work tag to the verifier. [#144](https://github.com/acharliekelly/cantimaginewhy/issues/144) tracks the unresolved discovery decision: how an alternate deep link identifies its parent and how a primary signals the need to fetch a list. The current public feeds do not expose the complete tag collection. Do not assume an image belongs to only one work. [Public lists](https://cloudinary.com/documentation/list_assets) have a 1,000-resource ceiling and may lag writes. Recheck after refresh before treating drift as persistent.

## Compatibility and failure handling

Unreviewed works retain the [existing lookup](../../src/utils/onsiteUtils.js) against the `onsite` list. It matches `metaKey` or legacy `key` against `metaProcessReference`, legacy `ref` or a filename fallback. Current ordering uses filename segments. Review ambiguous matches and tied orders before opting in. No collection-wide cutover is required.

- Report missing targets and ignore tagged candidates without a link. Check authenticated records to distinguish a missing tag from a nonexistent asset. Flag duplicate primaries, alias collisions, missing required alt text and invalid ordering for manual review.
- Keep the finished image and valid tools usable. Skip malformed, unavailable or ineligible links and report them. A curated failure must never trigger legacy discovery. Suppress ambiguous tools until resolved. A failed legacy list must also leave the artwork visible.
- Validate actual delivery separately. A default-image response cannot establish eligibility or successful delivery. A missing Location photo need not suppress a valid map.

## Studio editing and recovery

1. Read the affected assets by immutable ID and capture their current context, tags and relevant structured fields. Check intended public exposure and preserve a recovery copy.
2. Edit the complete affected collection. Sending one context key replaced unrelated keys in the experiment. Preserve unrelated tags when changing memberships. Omit untouched collections. Recheck for intervening edits and stop on conflict. This is not an atomic update.
3. Serialize each relationship as compact JSON. Studio successfully escaped pipes, equals signs and non-ASCII characters as JSON Unicode escapes in addition to standard JSON escaping. Check the serialized value against the [documented limits](https://cloudinary.com/documentation/image_upload_api_reference) of 1,024 characters per value and 1,000 context pairs per asset. Reject oversized values without truncating them.
4. Read back and compare the complete records, then verify public lists after refresh. If interrupted, compare saved, intended and current states. Resume only missing changes when the differences are understood. Preserve other edits and escalate ambiguous conflicts to Charlie.

For primary replacement, stage a separate upload, preserve its image-specific data and transfer the work ID, shared facts and links. Verify the replacement before removing the former primary claim and obsolete membership. Expect a possible temporary duplicate. Confirm one primary, preserve links targeting the original photograph and verify historical navigation before considering retirement. Never automatically delete the original.

## December 24 experiment

Studio used four disposable uploads. Engineering independently checked saved records and public lists. Two works shared a reference with different positions. Removing one link preserved the other work. Quotation marks, newlines, pipes, equals signs and Unicode round-tripped after escaping. ASCII values of 1,023, 1,024 and 1,025 characters survived connector readback. The public feed also delivered 1,025 intact. Retain the documented limit.

A temporary verifier detected orphan membership, missing membership, a nonexistent ID, malformed JSON and duplicate primaries. Studio repaired the records, replaced the primary and repeated the final update successfully. A list briefly returned stale data. All three lists eventually matched the saved context and membership. All four IDs and three lists were absent after cleanup.

A single combined list for the 13 Through a Willow process photos measured 1,058 characters in the earlier simulation. Separate keys avoid that limit for the tested records. Native related-asset links alone lack the per-work presentation fields. A separate database would add operations and potential cost without a demonstrated need.

## Outstanding implementation and rollout verification

Acceptance records the target architecture; it does not mean the reader, schema, migration or publishing workflow is implemented or authorize production asset changes. Resolve discovery in [#144](https://github.com/acharliekelly/cantimaginewhy/issues/144) before implementing the reader in [#145](https://github.com/acharliekelly/cantimaginewhy/issues/145). Confirm mobile operation, alternate entry points, conflict handling, publication checks and preservation of shared structured fields during replacement. The experiment used synthetic data and a temporary verifier. It did not exercise the React viewer, simultaneous editors, production migration or historical redirects. Test those paths and compare existing gallery entries, purchase behavior, aliases and process sequences before switching readers.
