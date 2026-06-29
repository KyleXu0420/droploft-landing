# Homepage content protocol — Post-hero structure

> **Status:** draft v1 · 2026-05-05 · authored under Auto mode following user direction "重新计划主页所有 hero 后面的逻辑" + "参考 cycle 里面提供的视觉卡片类型".
>
> **Read this with:** `RELEASE-CANON.md` (canon principles), `release/CLAUDE.md` §3 (adjective→param) and §9 (anti-patterns).
>
> **Scope:** governs `release/index.html` post-hero sections. Hero itself (H1 / sub / pill / canvas) is locked by R9.x and untouched here.

---

## 1. The diagnosis (why current post-hero "不大行")

Current homepage post-hero structure:

```
1. Hero                             (R9.x — locked)
2. Dashboard preview · 8 cards      ← problem #1
3. 4-tier capabilities · L1-L4      (Stage A — strong copy)
4. Closing tone-stamp               (1 line, late, lonely)
5. Bottom CTA                       (mirrors hero)
```

### Two structural failures

**Failure 1 · Identity collision in the 8-card dashboard preview.** The block tries to do two jobs simultaneously: (a) _"this is what your dashboard looks like"_ visual demonstration of product chrome, and (b) _"these are 8 essays about Droploft"_ social proof through reading material. The two jobs interfere — visitors can't tell whether they're being shown product UI or being asked to leave the page to read.

**Failure 2 · 7 of 8 cards are founder-perspective artefacts, not user-perspective use cases.** The cards _"Knowledge work is breaking" · "AI artifacts are the future" · "Droploft = People × Graph × Weave" · "Product atlas + Droploft System" · "User pain × priority matrix" · "Two bets · next 12 months" · "Founders' letter"_ are all material the founder might write _about_ Droploft. Only one card ("Three workflows in a day") shows what users _do with_ Droploft. Funnel-wise: the section trains visitors to read about us, not to try us.

### Visual variety failure (the "card type" problem)

Current homepage uses only **2 card-pattern types** post-hero:
- 8× identical `dpv-card` (band + title + desc + meta)
- 4× alternating L/R `d5-tier` (text + mock)

This is the §9 "Bento grid with too-similar cards" anti-pattern: visual repetition makes each individual card less impactful, and the page reads as "long list" not "carefully composed argument". Cycle by contrast uses **6+ distinct visual registers** across their homepage (logo wall, big screenshot, popover-overlay mock, gradient CTA box, multi-column footer, persona/use-case row).

---

## 2. Cycle's card-type catalogue (from Refero observation)

Card patterns Cycle deploys, with Droploft applicability:

| # | Cycle pattern | Where Cycle uses it | Applicable to Droploft? |
|---|---|---|---|
| C-1 | **Big framed screenshot + overlay popover** | Homepage hero | ❌ — our hero is the pill + canvas, not a screenshot. Don't replicate. |
| C-2 | **Floating ecosystem icons** (semi-transparent integration logos with soft glow scattered around the central drop area) | Homepage hero | ⚠️ — visually appealing but their use case (integrations) doesn't map to ours. **Could repurpose for the 4-layer reading visualization** (L1/L2/L3/L4 as floating concepts around a central "Loft" symbol). |
| C-3 | **Logo wall — "Loved by product folks at" + grayscale company tiles** | Homepage middle | ✅ — universal trust signal. We don't have one. |
| C-4 | **Pastel gradient CTA box** | Above footer on every page | ❌ — §9 anti-pattern (template-y gradient). Use solid forest variant instead. |
| C-5 | **Tour-step slider** with step indicator + progress bar | Explore page | ⚠️ — could work for "how it works" walkthrough; risky if it competes with hero pill's state machine. |
| C-6 | **Changelog timeline + card stack** | Changelog page | ✅ — we don't have one; great pattern for design-changelog if/when added. |
| C-7 | **Glossary term entries** | Glossary page | ✅ — Stage A vocab (Loft / Weave / 4-layer / Tidy) deserves it. |
| C-8 | **Multi-column footer with grouped link sets** | Every page | ✅ — we have a thin one; could expand into Compare / Explore / Company / Legal columns. |
| C-9 | **Pricing two-column** (left = positioning manifesto, right = pricing card with options) | Pricing page | ✅ — when we add pricing. |
| C-10 | **Persona use-case row** (3 personas, each card = role + workflow + savings) | Implied across pages | ✅ — directly answers Failure 2 above. |
| C-11 | **Q-and-A hero pairing** (the changelog hero asks "What did you ship this week?" and shows answers) | Changelog hero | ✅ — narrative archetype we can borrow at Section 2 (see protocol below). |
| C-12 | **Manifesto entry — text-heavy editorial page** | /manifesto | ✅ — separate page, but the homepage should _link to_ it from a brief teaser. |

