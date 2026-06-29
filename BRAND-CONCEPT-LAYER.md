# Droploft · Brand Concept Layer

> **Form-agnostic principles for the brand mark.** Captures everything
> that should NOT need re-discovery between iterations. Specific shapes
> / geometries / colors are explicitly excluded — those are open
> per-iteration questions handled in `DROPLOFT-MARK-AND-PILL-SPEC.html`
> and individual mark commits.
>
> Maintained at: `docs/Design/release/BRAND-CONCEPT-LAYER.md`
> Last updated: 2026-05-13

---

## A · Narrative Core

**Tagline:** *"where AI artifacts ~~drowned~~ brought back to life."*

**Rhetorical structure:** Strikethrough reveals "the fate that would have been" vs "the fate Droploft provides."

**Brand role:** A resurrection service. AI-generated content (HTML, Markdown, chat outputs) defaults to drowning — buried in conversation threads, lost as transient outputs, never indexed. Droploft rescues these artifacts and gives them a second life: shareable, trackable, readable as standalone living documents.

**Dramatic tension:** Not *storage* (passive holding), but *resurrection* (active rescue from oblivion).

---

## B · Semantic Decomposition

The name "Droploft" decomposes into two semantic roles. **This decomposition is invariant** — every mark direction must respect it.

| Morpheme | Refers to | Role in mark |
|---|---|---|
| **Drop** | Artifact (HTML / MD / AI content) | Subject — the lit focal point |
| **Loft** | Elevated, open, supportive space | Stage — the rescue mechanism |

**Critical clarification:**
**Loft is a SUPPORT-type container, not an ENCLOSE-type container.** It raises and presents; it does not surround or cradle.

This rule eliminates entire categories of failed metaphors (cell wall, bowl, basin, vessel) and points to: platform, table, stand, surface.

---

## C · Mark Composition Principles

(Form-agnostic — describe qualities and constraints, not specific shapes.)

1. **2-element architecture** — exactly one ARTIFACT and one CONTAINER. Never more (avoids drift into cairn / cluster territory).
2. **Container is support type** — platform / elevation / surface. Never closed organic shape, never concave bowl, never enclosing frame.
3. **Vertical hierarchy** — container below, artifact above. Gravity reinforces the "lifted up" narrative.
4. **Color contrast between the two** — they must be distinguishable as separate objects at 16 px. Cool/warm or dark/light pairing.
5. **Slight asymmetry / hand-placed feel** — neither element is mathematically symmetric. Suggests human placement, not algorithmic arrangement.
6. **No outer frame** — the mark stands alone in space. No circle / square / capsule wrapper.
7. **Filled or Outline as a deliberate choice** — both are legitimate. Filled = graphic, modern, present. Outline = editorial, light, breathable. Pick one per direction; do not mix.

---

## D · Interaction Logic

**The mark is a micro-narrative carrier, not a static symbol.** Every encounter with it should be capable of replaying the brand's core action.

**Three semantic states** (form-agnostic):

| State | When | Visual |
|---|---|---|
| **Rest (Alive)** | Static default | Artifact is presented on container — already rescued |
| **Drowning** | Animation midpoint, never paused | Artifact sinks / disappears briefly |
| **Resurrecting** | Triggered (hover / load) | Artifact rises from below, breaks surface, returns to Alive |

**Critical: Rest = Alive.**
Static state always shows the artifact rescued, not drowning. The brand promise is "safe in loft," so the static composition presents the success state. Drowning exists only as a transient mid-animation moment.

---

## E · Animation Narrative

**Single canonical cycle:** "Resurrection."

Sequence (5 keyframes, single one-shot):

| % | Phase | Meaning |
|---|---|---|
| 0 | Rest | Alive |
| 15 | Sink | Drowning moment |
| 35 | Held under | Brief submerged hold |
| 65 | Rise + overshoot | Rescue with momentum |
| 100 | Settle | Alive again |

