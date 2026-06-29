# Dashboard cards · 8 founding artifacts

The 8 cards on the homepage's dashboard preview each represent one founding-narrative artifact. This folder bundles them in two parallel tracks so it's easy to (a) preview the styled output in a browser, and (b) drop the raw source into Droploft for testing.

---

## demos/ — styled article pages (preview in browser)

8 standalone HTML files. Each is a fully-styled long-form article page. Open any of them directly in a browser to see the "rendered output" version.

```
demos/
├── 01-knowledge-work-broken.html       — Card 1. The chaos problem.
├── 02-ai-artifact-future.html          — Card 2. Artifacts as the new primitive.
├── 03-droploft-three-layers.html       — Card 3. People × Graph × Weave.
├── 04-one-day-three-flows.html         — Card 4. Researcher / PM / Engineer.
├── 05-product-atlas.html               — Card 5. 6 zones + 5-layer system.
├── 06-pain-priority-matrix.html        — Card 6. 47 interviews → 32 pains.
├── 07-two-bets-roadmap.html            — Card 7. 12-month bets.
└── 08-founder-letter.html              — Card 8. Why us · Why now.
```

These files reference shared assets (`../tokens.css`, `../topbar.html`, etc.) so they need to be served alongside the rest of the release folder. Open them via the local server (see `../../README.md`) — opening directly with `file://` will break the topbar / footer / styling.

---

## importable/ — raw source files (for dropping into Droploft)

8 files, one per card, in the file format the card's badge advertises:

```
importable/
├── 01-knowledge-work-broken.html       — HTML
├── 02-ai-artifact-future.html          — HTML
├── 03-droploft-three-layers.html       — HTML
├── 04-one-day-three-flows.html         — HTML
├── 05-product-atlas.html               — HTML
├── 06-pain-priority-matrix.csv         — Data (CSV)
├── 07-two-bets-roadmap.md              — Markdown
└── 08-founder-letter.md                — Markdown
```

These are intended for testing Droploft's drop-and-parse flow:
- Drag any file into the drop zone in the running product
- Confirm it lands, gets a URL, parses metadata, and shows the right reader view

The 5 HTML files are the same content as their `demos/` counterparts (Droploft accepts complete HTML directly). Cards 6, 7, 8 ship in their canonical raw format (CSV / MD) — the `demos/` HTML for those is the post-import "rendered" view.

---

## Card → file mapping (with badge type)

| # | Card title (from homepage) | Badge | Demo (rendered) | Importable (raw) |
|---|---|---|---|---|
| 1 | Knowledge work is breaking | HTML | `demos/01-knowledge-work-broken.html` | `importable/01-knowledge-work-broken.html` |
| 2 | AI artifacts are the future | HTML | `demos/02-ai-artifact-future.html` | `importable/02-ai-artifact-future.html` |
| 3 | Droploft = People × Graph × Weave | HTML | `demos/03-droploft-three-layers.html` | `importable/03-droploft-three-layers.html` |
| 4 | Three workflows in a day | HTML | `demos/04-one-day-three-flows.html` | `importable/04-one-day-three-flows.html` |
| 5 | Product atlas + Droploft System | HTML | `demos/05-product-atlas.html` | `importable/05-product-atlas.html` |
| 6 | User pain × priority matrix | Data | `demos/06-pain-priority-matrix.html` | `importable/06-pain-priority-matrix.csv` |
| 7 | Two bets · next 12 months | MD | `demos/07-two-bets-roadmap.html` | `importable/07-two-bets-roadmap.md` |
| 8 | Founders' letter | MD | `demos/08-founder-letter.html` | `importable/08-founder-letter.md` |

---

## Notes for editors

- Card content is **canon-locked from stage A** (see `../RELEASE-CANON.md §0.1`). Don't edit the prose in either folder unless the canon is being updated.
- The `demos/` HTML files are the same files that live as `release/<name>.html` in the parent folder — they're duplicated here for handoff convenience. If you edit them in one place, you should update the other to keep them in sync (or pick one source of truth).
- The `importable/` MD and CSV files (06-08) are also the canonical text source — they shipped in the parent `release/` folder before being copied here. Same de-duplication caveat applies.