---

## 3. The replanned post-hero structure (v2)

```
[Hero]                        — locked (R9.x)

──── post-hero starts here ────

S2. Setting (Q+A pair)        — Cycle pattern C-11 adapted
                                Editorial type · 1 question + 1 answer
                                Card type: NONE (text only with subtle textile
                                divider rule, not an ornamental graphic)

S3. 4-tier capabilities       — keep Stage A copy, add shared header
                                Card type: alternating L/R big mocks
                                (existing — NOT changed visually)

S4. Use cases (3 personas)    — Cycle pattern C-10 adapted
                                Card type: persona cards
                                (Researcher · PM · Engineer)

S5. Logo wall                 — Cycle pattern C-3
                                Card type: small grayscale tiles
                                + 1 line eyebrow "Used by people at"
                                (or Stage A equivalent)

S6. Closing pull-quote        — keep "We love HTML…"
                                + add "Not another Notion." as supporting line
                                Card type: pull-quote (text only)

S7. Bottom CTA                — locked, mirrors hero

──── moved off homepage ────

→ /manifesto                  — 7 founder-perspective cards relocate here
                                (was cards #1, #2, #3, #5, #6, #7, #8 on homepage)
                                Card type per page: editorial article + cards index

→ /journal (or /library)      — optional later: design-changelog narrative
                                Card type: Cycle C-6 timeline + cards
```

### Section count: 6 post-hero (was 4, with one being internally cluttered)

### Card-type variety: **5 distinct registers** post-hero

1. Text-only Q+A (S2)
2. Alternating L/R mock-and-text (S3, existing)
3. Persona cards in row (S4, new)
4. Logo wall row (S5, new)
5. Pull-quote (S6)

Plus the bottom-CTA pill mirroring hero (visual loop closure).

This satisfies §9 anti-pattern: **real card variety, sized to content not to fill a grid**.

---

## 4. Section-by-section detailed protocol

### Section 2 · Setting (Q+A pair) — NEW

**Narrative job:** plant the user's problem in their own language, then state Droploft's stake before any feature is shown.

**Position:** immediately below the pill caption ("Publish in 3 sec"). Above S3.

**Structure:**
```html
<section class="d5-setting">
  <div class="g">
    <p class="d5-setting-q col-3 span-7">
      [Stage A copy from card #1 desc, RELOCATED]
      "AI gives you 6 HTML files, 3 Markdown notes, 2 data sheets in one shot — where do they go?"
    </p>
    <p class="d5-setting-a col-3 span-7">
      [Stage A copy from card #3 desc, RELOCATED + COMPRESSED]
      "Not another Notion. A drop, a URL, a place to read."
    </p>
  </div>
</section>
```

**Card type:** none. Pure typography. The two paragraphs differentiate by class (.q = larger, .a = supporting). No visual ornament beyond a faint textile-pattern horizontal divider rule above the section if needed for separation from hero.

**CANON status:**
- Q line: pure relocate from existing card #1 desc — §0.1 ✅
- A line: relocate from card #3 desc + compression. The phrase "Not another Notion" is verbatim Stage A; "A drop, a URL, a place to read" is a paraphrase from "Not another Notion. Three stacked layers — people, knowledge graph, woven docs — feeding each other." → **needs [copy] PR** to lock the new short A line.

**Why this works narratively:** mirrors Cycle's C-11 Q+A archetype. The Q is what the user is feeling; the A is Droploft's stake. Replaces 8 ambiguous cards with one focused 2-paragraph statement.

