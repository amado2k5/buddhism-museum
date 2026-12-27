# Handed On: the design system

`site/design.json` holds the values; `prototype/assets/site.css` uses them. On 26 December 2026 a program compared the 12 colours of each theme: they agree.

## Idea

A page is a set of long leaves, tied by two short cords, as the leaves of a palm-leaf book are. Each leaf is one thing handed on; where a line parts, leaves stand
side by side and none comes first. The museum's name and parts stand in a rail to the left. On a phone the head has two words, "Parts" and "Look", and the parts stand at the foot.

## Colour

| | Light | Dark |
|---|---|---|
| Ground, second ground | `#E9D27C`, `#DCC46A` | `#2B2308`, `#3A3010` |
| A leaf | `#FCF6DA` | `#473B17` |
| Ink, quiet ink | `#1F1B0C`, `#463F20` | `#F6EFD8`, `#D6CBA6` |
| Links | `#5E4B00` | `#F0A04B` |
| Visited | `#5B3A50` | `#E9B3C6` |
| Frames; hairline | `#645A2C`; `#C4AC55` | `#A4965F`; `#5E5125` |
| Focus | `#123F9E` | `#A9C8FF` |
| A chosen line or place | `#FFFFFF` | `#5E4A12` |

Lowest contrast of any text: 4.89 to 1 (light, links on the second ground) and 5.16 to 1 (dark, links on a leaf); WCAG AA asks 4.5.
Links in the text are underlined. The yellow is that of dyed paper ([sources](01-concept.md)).

## Type

| For | Typeface |
|---|---|
| Titles, our own words, interface | Ysabeau |
| Texts of the traditions, names and quotations in Latin letters | Noto Serif |
| Sinhala, Burmese, Thai, Lao, Khmer, Tibetan | Noto Serif, one face for each |
| Mongolian, Tai Tham | Noto Sans, one face for each. No page uses them yet. |
| Chinese, Japanese, Korean, Devanagari, others | system faces; they differ by device |
| Brahmi, for the Pali name of Vesak | none; the page warns of empty boxes |

Base 20.5 px, on narrow screens 17.6 px; scale 1.15, measure 56 characters, line height 1.6, more for Burmese, Khmer and Tibetan. From 1600 px of width all grows in four steps.

**Budget:** 17 font files, 1,045,996 bytes, each family with its open licence beside it. Measured in a browser, a plain English page
loads 71,456, one with letters such as ā 193,608. **The first screen loads 537,080:** the Tibetan face alone is 343,472, for one line. A smaller cut would do.

## Shapes, texture, motion

- Corners: 5 px on controls, 9 px on panels, 4 px on pictures.
- The cords are the only drawing. The map shows the land in the colour of a leaf. No holy sign or image as ornament, icon or control.
- Buttons, fields and rail links: at least 2.75 rem high.
- With "reduce motion", smooth scrolling is off.

## The leaves

The words at the head of a leaf say what it is. **The thing itself:** white on ink. **A translation:** on the second ground. **As a school tells it:** a double frame and no
ground. **A gap:** a broken frame and no ground. All others look alike: Pali, Chinese and Tibetan have equal rank.

## Kinds of sentence

A word and the name of the speaker: **The tradition tells, Taught, Evidence, One view, Record, Witness.** The word alone carries the kind; no mark stands beside it.

**A gap** is named in one short phrase, after the word "Missing:". The reasons stand once, at the end of the page. A person who lived through something has a kind of their
own (**Witness**), so that nobody who was harmed stands under "One view".

## Signature interactions

1. **The versions:** show or hide each one. The address keeps the choice.
2. **The Chinese stands upright,** read from the right. One box sets it in lines across the page.
3. **A line in the address:** `#at=2.3` marks a line of the Pali and its English, never of a parallel.

Sound never starts by itself.

## What was tested

By the lead with `try.mjs` on 26 December 2026, all 30 pages: eight sizes from 320×640 to 3840×2160, none wider than the screen; axe-core WCAG 2.2 AA rules, light and
dark at 1280 and light at 360, no violation; focus visible over the first 45 stops; text complete without scripts, except today's dates; text at 200% on a laptop and 150%
on a phone.

**Not done:** a real screen reader, a real phone, a second browser engine, a printed copy.
