# Hibi style guide (Tech Grunge) — for Claude

Read this before building or restyling anything on Hibi (index.html, the landing page, Noa's teacher pages, emails, graphics).
Hibi 3.0 launched with this look on Dec 3, 2026. Noa approved it, so new work should look like it already belonged there.
Visual reference: Design System artifact "Hibi Tech Grunge" (https://claude.ai/artifact/Ty5BwAX3cgyHb8c4ggA2Sa) and the
"Hibi 3.0 — graphics" canvas (https://claude.ai/artifact/CeHZYQgojFhzAAWoyCpG5V). The code is the truth: `build/parts/redesign.css`.

## The idea in one line

A **physical study notebook** (dotted paper, grain, spiral rings, tape, folders, tickets, sticky notes, pencil marks) with
**a little digital glitch** (pixel blocks, dithered pixel art, mono labels). Colours come from real stationery.
Noa said the neon/glitch versions were "too video gamey": keep the glitch small and the paper big.

## Where styles go

- Everything is scoped to `html.rd` (always on since 3.0). Add new rules at the **end** of `build/parts/redesign.css`
  with a dated comment that says why: `/* Dec 4 2026 (Noa): … */`. Old Hibi CSS (`build/src/style.css`) stays underneath.
- Teacher pages: `rd-teacher.css` (bump its `?v=` in private-students.html / members.html).
- Use the variables, never hard-coded colours, so all four themes and six pop colours keep working.

## Tokens

| Token | Light | Use |
|---|---|---|
| `--bg` | #E8E6DF | page paper |
| `--surface` / `--surface-2` | #F3F1EA / #ECEAE3 | cards, windows, inputs |
| `--ink` | #1A1A1A | text, borders that matter, dark buttons |
| `--muted` | #55524A | secondary text (still 4.5:1) |
| `--rule` | #1A1A1A | borders and rules |
| `--line` | #B9B5AA | soft dividers |
| `--pop` / `--pop-ink` | member's choice (yellow #F2D21B default; fuchsia, lime, blue, orange, mint) | the ONE accent: hover, selected, highlights, focus ring. Text on pop always uses `--pop-ink` |
| `--hl1` `--hl2` `--hl3` | lime #C6FF00, pink #FF3EA5, blue #4F73FF | tiny pixel accents only (title clusters, h2 squares, card top stripes) |
| `--green` `--red` `--alert` | | right / wrong / warnings |
| `--shadow` | `3px 4px 0 rgba(26,26,26,.14)` | hard, offset, never blurred |

Themes: `data-rdt` = light | night | sepia | unicorn (`cs-rd-theme`, follows the account via `ncs-rdt`). Night = near-black paper, light ink.
Always check new work in **light and night**. Sepia and unicorn just re-tint the same tokens.

Part-of-speech colours (noun red, verb orange…) stay as they are and are **not** the pop colour.

## Type

- `--display` / `--body`: **Saira**. `--mono`: **Space Mono**.
- Page titles (`.view h1`): Saira 300, uppercase, clamp(34px, 6vw, 56px). One word can get a pop highlighter underneath with `<em>`.
  A little 3-square pixel cluster follows every page title automatically.
- Section titles (`h2`): Saira 500, 22px, uppercase, a 1px ink rule under it and a small coloured square before it.
- Labels, buttons, tags, counters, dates: Space Mono, small (12–13px), often uppercase. The lede under a title is Saira 16px, sentence case.
- Body: Saira 16px. Nothing readable under 12px, on phones or computers.
- **One short list of sizes (Dec 24 2026): 12 13 14 15 16 18 20 22 24 28 34 44 56 72 px.** Pick from it, never in between (no 11, 12.5, 13.5…). Only toy labels (pocket pet buttons) and giant display numbers are outside it.
- Text is left-aligned, never justified. Space separates things first; a line only where space isn't enough (the left menu has lines under the folders, not under every page).

## Shapes

- **Square corners everywhere.** Only photos, avatars that are photos, dots, toggles and the buddies stay round.
- Borders: 1px solid `--rule` for controls; **1px dashed** for cards; 1.5px solid ink for pop-up windows.
- Shadows: hard offset only (`--shadow`, or `4px 5px 0` for windows). No soft blurred shadows, no gradients on surfaces.
- Pop-ups dim the page with neutral black, never navy.

## Components (copy what exists before inventing)

- **Button** (`.pill-btn`): ink background, paper text, mono 13px uppercase; hover = pop background + pop ink. Main action = pop.
- **Chip / tag**: transparent, 1px ink border, mono; selected = ink background.
- **Input**: square, 1px ink border, surface background; focus = 3px pop ring.
- **Card** (`.card`): surface, dashed ink border, hard shadow, a 4px coloured top stripe (hl1/hl2/hl3 in turn).
- **Tip / note**: surface, dashed border, **6px pop stripe on the left**. Never green.
- **Top-bar windows** (profile, settings, music, timer, 🔔, messages): all the same: 400px wide on desktop, 16px gutters on phones,
  1.5px ink border, hard shadow, scroll inside, open under their own icon.
- **Ticket** (next class on Home and Club): pop-colour block with a torn/perforated edge; everything on it uses `--pop-ink`.
- **Folder** (Home stamps): a card with a coloured tab; hover fills with pop.
- **Tape**: a small strip (~56×16px) of translucent red `rgba(214,56,44,.55)` or yellow, rotated −3° to −4°, half over the edge of what it holds.
- **Taped note / tag**: mono uppercase label on pop or paper, 2px ink border, `4px 4px 0` ink shadow, rotated 3–5°, with tape on top
  (e.g. the Christmas countdown tag, the tour cards).
- **Notebook page**: `main` has dots + a red margin line + spiral rings; don't add a second page frame inside it.
- **Lists of things**: index-card rows with dotted separators, not bordered tiles inside tiles.

## Pixel art and icons

- Pixel art = SVG `<rect>`s with `shape-rendering="crispEdges"`, a small grid (about 14–40 px wide), **dithered shading**
  (a checker of two tones on the shadow side) and an ink outline where it needs to read. See the buddies (`styleA()` in buddy.js),
  the weather glyphs and the Christmas lights (`068-xmas.js`).
- Each main page has its own little pixel glyph; small icons in the UI are line icons (1.8px stroke) or pixel glyphs.
- Emoji are fine **inside content** (word cards, What's new, messages) but not as the main decoration of a component.

## Motion

- One small, purposeful motion per thing (a twinkle, a little lift on hover, a stamp). Nothing loops loudly.
- Hover effects only where there is a mouse: wrap tilts/lifts in `@media (hover:hover)` or cancel them in `@media (hover:none)`
  (phones keep a tapped button tilted otherwise — Noa saw this on the landing page).
- Always respect `prefers-reduced-motion`.

## Modes that must keep working

- **Simple mode** (`html.cs-simple`): no grain, no tilts, no stickers/decorations, bigger targets. Hide new decoration there.
- **Windows**: the grain reaches their top by itself (grain.js); keep their z-index under 2147483000.
- **Print**: no grain, no dark blocks, no decorations.
- **Landing page** (`html.ag-lock`, signed out): same look; the app header is hidden, so anything positioned under the header must handle that.
- **Teacher pages**: same look via `rd-teacher.css`; Noa's own buttons come from `index.html?tb=1`.

## Phones

Check every change at iPhone 13 width (390px) and at 1280px: no sideways scroll, nothing covering text, tap targets ≥ 40px,
text ≥ 12px, the same order on both. Decoration moves or shrinks on phones; it never sits on top of words.

## Words

- Plain, friendly, a bit witty English (Noa's voice), sentence case for real text; uppercase is only for mono labels and page titles.
- Spanish on Hibi may use ¿ and ¡. Say "estudiantes", never "alumnos".
- Name things by what members do ("Save to my notebook"), not how they're built.

## Things Noa has said no to

Neon/glitch overload ("too video gamey"), round corners, soft shadows, navy overlays, green tip boxes, two different greys in the
grain (the grain must be one even layer over the whole page), outlines that make one menu item look different from the rest,
stickers that cover the content (the "hi!" bubble), decorations that hide text on phones.

## Before you ship

1. Light and night, desktop and phone screenshots (`build/test/rd_t.js`, `rdlp_t.js` for the landing, or a copy of `smoke.js`).
2. Simple mode and print don't break.
3. `bash build/test/ci.sh` → ALL GOOD.
4. What's new + the tour if members will notice it (CLAUDE.md "Every change, every time").