### Section 3 · 4-tier capabilities — KEEP, add shared header

**Narrative job:** show what happens after the drop. Already strong in Stage A copy.

**Structural change:** wrap L1–L4 with a new shared section header so the 4 tiers read as one sequenced argument, not 4 independent sections.

**Visual change:** none to L1-L4 mocks themselves. Only adds a header band.

**Structure:**
```html
<header class="d5-tiers-header">
  <div class="g">
    <p class="d5-tiers-eyebrow col-3 span-6">[needs [copy] PR — placeholder: "AFTER THE DROP"]</p>
    <h2 class="d5-tiers-title col-3 span-7">[needs [copy] PR — placeholder: "Four things happen, in order."]</h2>
  </div>
</header>

[L1 Archive — unchanged]
[L2 Track — unchanged]
[L3 Organize — unchanged]
[L4 Collaborate — unchanged]
```

**Card type:** existing alternating L/R mocks (4× `.d5-tier`). NOT changed visually.

**CANON status:** L1-L4 content unchanged ✅. New shared header eyebrow + H2 needs **[copy] PR**. Until copy PR lands, leave the section without the header (4 tiers stand alone as today).

### Section 4 · Use cases (3 persona cards) — REWORK

**Narrative job:** show what real users _do with_ Droploft, not what Droploft is. Answers Failure 2 directly.

**Source material:** existing card #4 "Three workflows in a day" desc says: "Researcher / PM / Engineer — three real flows, each saves 30–90 minutes per task." This is a one-line tease. Stage A has the underlying detail in the linked article (`/release/one-day-three-flows.html`).

**Structure:**
```html
<section class="d5-usecases">
  <div class="g">
    <p class="d5-uc-eyebrow col-3 span-7">[needs [copy] PR — placeholder: "USED FOR"]</p>
    <h2 class="d5-uc-title col-3 span-7">[lift from card #4 title — "Three workflows in a day"]</h2>
    <div class="d5-uc-grid col-3 span-9">
      <article class="d5-uc-card" data-topic="1">
        <span class="d5-uc-role">Researcher</span>
        <p class="d5-uc-desc">[Stage A from /one-day-three-flows.html, researcher block]</p>
        <span class="d5-uc-savings">~30 min saved</span>
      </article>
      <article class="d5-uc-card" data-topic="3">
        <span class="d5-uc-role">PM</span>
        <p class="d5-uc-desc">[same source, PM block]</p>
        <span class="d5-uc-savings">~60 min saved</span>
      </article>
      <article class="d5-uc-card" data-topic="6">
        <span class="d5-uc-role">Engineer</span>
        <p class="d5-uc-desc">[same source, Engineer block]</p>
        <span class="d5-uc-savings">~90 min saved</span>
      </article>
    </div>
  </div>
</section>
```

**Card type:** persona cards in row of 3 — distinct from L1-L4 (which are alternating L/R 1-up). Persona cards are 3-up, smaller, no mock — just text. Visual register: editorial Vercel-adjacent cards, not template-SaaS feature tiles.

**CANON status:**
- Card #4 title relocates to S4 title — §0.1 ✅
- Three persona descs are extracted from the existing `/one-day-three-flows.html` Stage A article — §0.1 ✅ (relocate from sub-page to homepage)
- Eyebrow "USED FOR" needs **[copy] PR** (same PR as S3 header)

### Section 5 · Logo wall — NEW

**Narrative job:** trust signal. "Real teams use this." Universal pattern.

**Position:** below S4, above S6 closing.

**Structure:**
```html
<section class="d5-logos">
  <div class="g">
    <p class="d5-logos-eyebrow col-3 span-7">
      [needs [copy] PR — placeholder: "USED BY PEOPLE AT"]
    </p>
    <ul class="d5-logos-row col-3 span-9">
      <li><img src="/release/assets/logos/<x>.svg" alt="<x>"></li>
      ...
    </ul>
  </div>
</section>
```

**Card type:** small grayscale tile row (Cycle C-3 directly).

**CANON status:**
- Eyebrow needs **[copy] PR** OR can use Stage A "Loved by people serious about AI-era work" from card #8 desc as a more in-voice alternative.
- Logos require asset commitment — IF we don't have real customer logos to display, **don't fake it**. Placeholder names from Stage A (none currently exist). Until we have real logos, **skip this section entirely**.