**Parameters (locked):**
- **Duration:** 900 ms
- **Easing:** `cubic-bezier(0.4, 0, 0.2, 1)` (emphasized ease)
- **Iteration count:** 1 — never loop
- **Only the artifact animates.** Container is static (the constant rescue mechanism).

**Triggers:**
- `.rel-logo:hover` (topbar)
- `data-state="resurrecting"` (programmatic / hero auto-play)

**Do not:**
- Loop the cycle (becomes noise)
- Animate the container (weakens "constant rescuer" semantic)
- Use duration < 600 ms (narrative incomplete) or > 1200 ms (user attention drift)

---

## F · Color & Typography System

### Palette tokens (registered in `tokens.css`)

| Token | Role |
|---|---|
| `--forest-deep` | Reserve — hover, wordmark backing, max contrast |
| `--forest-brand` (= `--accent`) | Main brand color — typically container |
| `--forest-sage` | Cool sage — drop option for in-family contrast |
| `--ochre` | Earth-tone accent — drop option for cross-family warm contrast |

### Rules

- Container color: always within forest family
- Drop color: forest or ochre (cool or warm contrast)
- Maximum 2 colors visible in the mark
- No blue / orange / ember (RELEASE-CANON §3, §8.1)

### Wordmark

- Sans-serif with personality (geometric register, not generic Inter)
- 3-scenario typography system:
  - **Mark + signature** (topbar, sign-in)
  - **Mark only** (favicon, app icon)
  - **Signature only** (hero, watermark, citations)
- Wordmark decisions are decoupled from mark decisions — typeface stays even if mark direction changes

---

## G · Anti-Patterns (Permanent Don'ts)

Earned through iteration. **Do not retry these directions.**

| Anti-pattern | Why it fails |
|---|---|
| Closed organic shape + center dot | Reads as cell membrane + nucleus (biological, not branded) |
| Concave open container + centered round object | Reads as nipple / breast silhouette |
| 3+ similar stacked oval objects | Reads as generic cairn / zen-stone template |
| Outline-only chrome at default weight | Fails at 16 px favicon; visual weight too low |
| Same-color same-shape elements | Two elements merge visually into one |
| Mathematically symmetric centered composition | Mechanical, loses "human placement" warmth |
| Multi-family colors (>2) | Loses brand system coherence |
| Drowning as the default static state | Presents the brand's PROBLEM as its identity — fundamentally wrong frame |

---

## H · Next-Iteration Directives (2026-05-13)

These are decisions **outside the form-agnostic layer** but locked-in for the next iteration round. Reading them lets a new designer / iteration start without re-litigating.

| Item | Direction | Status |
|---|---|---|
| **Container style** | Outlined (return to V17-era visual register, NOT filled) | Tentative — to be confirmed in next plan |
| **Artifact form** | Dew drop (water bead aesthetic, not stone, not abstract) | Locked |
| **Ripple support** | Yes — add ripple / water-surface motion at the rescue moment | Locked |
| **Hero auto-play** | Yes — Intersection Observer plays resurrection on hero entry | Locked |
| **State machine extension** | Defer until current direction lands | Locked |
| **Brand spec doc sync** | Defer until current direction lands | Locked |

---

## I · How to Use This Document

A new mark design round should be able to:

1. **Skip discussion of A / B / D / E / F / G** — these are settled.
2. **Treat C as constraints** — propose specific shapes that satisfy these principles.
3. **Operate within H** — current iteration starts with outlined container + dew drop + ripple, with hero auto-play planned.
4. **If a new direction violates A–G**, it must explicitly justify why and what's gained.
5. **Update H** at the end of the round to reflect new locked-in decisions.

---

## Appendix · Iteration history (form-level, omitted)

Specific shape iterations (V17 / V17.B / R20 BADGE / R20.3 / R21 C1 / R22 PLATFORM / R22.1 / R22.2) are recorded in component comments and commit history. None are canonical going forward — the canonical mark is whatever ships next under the principles above.
