# BRIEF.md — seepic

**Self-authored under explicit creative delegation**

---

## 1. Vibe in three to five words, plus up to three references

**Premium coastal elegance — clean, refined, oceanic**

References:
- *The Endless Summer* (1966) — the light on water, the patience of the wait
- *Noma* (Copenhagen) — the reverence for ingredient, the ceramic plate as stage
- *Kinfolk Magazine* — editorial restraint, generous whitespace, photography as voice

---

## 2. The scroll journey, section by section

**Atmosphere → Process → Quality → Variety → Action**

1. **Atmosphere** — The dock at first light. Water, mist, the weight of the catch arriving. Recognition: this is where it begins.
2. **Process** — The knife meets the fish. Scale pattern, grain, ice melt, brine shimmer. Respect for the craft.
3. **Quality** — The product gallery. Each fish presented like jewelry on a ceramic plate. The peak moment: desire.
4. **Variety** — The range. Specifications, certifications, provenance marks. Trust built through transparency.
5. **Action** — The commitment. One label, everywhere. The provenance hover works here as proof.

---

## 3. The energy curve

**Immediate impact → Rhythmic pulses → Sustained high at commitment**

- Act 1 (Atmosphere): Immediate impact — hero clip lands with presence
- Act 2 (Process): Rhythmic pulse — macro scrub reveals texture in beats
- Act 3 (Quality): Sustained high — the peak act, largest scroll span, lateral pan = "options"
- Act 4 (Variety): Rhythmic pulse — kinetic type assembles in cadence
- Act 5 (Action): Sustained high — page responds to visitor (pointer), not scroll

---

## 4. The feeling curve (stage by stage) and the ONE peak moment

| Act | Emotion | What on screen causes it |
|-----|---------|--------------------------|
| 1 Atmosphere | Curiosity | Dimensional hero: dock BG, suspended hero fish mid-ground, ice/foam FG, typography between planes — the scene has depth before the scroll moves |
| 2 Process | Respect | Macro scrub under the visitor's hand — knife grain, scale pattern, ice crystal, brine shimmer at microscopic scale |
| 3 Quality | **Desire (PEAK)** | **Fish glistens like jewelry** — lateral pan across 6-8 hero plates, each a perfect specimen on ceramic, silver-gelatin tonality |
| 4 Variety | Trust | Pinned kinetic type — specs, certifications, catch dates, water temps assemble line by line while frame holds |
| 5 Action | Action | Provenance hover — visitor touches any fish, sees its life story (where, when, who, temp). The page responds to *them*. |

**The Peak**: Act 3 (Quality) — "The moment the fish glistens like jewelry on the plate, and you scroll sideways through them like a gallery of heirlooms."

**Tell-someone sentence**: *It's the site where you hover a fish and see its whole life story — where it was caught, who caught it, the water temperature that morning — and the page feels like turning the pages of a very beautiful magazine about the ocean.*

---

## 5. One thing no other site does (signature move seed)

**Provenance hover** — Every product carries its catch data as an interactive layer. Hover/tap any fish to reveal a floating card: vessel name, captain, coordinates, date, water temperature, method. Traceability made tactile. Not a modal, not a page — a living tooltip that follows the pointer, dismissed by moving away.

---

## 6. How far from premium-minimal

**Premium-minimal** — Restrained, editorial, lots of air, photography does the work. Clean spacing, two typefaces (Archivo display, Geist text), six colour tokens, no decoration. The product *is* the visual language.

---

## 7. One unbroken world or distinct scenes?

**Printed chapters (editorial)** — Page-turn metaphor. Each act feels like a magazine spread: distinct scene, distinct logic, clean cut between. The grammar is *reveal → scrub → pan → pin → pointer*. No continuous camera flight. The "turn" is the page itself.

---

## 8. Assets

**Fully generated world** — No existing brand assets. Single style preamble reused verbatim across all generation:

> "Editorial food photography, 8×10 large format aesthetic, cool morning light on wet stone, razor-thin depth of field, silver gelatin tonal range, salt air atmosphere, zero clutter, product as jewelry"

All stills and clips generated via kie.ai with this preamble. Mobile portrait clips generated separately. Videos encoded with dense GOP for scrub performance. Audio stripped.

---

## Grammar Selection & Justification

**Chosen: Printed chapters (editorial)**

