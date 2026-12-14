# Design References & Visual Direction

> Companion to `PHASE-1-ARCHITECTURE.md` §2.8 and `PHASE-2-DESIGN-SYSTEM.md`.
> Written retroactively: the six reference sites were named in the original brief but
> were never recorded in the project, so the direction could not be reviewed against
> anything. This document closes that gap.

## 1. The brief

Six furniture retailers were given as UI references:

> Article · West Elm · Castlery · Arhaus · CB2 · Lulu and Georgia

with the instruction to **synthesise an original identity, not copy any one of them**.

That instruction sets the success condition. A viewer from the furniture industry
should recognise the same *tier* as these sites — not the same design. Literal
fidelity to any single reference would be a failure, not a success.

## 2. What each reference contributes

| Reference | Character | Taken | Deliberately not taken |
|---|---|---|---|
| **Arhaus** | Artisanal, warm, craft-led, serif display, wood tones | Serif display voice; espresso/clay warmth; photography-first hierarchy | Rustic texture and heavy ornament — too literal for a Lagos showroom |
| **Lulu & Georgia** | Editorial serif, warm neutrals, refined, lifestyle-led | Warm neutral substrate; editorial overlines and section labels; generous type contrast | Its softer, paler palette — ran cooler than the brand's own footage |
| **Article** | Restrained, whitespace-heavy, thin borders, understated | Hairline shadows instead of drop shadows; disciplined spacing rhythm; quiet chrome | Its cool grey-on-white — reads clinical against warm showroom photography |
| **West Elm** | Warm neutrals, mid-century, brass accent | Bronze as the reserved accent/focus colour | Pattern, motif and mid-century geometry — borrowed identity, not borrowed quality |
| **Castlery** | Airy, light, contemporary, soft grey | Airiness via section rhythm and `wrap` widths | Its lighter, greyer substrate — the brand's own imagery is warm, not grey |
| **CB2** | High-contrast, graphic, monochrome, edgy | — (not followed) | The entire direction. Monochrome graphic contrast fights warm photography |

### The CB2 decision, stated plainly

CB2 was the one reference **not** synthesised into the identity, on purpose.

CB2's language is high-contrast black/white, hard edges and graphic confidence.
Applied here it would flatten the one asset the business actually has: warm,
low-light showroom photography shot on Instagram. A monochrome frame makes that
footage look dingy; a warm frame makes it look intentional.

This is the clearest case of "synthesise, don't copy" — and it is a deliberate
divergence, so it is recorded here rather than left as an oversight.

## 3. Where that lands, at token level

| Direction | Token | Value |
|---|---|---|
| Warm substrate (Arhaus, L&G) | `--color-bone` / `--color-ivory` | `#FAF7F2` / `#F4EFE7` |
| Warm neutral ladder (Article, Castlery) | `--color-sand` / `--color-taupe` | `#ECE4D8` / `#D3C7B6` |
| Dark surface (Arhaus) | `--color-espresso` | `#2E2620` |
| Primary action (original) | `--color-clay` / `--color-clay-dark` | `#9C5A37` / `#7F472B` |
| Reserved accent, focus ring (West Elm brass) | `--color-bronze` | `#C8A15A` |
| Editorial display (L&G, Arhaus) | `--font-display` | **Fraunces** |
| Quiet body (Article, Castlery) | `--font-sans` | **Inter** |
| Restraint (Article) | `--shadow-hairline` → `--shadow-overlay` | four levels, max opacity `0.4` |

**Clay is original, not borrowed.** None of the six uses a terracotta primary.
It was chosen because it sits inside the same warm family as the photography
without being a colour any of them owns — the one place the identity is
outright invented rather than synthesised.

## 4. Rules this imposes on later phases

1. **Photography leads.** No gradient, glow, glassmorphism or neon anywhere —
   these are excluded by the brief and would fight the imagery regardless.
2. **Bronze stays reserved** for focus rings and small highlights. It is an
   accent, never a surface.
3. **Warm neutrals never go grey.** If a surface needs to recede, it moves
   down the warm ladder (`bone → ivory → sand → taupe`), never toward grey.
4. **Display serif is for headings only.** Body, UI and data stay in Inter.
5. **CB2-style high contrast is off the table** unless a future decision
   explicitly reopens it.

## 5. Known limits of this document

- Recorded **after** the tokens were built, so it describes the direction the
  code already takes rather than one approved in advance. The token values
  themselves were approved in Phase 1 §2.8; the *attribution* to these six
  sites was not.
- The references were assessed from general knowledge of each brand, **not**
  from a live side-by-side capture at time of writing. If exact fidelity to a
  specific site ever becomes a goal, re-audit against live captures first.
- Phase 2 validates the system on an audit sheet (colour, type, components).
  Whether it *reads* as this tier of design can only be judged once real pages
  exist — Phase 3.
