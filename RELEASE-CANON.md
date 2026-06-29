# RELEASE-CANON — Droploft release-version design rules

> **Read this first.** Anyone (human or AI) writing or modifying code under `/docs/Design/release/` must read this file in full before opening a `.html` or `.css` here. All other design docs in `legacy/` and `design-as-concept/` are historical and do not govern this folder.

Last updated: 2026-05-10 (v3.0 · §9c.14 R15 redesign: 4 of 9 mark states reborn intent-grounded (pulsing→Interior thinking, weaving→Crystallizing, resolved→Settling moment one-shot, error→Cracked vessel); retired wm-drop/wm-rays/wm-warp-l/wm-warp-r/wm-weft fully deleted; new elements wm-thinking-dots/wm-crystal-dots/wm-crack · v2.9 carry-over: V17.B core scale (40×17.3 settled stone), R14.1 wvDropFall on chrome hover; v2.8 carry-over: §9c.13 Three illustration registers locked, §3a (ext) Cross-zone color semantic table; v2.7 carry-over: §9c.11 capability-grid card-internal layout, §9c.12 horizontal-scroll mask-image fade; v2.6 carry-over: §0.4 P11 First viewport owns the CTA, §9c.10 Empty-state emphasis lives WITH the focal, `release/CLAUDE.md` §3 +太密/有点空, `release/CLAUDE.md` §10 Tactical gotchas; v2.5 carry-over: P7-P10 cross-component principles, §2a mark-error weight revision, §9c Round-9 working rules through 9c.10, §9c.8 R9.6 wave intensity tiers, `DROPLOFT-MARK-AND-PILL-SPEC.html` canon-tier reference)
Folder owner: marketing surface (landing + 5 subpages)
Related:
- **`DROPLOFT-MARK-AND-PILL-SPEC.html`** — **canon-tier visual reference** for the Droploft brand mark (10 states, 6 topics, 6 surfaces) + homepage pill drop-zone (4-phase state machine, hover, drop-coupling, error path). Read before any mark or pill UI work. This MD wins on prose; the HTML is the live visual catalog.
- `MOCKUP-GLYPH-SPEC.md` — governs the inline SVG inside the 8 dashboard preview band cards on `index.html` — read it before editing any `.dpv-mockup` SVG.
- `legacy/` — pre-Droploft explorations.
- `design-as-concept/` — the textile metaphor / Wovi / lifecycle / dashboard MVP work — all retained as concept-locked, not shipped.

---

## 0. Hard locks — read before any change

These are non-negotiable. They override every other section, every other doc, every prior commit message that says otherwise.

### 0.1 · Content lock

> **Every word, label, headline, data row, button, quote, footnote, and trust pill in `/release/` is 100 % from stage A.**
> No copy is rewritten. No copy is borrowed from `design-as-concept/`. No copy is tightened "to match 5180 punchline density".

Specifically locked-from-stage-A:
- Hero headline (`Drop in 3 seconds. Know what matters in 3 minutes.`) — both halves, the `<br>`, the period, the lowercase, all of it.
- All five `.hero-data-row` triples (label / value / desc), including the announce row (NEW · Tidy · …).
- All eight pillar titles + descriptions + their internal mock chrome labels.
- All three who-card titles + descriptions + quotes.
- Closing tagline (`We love HTML. It wasn't ready before. Now it is.`).
- All trust-row words, all CTA button labels, all footer text.
- All subpage hero / section / form copy across `product`, `extension`, `developers`, `team`, `contact-sales`.

