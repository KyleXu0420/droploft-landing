# Two bets · next 12 months

> If we could only place two bets, which two? A commitment we leave for the team, our investors, and our future selves.

**Read time:** 5 min · **Last updated:** 2026-04-30 · **Committed by:** Droploft Founders · **Next review:** 2026-07-05

---

Building a product means admitting one thing: we cannot pursue every direction. Resources are limited, attention more so, market windows most of all. So every quarter, before we start, we ask one question: **if we could only place two bets, which two?**

Below are the two bets we're placing for 2026-Q2 → 2027-Q1, the next 12 months.

---

## 01. The two bets

### Bet 1 · Product bet

> **In 5 years, all "knowledge work" will use AI artifacts as the smallest unit — not documents, not pages, not chat transcripts. We want to be 5 years early to that future.**

| | |
|---|---|
| **What this means** | We don't prioritize "AI assistant like Notion AI" — that's grafting AI onto the old paradigm. We focus on artifact-as-primitive: drop / loft / relations / recompose. |
| **If we're wrong** | If in 5 years AI is still just a chat interface and artifacts haven't become the new unit, Droploft becomes another Notion competitor. The cost: 12 months and team credibility. |
| **If we're right** | Once artifacts become the new primitive, every AI-era KM tool will be forced this direction — whoever first nails graph + reader + distribute owns the entry point of the next 10 years. |
| **How we'll know** | By end of 2026: in the "where do you keep your AI files" survey of early users, "Droploft" appears as the answer ≥ 25% of the time. If by Q4 this number is < 10%, we re-evaluate the paradigm assumption. |

### Bet 2 · Technical bet

> **Knowledge Graph is not a feature; it's the substrate of KM tools — analogous to what relational databases are to web apps.**

| | |
|---|---|
| **What this means** | Every upper feature (reader / search / route / translate) shares the same graph. We don't build "an index just for this feature." One graph, every feature pulls from it. |
| **If we're wrong** | If the graph can't handle 100M+ entities / 1B+ relations, or latency is too high — we either cut features, or compromise (each feature stores its own). The architectural elegance collapses. |
| **If we're right** | Every upper feature is a query view on top of the graph. New-feature dev cycles are short because the data pipeline already exists. Competitor catch-up cost is steep — they'd have to rewrite multiple independent databases into one graph. |
| **How we'll know** | By end of 2026: the internal dogfooding cluster runs at 50M entities with p95 query latency < 200ms. If it degrades at 30M, the architecture assumption fails and we rewrite. |

---

## 02. The 12-month cadence

Both bets break down by quarter, each with measurable intermediate milestones. Feature-level backlog lives in internal Linear; below are only the must-hit milestones per quarter:

### Q2 · 2026 — Reader Layers GA
- 5 built-in readers shipped
- Audience-aware v1
- Standalone mobile optimization

### Q3 · 2026 — Distribute & Routing GA
- Smart route ships
- Slack/Notion two-way integration
- Comment-loop closed

### Q4 · 2026 — Graph 50M scale
- Graph engine v2
- p95 < 200ms validated
- Cross-account semantic search

### Q1 · 2027 — Translation Engine GA
- 11 languages in production
- 5 format conversions
- Enterprise glossary

---

## 03. What we won't do

As important as "what we do" is "what we don't do." Things we're explicitly **not building** in 2026, no matter how loud the market gets:

- **No generic AI assistant.** We're not a ChatGPT replacement; we won't compete on chat UI.
- **No Notion compatibility layer.** Import from Notion is fine, but we won't compromise the product to be "Droploft used like Notion."
- **No IDE / Cursor integration** (deferred to 2027). Developers matter but aren't the first entry point we invest in.
- **No enterprise features, no enterprise sales** (first half of 2026). Polish the prosumer experience first.
- **No native mobile app.** The web mobile version is good enough (Reader Layers handle it).

---

## 04. How to follow up

These bets get publicly reviewed every quarter. `q2-2026-review.md` ships in early July, showing whether each bet's milestones were hit, why / why not, and the adjustments for next quarter.

If you read this 12 months from now — compare these bets against the Droploft you see then. This commitment will not be quietly edited.

> "The hardest part of product isn't deciding what to build — it's committing to a bet and resisting the constant temptation of sexier directions."

---

*last updated: 2026-04-30 · committed by: Droploft Founders · next review: 2026-07-05*