**Decision gate:** S5 is conditional on having ≥4 real logos. If none, don't ship S5.

### Section 6 · Closing pull-quote — KEEP + ADD supporting line

**Narrative job:** brand voice anchor. Currently isolated.

**Structure:**
```html
<section class="d5-closing">
  <div class="g">
    <p class="d5-closing-line col-2 span-10">
      We love HTML. It wasn't ready before. <em class="is-focal">Now it is.</em>
    </p>
    <p class="d5-closing-sub col-2 span-10">
      Not another Notion.
    </p>
  </div>
</section>
```

**Card type:** pull-quote (text only).

**CANON status:**
- Main line unchanged — §0.1 ✅
- "Not another Notion." is verbatim from card #3 desc — §0.1 ✅ relocate

### Section 7 · Bottom CTA — KEEP

Unchanged. Mirrors hero.

---

## 5. What moves off homepage

### To `/manifesto`

7 founder-perspective cards relocate from homepage dashboard preview to a new `/manifesto` page:

| Card | Title | Stage A article exists? |
|---|---|---|
| #1 | Knowledge work is breaking | yes (`/release/knowledge-work-broken.html`) |
| #2 | AI artifacts are the future | yes (`/release/ai-artifact-future.html`) |
| #3 | Droploft = People × Graph × Weave | yes (`/release/droploft-three-layers.html`) |
| #5 | Product atlas + Droploft System | yes (`/release/product-atlas.html`) |
| #6 | User pain × priority matrix | yes (`/release/pain-priority-matrix.html`) |
| #7 | Two bets · next 12 months | yes (`/release/two-bets-roadmap.html`) — and `two-bets-roadmap.md` |
| #8 | Founders' letter | yes (`/release/founder-letter.html` + `founder-letter.md`) |

