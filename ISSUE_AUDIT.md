# GitHub issue audit

Reviewed November 30, 2026. This snapshot covers all 13 open issues on GitHub, with code references checked against `origin/master`. GitHub remains the source of truth for issue status.

## Update or recheck the scope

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
- [#101 Relevant accordion panels](https://github.com/acharliekelly/cantimaginewhy/issues/101) — Check panel visibility when switching artworks. Open **Gallery** if the active panel disappears. On `origin/master`, `hasProgress` still receives the promise from `isSeriesExist()`. Verify whether a work with a lookup key and zero process photos shows the panel.
- [#87 Artwork types](https://github.com/acharliekelly/cantimaginewhy/issues/87) — Keep for concrete cases such as cards or 3D pieces with several views. Use the metadata audit before choosing how to model them.
- [#100 Cloudinary metadata audit](https://github.com/acharliekelly/cantimaginewhy/issues/100) — Review the tags and metadata used by galleries, filters, Artistic Process, and Location. Focus on inconsistencies that make routine updates harder, then file specific fixes.
- [#102 React component simplification](https://github.com/acharliekelly/cantimaginewhy/issues/102) — Identify specific refactors and document the behavior each should preserve.
