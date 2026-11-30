# GitHub issue audit

Reviewed the 18 open issues against GitHub and the code on `origin/master`. This file records the recommendations from that review. GitHub remains the source of truth for issue status.

## Close or consolidate

- [#46 Enhanced routing](https://github.com/acharliekelly/cantimaginewhy/issues/46) — Close as completed. Albums, filtered galleries, and individual works have shareable URLs. Open a separate issue for a dedicated image view or links to other albums if those are still wanted.
- [#56 Artistic Process panel stays open even if no photos](https://github.com/acharliekelly/cantimaginewhy/issues/56) — Consolidate into [#101 Relevant accordion panels](https://github.com/acharliekelly/cantimaginewhy/issues/101). Carry over the requirement to open **Gallery** if the active panel disappears when switching artworks. The code currently assigns the promise from `isSeriesExist()` to `hasProgress`, which gives #101 a concrete starting point.
- [#85 Fix tag situation](https://github.com/acharliekelly/cantimaginewhy/issues/85) — Consolidate into [#100 Cloudinary metadata audit](https://github.com/acharliekelly/cantimaginewhy/issues/100). Preserve the observation that inconsistent tags make routine maintenance harder. File specific fixes after the audit.
- [#86 Create backend](https://github.com/acharliekelly/cantimaginewhy/issues/86) — Close as not planned unless running a store directly is still a goal. The portfolio links to an external shop and sorts galleries client-side.

## Update or recheck the scope

- [#63 Screen-size detection](https://github.com/acharliekelly/cantimaginewhy/issues/63) — Keep the goal of simplifying competing viewport tools. Update the proposed solution to account for Artwork's Bootstrap layout and the remaining callers of both viewport libraries.
- [#62 Detect touchscreens](https://github.com/acharliekelly/cantimaginewhy/issues/62) — Describe the specific touch, hover, or keyboard behavior to improve. Fold into [#59 Mobile zoom](https://github.com/acharliekelly/cantimaginewhy/issues/59) if zoom is the only remaining case.
- [#90 Artwork view UI](https://github.com/acharliekelly/cantimaginewhy/issues/90) — Revisit the proposed grouping after the responsive layout work. Artistic Process and Location still sit alongside the gallery panels. Keep this issue open if separating gallery controls from artwork details remains a goal.
- [#54 Artwork column alignment](https://github.com/acharliekelly/cantimaginewhy/issues/54) — Capture a current example before deciding whether the desktop columns should have matching heights.

## Keep open

- [#44 Arrow-key navigation](https://github.com/acharliekelly/cantimaginewhy/issues/44) — The existing handler is on the image toolbar. The issue asks for arrow navigation when the gallery opens.
- [#58 Sortable galleries](https://github.com/acharliekelly/cantimaginewhy/issues/58) — Gallery configuration sets the sort order today. The issue asks for visitor-controlled sorting.
- [#59 Mobile zoom](https://github.com/acharliekelly/cantimaginewhy/issues/59) — The main Artwork zoom remains desktop-only.
- [#64 Help button locations](https://github.com/acharliekelly/cantimaginewhy/issues/64) — Review help placement and panel controls for consistency.
- [#97 Embedded Location map](https://github.com/acharliekelly/cantimaginewhy/issues/97) — The Location panel still links out to Google Maps.
- [#98 Larger main artwork image](https://github.com/acharliekelly/cantimaginewhy/issues/98) — Increase the main viewer size where space allows. The previous sharpness fix targeted the Artistic Process preview.
- [#101 Relevant accordion panels](https://github.com/acharliekelly/cantimaginewhy/issues/101) — Keep as the issue for panel visibility and fallback behavior when switching artworks.
- [#87 Artwork types](https://github.com/acharliekelly/cantimaginewhy/issues/87) — Keep for concrete cases such as cards or 3D pieces with several views. Use the metadata audit before choosing how to model them.
- [#100 Cloudinary metadata audit](https://github.com/acharliekelly/cantimaginewhy/issues/100) — Review the tags and metadata used by galleries, filters, Artistic Process, and Location.
- [#102 React component simplification](https://github.com/acharliekelly/cantimaginewhy/issues/102) — Identify specific refactors and document the behavior each should preserve.