`/manifesto` page content:
- Editorial hero with brand voice ("We love HTML. It wasn't ready before…" repeated as the page's stake)
- Index of 7 articles as a clean reading list (small cards, ordered by intended reading sequence not date)
- Optional: a textile-pattern visual divider between editorial intro and reading list

Topbar nav: add "Manifesto" between "Developers" and "For teams" (or wherever Stage A naming permits).

### To `/journal` (deferred)

Design changelog (R7 → R8 → R9 working notes translated into product story for users). Not implemented in this round; flagged as future work after manifesto ships.

---

## 6. Implementation order (low-risk first)

| Step | Section | Risk | Copy lock impact | Status (2026-05-05) |
|---|---|---|---|---|
| 1 | S4 Use cases — split card #4 into 3 persona cards on homepage | Low | None (relocate only) | ✅ **Done** — 3 persona cards from `/release/one-day-three-flows.html` (researcher / PM / engineer) inserted between hero and L1. Verbatim Stage A quotes used. |
| 2 | S6 Closing — add "Not another Notion." supporting line | Low | None (relocate from card #3) | ✅ **Done** — `.d5-closing-sub` paragraph added below the "We love HTML" line. |
| 3 | Move 8 cards from homepage hero to library section between L4 and closing | Medium | None (relocate only); kept on homepage as "more reading", deferred separate `/manifesto` page until later round | ❌ **Reverted 2026-05-05** — User direction: "dashboard 还是应该在原先的位置". Block moved back inside hero between pill caption and hero `</section>`. `.d5-library` wrapper section + CSS removed. Hero canvas resize() boundary restored (`pillR.bottom - heroR.top`). |
| 3a | A2 burst color simplification — `TOPIC_COLORS` array 8 colors → single `#213E21` (R9.8 · 2026-05-05) | Low | None | ✅ **Done** — `index.html` line ~1858. Transparency/alpha logic in page.js untouched. Verified visually: drop ceremony chord lines render uniform forest tone, no rainbow. |
| 4 | D — refactor L1-L4 four sections into 2×2 grid container | Medium | None (Stage A copy verbatim) | ✅ **Done 2026-05-05** — replaced 4 `<section class="d5-tier">` with single `<section class="d5-grid-tiers">` containing 4 `.d5-grid-card` items. Eyebrow / title / lede preserved verbatim. Glyph SVGs reused. Browser-chrome mock window dropped (compact card layout). 7 sections post-hero now reads as a unified composition. |
| 5 | B — S-HATE "You will hate Droploft if you…" horizontal-swipe cards | Medium | Placeholder copy ships; [copy] PR follows | ✅ **Done 2026-05-05** — 5 `.d5-hate-card` items in horizontal scroll-snap row. Each card carries a `.d5-hate-card-tag` "PLACEHOLDER · pending [copy] PR" so the scaffolding is unmistakably temporary. Header eyebrow + title + lede also placeholder. Section sits between L1-L4 grid and S-SHIP per user direction "After L1-L4". |
| 6 | C — S-SHIP "We ship, weirdly fast" vertical timeline | Medium | Body verbatim from `two-bets-roadmap.md`; one [copy] PR for headline | ✅ **Done 2026-05-05** — 4 `.d5-ship-step` items. Q2 2026 = "next ship" status (saffron badge), Q3-Q4 2026 + Q1 2027 = "planned" (forest-soft badge). Bullet milestones verbatim Stage A. Section sits between S-HATE and closing. |
| 7 | Update RELEASE-CANON.md + this protocol doc | Low | None | ⏳ **Partial** — this protocol doc updated; canon update deferred to next round (need section §9c.11/12/13 for new card-type registers + burst color simplification). |
| 4 | S2 Setting Q+A pair (above S3) | Medium | Q line ok; A line needs [copy] PR | ⏳ deferred — pending [copy] PR |
| 5 | S3 shared header for 4-tier | Low-medium | Eyebrow + H2 need [copy] PR | ⏳ deferred — pending [copy] PR |
| 6 | S5 Logo wall | Conditional | Eyebrow ok if Stage A "Loved by people serious about AI-era work" works; logos require real assets | ⏳ deferred — needs real customer logos |
| 7 | Topbar add "Manifesto" entry | Low | None | ⏳ deferred — pending separate `/manifesto` page (different from the in-page library section landed in Step 3) |
| 8 | Future: split library section's 8 cards into a real `/manifesto` page | Medium | None (already-existing essay pages) | ⏳ separate round |

**Steps 1, 2, 7 are zero-copy-PR steps.** Land them first.

**Steps 3, 4, 5 require copy PRs.** Batch them into one [copy] PR titled `[copy] homepage post-hero replan v2 · S2/S3/S5 eyebrows + S2 A-line`.

Step 6 is conditional on having real customer logos. Defer until logos exist.

---

## 7. CANON additions this protocol implies

After implementation lands, document the following in RELEASE-CANON:

1. **§9c.11 — Post-hero card-type variety rule** ("homepage post-hero must use ≥4 distinct card-type registers, not a single repeated tile pattern; rationale documented here"). Promotes the Failure-2 lesson to canon.

2. **§9c.12 — Founder-perspective vs user-perspective in funnel** ("the homepage funnel center must be user-perspective use cases. Founder-perspective writing belongs at /manifesto, not embedded in the funnel."). Codifies the structural failure observed.

3. **release/CLAUDE.md §9 anti-pattern** — add: "Founder-essay cards in homepage funnel center" with the user-feedback quote and the alternative (persona use cases).

These canon writes happen AFTER the homepage refactor is verified in browser, not before.

---

## 8. Open questions for user

(These were Q1-Q3 in the prior chat; preserved here for the record. Auto mode will proceed on the inferred answers below; user can course-correct.)

- **Q1 · S2 second-person question hook copy PR?** — inferred answer: defer. S2 v1 ships with Stage A relocates only. Question hook can be added in a later [copy] PR if A/B test shows S2 underperforming.
- **Q2 · S3 4-tier eyebrow rewrite?** — inferred answer: keep architectural eyebrows ("L1 · Archive") for now, only add shared header H2 in a [copy] PR. User-perspective per-tier eyebrows are a deferred refinement.
- **Q3 · /manifesto vs /journal naming?** — inferred answer: `/manifesto` (Cycle convention; clearer signal of intent than /journal). If Stage A has stronger word, swap before merge.
