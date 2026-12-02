# 0001. Use structured artwork metadata

**Status** — Proposed, December 2, 2026

## Context

The gallery receives Cloudinary image records and still reads descriptive fields from `context.custom`. The versioned catalog already supplies titles and purchase details for some works. A catalog title can therefore appear in the artwork detail panel while thumbnail labels, zoom captions, and title sorting still use the legacy caption. The [metadata audit](../../CLOUDINARY_METADATA_AUDIT.md) records a public Plein Air response that includes structured metadata, alongside older assets with sparse values and examples where both sources need reconciliation.

## Proposed decision

Move meaningful legacy context values into typed fields and give each fact one authoritative source. Keep the catalog as the authority for the titles and purchase details it already owns. Confirm structured Cloudinary destinations for those facts on uncataloged works and for descriptive facts the catalog does not own. Resolve values by Cloudinary field ID, since that identifies the field in the delivery response independently of its display label. Once the replacement data reaches the gallery and the behavior below has been verified, remove site reads of legacy context.

Cloudinary tags still determine gallery membership, and image public IDs and catalog aliases still resolve artwork links. Review retirement candidates manually across nametags, knotwork, people, and archive galleries. Retired works stay in Cloudinary and should be unreachable from public galleries. Add new visual descriptions after metadata migration and gallery pruning, then audit the React components before making layout changes.

## Legacy field mapping

- **`caption` → title.** Use the catalog image title or work title where defined. Confirm the structured title field for uncataloged works. Use the same resolved title in details, thumbnail labels, zoom, and title sorting.
- **`alt` → existing visible description or caption.** Confirm the destination and review values with image-specific meaning, such as “card front.” Reserve a distinct field for image alt text. Work-level subject, composition, and visual style belong to the later description work.
- **`completed`, `year` → completion date and year.** The audit observed `metaDateCompleted`. Derive the year from a verified full date when available, and confirm a year-only field for records known only to that precision. Flag conflicting values for review.
- **`location`, `geotag` → place name and coordinates.** The audit observed `metaGeotag` for coordinates. Confirm the place-name field and reconcile coordinates with the local lookup, including records where the lookup is the only populated source.
- **`medium`, `size` → medium and dimensions.** The audit observed structured medium and dimensions. Verify their field IDs, units, and representation before converting size strings. Preserve any size detail that cannot be expressed as a pair of measurements.
- **`original`, `price`, `faa` → original availability, original price, and print reference.** Keep existing catalog purchase records authoritative where the app uses them. Confirm fields and allowed values for uncataloged works. Preserve the distinction between missing price and unavailable work, and verify print links independently of original availability.
- **`alb-order` → curated gallery order.** Confirm a structured destination and check assets appearing in more than one manually ordered gallery before assuming one order value fits them all.
- **`key`, `ref` → process-photo association.** The audit observed `metaKey` on artwork. Confirm the destination for any meaningful process-photo reference and check a full series before choosing how to represent association and order. The current panel matches artwork keys against photo filenames.
- **`album` → existing tag-based membership.** Inventory any meaningful album values and reconcile them with gallery tags. Active gallery membership already comes from tags.

## Verification before removing legacy reads

1. Check the structured field definitions and compare the library values with the public responses for an album, a filter gallery, and the `onsite` process list. Record missing destinations, conflicting values, and intentional blanks. Use the Plein Air response in the audit as evidence for that album.
2. Review First Parish for coordinates, Midwinter for overlapping date and coordinate values, a sparse older work for missing fields, a cataloged multi-view card for titles and links, and a complete process series for photo relevance and order.
3. In the running site, compare title and caption display, completion and curated sorting, location, purchase and print controls, process photos, and links using both current and aliased public IDs. Check that a year-only record retains its year and that missing details render sensibly.
4. Confirm the migrated values or intentional blanks for assets that the site will still read at cutover. Check all gallery entry points when verifying retirement, including albums, filters, and featured galleries. Search the production source for remaining legacy context readers and update affected fixtures when switching the code.

The field IDs above come from the audit. The remaining destinations and coverage across public gallery responses require verification before implementation. Keep legacy source values available during migration so discrepancies can be investigated.