What this means in practice when you rebuild a page:
- You may **reorder** copy, **regroup** copy, **relocate** copy between sections of the same page. (Moving a pillar's title + desc into a different layout is fine.)
- You may **add structural wrappers** (`<div class="g">`, `data-topic="N"`) around existing copy.
- You may **not** edit the text. Not even punctuation. Not even apostrophe direction. Not even adding a "the".
- You may **not** import a single phrase from `design-as-concept/` ("70% of your HTML will die unread.", "We ship waves.", any Weave-positioning lede). Stage A has its own positioning (drop / loft / 3-second / 4-layer); 5180 is a different positioning (Weave / cross-doc synthesis). Mixing them produces incoherence.

**If you find copy you'd like to improve, file a separate PR titled `[copy] …` and route it to the marketing owner. Do not bundle copy edits with visual rebuilds.**

### 0.2 · Positioning lock

The shipped product story is **stage A's**: drop an AI-generated HTML / Markdown file → get a polished link with reading layers (archive · track · organize · collaborate). The vocabulary is `drop`, `loft`, `weave`, `4-layer`, `Tidy`, `Ready`. No `Wovi`-as-AI in marketing v1.

`design-as-concept/` is shipped at the **visual-system level only** (grid, typography rhythm, particle algorithm, 8-color palette). Its **positioning** (cross-document synthesis, "living answer per question", `Weave`-as-primitive ahead of `Drop`) is _not_ ported to release.

### 0.3 · Visual-system source of truth

The visual system in this folder traces back to `design-as-concept/index.html` (the 80px CELL Mies module + canvas grid + 8-color particle algorithm). When this CANON disagrees with the actual implementation in `release/components.css` or `release/tokens.css`, **the canon wins** — fix the implementation, don't loosen the canon.

### 0.4 · Decision logic — review heuristics

Distilled from every "do / don't" call across Round 1–3 + Stage A/B/C scaffold migration + spacing audit work (2026-04-22 → 2026-04-30). Any PR / agent action that violates one of these six principles must justify why in the description. If you can't justify it, don't ship it.

**One-line summary:** Structure > visual > decoration. Structural layer (grid + content) is iron-rule aligned; visual layer (typography + color) measures against 5180; decorative layer (pill / shadow / chrome) is deleted by default unless there's a non-decorative reason. Copy is input, never variable.

#### Principle 1 — Content is locked, copy is input not output (highest)

Already encoded in §0.1, restated here as a heuristic:
- Reorder OK · regroup OK · relocate-between-sections OK · wrap in new structural divs OK
- Edit text NO · borrow from 5180 NO · "tighten" punctuation NO · add a missing "the" NO
- When a pill is deleted (e.g. extension hero "CHROME" pill), the **word** must move to a structural label (eyebrow `Extension · Chrome`). Deleting the pill ≠ deleting the noun.

> **Rule of thumb:** if your change replaces a string with a different string, even a "better" one, stop and file a `[copy]` PR separately.

#### Principle 2 — Grid is the foundation, not decoration

The 12-col `.g` grid + 80px CELL is the page's bone structure. Every UI element must land on it. The canvas `gridCanvas` algorithm derives visible weft/warp lines **from element bounding rects**, so any element outside `.g` is invisible to the algorithm and silently breaks the rhythm.

Concrete rules:
- **No scaffolding.** `.plane`, `.plane-inner`, `.plane.is-wide`, `.hero-split`, `.hero-divider` are all retired. Containers must not have visual presence — only content does.
- **Anchor lines come from `.span-N LEFT` only**, never from card `bbox.right`. The 24px gutter cannot become a visual seam.
- **Small lines must anchor to large lines.** When a hairline-bearing element (hero-data-row, feat-card top border) sits inside a `.g`, its top edge is added to canvas hLines so the small hairline coincides with a major weft line. Otherwise the small line floats off-grid.
- **Line density: prefer fewer.** When the canvas shows >8 weft lines per viewport, prune low-priority selectors (decorative pills, inline labels) from the canvas selector list. `MIN_GAP` ≥ 80px (one CELL) collapses near-duplicates.

> **Rule of thumb:** Before adding a new element, ask "does it sit on the grid?" If no, either move it onto a `.span-N`, integrate the noun into an existing `.span-N`, or delete it.

#### Principle 2.1 — Canvas grid is the page's primary visual structure

Strengthens P2. The **canvas grid** (the visible weft/warp lines drawn on `#gridCanvas` + `#bgCanvas` + any later overlay) is the **dominant visual element on the page**. Every other visual — particles, dots, decorations, illustrations, text overlays, motion accents — is **subordinate to it**.

Concrete rules:
- The canvas grid's perceived weight (line count × line darkness × line density) must always be ≥ the perceived weight of any single non-content decorative system.
- Particles / dots / iron-filing-style ticks / noise overlays — these are **subordinate**; they exist to **amplify** the canvas grid (mark its intersections, indicate flow direction along it), not to compete with it.
- If a decorative element's perceived weight exceeds the canvas grid's at any moment → **the decorative element is wrong**, not the grid. Reduce or delete the decoration; do not strengthen the grid to compensate.
- If a decorative element looks like it could stand alone without the grid → it is **competing**, not amplifying. Tie it visually to the grid (anchor at intersections, follow grid coords) or delete it.
- The canvas grid carries **identity** — it is the visual signature of the surface. The page must read as "structured canvas first, decorated second" — never the reverse.

The historical failure this guards against (lab-a → lab-lg, ~300 variants, 2026-04 to 2026-05): exploration drifted from "structured canvas with subordinate accents" into "abstract animation field with no canvas grid visible". The accents became the page; the structure was lost. Recovery required reverting all 300+ variants and restarting from canvas-grid-first.

> **Rule of thumb:** Squint at the page. The canvas grid should be the first thing you see. If you see particles / dots / decoration first → wrong direction.

#### Principle 3 — 5180 is the visual reference, not the copy reference

Crystal-clear boundary table — keep this on hand:

| Dimension | Source | Why |
|---|---|---|
| All copy | release (Stage A) | content lock §0.1 |
| Positioning (drop / loft / 4-layer / Tidy) | release | product story |
| Type scale (size / weight / tracking / line-height) | 5180 | punchline density |
| 80px CELL modulus + spacing scale | 5180 | Mies system |
| 8-color viz palette (forest · olive-bright · saffron · slate · iris · olive · madder · slate-dust) | 5180 | doc-cards origin |
| Canvas algorithm (warp particles + weft threads + ghost gridlines) | 5180 | "GRID CANVAS" + "Weft Weave" |
| Chrome style (no pills · no full-card backgrounds · no heavy shadows · transparent substrate) | 5180 | scaffold reduction |
| 4-layer / Tidy / dropzone / hero-mock-card | release | product differentiation |

> **Rule of thumb:** When a number feels off (font size, spacing, color value), measure 5180. Don't guess. Don't average. Copy the number.

#### Principle 4 — Spacing is CELL-derived, never ad-hoc

Single-source rhythm scale:

```
CELL/8 = 10px   intra-element     (h3→p, eyebrow internal)
CELL/4 = 20px   adjacent elements (h2→lede, feat-card gap, btn padding)
CELL/2 = 40px   semantic break    (REST API → Webhooks block, block-actions below)
CELL   = 80px   major group       (cross-pillar separator)
─────
Section padding = 96px   global rhythm lock (special — overrides CELL because subpages share this exact value)
```

Forbidden numbers: 14, 16, 18, 22, 24*, 28, 32, 36, 56. *(`--grid-gutter: 24px` is the one exception — it's a grid system constant, not a spacing decision)*

When the user says **"理一遍 spacing"**, that's a CELL-discipline pass: collect every offending number on the page, snap each to the nearest CELL fraction (10/20/40/80), and verify visual rhythm holds. Never debate "should this be 18 or 22" — the answer is always 20.

> **Rule of thumb:** If you wrote a number that isn't a CELL fraction (or 96 for section padding), justify it inline with a comment, or replace it.

#### Principle 5 — Chrome defers to content; categories cascade

Visual saturation order (most → least allowed):

```
Content card (who-card / pillar-card / feat-card)
  └─ allowed:  hairline + role-color text  (no full bg)
Mock / illustrative figure (pillar-visual / hero-mock / code-mock)
  └─ allowed:  soft tint bg + chrome border  (it IS a visual)
Page chrome (topbar / footer / pills / shadows / backdrop-blur)
  └─ allowed:  near-invisible only  (defaults to hairline + text-2)
```

Specific anti-patterns the user has rejected on sight:
- Full card background tint (who-card with `background: viz-tint`) → **delete bg, keep top hairline**
- Pills / capsule labels in hero (`COMING SOON`, `CHROME`) → **delete the pill, move noun to eyebrow**
- Inset hero card border (`box-shadow: inset 0 0 0 8px`) → **delete; use cream substrate**
- `backdrop-blur` on hero overlays → **delete; cream is opaque enough**

> **Rule of thumb:** When in doubt, delete the chrome. The user has yet to ask for *more* decoration. Every iteration removes more than it adds.

#### Principle 6 — Two-layer alignment: parallel elements share a registration line

Definition: any two elements that are **semantically parallel** (e.g. hero-text left vs hero-mock right; feat-cards left vs code-mock right; "Deep dives" h2 vs ref-cards) must share both an X-anchor (left edge) and a Y-anchor (top edge). When this breaks, the user spots it instantly:

> "这两块必须对齐" / "这两块最好要在高度上对齐"

Common failure modes + fixes:
- Left col content has `padding-left` (chrome card) but right col is bare → **strip the chrome, or add equivalent padding to both**
- Right col has `margin-top: 40px` (default for following body copy) when it's the sole child of a split column → **override to 0** (e.g. `.sec-deep-dives .ref-grid { margin-top: 0 }`)
- h1 too large, right column visually shorter → **don't shrink h1, scale up the right column** (the user's classic flip: "为啥不可以是 X 本身扩大呢？")
- Heading centered when left-aligned siblings exist → **left-align the heading**; centered headings break the eye's scan path

> **Rule of thumb:** Lay a horizontal ruler at the top of any split. Both columns' content must touch it. If only one does, the other has a vestigial margin to remove.

#### Principle 7 — Reversibility; no sunk-cost loyalty to prior decisions

Iteration record speaks: h1 size went 88 → 64 → 88 → 76 over three rounds; drop-zone went 260 → 380 (rejecting "shrink h1" in favor of "expand dropzone"); who-card full-tint proposed → tint deleted on the next pass. The user's algorithm is **measure → ship → look → revert if wrong**, with zero attachment to the prior step's effort.

For agents: when you receive contradictory instructions across turns, **trust the most recent one** and don't argue from "but you said". The earlier instruction was a hypothesis; the later one is the evidence-corrected position. Never restate the old decision to defend your code.

> **Rule of thumb:** If the user reverses a decision, don't apologize, don't re-explain. Just execute the new direction. The previous diff is sunk cost.

#### Principle 8 — Dual-context contrast: same-hue elements break value contrast

When a container shifts to a strong color, every element layered inside it must avoid the same hue family. Contrast must come from value (light vs dark) or from the inverse hue family — never from "two different shades of the same color".

The canonical case (R6.3, 2026-05-04): the pill error state shifted the pill body from forest green to oxblood `#3a201a`. The mark sphere — also red, `--danger #b91c1c` per logo-system canon — became invisible against the warm dark red. Two reds in the same family don't co-exist at chrome scale; the eye reads them as one mass with no internal structure. Resolution: in `.pill[data-phase="error"]` context, override the mark's `--mark-field-color` back to `var(--bg)` (cream). Now contrast is cream-on-oxblood — value contrast, not hue contrast.

Concrete rules:
- Before painting an element with a strong color (status reds, brand greens, alert ochres), audit every other tinted element it overlaps. If any share the hue family, **invert one of them** (most often: the smaller/inner element flips to the cream/text color of the container).
- Hue families to track: red (`--danger`, oxblood, madder), green (`--accent`, olive variants), ochre (`--ochre`, saffron). Two members of the same family cannot stack as foreground+background.
- Apply via scoped CSS override — never edit the canonical token. The container's context selector wins; the canon definition stays untouched for use elsewhere.
- This is not "make it pop". It is "preserve information channel". A faint same-hue layer above a strong same-hue layer destroys the layer's existence as a perceptible element.

> **Rule of thumb:** If you find yourself reaching for "boost opacity / boost stroke-width / pick a brighter shade" to make a small element visible against a strong background — stop. The element is in the wrong hue family. Flip it to the container's text color or the inverse family before changing weights.

#### Principle 9 — Canon weights are scale-tuned; chrome needs scoped amplification

The mark / sphere / dash / opacity values in `release/components.css §woven-mark` are tuned for the **state-machine reference rendering** (96px cards in `DROPLOFT-MARK-AND-PILL-SPEC.html`). At chrome scale (16-32px favicon, topbar, pill mark) the same values degrade — dashed patterns lose readability, opacity 0.6 becomes ghostly, hairline strokes disappear into the substrate.

The canonical case (R9.3, 2026-05-04): error-state sphere at `stroke-width 1.4 / dasharray 4 3 / opacity 0.6` was specified for the 96px state-machine reference. At 32px in the homepage pill it became invisible. Resolution: globally bump canon to `stroke-width 2 / dasharray 5 4 / opacity 0.88` (still readable at 96px, now also at 32px); for the pill error context specifically, push opacity further to `0.95`. Both changes documented inline in components.css.

Concrete rules:
- Canon values must work at the **smallest deployed surface size**, not just at the spec-doc reference size. If a canon value fails at 32px, the canon is wrong — fix the canon, not the page.
- Scoped overrides for surfaces with hostile substrates (dark pill, dense dashboard chrome) are **legitimate and documented**, not hacks. Place them next to the canon rule with a comment explaining the substrate.
- When tightening canon weights, re-check large-scale rendering (state-machine grid in `DROPLOFT-MARK-AND-PILL-SPEC.html`) to confirm the new values don't become heavy at the 96px reference.
- Substrate categories that typically require scoped amplification: dark surface (forest pill, oxblood pill error, dashboard topbar at low contrast); cluttered surface (over canvas grid lines + particles); small surface (≤32px chrome, favicon, inline citation marker).

> **Rule of thumb:** Before setting a canon value, render the element at 32px AND at 96px. If both work, ship. If only one works, the canon is wrong. The fallback "I'll add an override on each small page" is not a fix — it's a leak the next agent will hit.

#### Principle 10 — Don't double-amplify alert signals

Each alert state has exactly **one** primary signal — the largest visual element in the affected scope. Secondary signals (mark, icon, sub-text) support but never compete; they stay at canon-quiet weights regardless of the alert intensity.

The canonical case (R6.1 → R6.2 → R6.3, 2026-05-04): the pill error state went through three rounds chasing readability. R6.1 turned the mark into a solid red disc with cream center ("alert eye") — broke logo-system canon, mark fought the pill body. R6.2 reverted the mark to canon, made the pill body the carrier (forest → oxblood + shake) — pill body won, mark stayed faint. R6.3 boosted the mark dashed pattern (per P9) but explicitly kept the mark in cream (per P8) so it didn't compete with the pill's red as a second alert signal — supporting role only.

Concrete rules:
- Identify the primary signal carrier first: usually the largest visual element in the alert scope (whole pill, whole banner, whole row, whole modal).
- The primary carries the color shift, the animation hit, the value contrast change. Everything else inside it stays canon.
- Secondary elements (mark, icon, sub-text, badge) should match the primary's hue family inversion rule (P8) — they read as "I am inside the alert", not "I am also alerting".
- Animation: the primary gets at most one one-shot motion (shake, bloom). Secondary elements never animate during alert — that's noise.

> **Rule of thumb:** Squint at the alert state. You should see one shape changing (the carrier), with everything inside it moving as one mass. If you see two competing visuals — primary alerting AND mark/icon alerting — the icon is wrong; mute it.

#### Principle 11 — First viewport owns the CTA (idle-state composition)

The hero's first viewport is one shot, one subject. Every other element in that viewport — particles, grid, ambient motion, dashboard preview bleed-in, secondary text — must have a visual weight strictly *below* the CTA's. This is the idle-state mirror of P10: P10 governs which element wins during *active* signaling; P11 governs which element wins when *nothing* is happening. Both default to "the carrier."

The canonical case (R9.4 → R9.7, 2026-05-04, four sequential rounds applying the same logic):
- R9.4 — stripped cursor pluck on hero canvas + cursor-proximity grid emphasis + impact particles + bend kicks; reduced `weft_rows` 3 → 1; pushed the rail below the pill in canvas-local Y. *Why:* the rails physically below pill still pulled gaze via motion.
- R9.5 — relaxed `--grid-h-min-gap` 290 → 380, `--grid-v-min-gap` 150 → 220. *Why:* even stationary grid lines, dense enough, dilute the CTA's compositional weight.
- R9.6 — wave intensity tiered (Tier 1 click peak 0.30, Tier 3 drop peak 0.65 ceremonial); rapid clicks coalesce into one fed ripple instead of accumulating. *Why:* user-initiated clicks shouldn't out-shout the CTA's narrative climax (drop).
- R9.7 — added pill-body idle breath (CSS `box-shadow` pulse, 4 s, idle-only). *Why:* once the field was quiet, the answer to "页面有点空" was to give the focal element more presence, not to refill the field.

Concrete rules (in order — apply earlier ones first):
- **Motion in the first viewport > CTA's static presence is wrong.** Motion attracts gaze biologically. The CTA is static; therefore moving elements anywhere in the first viewport must either be *quieter than the CTA in motion energy*, or be moved out of the first viewport.
- **Physical separation isn't enough.** Particles below the pill still compete; grid lines surrounding the pill still compete. The competition is *for cognitive attention*, not for pixel coverage.
- **When a user reports the first viewport feels "wrong" (busy / distracting / split / empty), audit visual weight first, then decide direction.** "Busy" → P11 says reduce non-CTA elements. "Empty" → §9c.10 says emphasise the CTA itself, don't refill the field.
- **CTA-emphasis lives ON the CTA**, not as a halo or surround effect on the field around it. (See §9c.10 — `pillIdleBreath` on the pill body.)
- **Below-the-fold treatment is freer.** Particles, denser grid, more motion are all fine below the first viewport. The rule is scoped to the opening shot.

The rule answers the question "what should the first viewport feel like in idle?": one breathing focal element on a calm field. Not a stage with multiple animated extras.

> **Rule of thumb:** Take a screenshot of the first viewport in idle state. Squint. The pill should be the *only* thing your eye lands on. If your eye finds particles / lines / cards / motion before the pill, P11 is being violated. The fix is on the field (reduce, push below fold) or on the focal (give it more breath) — not by adding new elements.

#### Workflow conventions (operational, not principles)

Embedded here so they have a permanent home:

- **Language:** reply in 中文. Give one recommended direction, not A/B/C menus. Disagree directly, no "great question, here are options".
- **Plan-first for scope changes:** before editing more than ~3 files, sketch the plan and wait for approval. Once approved, ride hard — "继续" / "去" / "开干" = full mandate within the agreed scope.
- **Parallelize when the decision graph permits.** When 5 subpages need the same scaffold migration, send 5 agents in one message, not 5 sequential turns.
- **Verify with DOM, not screenshots.** Preview screenshots compress / cache / collapse viewports. Use `getBoundingClientRect()` + `getComputedStyle()` for verification. Always report exact before/after numbers (`split height 941 → 500`, `cardCount 6 → 4`).
- **Trigger words:** "理一遍" = systematic CELL-discipline pass; "重做" / "失控了" = system-level redesign needed (don't surgical-edit); "字体压一下" / "砍一点" = local numeric tweak only.
- **Document new rules into CANON.** New rule discovered mid-session → commit it to RELEASE-CANON.md before closing the PR. Otherwise the next agent re-discovers (and re-violates) it.

#### Anti-patterns (the user does NOT do these)

- ❌ Add more decoration ("let's add a subtle gradient"). User consistently subtracts.
- ❌ Rephrase copy "to read better". Copy is sealed.
- ❌ Add box-shadows / blurs / glows to "elevate" something. Chrome stays flat.
- ❌ Patch one page in isolation. System-wide rule changes propagate to all 6 pages in the same session.
- ❌ Settle on a non-CELL number "because it looks fine". Snap to CELL fraction or justify inline.
- ❌ Add an A/B/C/D options list. Pick one, recommend it.

---

### §0.6 · Style Propagation Protocol — Living Tokens (R8+ · 2026-05-02)

> **Lesson learned (R7-R8):** I rebuilt homepage hero with new visual language (Vercel scale + Playfair + #706B5F + R8 grid algorithm) directly inline in `index.html`. Eight subpages silently fell out of sync because nothing forced them to follow. Audit caught: 2-3 vLines vs homepage's 6, em color split between `--text-2` and `--text-3`, focal-point dots still on subpages, four different hero h1 size scales.
>
> **Root cause:** "Promote experimental → stable" mental model is wrong. There's no stable point. Homepage is permanently in iteration. The architecture must treat that as the default state.

#### The 3-tier rule

| Tier | Lives in | When to use |
|---|---|---|
| **1. Page-local** | `index.html` `<style>`, `.d5-*` classes | Genuinely homepage-unique structural elements (e.g. A7 canvas mount, dashboard preview shape). NOT for property values you'd want to share. |
| **2. Token** | `tokens.css` `:root { --... }` | Every numerical / color value that could theoretically apply to other pages. Even experimental values start here. |
| **3. Canonical component** | `components.css` `.rel-display.is-X`, `.rel-card`, etc. | Shared classes that all pages use. They reference Tier-2 tokens via `var()`. |

#### The non-negotiable rule

**Never hardcode a value in homepage CSS that could theoretically apply elsewhere.** Always declare it as a token first, then reference via `var()`. This way:

- Tweaking homepage = changing the token (one line)
- 8 subpages auto-follow because they reference the same canonical class which reads the same token
- Subpage-specific scaling is via `calc()` on the homepage driver token (e.g. `--font-size-hero-sub: clamp(40px, 4.8vw, 60px)` — independently set so it's not a strict ratio, but tracks the homepage scale)

#### Living tokens currently in tokens.css

```css
--font-size-hero          → homepage .is-poster
--font-size-hero-sub      → subpages default
--font-size-hero-doc      → privacy / terms
--hero-padding-top        → homepage poster
--hero-padding-top-sub    → subpages tighter
--text-em-soft            → all <em> + .soft inside .rel-display
--grid-h-min-gap          → page.js horizontal grid line min spacing
--grid-v-min-gap          → page.js vertical grid line min spacing
--grid-h-weft-cap         → ambient horizontal sweep wefts (0 = none)
--grid-v-weft-cap         → ambient vertical sweep wefts (0 = none)
--grid-density            → particle density
```

#### Per-page overrides

Page-local `__wovenSelectors` in subpage HTML can still override numerical params (e.g. brand/privacy/terms set `density: 1.0` and `minGap: 240` to look sparser). Page-local always wins over token. But the **default** is the token, and the homepage drives the token.

#### Promotion checklist (run after each homepage iteration)

1. **Diff** what changed in `index.html` style/script
2. For each property change, ask: **"Should this value apply to every page?"**
   - Yes → declare as `--token` in `tokens.css`, reference via `var()` from index.html
   - Subset → add a modifier class (`.is-poster` / `.is-doc`) that reads a different token
   - Truly index-only → keep as page-local `.d5-*` class
3. **Check** subpages render correctly (one screenshot per page is enough)
4. **Update §0.6 token list** above when adding new tokens

> **Rule of thumb:** If you find yourself copying a value from `index.html` into a subpage's CSS, stop. That value belongs in `tokens.css`.

---

### §0.5 · Round-3 amendments (refined patterns)

These 13 rules emerged across the second cross-page review session. They refine, qualify, or add to the §0.4 baseline — never contradict it. Grouped by which §0.4 principle they extend.

#### A · Chrome cascade refinements (extends §0.4 P5)

**A1 · Chrome is not gap-filler.** When you feel "this needs decoration to look balanced", the structure underneath is broken — fix structure first. Adding a tag-row, eyebrow chip, divider rule, etc. *to fill 192 px of dead space* is a code smell. (The dead space is the bug; chrome is not the patch.)

**A2 · Conversion CTA is the legal exception to chrome-strip.** A page's single conversion target (form-card, primary CTA block) may keep `background: var(--surface)` + vertical margin. **Still no border.** The visual closure happens via canvas hLines/vLines, not CSS borders. Example: `contact-sales` form-card was originally chrome-stripped per P5; reverted to white bg + margin because it's the page's only conversion point.

**A3 · Generative-grid closure pattern.** Don't draw `border: 1px solid var(--border)`. Use background colour difference (surface white vs page cream) so the edge appears via substrate contrast — and let the canvas hLine / vLine at the bbox **complete the frame**. White bg + no border + outer margin = a more sophisticated emphasis than a drawn card.

#### B · Alignment refinements (extends §0.4 P6)

**B1 · Alignment fallback ladder.** When two columns / rows are out of balance, climb in this order:

```
1st choice : expand content     (e.g., extension claude-mock + 2 chat lines + meta → 554 px : 554 px)
2nd choice : rearrange         (e.g., developers §03 webhook-events from left col → full-width below)
3rd choice : vertical-center   (fallback, e.g., hero-term centered)
LAST resort: cut content       ("实在不行就砍" — pre-authorized but only after the first 3 fail)
```

**B2 · Symptom-vs-root-cause discipline.** When the user reports "spacing issue / 间距问题", first verify it isn't a downstream symptom of structural breakage. Example: product `§01` "spacing too tight" was actually `.feat-split` subgrid degrading to 1-col stack. **Measure the layout before tweaking padding.** The fix is at the broken structure, not at the visible margin.

#### C · Grid refinements (extends §0.4 P2)

**C1 · Sub-split fr ratio + gutter rule.** Any sub-split inside a `.span-N` parent must follow:
- Child `fr` values **sum to N** (e.g., `.span-10` content → `5fr 5fr`, not `1fr 1fr`)
- `column-gap: var(--grid-gutter)` (24 px)

Math reason: this puts the split divider on the parent `.g`'s **real** vLine (e.g., `.span-10` 5fr+5fr lands the split on `.g col 8 left = .span-5 hero-visual left`). Generic `1fr 1fr` puts the split on a phantom mid-point that no canvas line acknowledges.

**C2 · Class-name namespace protection.** Structural classes (`.g`, `.plane`, `.plane-eyebrow`, `.span-N`, `.rel-display`, `.rel-section`) are reserved. **Decorative / generic classes must use longer names** (`.gn` not `.g`; `.section-mock` not `.section`). Reason: `<span class="dot g">` once collided with the `.g` grid container and canvas misidentified it as a structural anchor, drawing a phantom vLine.

#### D · Content-lock refinements (extends §0.4 P1)

**D1 · Mock content is design material, not marketing copy.** §0.1 locks **marketing copy**: headlines, lede paragraphs, button labels, footnotes, trust pills, data-row triples, pillar/who titles+descs+quotes, closing tagline, footer. Mock content (chat-bubble messages, code-mock comments, artifact analytics labels, terminal output) is **design demo material** and may be generated / extended / replaced by the design lead.

**D2 · Authorized-addition exception.** Adding new copy text requires **all three** of:
1. Explicit user permission ("可以加 / 加上吧")
2. Structurally required (empty `<th>` needs a label, ARIA needs a name)
3. Single word or minimal phrase, matching existing case convention

Anything else routes through `[copy] …` PR per §0.1.

**D3 · Cross-page consistency outranks per-page choice.** When 4 of 5 pages use one emphasis pattern (e.g., `<span class="soft">` gray) and 1 page diverges (e.g., `<em>` italic green), **the outlier converges to the majority** unless there is a strong page-specific reason. Visual consistency across the surface > local craft.

#### E · Color allocation (NEW principle, complements §0.4 P3)

**E1 · `data-topic` distribution is a design resource.** When a row of sibling cards all use the same `data-topic`, that's a wasted palette. **Same-shape siblings should distribute across `data-topic` values** so the 8-color palette manifests. Reuse the same topic only when the cards are semantically the same category (e.g., 6 webhook events of the same kind would still distribute across 6 viz hues, *not* all `topic="5"`).

#### F · Communication conventions (refines §0.4 workflow conventions)

**F1 · "再想想" = give the next concrete proposal.** Not an invitation to open A/B/C discussion. The user is pushing you to commit to the *next* specific direction. If the previous one was wrong, name what's wrong and propose v2 — don't menu-list options.

**F2 · "实在不行就砍" = pre-authorized last resort.** Climb the B1 alignment fallback ladder first. Only descend to "cut content" after the first three options (expand / rearrange / vertical-center) all fail. Never propose cut as the first move.

#### G · Hero drop interaction discipline (extends §0.4 P2 + P5; gate for §5c surface)

These three rules emerged from an extended exploration round on the hero drop region of `release/index.html`. Across ~300 variants the surface drifted from a structured interaction surface into stacked decorative animation — abstract Chladni fields, floating card dropzone, literal circular halo as center. The drift was not a single bad choice; it was slow erosion where each iteration kept the previous vocabulary and pushed it further into ornament. By the end the surface looked more refined than where it started but had no product skeleton left. These rules encode the discipline needed to prevent that.

**G1 · Intent → Structure → Expression evaluation order.** Any proposal for the hero drop region (§5c) is evaluated in this fixed sequence: (1) name the flow step it serves — drop / generate / link / preview / next-action; (2) audit the five required layers (Grid / Datapoint / Aperture / Expression / Response); (3) only then judge expression details. **Skipping straight to Expression is the single most common failure pattern.** Most "this looks better" iterations are Expression-only and quietly delete Structure.

**G2 · Variant-explosion stop-rule.** When iterating on the hero drop region, pause every 6 variants. Compare the first variant of the round and the most recent against the §5c gate (§5c "Decision gate — six conditions"). If the most recent has *fewer* gate conditions met than the first → revert to the first and restart with the failed condition as the explicit constraint. This is the only counter to alphabet drift (`lab-x → lab-y → lab-z → lab-aa → ...` with no structural review). Symptom of needing this rule: you cannot articulate what each variant taught versus the previous.

**G3 · Feedback-pattern → layer mapping.** User feedback on the hero drop region is high-signal but compressed. Map first to which §5c layer is failing, **not to which previous variant to copy**:

| User says | Layer failing | Action |
|-----------|---------------|--------|
| "结构感丢了" / "框架感不好" | Grid (Layer 1) | Restart Layer 1 |
| "中心不对" / "不必要的圆形" | Aperture (Layer 3) — center expressed as literal shape | Delete circle / halo; rebuild center from grid alignment + center-sink |
| "太装饰" / "纯背景" / "曲线化" | Expression (Layer 4) escaped its budget | Strip Expression; verify Layers 1–3 still present |
| "卡片感太重" / "isolated upload module" | Aperture (Layer 3) became a card | Convert to aperture: corner brackets, no fill, no shadow |
| "削弱了产品结构" / "没有产品骨架" | Multi-layer drift | Stop iteration; rebuild from Intent → Structure |
| "够精致" / "restrained" | Expression values are correctly low | Hold these line weights / alphas as the new baseline |
| "中心凹陷" / "强调中心的方式" | Center-sink request | Apply Layer-1 line deformation toward aperture |
| "X 还可以，但 Y 没有结构了" | Surface had partial structure that was lost in iteration Y | Bring back the structural element from earlier reference; do not iterate on Y |

When in doubt, ask **which layer the feedback is about**, not which lab to copy.

#### H · Subtractive discipline (extends §0.4 P5; closes "additive accumulation" failure mode)

This rule emerged after a 6-variant overnight (2026-05-01 v1→v6) where every individual variant passed the §5c gate but the cumulative visual got noisy. Each variant added a structurally-justified element (center-sink → datapoints → iron-filing → wave → Slot C → Slot D), but **none subtracted anything**. The accumulated total exceeded what any single variant would have shipped. The §5c gate caught regression but not accumulation.

**H1 · Additive iteration must subtract.** Every variant that adds visual / structural element X must REMOVE element Y of comparable visual weight. The total visual weight on the page must NOT accumulate across iterations. If you cannot identify what to remove → you are not allowed to add.

**H2 · Audit by diff.** Every variant commit message must include an explicit two-column "added / removed" table:

```
| added                       | removed                              |
|-----------------------------|--------------------------------------|
| .lr-slot-c live-counter strip | dz-ink curved-corner SVG (no longer needed; corner brackets do this) |
| 4 corner brackets on canvas | rel-card border-radius + box-shadow on .drop-zone |
```

If the "removed" column is empty → variant is rejected at audit. The §0.5 G2 stop-rule is extended: every 6 variants, sum the "added" column and the "removed" column across the round. Net visual weight delta must be ≤ 0.

**H3 · The Vercel exemplar.** Vercel's home page has near-zero ornamentation; content carries the weight. When in doubt about a "what to remove?" question, ask: "would Vercel ship this?" If no, that's the candidate to remove. Vercel-restraint is the floor, not the ceiling — over-decorating beyond their level requires explicit justification per element.

**H4 · Restraint ≠ removal.** Lowering an element's alpha is NOT subtraction (the line is still there, just dimmer). Subtraction means the element is structurally gone. Pass: deleted a div / removed a CSS rule / unhooked an event listener. Fail: changed alpha 0.18 → 0.12.

> **Rule of thumb:** Before committing a variant, look at it next to the previous variant. If the new one feels "more" rather than "different" → you violated H. Find what to delete before committing.

---

## 1. Three-folder model

```
docs/Design/
  legacy/                    pre-Droploft explorations, archive HTMLs, v1 stuff
  design-as-concept/         the textile / Wovi / Weave concept work (locked)
  release/                   ←  this folder · what actually ships
```

The release version reuses **palette and content references** from `stage-a.droploft.ai` (live release site) and the design leader's Figma file `GANMhVYQAhzHAYmDDPMTpY`. Where `design-as-concept/` differs from this folder, **release wins for anything shipped**.

---

## 2. Brand and naming

| Where | Use |
|---|---|
| Product / company name in copy | **Droploft** (always capitalised) |
| Wordmark in topbar | "Droploft" (Satoshi 800, -0.5 px tracking) |
| Logo mark | **Droploft Mark** · 3-layer system (core / field / chassis). See §2a. |
| Parent company | Dify (footer attribution: "Droploft, by Dify") |

**Hard rules:**
- Never ship the legacy "Droploft" name in user-facing copy. (URL stays `droploft.ai` until DNS migration.)
- Never ship the legacy "Oasis" name (it appears in the design leader's Figma but is dead).
- **"Wovi" is not exposed in v1.** No Wovi mark, no Wovi-the-AI references in marketing copy. The AI persona is referred to as "Droploft" (the product) in v1; a separate name surfaces later.

---

## 2a. Droploft Mark — 3-layer system

The mark is **not a single SVG**. It is a 3-layer composition that can express state and topic affiliation through CSS data-attributes. One primitive renders every mark across the product: favicon, topbar, hero, agent state, citation marker, dock badge.

### Layers

| Layer | Element | Animates? | Carries colour? | Used at |
|---|---|---|---|---|
| **Core** | `<path class="wm-core">` — invariant settled stone (V17.B, 40×17.3, sits at y=16.5) | Animates **only** in pulsing (micro-pulse) / weaving (growth) / resolved (lift) — otherwise static | Always `--text` (or `currentColor`) | Every mark, every size |
| **Field** | `<path class="wm-sphere">` + state-specific elements (`wm-ripple`, `wm-bloom`, `wm-thinking-dots`, `wm-crystal-dots`, `wm-crack`) | All field-state animation lives here | Tinted by `data-topic` (`--viz-1..6`) or state override (notify ⇒ ochre, error ⇒ danger) | 32 px+ surfaces where motion can read |
| **Chassis** | `.is-chassis` modifier on the `.woven-mark` wrapper | No | Solid `--accent` background; core inverts to `--bg` | High-density UI: favicon (16 px), topbar (28 px), inline pills, citation markers |

### API

Driven entirely by two attributes on the wrapper:

```html
<span class="woven-mark" data-state="weaving" data-topic="3">
  <svg viewBox="-50 -50 100 100" fill="none">
    <path class="wm-sphere" d="…"/>
    <g class="wm-crystal-dots">
      <circle cx="-15" cy="-30" r="1.8"/>
      <circle cx="6"   cy="-30" r="1.8"/>
      <circle cx="-2"  cy="-30" r="1.8"/>
    </g>
    <path class="wm-core"   d="…"/>
  </svg>
</span>
```

`data-state` ∈ `idle | breathing | listening | pulsing | weaving | resolved | notify | error | loading` (9 active) plus `receiving | processing | scanning` (3 deprecated, alias to `pulsing` per §9c.14) — see `release/components.css §state-machine` for what each shows.

`data-topic` ∈ `1`–`6` — maps to `--viz-1..6` (Forest / Olive bright / Saffron / Slate / Iris / Olive). Tints all field strokes via the `--mark-field-color` cascade variable.

### Hard rules

- **Core never animates, never recolours.** Always solid black, always the same path.
- **Field elements default `display: none`.** Each state's CSS rule reveals its own subset.
- **Chassis suppresses field.** When `.is-chassis` is present (16-32 px chrome), the field elements are hidden so only chassis + core read.
- **New product feature ⇒ new state**, not a new mark. Add a `data-state` value with its CSS rules; ship the same SVG primitive.

### Error-state weights — revised 2026-05-04 (per §0.4 P9)

The error state's sphere weights were originally tuned for the 96 px state-machine reference rendering. At chrome scale (32 px in the homepage pill) the dashed pattern degraded into a faint blur. Per Principle 9 (canon weights are scale-tuned), the canon was bumped, and the pill-error context layered an additional substrate-aware override. Both changes live in `components.css`; document them here so future mark work doesn't drift back to the old weights.

| Property | Old (≤2026-05-03) | New canon (2026-05-04) | Pill-error scoped override |
|---|---|---|---|
| `stroke-width` | 1.4 (inherited) | **2** | 2 (inherits canon) |
| `stroke-dasharray` | `4 3` | **`5 4`** | `5 4` (inherits canon) |
| `opacity` | 0.6 | **0.88** | **0.95** (dark oxblood substrate) |
| `--mark-field-color` | `var(--danger)` | `var(--danger)` | **`var(--bg)`** (Q4=C, per §0.4 P8 — dual-context contrast) |
| `wm-core` fill | `currentColor` | `currentColor` | **`var(--bg)`** (cream, not red — same hue-family fix) |
| Animation | `wmError 0.6s ease-out 1` | unchanged | unchanged |

The pill-error override is the canonical illustration of P8: the pill body is oxblood (red family); painting the mark in `--danger` (also red) collapses contrast. Inverting the mark to cream restores value contrast. Apply this override pattern (canon flips on substrate) any time a mark sits inside a strong-color container that shares the canon hue family.

### Files

```
release/logo/
├─ core.svg      · standalone droplet · used for print, OG, watermark
├─ logo.svg      · droplet + sphere field · default static brand asset
└─ favicon.svg   · chassis + droplet · 16-32 px tab icon

release/components.css §woven-mark             · the .woven-mark CSS system
release/logo-states.html                       · legacy state reference (predates canon promotion)
release/DROPLOFT-MARK-AND-PILL-SPEC.html          · CANON-TIER reference — 10 states, 6 topics,
                                                 6 surfaces, 7 pill phases, hover/drop/error.
                                                 Read this before any mark or pill UI work.
```

The chevron experiment (the C2-organic V mark explored in `archive/logo-final.html` and earlier drafts of `logo-states.html`) is retired. The droplet wins because it predates the brand rename, scales to 16 px without a chassis, and leaves all weave-storytelling to the field layer where it belongs.

---

## 3. Color palette — locked

Source: extracted from stage-a's compiled CSS. **Do not introduce new hues.**

### Neutrals — warm paper
| Token | Hex |
|---|---|
| `--bg` | `#f8f8f5` |
| `--bg-elevated` | `#fdfcf9` |
| `--surface` | `#ffffff` |
| `--chrome-bg` | `#efede6` |
| `--text` | `#1a1a16` |
| `--text-2` | `#6f6a5e` |
| `--text-3` | `#a69f91` |
| `--border` | `#e6e2d5` |
| `--border-subtle` | `#eeebe0` |

### Brand — deep forest green
| Token | Hex |
|---|---|
| `--accent` | `#1f3c1d` |
| `--accent-hover` | `#2a4b3b` |
| `--accent-text` | `#28503c` |
| `--accent-bg` | `#e5ece4` |

### Earth-tone accents
| Token | Hex | Use |
|---|---|---|
| `--ochre` | `#b89560` | Warning, gold notes |
| `--ember` | `#b85433` | Italic-display word colour ("Weave" in hero) |
| `--ember-text` | `#a04a2c` | Emphasis links / accent text |

### Viz palette — 8 categorical hues for cards + particles

Updated 2026-04-30 (v2). Extended from 6 → 8 hues to cover the dashboard-mockup card grid (which shows ~8 distinct soft tints over warm cream). The full palette is documented in `tokens.css`.

| # | Token | Saturated (particles, hairlines) | Soft (card backgrounds) | Cue |
|---|---|---|---|---|
| 1 | `--viz-1` | `#1f3c1d` forest (also `--accent`) | `#e5ece4` sage | brand · trust · primary action |
| 2 | `--viz-2` | `#547c32` olive bright | `#e8eedd` pale lime | growth · throughput |
| 3 | `--viz-3` | `#a88744` saffron | `#efe7d5` cream | warmth · attention |
| 4 | `--viz-4` | `#32587c` slate | `#dbe1e8` fog blue | data-id · cool anchor |
| 5 | `--viz-5` | `#49327c` iris | `#e1dcec` lavender | depth · creative |
| 6 | `--viz-6` | `#54733b` olive | `#e6ebdc` moss | calm · steady-state |
| 7 | `--viz-7` | `#b8452f` madder | `#f5e4de` peach | data-id · warm anchor |
| 8 | `--viz-8` | `#3c5058` slate dust | `#dee3e5` gray fog | neutral · meta |

**Hard rules:**
- Saturated `--viz-N` is for canvas particles, accent dots, and hairline hairlines on category cards. Never for chrome (button, link, italic emphasis).
- Soft `--viz-N-soft` is for card backgrounds via `data-topic` cascade (see §5b).
- viz-4 (slate), viz-7 (madder) and viz-8 (slate-dust) carry the **data-id only** exemption from §8.1: they may appear as background tints / particle dots / category badges, but never as chrome / text / button / link / italic emphasis. The forest-green brand is the only chrome accent.
- Topic 1 (forest) is unique in that it _is_ also `--accent`. This is intentional: a card tinted topic-1 reads as the "default brand topic", not a separate category.
- New product feature ⇒ pick an existing topic whose cue fits, not a new colour.

### §3a. Color semantic three-layer rule (2026-05-05, v3)

Locked from this round's homepage tier work. Beyond which hex appears where, **what each hue *means*** is now part of the canon. The annotation layer was further split into two semantically distinct registers (system-marker vs human-conversation) per user 2026-05-05: "蓝色还是可以用的，蓝色和紫色可以混用".

| Layer | Hue family | What it semantically marks |
|---|---|---|
| **L1. Brand chrome / structure** | forest `--accent` `#1f3c1d` (and `--accent-text` / `--accent-bg`) | Primary actions, brand wordmark + chassis, primary structure (titles, document outlines, file icons), brand wayfinding (eyebrows that mark canonical zones like `L1 · ARCHIVE`), active-row 1 px inset border + brand-soft bg |
| **L2. System-marker overlay** | slate-blue `#32587c` (`--viz-4`) | Things the **system** marks on primary content: search-match `<mark>`, parsed-anchor dots (TOC entries, hash anchors), "newly-added" / "auto-grouped" row tint band, file-system-flagged metadata chips. Default `.d5-glyph-chip` background. |
| **L3. Human-conversation overlay** | iris purple `#49327c` (`--viz-5`) | Things **humans** add as commentary on primary content: comment-anchor pin (`design-as-concept/d13`-style), `.has-comment` paragraph tint band + underline, mention pill, replies thread. The `.d5-glyph-chip.is-comment` modifier (used on L4 chip). |

**Rules:**
- A new highlight where **the system** flagged something (matched, found, parsed, auto-grouped) **must** derive from slate-blue.
- A new highlight where **a human** annotated something (comment, reply, mention, manual flag) **must** derive from iris purple.
- A new brand chrome / primary action / structural element **must** derive from forest, never from blue or purple.
- Layers don't mix in a single composition: forest-stroke document with slate-blue search-match is OK (different layers); slate-blue document outline with iris purple chrome is wrong (collapses the layer distinction).
- Slate-blue and iris purple are deliberately adjacent on the color wheel (210° vs 259°) so the two annotation registers feel like *one annotation system in two voices*, not two warring colors. They share the same value (lightness 34%) and similar chroma — when you see them side-by-side they read as a duet, not a clash.
- Concept-cross-reference: `design-as-concept/search-modal.html` `<mark>` styling → port to slate-blue. `prototypes/d13-comment-thread.html` `.has-comment` + `.comment-anchor` → port to iris purple. Concept files still use ochre/saffron internally (they predate this canon); release diverges on hue but preserves shape, padding, opacity, geometry.

> **Rule of thumb:** Ask "who put this annotation here?"
> - Droploft itself (system parser, search engine, auto-grouper) → slate-blue
> - A human teammate (comment, mention, manual highlight) → iris purple
> - Neither (it's structure, not annotation) → forest

> **Iteration note (2026-05-05, three rounds in one day):**
> - **v1** ochre `#a88744` (saffron / viz-3) — retired per user "屎黄色太丑了，能把那个颜色换成我们设定的 8 种颜色逻辑里，除了绿色色系以外的颜色么".
> - **v2** madder `#b8452f` (viz-7, transient) — retired per user "不要用红色，这个是警示色". Madder reads as alarm in product context, not annotation.
> - **v3** slate-blue + iris purple (current) — per user "蓝色还是可以用的，蓝色和紫色可以混用". Adopted the two-color split because the underlying canon already had two annotation patterns (`<mark>` vs `.has-comment`) that v1/v2 had collapsed onto a single hue. The §3 viz-4 + viz-7 + viz-8 "data-id only" exemption is **lifted for viz-4 (slate-blue) and viz-5 (iris purple) specifically in their annotation-overlay role**; the §7 "no blue" hard lock is **softened** to "no blue as brand chrome / button / link / italic emphasis" — blue is now allowed *only* as system-marker overlay. Viz-7 madder and viz-8 slate-dust remain data-id-only (no chrome use of any kind). Forest is still the sole brand-chrome accent.

---

## 4. Typography — locked (Inter-only, Round 3)

> Updated 2026-04-30. Satoshi, Source Serif 4, and JetBrains Mono were all dropped in Round 3 of the re-canon plan (PLAN-2026-04-30.md §0.5). `tokens.css` now imports Inter only.

| Family | Source | Used for |
|---|---|---|
| **Inter** | Google Fonts | Everything — body, nav, buttons, captions, eyebrows, badges, headings, display |
| **System mono** (no webfont) | `ui-monospace, SFMono-Regular, Menlo, Consolas` | Literal code and terminal output **only** — via `--font-code` / `.rel-code` |

**Token map:**
- `--font-sans` → `"Inter", -apple-system, …` (canonical, use for all UI)
- `--font-serif` → alias of `--font-sans` (safety-net for stragglers; **delete** once 0 release-page references confirmed)
- `--font-mono` → system mono stack only; **no webfont**
- `--font-code` → alias of `--font-mono`; the audit-hook token — direct `var(--font-mono)` in a page is a signal the classification rule was skipped

**No Satoshi, Source Serif 4, JetBrains Mono in release** (Fontshare + legacy Google Fonts imports all removed). **No Inter ban** — Inter is the canonical family. **Playfair Display is the only allowed serif** — strictly scoped to `.rel-display.is-hero` per §4b.

Italic-emphasis convention: hero word naming the brand primitive ("the *Weave*") uses Inter italic in `--accent-text`. The `.rel-display em` rule in `components.css` sets `font-style: italic; color: var(--accent-text); font-weight: 500`.

### §4a. Mono exemption — `--font-code` / `.rel-code`

The only allowed monospace is a **system stack** via `--font-code`. Permitted scope:

```
KEEP --font-code / system mono:
  · Inside .term-line, .term-head, .hero-term  (terminal mocks)
  · Inside .code-mock-body                      (terminal mock body)
  · Inside <code> or <pre> elements             (inline code, feat-card code)
  · Code-style identifiers (.webhook-event-name, .install-cta-pkg-name)

SWEEP to --font-sans / var(--font-sans):
  · All eyebrows (.plane-eyebrow, .hero-eyebrow, .block-eyebrow …)
  · Tag pills, badges (.tag, .hero-banner-tag, .install-tag …)
  · UI chrome around code blocks (.term-head, .code-mock-head)
  · Form labels, mock chrome, step counters, attribution labels
```

Direct `var(--font-mono)` in a release page is a lint signal — use `var(--font-code)` for the keep-set instead.

### §4b. Display serif exception — `.rel-display.is-hero` only

> Added 2026-04-30 (v2.2 · single editorial serif scope). Approved by design lead.

The canonical body is Inter. The **only** allowed serif is the system Georgia stack, exposed as `--font-display` and applied to **exactly one class**: `.rel-display.is-hero`. This is the page's single biggest headline (one per page across all 6 release surfaces). Rationale: hero h1 carries editorial / poster weight that Inter cannot deliver at display scale.

| Token | Value |
|---|---|
| `--font-display` | `"Playfair Display", Georgia, "Iowan Old Style", "Times New Roman", serif` (Playfair Display webfont · loaded with Inter from Google Fonts in `tokens.css`; Georgia fallback) |

**Where it applies (and only here):**
- `.rel-display.is-hero` on every page's hero h1

**Where it does NOT apply (sweep targets, do not let it leak):**
- `.rel-display.is-section`, `.rel-display.is-sub`, `.rel-display.is-display` (without `.is-hero`)
- `.plane-title`, `.pillar-title`, `.who-card-title`, `.closing-tagline`
- `.rel-display em` on non-hero displays
- Body copy, eyebrows, badges, mock chrome, code, any new class

**Embedded exception** — accent numerals inside hero h1 (`.hero-h1-num` on `index.html`) stay Inter so the digit shapes match the data-row tabular numerals downstream.

**Single-style title rule** — inside `.rel-display.is-hero` the title is **unified Playfair** (no italic mix). `<em>` and `.soft` keep their **color cue** (`--accent-text` / `--text-2`) but `font-style: normal` is forced. Italic inside the headline produced unwanted typeface-mixing per design lead 2026-04-30.

**New serif anywhere else ⇒ new CANON-update PR. Do not extend by intuition.**

### §4c. Editorial long-form body exception — letter format only

> Added 2026-05-05. Triggered by `founder-letter.html` v1.1 audit.

Inter is the canonical body type (§4). **One narrow exception**: pages whose **format itself carries meaning** as a personal letter / founder essay / signed editorial may set body copy in `--font-display` (Playfair).

The justification has to be **format-intrinsic**, not preference: a letter format reads as letter only when the body type itself feels written-by-hand / intimate. Switching it to Inter strips the format meaning, leaving only the words. Same logic as §4b's hero-display-only exception — type carries weight that the surrounding copy cannot deliver.

**Allowed under this exception:**
- `.letter` body paragraphs in `founder-letter.html`
- Future per-letter or per-essay pages of the same format

**NOT allowed (do not extend by analogy):**
- Marketing subpage body copy (`product`, `developers`, `team`, `extension`, `brand`, `contact-sales`)
- Section ledes (`.plane-lede`)
- Form copy, mock chrome, eyebrows, captions, code
- Long lists rendered in serif because they "feel formal"

**Required:** any file using this exception MUST carry an inline comment explaining the format intent (see `founder-letter.html` `.letter` CSS block).

**Audit pin:** if you see Playfair on body copy in any page NOT on the allow-list above, default-assume it's a leak from §4b → fix to Inter. Don't preserve "in case it's intentional" — the exception requires explicit comment.

---

## 5. Topbar — locked from stage-a, mark updated 2026-04-30

- Sticky top, blur(20px), bg `rgba(250,250,247,0.85)`, 1px subtle bottom border.
- Inner: max-width `var(--content-max)` (1232px), padding **12px 24px**, gap 32px. Resulting height ≈ 52px (matches `design-as-concept` topbar 52px lock).
- Logo: 28×28 `.woven-mark` with `data-state="idle"` + `data-topic="1"` (forest). Three-layer SVG: `.wm-sphere` outline + `.ww-drop` accent drop (default opacity 0; hover triggers `wvDropFall` 800 ms one-shot — drop falls from basin mouth y=-30 to stone y=18) + `.wm-core` settled stone. **No chassis on the topbar** — the chassis variant is reserved for the favicon (16-32 px) where the field can't read. Note: `.ww-satellite` + `wvOrbit` retired R14.1 (see §9c.14).
- Wordmark: `font-size: 17px; font-weight: 800; letter-spacing: -0.5px`.
- Nav links: 13.5px / 500 / `--text-2` → `--text` on hover.
- Right cluster: ghost "Sign in" + primary "Start free" pill (with arrow SVG).
- Mobile: collapses below 880px, hamburger reveals full-width panel.

Topbar HTML lives in `release/topbar.html` (loaded via fetch). Highlight current page by setting `<body data-page="extension|developers|team|contact-sales">`.

**Favicon — chassis preserved for small-pixel readability.** `release/logo/favicon.svg` is the only place the chassis renders in v1. Browser tabs at 16-32 px cannot read the 1.4 px sphere stroke; the rounded green chassis acts as the readable shape with the cream droplet inside. See §2a for the chassis path data.

---

## 5a. Page layout scaffold — `.g` 12-col grid + 80px CELL

> v2 · 2026-04-30. Replaces the prior `.plane` scaffold as the primary system. `.plane*` kept as legacy in `components.css` until subpages are rebuilt; new pages must use `.g` exclusively.

### CELL discipline

Every padding, gap, margin, max-width, fixed dimension is a multiple of CELL or its halves:

| Token | Value | Common use |
|---|---|---|
| `--cell` | `80px` | section vertical rhythm, large gaps |
| `--cell-half` | `40px` | section padding, hero block separation |
| `--cell-q` | `20px` | row padding, button height halves |
| `--cell-e` | `10px` | tight gap, inline padding |
| `--cell-mobile` | `40px` | mobile vertical rhythm (= CELL/2) |

If you reach for a number that isn't one of CELL · {1, 1/2, 1/4, 1/8} (and on mobile, `--cell-mobile`'s subdivisions), **stop and pick the nearest CELL fraction instead**. The whole point of the system is that the eye never sees an arbitrary number.

### Grid utilities (`components.css §3 + §3i`)

```html
<section class="rel-section">
  <div class="g">
    <div class="span-12">
      <h1 class="rel-display is-hero">…</h1>
    </div>
    <article class="span-3" data-topic="1">…</article>
    <article class="span-3" data-topic="2">…</article>
    <article class="span-3" data-topic="3">…</article>
    <article class="span-3" data-topic="4">…</article>
  </div>
</section>
```

| Class | Effect |
|---|---|
| `.rel-section` | vertical-rhythm wrapper; padding `96px 0` (CELL · 1.2 — only acceptable non-CELL deviation, kept from stage-a) |
| `.g` | 12-col grid · `max-width: var(--content-max)` (1232px) · 24px gutters · 32px outer padding |
| `.span-2` … `.span-12` | claim integer columns of `.g` |
| `.col-2` … `.col-8` | start at column N (for offsets) |
| `.g-sub` | subgrid wrapper inside a `.span-12` so its children share the parent grid |

### Mobile B+ — single column with 4-col sub-grid

Below `--bp-mobile` (719px), `.g` collapses to **4 columns** at half-CELL (40px) rhythm. Spans ≥ 4 auto-collapse to full width; spans 2 / 3 keep their fraction (50% / 75%). Same HTML, no separate mobile markup.

| Viewport | `.g` cols | Gutter | Outer pad |
|---|---|---|---|
| ≥ 1100px | 12 | 24px | 32px |
| 720–1099px | 12 | 16px | 24px |
| ≤ 719px | 4 (sub-grid) | 8px | 16px |

The canvas grid algorithm (§7) keeps drawing horizontal lines on mobile but suppresses inner verticals (only left/right content edges remain), so the rhythm reads as ruled paper rather than an abstract lattice on a 4-cell-wide screen.

### Legacy primitives — still available, do not introduce in new code

The following classes remain in `components.css` for the un-rebuilt subpages. **Do not use them in new pages.** They will be removed once `product / extension / developers / team / contact-sales` are rebuilt onto the `.g` system.

| Legacy class | Replacement |
|---|---|
| `.plane`, `.plane-inner`, `.plane-eyebrow`, `.plane-lede`, `.plane-actions` | `.rel-section` + `.g` + per-page eyebrow markup using `.span-2` |
| `.plane-split` | `.g` with two `.span-6` (or `.span-5` + `.span-7` for 1.05:0.95) |
| `.hero-split`, `.hero-split-inner` | `.g` with `.span-7` + `.span-5` (or `.span-6` + `.span-6` per page) |
| `.is-wide` modifier | drop the eyebrow column; use `.span-12` content directly |

### Section separators

Sections separate by **vertical rhythm and the canvas grid** — not by hairlines. Hairlines belong only inside cards (FAQ rows, internal table rules) where they encode list semantics.

The deprecated `.plane + .plane { border-top }` rule still fires for legacy pages but is not part of the new system.

---

## 5b. Surface chrome — `.rel-card` + `data-topic`

Every "card" surface uses the shared `.rel-card` base (background + border + radius + shadow-md). Element-specific overrides layer on top:

| Element | Override |
|---|---|
| `.drop-zone` | `box-shadow: var(--shadow-lg)` (stronger elevation) |
| `.loft-layer` | `border-radius: var(--radius-lg)` (rounder edges) |
| `.pillar-visual` | `background: var(--bg)` + `border-color: var(--border-subtle)` + `box-shadow: none` (mock, not card) |

Topic tinting is via the `data-topic` cascade defined in `components.css §3d`:

```html
<article class="pillar-card" data-topic="3">
  <div class="pillar-visual rel-card">…</div>
  <h3>…</h3>
  <p>…</p>
</article>
```

Setting `data-topic="N"` (1..8) on any card-bearing element exposes two CSS variables — `--topic-bg` (the soft tint) and `--topic-fg` (the saturated hue) — which the `[data-topic]` rules apply to the appropriate sub-elements:

- `.pillar-card[data-topic] .pillar-visual { background: var(--topic-bg); }` — the inner mock gets the tint
- `.who-card[data-topic] { border-top: 2px solid var(--topic-fg); }` — 2px categorical hairline at top of the card. **No bg tint** — the card body stays on the page substrate so the canvas grid reads clean. (Round 2 lock.)
- `.who-card[data-topic] .who-card-role { color: var(--topic-fg); }` — role label takes saturated hue, carrying the categorical identity in text alone

### Pillar topic mapping (locked 2026-04-30)

| # | Pillar (stage A copy preserved) | Topic | Soft hex |
|---|---|---|---|
| 1 | Speed (`Instant publish`) | 1 forest | `#e5ece4` |
| 2 | Compare (`Native to AI artifacts`) | 4 slate | `#dbe1e8` |
| 3 | Comments (`Comments that stick to paragraphs`) | 5 iris | `#e1dcec` |
| 4 | Org (`Organize without losing the thread`) | 3 saffron | `#efe7d5` |
| 5 | Edit (`Edit text right on the page`) | 7 madder | `#f5e4de` |
| 6 | State (`Checklists that remember…`) | 6 olive | `#e6ebdc` |
| 7 | Search (`Find any doc in a keystroke`) | 8 slate-dust | `#dee3e5` |
| 8 | Shelf (`Collect snippets, weave a new doc`) | 2 olive-bright | `#e8eedd` |

### Who-card topic mapping (locked 2026-04-30)

| # | Role (stage A copy preserved) | Topic |
|---|---|---|
| 1 | Analysts & Researchers | 1 forest |
| 2 | Consultants & Advisors | 3 saffron |
| 3 | Growth & Product | 5 iris |

---

## 5c. Hero drop region — canvas aperture

The hero of `release/index.html` contains the active drop / upload interaction — the moment a user converts an HTML file into a published link. This region has its own structural model that **extends §5a** (page layout scaffold) and is governed by §0.4 P2 (grid is foundation) + §0.5 G (drop interaction discipline). It is the only surface in `release/` with a five-layer model — every other section uses the four-layer §0.4 framework.

### Intent — what this region does

The hero drop region is not a static visual; it is a **publishing flow** laid out in space:

```
input (optional text)
  →  drop / upload HTML
  →  system generates link / code
  →  success confirmation
  →  next actions (Preview / Open in dashboard / Drop another)
```

**Layout = flow ordering.** Hero text above the aperture. Aperture middle. Status row + next actions below. A user squinting at the page should see the publishing flow implied by the layout, even with animation off.

### Terminology — read first to avoid confusion

The word "grid" gets used four different ways in this codebase. They are NOT the same thing:

| Term | Meaning | Where defined |
|------|---------|---------------|
| **CSS layout grid** (`.g` 12-col) | CSS Grid that lays out HTML elements in 12 columns. Doesn't draw lines, only positions elements. | §5a |
| **Canvas surface** (`<canvas>` element) | An HTML5 `<canvas>` element where JS draws pixels. Three exist: `#gridCanvas`, `#bgCanvas`, `#apertureCanvas`. | §7 |
| **Substrate canvas** (Layer 1 in §5c) | The visible weft/warp lines drawn on canvas surfaces — the page's bone structure as the user sees it. Cumulative output of `gridCanvas` + `bgCanvas` + any overlay. | §5c Layer 1 |
| **Datapoint canvas** (Layer 2 in §5c) | Visible dots / marks at substrate-canvas intersections. Auxiliary to the substrate. | §5c Layer 2 |

When a discussion says "grid" without qualifier, prefer the strictest reading: substrate canvas (§5c Layer 1). Most failures across the conversation history come from sliding between meanings (e.g. moving an element to "the grid" but meaning §5a CSS grid when the audit was about §5c substrate).

### Five-layer model

| # | Layer | Role | Allowed | Forbidden |
|---|-------|------|---------|-----------|
| 1 | **Substrate canvas** (Grid canvas) | Primary visual structure: visible weft/warp lines that read as the page's bone. Per §0.4 P2.1, this is the **dominant visual element on the page** — every other layer is subordinate. | Visible grid lines, structural deformation toward focal points (center-sink), animated weft sweeps | Removing in favour of a particle field; making invisible; allowing other layers to compete |
| 2 | **Datapoint canvas** | Auxiliary: input / output / status / system response, **organized by** Layer 1 (sit at substrate intersections, follow substrate deformation) | Dots at substrate intersections, dot states tied to flow steps | Dots floating free as decorative texture; dot density as pure background; competing visually with Layer 1 |
| 3 | **Aperture** | The active interaction opening — where the publishing-flow `drop` happens. Iteration scope (§5c-2 below): not a fixed UI form. | Any form that (a) sits on the §5a CSS grid, (b) carries the publishing-flow intent, (c) does not visually compete with Layer 1 | Card with shadow / radius / fill; literal circle / halo as anchor; visual heavier than the page CTA |
| 4 | **Expression** | Decoration: density variation, light flow, woven-plaid feel, completion buildup | Fine lines, low alpha, slow breath, restraint | Anything that replaces structure rather than reinforces it; anything that makes Layer 1 stop being dominant |
| 5 | **Response** | Event-driven wave perturbation of Layers 1–2 (see §7c) | Cause-bearing wave packets that propagate from event source and dissipate via Layer 1 deformation | Constant ambient waves; multiple overlapping ripples; waves that replace the grid; waves that draw as separate shapes |

Each layer's job is to make the next layer's job possible. **Expression without Structure is decoration. Structure without Intent is geometry. Intent without flow is a static image.**

### Center comes from grid, never from a circle

The hero drop region needs a center. The center comes from:

- **Grid alignment** — the aperture sits in specific grid cells of the §5a 12-col `.g` grid (see "Minimum viable hero drop" below for default coords), never at arbitrary `(W/2, H/2)`
- **Layout hierarchy** — hero text → aperture → status row → next actions: the *flow* anchors the center
- **Center-sink** — Layer-1 grid lines bow toward the aperture (cloth depressed at the middle); this is the canonical way to emphasize center while reinforcing structure (carries the "中心凹陷" property the user calls out from `lab-as` / `lab-du` / `lab-ea`)

The center may **not** come from:

- A literal circle / halo / radial-gradient glow that exists for its own sake (forbidden in §8.2)
- A floating card with shadow that becomes the focal point regardless of grid position (forbidden in §8.2)
- A particle convergence point unrelated to where the user is meant to act

### Aperture rules (Layer 3) — form is iteration scope

The "aperture" is **the publishing-flow interaction surface**, NOT a fixed UI form. Earlier guidance treated the drop-zone as a fixed component to be re-skinned with corner brackets; this was a constraint, not a canon law. **Form is open**:

**Allowed forms** (any one — not a fixed list):
- **Corner-brackets aperture** (the v1-v6 baseline): 4 brackets + edge ticks + center crosshair on canvas surface
- **Inline pill / capsule**: a narrow pill in the hero text flow that expands on interaction (states inline)
- **Multi-state pill**: pill shows current step (`Drop` / `Generating…` / `View ↗`); each step is a different rendering of the same element
- **Command-bar / cmd-K bar**: keyboard-first input bar (drop also triggers it)
- **Substrate fold / cut**: a rectangular crease in the substrate canvas (paper-fold or die-cut metaphor)
- **Page corner**: the aperture is in a page corner with content offset (asymmetric)
- **Footnote / annotation**: aperture is a sub-element of the data row table (drop happens inline)
- (Other forms not yet imagined — explore freely)

**Required intent (non-negotiable, applies to ALL forms):** The aperture must visibly carry the **publishing flow** — without animation, the user can squint at the page and infer:

```
1. drop / upload HTML  (or paste / select)
2. optional text input
3. system generates link / code
4. success confirmation
5. next actions: Preview / View in dashboard / Drop another
```

These five steps must be **layout-implied** (visible reservation of space) or **state-implied** (the same element morphs through the steps visibly). A form that hides steps 2-5 until the user interacts is a fail.

**Hard constraints (apply to all forms):**
- No background fill / no border-radius / no box-shadow (Layer 3 chrome forbidden — same as before)
- Visual weight ≤ the page's primary CTA (Vercel discipline)
- Visual weight ≤ Layer 1 substrate (P2.1 — substrate dominates)
- Form must sit on the §5a CSS grid (no floating off-grid)
- All five publishing-flow steps must be addressable (the form supports each step)

### Center-sink rules (Layer 1 deformation)

- Grid lines bow toward aperture center within a finite radius (typically `2 × aperture-width` and `2 × aperture-height`).
- Far from the aperture, lines must be straight (the deformation is local — the cloth is depressed, not crumpled).
- Maximum static deformation: ~5–10% of `min(viewport-width, viewport-height)`, modulated by the §7 breath cycle.
- Lines do **not** cross into the aperture interior — they meet the aperture boundary and stop.
- Datapoints follow the deformed grid (a datapoint at column `c`, row `r` sits at the deformed intersection, not the original).

### Datapoint rules (Layer 2)

- One datapoint per visible grid intersection (excluding the aperture interior).
- Size and alpha **scale with proximity to aperture** — small/quiet at the periphery, larger/brighter near, but never large enough to compete with the aperture itself.
- Datapoints near the aperture get an **iron-filing tick** aligned toward the aperture center. Tick length scales with proximity.
- Datapoints reinforce the grid + signal convergence toward the aperture. They are not animated as autonomous particles.

### Expression rules (Layer 4)

Default values for a new variant on this surface (start here; drift only with reason):

```
fine grid line:     0.4 px,  alpha 0.04–0.06 + breath 0.018
major grid line:    0.7 px,  alpha 0.08–0.10 + breath 0.04
datapoint (far):    1.6 px radius, alpha 0.13
datapoint (near):   2.7 px radius, alpha 0.45
iron-filing tick:   0.55 px, alpha 0.10–0.40, length 4–11 px
aperture corner:    1.3 px,  alpha 0.30–0.48 (breathing)
edge tick:          0.55 px, alpha 0.20–0.30
crosshair:          0.85 px, alpha 0.22–0.34
ring echo:          0.5 px,  alpha ≤ 0.06 (peak), 3–4 rings, very slow phase
breath period:      4.5 s   (matches §7 algorithm period)
```

The restraint baseline is the `lab-kq` (#303) line-weight + alpha range — fine lines, low alpha, slow breath, drawing-in-progress feel. Other absorbable expression sources: `lab-as` (woven plaid, lines bowing toward focal point), `lab-ea` (iron-filing alignment toward focal point), `lab-du` (concentric ring contours, sepia restraint). These are **expression sources only** — none of them are canonical layouts; they contribute pattern vocabulary to Layer 4, nothing more.

### Decision gate — six conditions

A proposal for this region passes if and only if **all six** conditions hold:

1. **Layer 1 present** — Grid is visible (or could be made visible by removing only Expression)
2. **Layer 2 organized** — Datapoints sit at grid intersections; none float free
3. **Layer 3 is an opening** — Drop area is expressed by what surrounds it (corner brackets, edge ticks, missing grid lines), not by its own substrate
4. **Layer 4 reinforces 1–3** — Every Expression element strengthens a structural element
5. **Center comes from layout** — Hero above + aperture middle + status below; no center is being held up by a circle, halo, or particle convergence
6. **Flow is legible** — A user can squint at the page and see the publishing flow implied by the layout, without animation running

If any of 1–6 fails, the proposal is rejected. **Do not iterate on Expression to fix a Structure failure** — that is the original drift pattern (§0.5 G1).

### Minimum viable hero drop

The smallest correct version contains:

- A 12 × 8 hero subgrid, fine + major lines (consistent with §5a 80px CELL where applicable)
- An aperture in cells `5–8 × 4–6`, expressed by 4 corner brackets + edge ticks + center crosshair
- Datapoints at every grid intersection outside the aperture, with iron-filing ticks for those within `~max(W, H) × 0.32` of the aperture center
- Center-sink: grid lines bow toward the aperture within `~2 × aperture` reach
- Hero text above (eyebrow + title + lede), status row below (state pill + flow line)
- A breath at 4.5 s on grid alpha, datapoint alpha, aperture alpha
- A subtle radial echo (3–4 rings) from the aperture, alpha ≤ 0.06
- Layer 5 (Response) is OPTIONAL — see §7c for wave layer specs

This is the baseline. Anything richer must justify against the six gate conditions above.

---

## 6. Page inventory — what release ships

```
release/
  index.html               · marketing landing
  extension.html           · browser extension page
  developers.html          · CLI / API / webhooks
  team.html                · for teams · pricing matrix · waitlist
  contact-sales.html       · 30-min demo form
  topbar.html              · shared partial
  footer.html              · shared partial
  tokens.css               · the only colour/font/space source
  components.css           · shared component styles (nav, footer, plane, eyebrow)
  RELEASE-CANON.md         · this file
```

Page-specific styles live in each page's `<style>` block. **No new shared CSS files** without updating this canon.

---

## 7. Parametric grid algorithm — 8-color particles + focal mode

The hero / page background uses a card-derived gridline + warp particle algorithm that originates in `design-as-concept/index.html` (sections labelled "GRID CANVAS" and "Weft Weave"). It treats every `.rel-section`, `.rel-container`, and any `[data-topic]` element as anchors whose bounding rects contribute gridlines and topic-colour fields.

### Two-canvas system

| Canvas | Position | Draws |
|---|---|---|
| `#gridCanvas` | `position: absolute` (full document height) | Static hLines / vLines derived from card + ghost bounding rects (1px @ 6% alpha). On mobile (<720px), only the 2 content-column edges remain as vLines; hLines stay full. |
| `#bgCanvas` | `position: fixed` (viewport) | Animated weft threads (axis-h / axis-v sweeps) + warp particles flowing along filtered hLines / vLines. |

Particle palette (v2 · 2026-04-30): saturated `--viz-1..8` cycled randomly across the spawned warp set. Each particle picks one of the 8 hues at birth and keeps it until the next layout pass.

### Focal mode

When a particle's centre falls inside the bounding rect of a `[data-topic="N"]` element, it temporarily switches to that topic's `--viz-N` colour for the duration of its overlap. On exit, it returns to its random palette colour. The visual effect: cards "call" particles into their topic — flying near the Speed card pulls particles green; flying near the Edit card pulls them madder-red.

Implementation contract (`page.js`):
- `window.__wovenAnchors.update()` must populate `cardsRect[]` with each card's `{x, y, w, h, topic}` quartet (read `data-topic` attribute).
- `drawWarp(p)` checks each anchor rect; if `p.x ∈ [x, x+w] && p.y ∈ [y, y+h]`, override `p.color` to the rect's topic.
- The override is per-frame, not sticky — a particle straddling two cards reads from whichever rect contains its centre.

### What changed from v1

- **Saturated palette** went from 6 → 8 hues (added viz-7 madder + viz-8 slate-dust).
- **Topic anchoring** added — particles now respond to `[data-topic]` cards. Previously they were uniformly forest-green.
- **Mobile gridlines** simplified — only content-edge verticals remain at <720px to avoid noise on a 4-cell-wide grid.

Do not edit the algorithm core without reading the design-as-concept implementation comments first (lines ~2371–2799 in the old `index.html`).

### §7c · Wave response layer (event-driven perturbation, §5c Layer 5)

The §5c hero drop region exposes a fifth structural layer (`Response`) on top of the four resting-state layers (Grid / Datapoint / Aperture / Expression). The response is a **wave packet** that perturbs Layer 1 grid lines in reaction to a user event.

#### Two-state model

| State | Driver | What's drawn |
|---|---|---|
| **Idle (resting state)** | §7 breath cycle on the canvas-grid algorithm | Grid + datapoints + aperture + center-sink. No waves. |
| **Event state** | User action triggers wave packet | Grid lines temporarily bent into a propagating wave from the event source; wave dissipates within ~3–5 wavelengths and resting state resumes. |

The two states **share one substrate** (the same grid). The wave does not draw on a separate canvas layer; it deforms the existing grid lines. This is the only allowed integration mode (Mode A — `cloth ripple`). The rejected alternatives — Mode B (overlay layer drawn on top of grid) and Mode C (separate visual system swapped in via state machine) — are forbidden by §8.2.

#### Triggers

The following user events emit a wave packet:

| Event | Source | Strength |
|---|---|---|
| **drop** (file drop, primary publish action) | aperture center | Strong (max amplitude) |
| **click** (aperture click, browse-files click) | click point | Strong |
| **hover** (cursor enters aperture) | aperture center | Medium |
| **move** (cursor moves over canvas) | cursor position | Subtle (ambient) |

Cursor `move` waves are kept subtle by default — most of the time they are an ambient presence that signals "the surface is alive and listening", never the dominant visual. **If `move` waves start drawing attention to the cursor instead of the aperture, lower the amplitude.** This is the most likely failure mode for this layer.

#### Hard wave constraints

- **Cause required.** Every wave packet has a user-event cause and a finite lifespan. No constant ambient waves (§8.2 forbids).
- **Source must be semantic.** Waves originate from aperture center or cursor position. Never from screen center, viewport corner, or any non-semantic point.
- **Dissipation required.** Wave amplitude must decay to 0 within ~3–5 wavelengths (1/r, exponential, or hybrid — but visible and countable). No infinite waves.
- **Perturb, don't replace.** Waves bend Layer 1 grid lines. They never substitute for the grid. The grid must remain visible during the wave.
- **One packet per source per event.** No overlapping ripple sets from the same source. New events on the same source either replace the in-flight packet or queue, but do not visually compound.
- **Same color family as grid.** Waves use the existing forest-green / sepia / cream palette of §3 release tokens. They do not introduce a new accent color (no event-signal red / orange / coral) without filing a CANON-update PR. Color contrast comes from amplitude and brightness, not new hues.
- **Wave alpha ≤ grid alpha.** A wave at peak amplitude is no brighter than the major grid line it sits on. The wave must read as "the grid moved", not "a separate object appeared".

#### Open experiments (not yet locked)

The following parameters remain experiments — choose one option per implementation, document it inline, and do not promote to canon until validated across at least 3 surfaces.

- **Decay function** — `1/r` vs exponential vs hybrid; the visual difference is non-trivial. Pick one per surface and stick with it; do not mix decays in the same wave packet.
- **Ambient cursor wake amplitude** — needs tuning so the cursor does not become attention-grabbing. If in doubt, set amplitude to half of `move`'s default.
- **Multi-source resolution** — when cursor is hovering inside the aperture and a click fires, do the `hover` wave and the `click` wave compound, or does click cancel hover? Default for v1: **click overrides hover** (highest-strength event wins per source).
- **Compound vs queue on rapid-fire events** — when the user clicks twice in 200 ms, does the second packet replace the first or queue behind it? Default for v1: replace (latest event wins).

---

## 8. Forbidden patterns

### 8.1 Forbidden colours

The release palette is **warm-paper neutrals + deep forest green + ochre/sage earth-tones only**. The colours below have appeared in past iterations and are explicitly banned in release v1:

| Banned hex (and near-variants) | Why | Use instead |
|---|---|---|
| `#9F4A2E` · `#a04a2c` · `#e15c21` · `#e56a2d` (any orange / ember / red-brown **as chrome**) | Reads as "fire / alert", clashes with the calm forest-green brand. The Oasis-era italic "*artifact*" treatment used this; **do not bring it back.** Tokens `--ember`, `--ember-text`, `--ember-bg` are now forest-green aliases — DO NOT redefine them to orange. | `var(--accent-text)` for italic emphasis, `var(--ochre-text)` for warmer warnings, `var(--text)` for plain emphasis |
| `#2563eb` · any **bright SaaS blue** / cyan / navy in **chrome** (topbar, buttons, links, italic emphasis, dividers) | Brand is forest green, not navy SaaS. | `var(--accent)` |
| **Exemption A — data-id category hues only.** `--viz-7 = #b8452f` (madder), `--viz-8 = #3c5058` (slate-dust) are allowed strictly as **categorical document-identity hues** (card backgrounds via `data-topic`, parametric-grid particle dots, category hairlines on `.who-card[data-topic]`). They must never appear as chrome / text / button / link / italic-emphasis colour. | The dashboard mockup uses 8 distinct earth-tone tints as document-identity bands; removing madder / slate-dust breaks Figma fidelity. | (no replacement; use the token via `data-topic`, never a hex literal) |
| **Exemption B — annotation overlay (per §3a v3).** `--viz-4 = #32587c` (slate-blue) and `--viz-5 = #49327c` (iris purple) are allowed as **annotation overlay** chrome — slate-blue for system markers, iris purple for human comments. They must still never appear as **brand chrome** (button, link, italic emphasis, primary structure). 2026-05-05 user softened the original "no blue" rule to this scope. | Tier mocks need a non-forest hue to distinguish "system did this" / "human did this" from primary content; slate-blue + iris purple sit at the same value as forest so they read as the same value-system, just a different role. | (use `#32587c` for system markers, `#49327c` for human-comment markers; never as button / link / italic) |
| Any cochineal plum / pink (`#8c3f65`) **outside** the viz palette | Off-palette warm-red. | `var(--ochre)` for warmth, `var(--accent)` for emphasis, or `data-topic="7"` for a categorical madder card tint |

**Rule:** every colour used must trace to a token in `tokens.css`. Hex literals in HTML / page-local CSS are forbidden. If you find yourself reaching for a new hue, file a CANON-update PR instead of inlining.

### 8.2 Other forbidden patterns

- **Satoshi, Source Serif 4, JetBrains Mono, Geist** for new code (all dropped in Round 3; legacy refs stay in `design-as-concept/`). **Inter is canonical** — not banned. **Playfair Display** allowed only on `.rel-display.is-hero` per §4b — anywhere else is forbidden. **Georgia** allowed only as a fallback inside `--font-display` (never named directly).
- Any `var(--font-serif)` reference in release pages is a stale alias — replace with `var(--font-sans)` or delete outright.
- Any `var(--font-mono)` in a release page outside a KEEP-scope element (see §4a) — use `var(--font-code)` for the legitimate set instead.
- Any reference to "Wovi", "Osi", "Oasis", "Droploft" in user-facing copy.
- The accent-coloured left-hairline pattern (carried from design-as-concept's CANON §4).
- Pill-shaped tags for source attribution (use inline links separated by `·`).
- Row-by-row hairline dividers in lists.
- Any ::before / ::after / inline-SVG that produces ember-orange via `currentColor` cascading from a parent set to ember.

#### Hero drop region (§5c) — forbidden patterns

- **Card-shaped dropzone** — any element with `border-radius`, `box-shadow`, or surface fill that contains the drop interaction. The drop area is an aperture (§5c Layer 3), not a card. The "isolated upload module" pattern is forbidden.
- **Literal circle / halo as center anchor** — `border-radius: 50%` element, radial-gradient glow, or any rotationally-symmetric shape that exists to "anchor the composition". Center comes from grid alignment + center-sink (§5c "Center comes from grid"), never from a literal shape.
- **Particle clouds without grid attachment** — datapoints sit at grid intersections (§5c Layer 2). Free-floating particles, autonomous swarms, or noise-driven dot fields detached from the grid are decorative creep.
- **FB-style ornamental flowing curves** — large free-floating curves that organize the composition because the grid no longer can. Curves are allowed only as deformation of structural lines (§5c center-sink, §7c wave response). Decorative curves are forbidden.
- **Constant ambient waves without user cause** — the wave response layer (§7c) requires a triggering event. Constantly-running ripples without a cursor / drop / click cause are decorative creep and are forbidden.
- **Wave overlay as separate layer (Mode B) / wave system as alternative substrate (Mode C)** — only Mode A (cloth ripple — wave perturbs the existing grid lines) is allowed. Drawing waves on top of the grid as a distinct visual layer, or swapping in a wave-only substrate via state machine, are both forbidden by §7c.
- **Event-signal accent colors on the wave response layer** — waves use the existing forest-green / sepia / cream palette (§3). Coral, red, orange, or any "alert / energy / signal" hue introduced specifically to mark wave events is forbidden without a CANON-update PR.
- **`backdrop-filter: blur` on the drop area** — this is an interaction surface, not a glass card. Blur creates the card-isolation pattern (§5c Layer 3 forbids).
- **Animated background gradients as a fill behind the hero** — the hero substrate is `var(--bg)`. Animation lives in §5c Layer 4 (expression) or §7c Layer 5 (response), not in a moving-color background fill.

---

## 9. What carries from design-as-concept

These docs in `design-as-concept/` are still **conceptually authoritative** even though they don't ship copy:

- `EVENT-TAXONOMY.md` — the 5-stage memory lifecycle (Encoding/Weaving/Retrieval/Consolidation/Forgetting). Release marketing may borrow language but should not expose the taxonomy.
- `LIFECYCLE-SPEC.md` — phase computation rules. Same caveat.
- `VOICE_AND_VOCAB.md` — Droploft / Weave / Wovi vocabulary. Release uses Droploft and Weave; Wovi is hidden.

If marketing copy contradicts these, marketing wins for v1 — but flag the contradiction so design-as-concept can be updated.

---

## 9b. Round-7 working rules (D5 prototype iteration · 2026-05-02)

Settled during the D5 dashboard-hero prototype build. Promoted here
(rather than left as one-off prototype CSS) so the next page can
inherit them without re-discovery.

### 9b.1 — Pill state machine (3-phase)
- Sequence: **idle → reading → done**. The R5 spec's 4-phase
  (idle / uploading / preview / done) collapses `uploading` + `preview`
  into a single `reading` beat — both rendered the same `pulsing`
  mark anyway, so they read as one continuous moment.
- Mark states stay continuous: `breathing → pulsing → resolved`. The
  ripple element fades via opacity (no remount), wave doesn't restart.
- Reading runs **~2400 ms** (single beat, was 1400+1800 split). Reads
  as "the wave is doing something" without two adjacent transitions
  competing for attention.

### 9b.2 — Phase crossfade (animation continuity)
- Replace canon's hard `display: none / flex` toggle with an opacity
  overlay: all `.dz-phase` containers stack absolutely, only
  `.is-active` is opaque + interactive.
- Transition: `opacity 0.32s ease, transform 0.32s cubic-bezier(0.22,
  0.61, 0.36, 1)` for the active-phase enter (slight 3px rise).
- Sub-text (filename) gets a delayed 180ms fade so "Reading…" lands
  first and metadata catches up — gives the state a sense of
  unfolding, not landing pre-formed.
- The mark element lives OUTSIDE the `.dz-phase` containers (shared
  position:absolute sibling), so it stays visually fixed while text +
  buttons crossfade behind/around it.

### 9b.3 — Aside affordances per phase (R6 swap)
- **idle (variant A · first-time)**: upload icon button only.
- **idle (variant B · return user)**: folder + inline text "{N} saved"
  (e.g. "3 saved", "9+ saved"). **No ochre badge** — R6 retired the
  9px corner dot; pill has horizontal space, inline text reads
  faster, and removes the last non-forest color from chrome.
- **reading**: empty (mark is the only signal — R5 directive).
- **done**: copy icon + open icon + primary "Drop another" with text
  label. Drop another is the only text-labeled aside button — it's
  the conversion CTA; copy/open are utility icons.

### 9b.4 — Toast (canon-promoted from spec)
- `window.__wovenShowToast(text, ms?)` — fire-and-forget feedback for
  actions without an inline channel. Replaces "Copied ✓" inline
  label switches.
- Forest-green chip top-center, ✓ glyph prefix, slides down + fades
  in (180ms transitions), auto-dismiss after **1600 ms**.
- Wired to: Copy URL → "URL copied to clipboard"; Open weave →
  "Opening weave…"; Drop another → "Ready for another file" + reset
  to idle.
- CSS in `components.css` `.pill-toast`. JS helper in `page.js`. Spec
  page falls back to a local clone if canon's not loaded (so the
  spec stays standalone-viewable).

### 9b.5 — Selectors API additions (`__wovenSelectors`, all opt-in)
| flag | purpose | default |
|---|---|---|
| `includeSpanRight: true` | Read RIGHT edge of each `.span-N` as a vLine, not just left | off |
| `canonicalCols: true` | Pre-seed each `.g`'s 12 col-START + col-END as vLines (off in D5 — too uniform for "lines hug content" target) | off |
| `colSnapTolerance: 4` | When canonicalCols is on, snap raw span edges within ±N px to nearest canonical position | 4 |
| `minGap: 320` | Per-page line-thinning gap (default 140; D5 uses 320 for sparse, content-hugging look) | 140 |
| `edgeFade: { left, right, top }` | Per-side edge fade widths in px (default ~102 each side, 68 top); D5 uses `{ right: 28 }` so hLines extend to the canonical content right edge | platform default |
| `warpExclude: [selectors]` | Bbox-level no-warp-dot zones — particles still flow through, but the colored head dot doesn't render inside the zone | empty |
| `density: 0.35` | Warp-particle density 0..1 (was hardcoded ~1.0) | 1.0 |

#### 9b.5a — Density per page type (Phase 2 cross-page rule, 2026-05-02)

Per §0.4 P2.1 (canvas-grid primacy), particles are **subordinate** to the grid.
Density choice depends on what the grid itself provides:

| Page type | Examples | Grid weight | Density |
|---|---|---|---|
| **Rich card grid** | `index` (D5), `product`, `extension`, `developers`, `team`, `contact-sales` | 4+ cards/mocks contributing strong hLines & vLines | **0.35** |
| **Sparse prose** | `terms`, `privacy`, `brand` | `cards: []` or 1 card; the canvas grid is naturally minimal | **1.0** |

Reasoning: rich-grid pages already have lots of structural lines, so adding ~24 colored particle dots (1.0 density × ~12 vLines × 2 per line) overpowers the grid and violates P2.1. Cutting to 0.35 (~12 dots) leaves the grid as the dominant visual. On sparse-prose pages the grid is so minimal that 0.35 leaves the page feeling empty — particles ARE the visual interest there, so 1.0 is correct.

#### 9b.5b — Standard `warpExclude` set (Phase 2)

Every page should exclude these three zones at minimum:
- `.rel-nav` — nav links must not have particle dots overlapping text
- `.rel-footer` — same for footer
- `.sec-hero` — hero is the focal area (recipe §9b.9); keep it clean

Pages with additional focal CTAs (D5 bottom CTA pill) add their specific selectors on top.

### 9b.6 — `thin()` preserves outermost edges
- Both `hLinesThin` and `vLinesThin` always include the **first AND
  last** values in the input. Middle lines get filtered by minGap.
- Reason: the canonical content edges (col-1 start at `x=52`, col-12
  end at `x=1220` in a 1232-wide grid) are exactly the lines new UI
  needs to "顶到" — they should never get eaten by an interior card
  edge that happens to be closer to a neighbor.
- Side effect: hLines extending past a wide reserved card (e.g. the
  dashboard preview) now have a vLine at the rightmost canonical
  position to terminate against, instead of dissolving into the
  edge fade.

### 9b.7 — Wave / weft restraint
- Intro wefts use `oneShot: true` — sweep across the title's row band
  ONCE then get spliced from the array. Only ambient wefts (3 max,
  built by `build()`) loop indefinitely.
- Hero h1 gets **2 staggered underline wefts** on viewport entry (lane
  1 immediate, lane 2 at +1.4 s) plus a **recurring tickHero every
  26 s** (also oneShot). Hero almost always has an underline drifting
  through, without dot accumulation.
- Programmatic weft brightness matches ambient (don't amplify);
  distinguish wefts by deliberate TIMING, not louder visuals.
- Speed 180 px/sec (≈2× ambient drift) for the calm-announcement feel.

### 9b.8 — Section spacing & dividers
- Use **24 px multiples** (24, 48, 72, 96, 120, 144) for vertical
  rhythm. Spacing this way lands edges naturally on the canon's row
  grid.
- **DON'T add CSS borders** for section separation. They're always
  1-2 px off the nearest canon hLine, and adjusting one breaks the
  next round of layout. Let canon hLines + intentional padding do
  the dividing.
- D5 example: bottom CTA dropped its `border-top` — section now reads
  cleanly because the previous feature's bottom card edge IS the
  canon hLine, and the 144 / 120 px padding establishes the "this
  is a different beat" signal.

### 9b.9 — Focal areas (pills, hero CTAs)
A focal element should float in clear grid space, not sit against
grid lines. Recipe:
1. **Omit from `cards` and `ghosts`** — its top/bottom edges don't
   contribute hLines, so no static line touches the pill outline.
2. **Add to `reserved`** — static grid lines passing through the pill
   area get punched out.
3. **Add to `warpExclude`** — colored particle dots skip the area.
4. **Padding around it** — 100+ px above and below to the next hLine
   (which comes from neighboring sections, not the pill itself).
- D5 bottom CTA pill follows all 4 — sits with 549 px of clear space
  above (to feature 4's last hLine) and 145 px below (to footer's
  hLine).

### 9b.10 — Pill width sizing
- Canon default `380 px` is too narrow for the done phase (`Your
  weave is live` + 3 buttons needs ~444 px usable after padding).
- Marketing pages override per-page: D5 hero is **520 px** (+46 px
  headroom for long filenames). Set with `max-width: 100%` so the
  pill never overflows its grid container.
- Tuning ladder for the D5-style `col-4 span-6` container:
  480 (minimum) / 520 (comfort) / 560 (anchored) / 600 (maxes
  container). Wider needs container expansion (`col-3 span-8` ≈
  720 px).

### 9b.11 — Bottom CTA pattern (D6 v3 brought into D5)
- **Outlined main pill + forest arrow circle** — inverts the hero
  pill (which is forest-filled, assertive opening) for a calm
  closure moment.
- Side persona pills stack vertically in aside (Request a demo /
  For teams).
- Pill: `col 1 / span 10` (969 px wide); aside: `col 11 / span 2`
  (175 px). Buttons auto-stretch to aside width.
- Section padding `144 / 120` for breathing.
- Headline uses `var(--font-serif)` for typographic continuity with
  hero h1 (resolves to Inter per canon — same visual).

### 9b.12 — Layout fundamentals (settled defaults)
- `body { background: transparent }` — canvases at `z-index: -2 / -1`
  must be visible. HTML carries the bg color.
- `main { padding-bottom: 0 }` when the footer is the last child —
  `main`'s bottom padding becomes dead empty space below the footer
  text, kills the page-bottom feel.
- Footer carries its own padding (24 px) and `z-index: 3` so it sits
  above the canvas grid.

### 9b.13 — Color discipline (locked)
- **Forest green `#1f3c1d` is the only brand accent on chrome
  surfaces.** R6 retired the ochre `#b89560` notification badge —
  the last non-forest dot anywhere on the pill.
- No ember / orange / coral / red signal colors ever.
- viz-1..viz-8 palette stays scoped to dashboard card tints + warp
  particles. Don't bleed into chrome.

### 9b.14 — Pill UX (locked)
- **No URL displayed in pill** any phase. URL is delivered via
  Copy → toast.
- **Click anywhere on pill body = pick file** (in idle), **reset to
  idle** (in done).
- **Aside button clicks `e.stopPropagation()`** so they don't
  double-fire the pill body's pick-file handler.
- **Drop another** is the only text-labeled aside button — it's the
  funnel conversion CTA; everything else is icon-only.

### 9b.15 — Process rule (the systemic answer)
The recurring "this element doesn't align to grid" loop kept coming
back because canon vLines were derived ONLY from elements that
happened to be in the page. Fix is two-pronged:

1. **Architectural** (canon): `includeSpanRight` + edge-preserving
   `thin()` + `warpExclude` + per-side `edgeFade`. Means new UI added
   to a page contributes useful anchors automatically and the
   outermost canonical edges are guaranteed visible.
2. **Page-level** (per prototype): keep focal CTAs OUT of `cards` /
   `ghosts` (don't anchor lines at their edges); use 24 px multiples
   for padding (so card-derived hLines line up); set `minGap` per
   page to taste (~6 lines for D5's content-hugging aesthetic vs
   ~13 for denser dashboards).

Don't add a CSS border to "fix" alignment — it'll just be 1-2 px off
the canon hLine. Either move the element to land on an existing
hLine, or use the section padding to put it in clear space.

---

## 9c. Round-9 working rules (R9 pill + mark integration · 2026-05-04)

R7 (§9b) settled the pill's 3-phase machine and crossfade. R9 adds: hover state, drop-canvas coupling, error path, and the canon-weight revision for the mark error state. All R9 rules verified against `DROPLOFT-MARK-AND-PILL-SPEC.html` (canon-tier reference) and shipped in `release/index.html` + `release/components.css`.

### 9c.1 — Hover state (global pill rule)

Hover signals "I am aware of you" — strictly weaker than drag-over (`.is-drag-over`). Drag-over keeps its existing visual dominance as the "ready to receive" state.

- `box-shadow` raises (`0 1px 2px rgba(31,60,29,0.18), 0 14px 36px rgba(31,60,29,0.18)`)
- `border-color` brightens to `rgba(255,255,255,0.18)`
- Mark scales to `1.04` (must preserve any existing positioning transform — see trap below)
- Transition: `180ms ease-out` on box-shadow + border + background-color

> **Trap:** the shared mark uses `transform: translateY(-50%)` for vertical centering. A bare `transform: scale(1.04)` on hover **replaces** the translate (CSS `transform` is single-value; rules don't stack). The mark visibly drops to top-aligned. Always write the hover scale as `transform: translateY(-50%) scale(1.04)` to preserve centering.

### 9c.2 — Drop-canvas coupling

Each drop event fires **exactly one** canvas ripple. Two paths, two ripple timings — never both, never two:

- **Drag-drop a file** → ripple at `ev.clientX, ev.clientY` (the actual drop point), fired in the `drop` listener. Visceral feedback: file landed *here*.
- **Click pill → file picker → pick** → ripple at the pill center, fired at `set('done')` after the 2.4 s reading simulation. Click is silent; ripple celebrates the drop completing.
- Convergence point: both paths call `fakeUpload()` for state-machine progression. Drag-drop passes `{ skipFinalRipple: true }` so the `set('done')` step doesn't fire a second ripple. Click-pill passes nothing → ripple fires.

Ripple delivery is via `window.__heroBurst(viewportX, viewportY)` exposed by the hero canvas. `fakeUpload(opts)` calls a local `fireDropRipple(x?, y?)` helper that delegates to `__heroBurst` (or no-ops if the hook isn't installed — keeps the pill working on pages without the hero canvas).

### 9c.3 — Hero burst skip-when-pill-clicked

The hero canvas is `pointer-events: none`, so clicks bubble up to the hero element's click handler — including clicks that originated inside the pill. Without a guard, every pill click would fire a hero burst at the click coordinate, and then the pill flow would fire its own ripple at `set('done')` — two ripples per click.

Guard: in the hero click handler, early-return if `e.target.closest()` matches any pill selector:

```js
if (e.target?.closest?.('.d4-drop-zone, .dz-pill, .dz-pill-action, .dz-phase, [data-spec-copy], [data-spec-open], [data-spec-refresh], [data-spec-error-reset], #dropZone')) return;
```

Add new pill-internal selectors to this list when introducing them — the alternative (per-element `e.stopPropagation()`) is fragile and doesn't compose with future drop-targets.

### 9c.4 — Error path (phase 05)

Reachable from `idle` only via drag-drop with an unsupported file extension. The `<input accept>` attribute filters at OS picker level, so click → file picker can't reach error. Allowed extensions: `.html .htm .md .markdown` — encoded in `ALLOWED_EXT = /\.(html?|md|markdown)$/i`.

State machine adds one transition: `idle → error` on bad extension; `error → idle` on Try-another button. No timed auto-recovery (user must explicitly acknowledge the rejection).

Visual specification (per §0.4 P8 + P10):
- **Pill body** (primary signal — P10 carrier): forest `#1f3c1d` → oxblood `#3a201a`, border madder `#a04025`, box-shadow with warm-red glow, one-shot `pillErrorShake` (0.42 s cubic-bezier, ±3 px translate).
- **Mark** (secondary signal — P10 supporting role): canon `data-state="error"` (dashed sphere, jitter once) — but per P8 the field-color flips to cream (`var(--bg)`) inside the pill so cool-red mark doesn't collapse on warm-red pill. See §2a Error-state weights table.
- **Try-another button**: cream bg + madder text + madder svg stroke (matches the pill's new accent family). Single primary action; no secondary buttons.
- **Copy**: "**Unsupported file**" + sub "*try .html or .md*" — assertion + remedy. No filename echoed (security + brevity).

Drop event still fires the immediate ripple at the drop point even when the file is rejected — drop is a physical event that should always have a visible response (per 9c.2).

### 9c.5 — Mark error canon weight revision

Documented in §2a Error-state weights table. Summary: `stroke-width 1.4 → 2`, `dasharray 4 3 → 5 4`, `opacity 0.6 → 0.88` globally; pill-error context bumps opacity to `0.95` and inverts field-color to cream. Generalisable application of P9 (canon weights are scale-tuned) + P8 (dual-context contrast).

### 9c.6 — Tagline caption coupling

Short captions placed below pill components (e.g., "Publish in 3 sec" under the homepage drop pill) must read as **the pill's tagline**, not as a floating sibling. The parent grid's `row-gap` (28 px in the homepage hero grid) already provides clear separation; an additional positive `margin-top` on the caption pushes it too far away.

- Use **negative `margin-top`** to fight the grid row-gap. Target effective gap: ~16 px (homepage tested value: `margin-top: -12px` against `row-gap: 28px` → `28 - 12 = 16 px` effective).
- Font size: stay at `11px / var(--text-3)` (footnote-quiet). Going smaller hits readability floor; going larger competes with pill body copy.
- Copy: short and meta. The pill carries the offer; the caption is a single-clause echo. Avoid "Drop ·" prefix when "drop" is already in pill body — redundant.

### 9c.7 — Form pill consistency (single-row hero forms)

When an `<input>` and a CTA `<button>` appear as a paired duo in a hero form (waitlist, newsletter, signup), the input must match the CTA's pill shape:

- `border-radius: var(--radius-button)` (= `var(--radius-full)` = `9999px` — stadium shape)
- Bump horizontal padding by 2 px over the CTA (e.g., CTA `10 20`, input `10 22`) — pill-shaped inputs need extra padding so placeholder text doesn't crowd the curved edges

Multi-field stacked forms (firstname / lastname / email / company — see `contact-sales.html`) keep `--radius-sm`. They read as a "field grid"; pillifying every row would look like a stack of medication. The rule is paired-duo = pill, grid = small radius.

### 9c.8 — Wave intensity tiers (R9.6 · 2026-05-04)

Three intensity tiers for canvas wave events, each with its own visual logic. Tier mapping locks down "what does the page do when the user does X" so future event sources route through the right tier.

**Tier 1 — single click** (light, fast, ambient).
- Trigger: hero canvas click (background area, away from the pill).
- API: `window.__wovenWaveRipple(pageX, pageY, rgb)`.
- Visual: single chord-illumination ring on existing `hLinesThin` / `vLinesThin`.
- Tokens: `--ripple-click-op 0.30 / -reach 480 / -dur 0.9 / -band 60`.
- Intent: gentle "I heard you" feedback for casual clicks. Should not draw attention away from content.

**Tier 2 — rapid click feed** (no separate API; coalesced into Tier 1).
- Trigger: same-area follow-up clicks within `RAPID_MS = 500` ms and `RAPID_PX = 200` px of the previous click.
- Behavior: instead of pushing a new ripple, **feeds the existing Tier-1 ripple** — `t` resets to 30 % of duration (re-expansion), `peakBoost += 0.10` (caps at +0.30), color blends 50/50 with the new topic color.
- Visual: one ripple gets visibly "fed" — re-grows, brightens (peak alpha can reach `0.30 + 0.30 = 0.60`). No N-overlap chaos.
- Intent: every click is heard, but rapid spamming doesn't pollute the canvas. Direct throttle/debounce was rejected because it makes the page feel broken when clicks visibly do nothing.

**Tier 3 — drop success** (ceremonial, dedicated logic).
- Trigger: pill-completion paths (`__heroBurst(x, y, 'drop')` → `__wovenDropWave`). Drag-drop fires at landing point; click-pill fires at `set('done')` over pill center.
- API: `window.__wovenDropWave(pageX, pageY, rgb)`.
- Visual: **three concentric chord-illumination rings staggered 250 ms apart**, each at `--ripple-drop-op 0.65 / -reach 720 / -dur 1.6 / -band 80`. After the third ring's midpoint, a `settle` phase tints **every visible thinned grid line** in topic color at `--ripple-settle-op 0.06`, fading out over `--ripple-settle-dur 0.8` s. Total ceremony ≈ 3 s.
- Intent: drop is the user-journey climax. The triple ring + full-doc settle is the visual reward — qualitatively different from a click, not just "bigger".

**Routing rule (the contract):**
- Hero background click → `burst(cx, cy, 'click')` → `__wovenWaveRipple`.
- Pill drop completion (drag-drop or `set('done')`) → `__heroBurst(x, y, 'drop')` → `burst(cx, cy, 'drop')` → `__wovenDropWave`.
- Any new event source declares its tier explicitly. Don't route a celebratory action through `__wovenWaveRipple`; don't route a casual interaction through `__wovenDropWave`.

**Settle is exclusive to Tier 3.** Click ripples never trigger the settle phase; the full-doc tint is reserved for the drop ceremony so users learn "settle = something significant just happened".

> **Rule of thumb:** Pick tier by *narrative weight*, not by frequency. A successful drop is rare and meaningful → Tier 3. A click is casual and often → Tier 1. Tier 2 is the system's answer to "what if Tier 1 fires N times in a row" — it stays Tier 1's weight class, just with the visible feed.

### 9c.9 — When to add a new principle vs. extend an existing rule

Recovered from this round: P8/P9/P10 each promoted from a single component case (pill error state) because the underlying logic was clearly cross-cutting (would apply to any future strong-color container, any future small-chrome surface, any future alert state). When in doubt, leave the discovery as a §9c.x working rule first; promote to §0.4 P-N only when a second instance hits the same underlying logic.

> **Rule of thumb:** One case = working rule (§9c). Two cases with the same root cause = principle candidate. Three cases = principle promoted. Don't promote on N=1 unless the logic is obviously universal (e.g., "two reds in same family destroy contrast" reads as universal physics, not pill-specific).

### 9c.10 — Empty-state emphasis lives WITH the focal element, not around it (R9.7 · 2026-05-04)

User feedback after R9.4–R9.6 cleanup pass: "现在 hero 页面确实有点空". The wrong answer is to re-densify the canvas grid, sprinkle ambient elements around the CTA, or revert any of the calming work. The right answer is to give the focal element itself more presence — usually a self-contained idle animation on the focal's own chrome.

The case (R9.7): pill body got a 4 s `pillIdleBreath` keyframe — `box-shadow` soft-glow alpha 0.10 → 0.16 → 0.10, blur radius 24 → 32 → 24 px, sharp shadow held constant. Period matches the inner mark's breathing rhythm so they read as one organism, not two competing animations. Idle-only via `[data-phase="idle"]` selector; pause on `:hover` via `animation-play-state: paused`; disabled under `prefers-reduced-motion`.

Concrete rules:
- When the user signals "empty / sparse" after a calmness pass, identify the focal element FIRST. The answer lives there, not in the surrounding field.
- Self-emphasis options on the focal: `box-shadow` pulse (used here), `outline` breath, subtle `transform: scale` micro-pulse, `border-color` fade. All purely on the focal element, all idle-only.
- The breath period should match any breath already inside the focal (e.g. mark's `wmBreathe` at 4 s) — synchronization makes it read as one breathing organism. De-synced periods read as two competing pulses.
- Idle-only via state attribute. The animation must stop the moment any other state (hover, drag-over, active phase, error) takes over. Use selectors that scope the rule to a specific state, not just `animation-play-state: paused` on every other state.
- Test under `prefers-reduced-motion: reduce` — disable the animation in that media query.

**Relationship to P10 (don't double-amplify alert signals):** P10 is the *active-state* rule (alert in progress → main signal carries, supporting elements stay quiet). 9c.10 is the *idle-state* mirror (calm in progress → emphasis lives in the focal's own chrome, not in the field around it). The two together say: emphasis lives where the carrier already is, not added as a new layer beside it.

> **Rule of thumb:** "页面有点空" is rarely solved by adding new things to the page. It's solved by giving the existing focal element a slightly stronger heartbeat. Reach for the focal's own `box-shadow` / `outline` / `transform` before reaching for new ambient layers.

---

### 9c.11 — Capability-grid card-internal layout matches its sibling card sections (R12.6 · 2026-05-10)

When a section's cards live in the same vertical neighbourhood as another card section above it, those two sections should share the same internal stacking pattern — even if their outer grids differ (4×2 fine grid vs 2×2 medium grid vs 1-up wide card). The "responsive grid LR alignment + content density" feel comes from internal pattern parity, not from sharing the exact same cell size.

The case (R12.6): L1-L4 capability cards sit just below the dashboard preview's 4×2 grid. v5 had each L1-L4 card split horizontally inside (text left half / glyph right half) — different from dashboard preview's vertical-stack-inside-card pattern (mock on top, text below). User feedback: "排版/响应式网格的左右对齐/内容密度上和我的第二个截图对应到." Fix: switch L1-L4 cards to the same vertical-stack-inside pattern as dashboard preview. 2×2 outer grid preserved (4 cards visible at once), but each card now opens with a glyph slot at top and stacks eyebrow → title → lede below — same vertical rhythm as dashboard cards above.

Concrete implementation (`.d5-grid-card`, `index.html` lines ~489–517):
- `display: flex; flex-direction: column-reverse` — DOM order stays text-first (semantic + screen-reader friendly), but visual order is glyph-top / text-bottom.
- `.d5-grid-glyph` → fixed `height: 200 px` (all 4 mock slots align row-to-row), `margin-bottom: 20 px` (becomes glyph→text gap in column-reverse), subtle `background: rgba(31,60,29,0.025)` mirroring the soft tint of dashboard mocks, `border-radius: 10 px`, `overflow: hidden`.
- `.d5-grid-glyph .d5-glyph` → `max-width: 240 px; max-height: 180 px` — large enough to read as a feature illustration (v3 R10 was rejected at 140 px), restrained enough not to dominate (v4 R11 stripes were rejected at 280 px).
- `.d5-grid-lede` → `line-height: 1.55` and `max-width: 52ch` so the description spans most of the card width but doesn't cross into Arial-style line-length.

Concrete rules:
- When you have two card sections stacked vertically on a page, audit them both for *internal* card pattern (where does the visual sit, where does the title sit, where does body copy sit). If the patterns disagree, the page reads as "two different aesthetics".
- Outer grid density (4-up vs 2-up vs 1-up) is independently free — that's what creates section variety. The thing that *must* line up is the inside-card stacking direction + element order.
- DOM-vs-visual order via `flex-direction: column-reverse` is a legitimate tool when the semantic order disagrees with the desired visual order. Keep title / lede ahead of decorative glyph in the DOM for accessibility; reverse only the *visual* axis.

> **Rule of thumb:** When the user says "this section should match that section" without naming the specific element, look at *card internals* before adjusting *outer grid metrics*. Outer column count is what gives a section its character; inside-card stack order is what gives the page its consistency.

---

### 9c.12 — Horizontal-scroll sections close their edges with a mask-image fade ("收口" affordance) (R12.7 · 2026-05-10)

Any horizontally-scrolling card row whose contents bleed past the section's left/right edge needs a soft fade-out treatment on both ends. A hard vertical line where a partial card meets the viewport reads as "broken layout" or "cropped content"; a gradient mask reads as "more to scroll". The treatment also signals scroll affordance — the fade is an editorial cue that the row is interactive, even before the user attempts a swipe.

The case (R12.7): `.d5-hate-row` is `display: flex; overflow-x: auto; scroll-snap-type: x mandatory` with five 320 px cards. The 4th + 5th cards extend past the `.g` right edge during initial render. User flagged the resulting hard-cut on partial card #5 with an annotated red box: "卡片的左右两侧做好模糊的收口."

Fix: bilateral `mask-image` linear-gradient on the row. Both edges fade transparent → opaque over a 32 px gradient zone. The row's padding + margin extend symmetrically by 32 px each side so the visible scrollable region matches the masked-visible area; partial cards drift past `.g` and dissolve into the page background instead of clipping against it.

Concrete CSS (`.d5-hate-row`, `index.html` lines ~601–632):

```css
.d5-hate-row {
  /* … existing flex / overflow / scroll-snap rules … */
  padding: 4px 32px;          /* symmetric, was: 4px 24px 4px 0  */
  margin: 0 -32px;            /* symmetric, was: 0 -24px 0 0     */
  -webkit-mask-image: linear-gradient(to right,
    transparent 0,
    #000 32px,
    #000 calc(100% - 32px),
    transparent 100%);
          mask-image: linear-gradient(to right,
    transparent 0,
    #000 32px,
    #000 calc(100% - 32px),
    transparent 100%);
}
```

Concrete rules:
- **Both `mask-image` and `-webkit-mask-image` must be declared** — Safari < 15.4 needs the prefix. Modern Chrome/Firefox accept either; declare both for safety.
- **Padding + margin must be symmetric** so the row's visible edges land where the gradient's opaque-region ends. Asymmetric padding (e.g. `padding: 0 24px 0 0`) leaves one edge with no fade zone and the other with too much.
- **The gradient zone width should equal or exceed the card's outer padding** so a card straddling the boundary fades within its decorative chrome, not its content. 32 px matches the card's 24 px internal padding + a bit of breathing room.
- **Pagination dots, scrollbars, and any sibling controls must live OUTSIDE the masked element.** `.d5-hate-dots` is a sibling of `.d5-hate-row`, not a child — so the dots stay crisp. If you nest controls inside the row, they'll fade too.
- **scroll-snap is unaffected** by the mask. Snap points still align cards to the start of the row's content area; the fade is purely visual.
- **Reduced motion does NOT disable this** — the fade is static, not an animation, and serves as a layout affordance, not a decoration.

Anti-pattern (don't do): scrollbar-style fades that only appear on scroll-position. The fade should be present at all scroll positions because the affordance is "this row is wider than its visible area" — that's true whether the user has scrolled or not.

> **Rule of thumb:** Any row with `overflow-x: auto` that contains cards wider in aggregate than the section gets the bilateral mask-image fade. The treatment is generic — same gradient, same zone width, applied to whichever class hosts the scroll. Don't paint the fade as a `::before / ::after` pseudo-overlay (that competes with z-stacking on hover); use the native `mask-image` property.

---

### 9c.13 — Three illustration registers locked: don't unify across narrative roles (R13.ξ · 2026-05-10)

The homepage has three illustration zones serving different narrative jobs. They visually diverge **on purpose**, and unifying them is a regression — not a polish step. Each register is paired to its zone's communicative intent.

| Zone | Class | Register | What it signals |
|---|---|---|---|
| Z1 dashboard preview (8 cards inside hero) | `.dashboard-preview` `.dpv-mockup` | **"metaphor mock per card-title"** — viz-N-soft band tint + per-card unique idiom (rotated text / size-graded dots / stacked labels / matrix / typography). Each card's mock visualises the card's title metaphorically. | "This is what your dashboard would look like — variety because real dashboards are heterogeneous." |
| Z2 L1-L4 capability grid | `.d5-grid-glyph` `.d5-glyph` | **"engineering schematic"** — forest-stroke crisp line art with opacity ladder (0.22 → 0.95) + slate-blue/iris semantic markers. Uniform composition discipline (≤ 11 elements per glyph). | "This is how the product works." |
| Z3 S-HATE anti-positioning | `.d5-hate-glyph` `.d5-hate-img` | **"Cycle-style bitmap anti-positioning"** — generated product-doodle bitmaps with warm-white substrate, black hand-drawn outlines, one semantic viz accent per card, and generous negative space. 6 tones × 8 cards (one pair-repeat in saffron for the Storage pair). | "This is who you are *not* — the loose bitmap register signals the cards are emotional/editorial, not feature explanations." |

#### Concrete rules

- **Don't redraw across zones to unify.** Each register's idioms are content-bound to its zone's narrative. Cycle's homepage does this same three-way split (screenshots / Lottie features / Lottie hate cards) and so should we.
- **Internal consistency wins inside each zone.** Audit each zone separately:
  - Z1: `element-count discipline` per card mock (≤ 4 primary elements). Verified by Z1-1 audit (R13.ξ): Card 1 was 6 floating filenames → trimmed to 4; Card 5 was 6 mini-rects → trimmed to 3 top-row.
  - Z2: density parity across 4 tiers. Verified by Z2-2 audit (R13.ξ): L3 was 15 elements (~2× others) → trimmed to 11 by removing two trailing forest list-marker rows.
  - Z3: every bitmap must share the same Cycle-style product-doodle register: warm-white field, black imperfect outline, one semantic viz accent, no readable in-image text, no brand logos, no gradients, no full-scene background. Source PNGs live beside compressed WebP delivery assets under `release/assets/hate/`.
- **Cross-zone color semantics must NOT collide.** See §3a.

> **Rule of thumb:** Before "unifying" illustration style across sections, ask: "Are these sections doing the same narrative job?" If no — keep the difference, lock it in canon. The page's coherence comes from each zone being *internally consistent + role-coherent*, not from all zones looking the same.

#### S-HATE 8-card 4-pair structure (R16 · 2026-05-10)

S-HATE was extended from 5 → 8 cards. The 8 cards group into 4 thematic pairs that arc through the user's share workflow:

| Pair | Cards | Theme | Tones |
|---|---|---|---|
| **1 · Publish** | 1, 2 | how you send work out | madder, slate-dust |
| **2 · Storage** | 3, 4 | where work lives (destination + tool stack) | saffron, saffron-repeat |
| **3 · Collab** | 5, 6 | how feedback flows (where + whether) | iris, olive |
| **4 · Post-share** | 7, 8 | what happens after first share (decay + gatekeeping) | olive-bright, slate-blue |

Concrete rules:

- **Pair-coherent color allowed.** Pair 2 (Storage) deliberately uses two saffron-toned cards — both glyphs are "manila/file-cabinet" register (stacked folders + scattered app windows), so they form a chromatic pair, not a clash. Color repetition inside a single pair is OK; across pairs is NOT.
- **Order matters — temporal arc, not random.** Publish → Storage → Collab → Post-share follows the user's actual workflow. Re-ordering breaks the narrative.
- **8 not 10.** Cap at 8. Adding more cards reads as "complaining"; 8 is "confident, has a clear position across 4 dimensions". (Cycle's same section caps at 4 — we already do 2× the density.)
- **Each new card needs an intent NOT covered by existing cards.** Pair 4 added "AI drafts one-and-done" because no existing card covered the "after first share, doc rots" pain; if a candidate sentence duplicates an existing card's theme, do not add it.

---

### 9c.14 — Mark state taxonomy is intent-grounded (R14 · 2026-05-10, R15 redesign 2026-05-10)

The `.woven-mark` state machine is **9 states grouped into 6 intent families**. Each state's visual derives from what it *semantically means* to the user, not from "we have these SVG layers, let's use them all". R15 (2026-05-10) reborn 4 of the 9 visuals to honour distinct narratives instead of the prior unified-ripple shortcut.

| Intent family | States | Semantic | Visual grammar (R15) |
|---|---|---|---|
| **Quiet** | `idle`, `breathing` | "I exist / I'm alive in background" | sphere alone, static or 4 s breath |
| **Focus** | `listening` | "I just took notice" | sphere tightens 0.92 in 200 ms, releases (pupil-contraction) |
| **Active** | `pulsing` | "Interior thinking — I'm doing the work" | **sphere static** · 3 slate-blue thinking-dots fade at staggered positions inside basin · stone micro-pulse 0.98→1.02 · 1.4 s infinite |
| **Compose** | `weaving` | "Crystallizing — I'm assembling output" | **3 dots fall** from basin top to stone (1.0 s each, staggered 0.4 s) · stone subtly grows per arrival · 1.8 s cycle |
| **Done** | `resolved` | "Settling moment — I finished" | **One-shot only.** Stone lifts (-2 px) + scales (+4%) + lands · single ripple expands from landing point · sphere stroke briefly emphasises (one-shot 1.8 s) |
| **Out-of-band** | `notify`, `error`, `loading` | "Take attention / something broke / system phase" | bloom 4 quadrant arcs (notify, ochre) · **static crack zigzag + dashed-red sphere + 3 s subtle jitter** (error) · sphere stroke trace (loading) |

#### R15 retired elements (deleted, not just deprecated)

- `wm-drop` (V0 falling-circle) — DELETED from inline SVG + CSS rules + keyframes
- `wm-rays` (V0 6-line sun-burst) — DELETED
- `wm-warp-l`, `wm-warp-r` (textile metaphor for weaving) — DELETED, replaced by `wm-crystal-dots`
- `wm-weft` (textile metaphor) — DELETED, replaced by stone growth
- `wmRipple` keyframe — kept as no-op stub (prior pulsing/resolved consumers); new `wmSettlingRipple` powers resolved one-shot

#### R15 new elements

- `wm-thinking-dots` — 3 small slate-blue circles for pulsing's interior cognition
- `wm-crystal-dots` — 3 small forest circles for weaving's downward accumulation
- `wm-crack` — vertical zigzag path for error's broken-vessel state

#### Concrete rules

- **A new state needs a new intent.** If the new behavior fits an existing intent family, use that family's existing state. Don't add `loading-pulse` when `pulsing` already covers the active intent.
- **Visuals derive from intent, not from element availability.** "We have `wm-rays` lying around so let's use it for processing" is the wrong direction. R15 deleted those elements entirely — the page no longer carries them in DOM.
- **Backward-compat aliases must resolve to a real state, never to a divergent visual.** `data-state="receiving"`, `data-state="processing"`, `data-state="scanning"` all resolve to the `pulsing` visual in R15. They do NOT have their own visuals anymore. New call sites use `pulsing` directly.
- **Out-of-band states own a tone shift; in-band states stay forest.** Notify shifts `--mark-field-color` to ochre. Error shifts to danger red. Quiet/Focus/Active/Compose/Done all stay forest (or follow `data-topic="N"`). Tone shifts are reserved for out-of-band signals so they read as "different mode".
- **Distinct gestures for pulsing vs resolved.** Pre-R15 both used the same ripple keyframe at different tempos and were indistinguishable at glance. R15 makes them mechanically different: pulsing = interior dots (introspective, no broadcast); resolved = one-shot lift + ripple (decisive moment, not a loop).
- **One-shot energy is intentional.** `resolved` plays its animation **once** per state-enter — completion is a moment, not a continuous broadcast. If the consumer needs persistent "I'm done" signaling, switch back to `idle` after; don't loop resolved.
- **Animation tempo encodes urgency.** Quiet = 4 s slow breath. Active = 1.4 s thinking dots (frequent, introspective). Compose = 1.8 s falling dots (deliberate construction). Done = 1.8 s one-shot (decisive). Error = 3 s subtle jitter (broken thing trying to settle). Don't pick tempos arbitrarily — match the family's emotional register.

#### Where this lives

- Spec source: `release/DROPLOFT-MARK-AND-PILL-SPEC.html` §1 + §2 (intent legend strip + grouped state grid + Deprecated states section).
- Production CSS: `release/components.css` `@state-machine` block.
- Brand mark V17.B path: `release/logo/logo.svg` (static) + CSS `d:` override (runtime).
- Inline new elements: hero pill (`release/index.html`), spec state cards, JS-shared pill mark (spec doc Pill panel).

> **Rule of thumb:** Before adding a new mark state, write the intent in one sentence. If the sentence is identical to an existing family's sentence, you don't need a new state — extend the existing one or just use it.

#### Chrome-tier hover affordances also follow drop aesthetic (R14.1 · 2026-05-10)

Orbital / satellite / planetary motion on logo chrome is **anti-pattern**. Hover gestures should re-enact a fragment of the brand's drop story — a fall, a settle, a ripple — never an unrelated metaphor.

Concrete: the topbar / favicon `.rel-logo:hover` previously triggered `wvOrbit` (a forest dot circling the sphere outline 1.8 s linear). Retired R14.1. Replacement: `wvDropFall` — small accent drop falls vertically from basin mouth (y=-30) to stone (y=18), 800 ms ease-in, one-shot per hover-enter. Element renamed `.ww-satellite` → `.ww-drop` to reflect the new role.

Two reasons orbit was wrong:
1. **Aesthetically off-brand.** Solar metaphor (planet circling) collides with V17's water metaphor (basin + drop). Every chrome animation should pull the user toward the brand story, not away.
2. **Geometrically broken since V17 migration.** The orbit pivoted on SVG origin (0, 0) and traced radius ~30 — that hugged the OLD circular sphere. V17's basin is asymmetric, so the orbit no longer aligned with the actual outline.

---

### 3a (extension) — Cross-zone color semantic table (R13.ξ · 2026-05-10)

Each accent color in the viz palette carries one semantic meaning across the site. A color must NOT mean two different things in two different zones — that breaks the page's color-as-signal contract.

| Color (token) | Hex | Semantic | Where it appears |
|---|---|---|---|
| forest accent | `#1f3c1d` (`--accent`) | brand chrome / structural strokes | everywhere |
| slate-blue (viz-4) | `#32587c` | **"system marker / extracted anchor"** — non-human, machine-extracted data point | Z2 L1 file dots, L3 organize anchor; Z3 card 5 hourglass (system bottleneck = waiting for IT) |
| iris-purple (viz-5) | `#49327c` | **"human conversation"** — comments, chat, threading | Z2 L4 paragraph comment dot; Z3 card 5 chat window (Slack DM review = conversation in wrong place) |
| madder (viz-7) | `#b8452f` | **"rejection / stop"** — anti-pattern signal | Z3 card 1 printer/export anti-pattern |
| saffron (viz-3) | `#a88744` | **"filing / catalog"** — folder/manila-paper register | Z3 cards 3-4 storage / tool-sprawl bitmaps |
| slate-dust (viz-8) | `#3c5058` | **"dated tech"** — older-media-format register | Z3 card 2 broken export bitmap |

#### Concrete rules

- **Lock first appearance.** Whichever semantic a color first carries on the homepage is its meaning everywhere. Don't reuse a color for an unrelated meaning in another zone.
- **Brand chrome stays forest.** Borders, button fills, focal underlines, mark interiors — all forest. Other viz colors NEVER appear as chrome.
- **`data-tone` attribute on annotation bubbles + S-HATE cards must match the visual color.** R13.ξ corrected card 5's `data-tone="slate"` → `data-tone="slate-blue"` (visual was already #32587c; only the attribute label was inconsistent).
- **Z1 dashboard preview's 8-color band palette is special-cased.** It uses the full viz-1..8 set as `data-topic` mapping per Stage A's existing taxonomy — not in conflict with the table above because dashboard cards represent *data topics* (the user's content categories), not the *semantic markers* the table governs.

> **Rule of thumb:** Before introducing a new color into a glyph or component, search this table. If the color already has a meaning, your new use must align with that meaning. If your need is genuinely new, propose a new color (preferably from the existing viz-1..8 palette) — don't override an existing color's meaning.

---

## 9d. R9+ marketing-page architecture (2026-05-04 cont.)

§9c covered pill + mark integration (component-level). §9d covers cross-page architecture established in the same round: hero scale unification, focal-emphasis pattern, hero-animation signature discipline, card-anchor opt-in, and form-emphasis recovery. All rules verified against the 9-page rollout (index / product / developers / team / brand / contact-sales / founder-letter / extension / privacy / terms).

### 9d.1 — Hero size three-tier rule

Three font-size tokens, three page categories, no overlap:

| Tier | Token | Range | Pages |
|---|---|---|---|
| **Poster** | `--font-size-hero` | 48–72px | `index` only (門面 / first impression) |
| **Sub** | `--font-size-hero-sub` | 40–60px | All marketing subpages (product / developers / team / brand / contact-sales / extension) |
| **Doc** | `--font-size-hero-doc` | 32–48px | Legal pages (privacy / terms) |

`.rel-display.is-hero` defaults to **Sub**. Add `.is-poster` for `index` only. Add `.is-doc` for legal pages. Do **not** use `.is-display` on subpages (was retired 2026-05-04 — created two arbitrary scales: team/extension at poster vs product/developers at sub, with no underlying logic).

> **Why:** Hero size scales **inversely** with content depth — the deeper the page's content, the smaller its h1 should be, signalling "prepare to read" rather than "be impressed." A subpage h1 the same size as index dilutes index's job and shouts at the reader before the lede earns it.

### 9d.2 — Focal pattern (`.is-focal`) usage constraints

Hard rules:

1. **Max 1 focal per hero h1.** Max 1 additional focal on a section h2 *only if* that h2 is itself the page's emotional peak (e.g. `product`'s "It created a **flood**", `brand`'s "Single Source of **Truth**"). **Never** focal a generic feature h2 like "Pricing" or "Command line".
2. **No trailing period after the focal word.** The dot pseudo-element competes visually with `.` — if the period is needed grammatically, end the sentence elsewhere or strip the period entirely (we strip on all hero h1).
3. **Legal pages get zero focals** — privacy/terms must read as restraint, not marketing.
4. **Word-picking heuristic:** The focal word should survive a 3-word summary of the sentence. *"AI didn't create shortage, it created a flood"* → **flood** survives. Generic verbs (see/build/drop) and prepositions never carry the weight.
5. **Drift-position tokens are locked.** `::after right: -14px` (line overshoots word edge by 14px) and `::before right: -18px` (dot floats just past line tip) — the "飘逸" airy positioning, settled 2026-05-04. Don't tune individually per page.

Audit table for the 9-page rollout lives in commit history (search `is-focal` in `*.html`); current count is 1 per marketing page (with product + brand carrying 2).

### 9d.3 — Hero animation deployment — signature + ambient discipline

**Two-layer model:**

| Layer | Scope | Content | Repeated across pages? |
|---|---|---|---|
| **Hero signature** | Hero canvas only (`.sec-hero` inner) | One unique animation per page, distinct narrative metaphor | **No** — each marketing page gets its own |
| **Page-global ambient** | `bgCanvas` | Cursor proximity highlight + drop ripple chord-illumination | **Yes** — identical across all pages, via `page.js` |

**Three exclusive motion modes** — any new hero animation must fall into a mode no other page already uses:

| Mode | Examples | Pages currently in this mode |
|---|---|---|
| **Centric** (radial expansion from a point) | concentric rings, chord ripple | `product`, partial `index` |
| **Continuous flow** (sustained drift, particles + trails) | drift field, particle weft | `extension`, partial `index` |
| **Discrete events** (point flashes, no continuous motion) | tick blink, pulse intersections | `developers` |
| **Network graph** (nodes + edges) | constellation | `team` |
| **Structural overlay** (static texture / pattern) | tartan grid | `brand` |

A new page should pick a metaphor that maps to its narrative (developers = endpoints → discrete events; team = collaboration → network) **and** doesn't visually collide with an adjacent page in the topbar nav. Iteration log for `developers` hero (Pulse → Scan → Blink) demonstrates the cost of getting this wrong: when modes overlap with neighbours, users read it as "the same animation everywhere" and disengage.

**No-animation pages:** `contact-sales` (form-conversion focus), `founder-letter` (editorial/reading focus), `privacy` / `terms` (legal). For these, the page-global ambient layer is sufficient; adding a hero signature would compete with the page's primary task.

### 9d.4 — `cardsAsVLines` opt-in (page.js · 2026-05-04)

New `__wovenSelectors` flag (default `false`). When `true`, every card's left + right edge contributes to vLines (in addition to the structural `.g > .span-N` edges).

**When to enable:** Pages with **horizontally-arrayed cards outside the structural grid**, e.g.:
- A row of N small cards inside a single `.span-N` wrapper (extension's `.detect-bar` with 4 platform cards)
- Side-by-side `.compare-col` columns inside a `.mock`
- Multiple `.install-step` rows aligned to the same x

**When NOT to enable:** All cards already live inside `.g > .span-N` slots — adding the flag duplicates anchors that the structural grid already provides.

**Companion adjustment:** Enabling the flag usually requires lowering `--grid-h-min-gap` (e.g. 290 → 180) so `thinWith()` doesn't collapse adjacent card edges. Set per-page via `:root` override in the page's local style block — `tokens.css` default stays 290.

Currently enabled on: `extension`. Pending decision: `product`, `team`, `brand`.

### 9d.5 — Form / CTA visual emphasis (overrides §0.4 P5 in narrow case)

§0.4 P5 says "chrome defers to content; categories cascade" — strip card chrome where the generative grid can frame the surface. **Exception** when the surface is a *conversion-critical* element (waitlist form, contact-sales form, primary CTA in an editorial flow): if the user can't visually locate the form because grid-only enclosure isn't reading as "this is the form", restore card chrome.

**Recipe** (proven on `contact-sales` form-card · 2026-05-04):
- 1 px subtle border (`var(--border-subtle)`)
- 12 px border-radius
- Layered soft shadow: `0 1px 2px rgba(20,20,18,0.04), 0 8px 24px rgba(20,20,18,0.05)`
- Title gets `.is-focal` on the punchline word

**Don't:**
- **No colored left accent stripe** (4 px `::before` topic bar). Tried 2026-05-04, retired same day — user feedback "过于 claude-generated". Colored left bars are an AI-template UI cliché (Bootstrap admin / generic dashboard tutorial style). Border + shadow + radius alone is enough emphasis; if more is needed, scale up the title or shadow, don't add a stripe.
- No gradient background fills, no gradient buttons, no glassmorphism / `backdrop-filter: blur` on the card.

> **Constraint:** This pattern is for **conversion CTAs only** — content cards stay grid-framed per §0.4 P5. The smell test: "If a user spends 5 seconds on this surface and doesn't act, has the page failed?" If yes → conversion-critical → emphasis allowed. If no → content card → grid-only.

### 9d.5b — Soft emphasis container (in-content variant)

> Added 2026-05-05. Triggered by `founder-letter.html` v1.1 blockquote refactor (replaces left-stripe anti-pattern from `release/CLAUDE.md` §9).

§9d.5 covers conversion CTAs (page's primary action). **§9d.5b covers in-content emphasis** — a quote, an aside, a callout inside body copy that should subtly distinguish itself from surrounding paragraphs but is **not** a CTA and **not** a card to be framed by canvas grid.

This pattern is the canonical alternative to the **colored left accent stripe** (anti-pattern: `release/CLAUDE.md` §9). Both achieve "this paragraph is special" — the stripe does it by reading as Bootstrap-admin chrome, this recipe does it through proportional bg fill + a single anchor mark.

**Recipe** (proven on `founder-letter.html` `.letter blockquote` · 2026-05-05):

```css
{
  background: rgba(<topic-rgb>, 0.045);   /* very low alpha topic-color tint */
  border-radius: 12px;
  padding: 22px 26px;
  font-style: italic;                     /* italic body inside the container */
  position: relative;
}
::before {
  content: '';
  position: absolute;
  top: 28px;                              /* aligns with first-line baseline */
  left: 26px;                             /* matches container left padding */
  width: 6px; height: 6px;                /* 6px solid topic-color dot */
  background: <topic-color>;
  border-radius: 50%;
}
/* First child paragraph indents past the dot */
:first-child { padding-left: 18px; }
```

**Three signature elements** — keep all three or the recipe loses identity:
1. Subtle bg fill (alpha 0.04–0.05; lower disappears on cream substrate, higher reads as banner)
2. Leading 6px topic-color dot at first-line baseline
3. Italic body type inside

**Color palette:** Use a topic from §3 viz palette that matches the content's emotional register — madder (`#a04025`) for urgency / honesty, forest (`var(--accent)`) for affirmation, olive (`var(--viz-2)`) for caution. Don't use grey — it reads as disabled.

**When to use:**
- Pull-quotes inside long-form copy
- "Letter from the founder" style passages
- Sidebar / aside text that's commentary, not CTA
- Anywhere you'd otherwise reach for `border-left: 3px solid <color>` (anti-pattern per `release/CLAUDE.md` §9)

**When NOT to use:**
- Conversion CTAs → use §9d.5 instead
- Content cards inside a section grid → those rely on canvas hLines per §0.4 P5
- Banner / alert / system message → that's a different problem (use the pill toast pattern, §9b.4)

**Don't:** No `border-left` of any color or width. No double-emphasis (don't combine bg fill AND a left stripe — that's just "the thing we already rejected, with extra steps"). No gradient bg fills.

> **Why this works without the stripe:** the leading dot acts as a single point of attention (focal anchor) instead of a 200+ px vertical line shouting "look at this whole region." The bg fill provides container shape without needing a hard edge. Together they read as "an aside" rather than "a Bootstrap card."

### 9d.6 — Hero canvas template (~70-line skeleton)

Every hero-signature canvas (productHeroRipple, brandHeroTartan, developersHeroScan, teamHeroConstellation, extensionHeroDrift) follows the same skeleton. Don't write a new one from scratch — copy the structure of an adjacent page's hero canvas and replace only the inner draw loop.

**Required structure:**
- CSS: canvas is `position: absolute; top:0; left:0; width:100%; height:100%; z-index: 0; pointer-events: none` inside `.sec-hero`. `.sec-hero` is `position: relative`. `.sec-hero .g` is `z-index: 1` so content sits above canvas.
- JS init: get canvas + parent (= hero) + ctx + `ACCENT` constant + `TOPIC_COLORS` array (8 viz hues if multi-color).
- `resize()` matches `hero.getBoundingClientRect()`, calls `setTransform(dpr, 0, 0, dpr, 0, 0)`, rebuilds geometry.
- `IntersectionObserver` on hero — set `visible` flag; `tick()` early-returns when not visible (saves battery / CPU offscreen).
- `hero.addEventListener('click', …)` — page-specific burst behaviour (each metaphor has its own: API call burst / drop ripple / new-teammate spawn / rerun-build / drop-burst).
- `tick(now)` uses `breath = 0.5 + 0.5 * Math.sin(2π·t/period)` to drive `speedMul` and `opacityMul`. Period is 4.5–5.0 s across all pages (cohesive page-rhythm).

**Alpha ceilings (don't exceed):**
- Background grid: `≤ 0.05`
- Tick marks / static structure: `≤ 0.20`
- Particle head dots: `≤ 0.60`
- Edges / connections: `≤ 0.30`
- Pulse / flash peak: `≤ 0.45`

> **Why ceilings:** Hero animation is decoration of a focal area, not the focal element itself. The h1 + lede + CTA must always read first; if the eye is drawn to the canvas before the headline, the ceiling has been violated.

---

## 9e. Below-fold tier system — Capability Stack (homepage, 2026-05-05)

The 4 sections below the dashboard preview on `index.html` follow a single, locked structure. Don't re-architect; iterate within these constraints.

### 9e.1 — Structure is canonical, not designed

The 4 tiers map 1:1 to **stage-a's Capability Stack** (per RELEASE-CANON §0.1 content lock):

| Tier | Surface |
|---|---|
| **L1 · Archive** | Drop & Storage — file lands, parsed, URL reserved |
| **L2 · Track** | Search & Recall — `⌘K` cross-doc lookup |
| **L3 · Organize** | Collections / auto-shelf — group by drag |
| **L4 · Collaborate** | Paragraph Comments — thread-per-paragraph |

Headlines + ledes are stage-a verbatim (§0.1). Don't invent new tiers, don't reorder, don't change tier names. The structure exists to map directly onto the user's mental model of what they get from drop → comment as artifact lifecycle.

### 9e.2 — Each tier = mock + sentence

**Three channels, three different jobs (no redundancy):**
- **Lede** (left): full-sentence stage-a copy — the *what*
- **Glyph** (right, inside mock): single static state visualizing the surface — the *how it looks*
- **Chip** (right, bottom-right corner of mock): one-data-point punchline — the *the number / shortcut / count that proves it*

If the same fact appears in 2 of the 3 channels → kill one. The bullet list under each tier was retired 2026-05-04 because it repeated the lede — three channels saying the same thing is information waste.

### 9e.3 — Layout: aligned, not alternating

All 4 tiers share the **same column placement**: text on the left (col 1 / span 5), mock on the right (col 7 / span 6). **No `is-flip`.** When 4 sequential sections share the same shape, alternation creates an S-pattern that defeats vertical scan velocity (per CLAUDE.md §9 anti-pattern, 2026-05-05).

### 9e.4 — Boundary alignment with dashboard preview

`.d5-tier .g` is **`max-width: 1024px; padding: 0`** — exactly matching `.d5-preview-wrap`. Result: tier text's left edge and tier mock's right edge align with dashboard preview's outer boundaries above. Two implicit vertical guidelines run from dashboard cards through L1/L2/L3/L4/closing-line — single sweep down the page.

### 9e.5 — Visual style locked

- **Window chrome**: 3 traffic-light dots + structured top bar (icon + name + meta), per tier — see `MOCKUP-GLYPH-SPEC.md §3 Window chrome anatomy`
- **Glyph**: light, line-based outline, 5-12 marks, no heavy fills inside — see `MOCKUP-GLYPH-SPEC.md §1 Glyph not illustration` + §9 anti-pattern (heavy fill in light glyph)
- **Chip**: filled pill, cream text, bottom-right `28px` inset, scale-bounce-in on viewport entry — **default slate-blue `#32587c`** (system-marker, used on L1/L2/L3); **`.is-comment` modifier iris purple `#49327c`** (human-conversation, used on L4 only). See `MOCKUP-GLYPH-SPEC.md §10 Punchline chip` for full CSS + iteration history.
- **Color (per §3a v3)**:
  - **Forest** — primary structure: file outlines, document text, arrow, document outline, active-row 1 px inset border.
  - **Slate-blue `#32587c`** — system-marker overlay: L1 parsed-anchor dots, L2 search-match `<mark>` rects, L3 newly-grouped row tint + dot + line, L1/L2/L3 chip backgrounds.
  - **Iris purple `#49327c`** — human-conversation overlay: L4 has-comment paragraph tint band + underline, L4 comment-anchor pin, L4 chip background (`.is-comment`).
- The L1/L2/L3 → L4 chip color shift (blue → purple) reinforces the tier narrative: *L1-L3 is what the system does; L4 is what humans do*.

### 9e.6 — Animation discipline

Single IntersectionObserver pattern: `.d5-tier.is-in-view` triggers (a) mock-window fade+slide-up entry and (b) chip elastic scale-bounce-in. Fires once per tier on first viewport crossing; never repeats. No scroll-driven journey, no per-element scroll progress — that path was tried in 2026-05-04 and failed ("ugly," scrapped). Entry-once is the canon.

> **Rule of thumb:** if you're tempted to add cross-tier sequence (timestamps, "step 1 / 2 / 3," progress indicators connecting tiers) — stop. Each tier stands alone. Continuity comes from *content* (the same fictional artifact name threading through all 4 mocks), not from *chrome*.

---

## 10. Open items

1. Real brand mark — separate design session, replaces the "W" placeholder.
2. Photography — Figma's Oasis hero photos are dead; release v1 has no hero photo. New imagery (if any) lives in `release/assets/`.
3. Dashboard re-alignment — deferred. When ready, will follow `design-as-concept/dashboard-mvp.html` structure with release tokens.
4. The `release/` topbar references absolute `/release/...` paths assuming the local server runs at `docs/Design/`. For production deploy, swap to relative paths or a build-time prefix.
