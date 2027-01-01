# Publishing artwork to CIW

Studio prepares and publishes. Charlie approves the specific image, facts and public exposure. Engineering owns the readers and diagnostics. A scheduled scan may suggest candidates only. Keep held, rejected and uncertain items unpublished.

## Publish one photograph

1. **Studio** reviews the prepared image, crop, orientation, disclosure risks and source evidence. Compare the image with earlier submissions and existing assets, including alternate views. Check the proposed public ID against live records, canonical IDs, aliases and retirements. Stop on a collision, uncertain identity or conflicting facts. A similar title alone does not establish a duplicate.
2. **Studio** proposes the image, ID, one active album, applicable filters, title, caption, known facts and any gaps. Verify option IDs against the current Cloudinary schema. Use the [album](https://github.com/acharliekelly/cantimaginewhy/blob/master/src/config/albums.js) and [filter](https://github.com/acharliekelly/cantimaginewhy/blob/master/src/config/filters.js) tags literally. Never derive a completion date, depicted location or permission from camera data alone.
3. **Charlie** approves the selection and proposed publication. Resolve material changes before proceeding. Validation cannot grant approval.
4. **Studio** rechecks eligibility and ID availability, then uploads once with overwrite disabled. Record the immutable asset ID and public ID privately. Compare the saved asset, tags, context and structured fields with the approved result. If the response is lost, look up the exact ID before considering another attempt.
5. **Studio** independently follows the public checks below. **Engineering** reproduces reader, routing or delivery mismatches and verifies implementation changes. Use [single-image checks](https://github.com/acharliekelly/cantimaginewhy/issues/136) as they become available. Until then, record manual observations.

A normal single image using existing fields and discovery tags needs no repository change, deployment, catalogue entry or separate work list. New routes, configured albums, filters, catalogue overrides or reader behavior require Engineering review and deployment. Bring schema changes to Charlie separately.

## What the gallery reads

Use [ADR 0001](https://github.com/acharliekelly/cantimaginewhy/blob/master/docs/decisions/0001-use-structured-artwork-metadata.md), the [reader](https://github.com/acharliekelly/cantimaginewhy/blob/master/src/utils/imageContext.js) and [catalogue](https://github.com/acharliekelly/cantimaginewhy/blob/master/src/catalog/index.js) for exact mappings. Required here means needed for this publishing workflow. The UI can render incomplete historical records.

| Value and owner | Shape and requirement | Public result |
| --- | --- | --- |
| Cloudinary identity | Required unique public ID string and saved immutable asset ID | The image public ID drives delivery and the encoded `work` parameter. Preserve aliases. |
| Studio classifications | Required approved album tag and applicable configured filter strings | Each corresponding public list drives discovery. Extra namespaced tags alone do not satisfy these routes. |
| Title | Approved title required for this workflow. Catalogue image title takes precedence over work title where set, then Cloudinary `metaTitle` text | Legacy `caption` then “Untitled” if absent |
| Caption | Optional `metaCaption` text | Legacy `alt` supplies a caption. Keep accessible alt text and visual descriptions separate. |
| Medium | `metaMedium` text when known | Legacy `medium`, otherwise blank |
| Physical dimensions | Optional integer `metaSizeLength` and `metaSizeWidth`. Confirm units with Studio. Optional `metaDimensionNotes` text with explicit units | Only notes or legacy `size` supply display text. Numeric values alone leave size blank. |
| Completion | When known, `metaCompletionYear` integer and `metaDateCompleted` date YYYY-MM-DD | Legacy `year` and `completed` respectively. Summary uses year. |
| Editorial and purchase information | Optional catalogue grouping, labels, alt text, description, watermark and purchase overrides | Preserve configured ownership, including unavailable options. For uncatalogued work an explicit `metaAvailability` array, even empty, supersedes legacy availability. |

Public list metadata is an array of `{external_id, value}` entries. For mapped text fields, missing, null or whitespace-only values fall back to `context.custom` and then the reader default. Treat list metadata and context as public even if the UI omits them. Keep private notes, originals, credentials and recovery copies outside public records.

## Worked check — Greg

Use the approved photograph of a gold Gothic G on hexagonal slate. The existing public ID is `artwork/coaster-greg-2026`. This is a read-only example. Its title is Greg, medium is Metallic leaf on slate, completion date is 2026-11-23 and year is 2026. Both numeric dimensions are 4. The approved notes read `Hexagon inscribed in a 4" diameter circle`.

1. Compare the saved record with the approved values. Check [coaster.json](https://res.cloudinary.com/cantimaginewhy/image/list/coaster.json) under `resources` for one exact public ID. Repeat for `form-coaster`, `gilt`, `monogram` and `subj-text` in the same list URL. Check the metadata array. A single list cannot prove all memberships.
2. Resolve the public ID through the catalogue. Greg has no override and resolves unchanged. Open Coasters and each applicable Style & Form or Subject filter. Select the thumbnail, compare the actual photograph and details, then reopen the [selected work](https://cantimaginewhy.com/#/artwork/album/coaster?work=artwork%2Fcoaster-greg-2026) directly. Check desktop and mobile. A placeholder can return HTTP success.
3. Record time, public ID, stage, expected and observed result, evidence and owner. If the saved record matches but a feed lags, a suggested check schedule is now, after one minute and after five minutes. Then report unresolved and escalate. This schedule is a review convention. A network error or a list at the 1,000-resource ceiling cannot prove absence. Never re-upload to refresh a list.

| Simulated input | Expected outcome |
| --- | --- |
| Omit notes and legacy size, retain both 4s | Image remains eligible. Size is blank. Studio supplies approved notes when available. Engineering waits for a units decision before deriving text. |
| Different photograph requests Greg’s ID or a historical alias | Block before writing. Leave the existing work intact. Charlie resolves identity. |
| Existing asset marked `retire` | Exclude from publication. Check feeds, filters, covers, featured references and historical links. Report any exposure to Studio and Engineering. Preserve the original. Removing tags alone cannot revoke direct delivery. |

Review baseline [2898eb5](https://github.com/acharliekelly/cantimaginewhy/commit/2898eb5f467f138a93b400a7dbfb4764fd9b026f). Isolated reader checks using saved Greg fields reshaped as list entries confirmed title, medium, year, notes, missing-size behavior, legacy fallback and alias resolution. The live Coasters link loaded the thumbnail and main image and showed matching details. Collision and retirement are preflight decisions outside that reader. Full filter, raw feed and mobile verification remain separate checks.

## Editing links and recovering a replacement

[ADR 0002](https://github.com/acharliekelly/cantimaginewhy/blob/master/docs/decisions/0002-artwork-image-relationships.md) and its [examples](https://github.com/acharliekelly/cantimaginewhy/blob/master/docs/examples/artwork-relationships.json) define the accepted target. The disposable experiment tested storage, retrieval and retry. It did not deploy a relationship reader. [#144](https://github.com/acharliekelly/cantimaginewhy/issues/144) owns discovery from alternate links, [#145](https://github.com/acharliekelly/cantimaginewhy/issues/145) owns display, [#162](https://github.com/acharliekelly/cantimaginewhy/issues/162) owns independent multi-image checks and [#150](https://github.com/acharliekelly/cantimaginewhy/issues/150) owns rollout. Keep legacy discovery for unreviewed works. Explicit curated sets, including empty sets, control supporting images once implemented.

**Before writing.** Check public eligibility for every photograph before assigning any retrieval tag. Read by immutable ID, verify the public ID and privately snapshot full context, tags and affected structured fields. Prepare the complete intended state. Supplying context or tags can replace the collection. Omit untouched collections. Re-read immediately before editing and stop on intervening changes. These writes are non-atomic.

**Edit one link.** A is Alpha’s primary. B is Beta’s primary and an alternate of Alpha. C is shared. A’s context contains `sentinel=keep`, an unrelated note, its claim, a B link and a C link. Here B and C stand for the full immutable asset IDs. Change only the caption in `ciw_rel_<C>` in a copy of A’s full context. Keep the B link and every unrelated key unchanged. Example serialized value follows.

```json
{"role":"reference","processOrder":1,"location":true,"caption":"Light \u007c shadow \u003d contrast\nCaf\u00e9"}
```

Use compact JSON, normal quote and newline escaping, and Unicode escapes for pipes, equals signs and non-ASCII characters. Count the serialized value before transport encoding. Reject over 1,024 characters or over 1,000 context pairs. The experiment accepted 1,025 ASCII characters. Never rely on that exception or truncate. Read back the full record, decode and compare the exact caption, then verify Alpha and Beta lists after refresh. B’s own C link remains independent.

**Interrupted promotion.** Stage approved D separately. Preserve D’s sentinel, probe and photographic fields. Transfer Alpha’s stable `ciw_work_id`, string `ciw_primary` of `true`, shared facts, applicable mode, both outgoing links and approved memberships. Verify D before removing A’s claim. A pause here can leave two primaries.

1. Compare prior, intended and current A–D records. If D is incomplete, keep A and reconcile only understood omissions. If both claim Alpha and D exactly matches the approved replacement, finish the pending demotion. Stop on competing changes or unclear ownership.
2. Remove only A’s Alpha claim, Alpha-specific outgoing relationships and obsolete membership. Preserve its unrelated context, base and Beta tags, B’s photograph-specific link to A, B’s link to C and C’s memberships. Never redirect incoming photograph links automatically.
3. Verify one Alpha primary D, exact shared facts and captions, independent Beta, unchanged unrelated values and historical navigation to A. Check saved records and refreshed public lists separately. A repeat comparison should require no writes. Escalate discrepancies before retirement. Never delete the old photograph as part of promotion.

Related records include [#100](https://github.com/acharliekelly/cantimaginewhy/issues/100), [#117](https://github.com/acharliekelly/cantimaginewhy/issues/117), [#118](https://github.com/acharliekelly/cantimaginewhy/issues/118), [#119](https://github.com/acharliekelly/cantimaginewhy/issues/119), [PR #120](https://github.com/acharliekelly/cantimaginewhy/pull/120) and [#130](https://github.com/acharliekelly/cantimaginewhy/issues/130).