Why the other seven lost:
- **Filmic one-shot** — Requires continuous camera flight; our beats are distinct scenes, not one place
- **Worldflight** — Same; no single environment connects dock → kitchen → plate
- **Scrub narrative** — Only two scrub acts allowed; we have one (Process)
- **Pin narrative** — We use pin twice (Variety, Action) but not as the dominant grammar
- **Pan gallery** — Pan is one act (Quality), not the whole page
- **Reveal essay** — We use reveal only for the hero open
- **Working surface** — Too utilitarian; this is premium marketing
- **Hybrid** — Not a grammar; a confession

Printed chapters fits: each act a spread, clean cuts, editorial pacing, premium-minimal aesthetic native to the grammar.

---

## Signature Move: Provenance Hover

**Bespoke JS module** (`provenance.js`), not an engine parameter.

- Listens to `pointermove` / `touchstart` on `[data-provenance-json]`
- Reads embedded JSON: `{vessel, captain, coordinates, date, tempC, method, species}`
- Renders a floating card (offset from pointer, clamped to viewport)
- Card shows: species name, vessel + captain, catch date, coordinates, water temp, method
- Dismisses on pointer leave / touch elsewhere
- Respects reduced motion (instant show/hide, no transform animation)
- Mobile: tap to show, tap elsewhere to dismiss; grown 44px hit targets

---

## Fingerprint Gate

Registry: `C:\Users\krake\projects\scrollcraft\FINGERPRINTS.md` (empty — first build)

Must differ on ≥4 of 6 dimensions from every existing row:
1. Grammar: **Printed chapters** (vs filmic/worldflight/scrub/pin/pan/reveal/working-surface)
2. Nav treatment: **Minimal site-bar** (mark + one CTA label, no hamburger, no links)
3. Hero device: **Reveal (dimensional layered)** — not scrub, not pin, not flow
4. Act-sequence shape: **5 acts, reveal→scrub→pan→pin→pointer** — unique permutation
5. Close pattern: **Pin + pointer (provenance)** — page responds to visitor, not scroll
6. Signature move: **Provenance hover** — bespoke, not a device parameter

All 6 dimensions unique for first build. Gate passes.

---

## Score Table

| Beat | Device Family | Device | Why this one |
|------|---------------|--------|--------------|
| 1 Atmosphere | `reveal` | `reveal` (wipe) | Clean page-turn open; establishes editorial grammar; dimensional hero depth visible immediately |
| 2 Process | `scrub` | `scrub` (macro) | Texture at microscopic scale — knife grain, scale pattern, ice crystal — only scrub gives this control |
| 3 Quality | `pan` | `pan` (lateral) | **PEAK ACT** — product gallery as horizontal travel = "options"; largest scroll span by visible margin |
| 4 Variety | `pin` + kinetic | `pin` + kinetic type | Copy assembles line by line while frame holds — specs, certs, range; rhythmic pulse |
| 5 Action | `pointer` | `pointer` (provenance) | **SIGNATURE MOVE** — page responds to visitor, not scroll; provenance tooltip on every product |

**Checks:**
- ✅ 5 device families (reveal, scrub, pan, pin, pointer)
- ✅ No adjacent repeats
- ✅ 1 scrub act (max 2)
- ✅ Peak (Act 3) has largest span
- ✅ No two adjacent acts carry same feeling
- ✅ Every act earns its span — no filler
- ✅ Act count (5) and total span avoid 6-7 acts at 13.6-13.8vh fingerprint band

---

## Feeling Curve (authored before acts)

| Act | Emotion | Cause |
|-----|---------|-------|
| 1 | Curiosity | Dimensional hero with visible depth planes |
| 2 | Respect | Macro scrub revealing craft texture |
| 3 | **Desire (PEAK)** | Fish as jewelry, lateral pan gallery |
| 4 | Trust | Kinetic type assembling proof |
| 5 | Action | Provenance hover — page responds to visitor |

Peak = Act 3. Gets largest asset budget, silence before it (Act 2 is quieter), most scroll room.

---

## Style Preamble (verbatim, reused everywhere)

> Editorial food photography, 8×10 large format aesthetic, cool morning light on wet stone, razor-thin depth of field, silver gelatin tonal range, salt air atmosphere, zero clutter, product as jewelry