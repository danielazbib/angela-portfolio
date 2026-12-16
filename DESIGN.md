---
title: Angela Fernanda Sanchez — Portfolio Design System
version: 1.0.0
status: draft
source: "Pinterest board: pinterest.com/angfersan/website-aesthetic (reviewed from screenshots, Dec 2026)"
direction: "Pressed-petal scrapbook meets city editorial"
keywords: [collage, pressed florals, watercolor, editorial spreads, oxblood, chartreuse, cornflower, NYC, handmade, playful-not-childish]
colors:
  paper:      { hex: "#F4F0E8", role: "Page background, the default canvas" }
  paper-deep: { hex: "#E9E2D4", role: "Alternate section background, card backs, torn-paper layers" }
  ink:        { hex: "#1F1A1C", role: "Body text, headlines, icons" }
  ink-soft:   { hex: "#5E5558", role: "Secondary text, captions, metadata" }
  oxblood:    { hex: "#640A0E", role: "Primary accent: links, primary buttons, dark feature sections" }
  petal:      { hex: "#E8C7CB", role: "Soft accent surface: tags, highlights, hover fills, case-study intro bands" }
  rose:       { hex: "#8E4F55", role: "Pressed-flower mid tone: italic accents, small labels, dividers" }
  chartreuse: { hex: "#6F8117", role: "Botanical accent: large blocks and decorative shapes only (not text on paper)" }
  lime-wash:  { hex: "#DCDA7F", role: "Light green highlight surface, marker-style text highlight" }
  cornflower: { hex: "#4B89C1", role: "Cool pop: stickers, illustration fills, one-off section backgrounds with ink text" }
  powder:     { hex: "#97C8E4", role: "Sky/curtain blue surface, ink text on top" }
  coral:      { hex: "#DC7058", role: "Rare hot spot: a single sticker, badge or 'new' marker per view" }
typography:
  display: { family: "Instrument Serif", fallback: "Georgia, serif", use: "Headlines, project titles, big numerals" }
  body:    { family: "DM Sans", fallback: "-apple-system, Segoe UI, sans-serif", use: "Body copy, UI, nav" }
  label:   { family: "DM Mono", fallback: "ui-monospace, monospace", use: "Eyebrows, metadata, dates, tags" }
  script:  { family: "Mrs Saint Delafield", fallback: "cursive", use: "One handwritten flourish per page, never for meaning" }
  base_size: 17px
  scale_ratio: 1.333
spacing:
  base_unit: 8px
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160]
grid:
  columns: 12
  max_width: 1240px
  gutter: 24px
  margin: "clamp(20px, 5vw, 64px)"
radius: { none: 0, sm: 4px, md: 10px, pill: 999px }
---

# DESIGN.md: Angela's portfolio

## 1. Read of the board

The board has two moods that keep showing up together, and the site should hold both.

**The pressed-flower scrapbook.** Dried petals overlapping in rings, watercolor botanicals, torn paper, stamps, sewing-pattern tissue, washi-tape layering. Colors are dusty rose, mauve, oxblood and leaf green on a warm paper ground. It is quiet, tactile and handmade.

**The city editorial.** Queens storefronts, elevated subway tracks, the Empire State collage on polka dots, magazine spreads, the LEGO "What was I made for?" poster, "time heals some wounds" with LEGO parts. Here color gets louder: cornflower blue, chartreuse, a strawberry red, a lemon covered in stickers. Type is bold, condensed, layered over image.

The web references on the board ("La Fleur Verte", "My Universe" brand board, the "Curriculum" and "Services" portfolio pages, "To Match") all do the same thing: **a quiet paper base, one strong editorial serif, and color that arrives in confident blocks rather than gradients.** That is the direction.

**Direction in one line:** a creative strategist's scrapbook, edited like a magazine. Warm paper, oxblood ink, pressed-petal pinks, with chartreuse and cornflower as the "pop culture" voice that matches her LEGO and social work.

## 2. Color

Hex values were sampled from the pins (petal and paper from the pressed-flower and La Fleur Verte pins, oxblood from the "dream/Just" floral posters, chartreuse from the green portrait pin, cornflower from the LEGO poster, powder from the curtain and sky pins, coral from the "Curriculum" page), then nudged for contrast.

| Token | Hex | Role |
|---|---|---|
| `paper` | `#F4F0E8` | Page background |
| `paper-deep` | `#E9E2D4` | Alt sections, card backs |
| `ink` | `#1F1A1C` | Text |
| `ink-soft` | `#5E5558` | Captions, metadata |
| `oxblood` | `#640A0E` | Primary accent, links, buttons, dark sections |
| `petal` | `#E8C7CB` | Soft surfaces, tags, hover |
| `rose` | `#8E4F55` | Italic accents, small labels |
| `chartreuse` | `#6F8117` | Decorative blocks only |
| `lime-wash` | `#DCDA7F` | Highlight surface |
| `cornflower` | `#4B89C1` | Stickers, illustration, feature blocks |
| `powder` | `#97C8E4` | Cool surface |
| `coral` | `#DC7058` | One hot spot per view |

### Proportion
Roughly **70% paper/ink, 20% petal/oxblood, 10% pop** (chartreuse, cornflower, powder, coral). A page uses at most two pop colors. The pop colors belong to projects, so a LEGO case study can lean cornflower and a botanical one can lean chartreuse.

### Checked contrast pairs (WCAG)
| Text on surface | Ratio | Use |
|---|---|---|
| ink on paper | 15.1 | All body text |
| oxblood on paper | 11.6 | Links, buttons, headlines |
| paper on oxblood | 11.6 | Text in dark sections, primary button label |
| rose on paper | 5.4 | Small labels, AA |
| ink-soft on paper | 6.3 | Captions, AA |
| ink on petal | 11.0 | Tags, bands |
| ink on lime-wash | 11.8 | Highlights |
| ink on powder | 9.6 | Blue sections |
| ink on cornflower | 4.6 | AA body; prefer large text |
| ink on coral | 5.3 | Badges |
| petal on oxblood | 8.5 | Accent text in dark sections |
| ink / paper on chartreuse | 3.9 / 3.8 | **Large text (24px+) only** |
| white on cornflower | 3.7 | **Avoid for body text** |

## 3. Typography

**Pairing:** a condensed, high-contrast editorial serif for headlines (the board's "La Fleur Verte", "What was I Made for?", "Our Portfolio") with a friendly geometric sans for reading, a mono for the tiny printed labels that show up on stamps and spreads, and a handwritten script used like a signature (the board's "Curriculum", "Services", "My Universe").

- **Display:** Instrument Serif, regular and italic. Italic is the "pressed petal" voice: use it for one or two words inside a headline ("Strategy that *feels* like culture").
- **Body:** DM Sans 400/500/700.
- **Label:** DM Mono 400, uppercase, letter-spacing 0.08em.
- **Script:** Mrs Saint Delafield. One flourish per page at display size, decorative and `aria-hidden` or duplicated in real text.

All four are free on Google Fonts. Load only the weights listed.

### Scale (1.333, base 17px)

| Token | Size | Line height | Font | Use |
|---|---|---|---|---|
| `display-xl` | clamp(3.5rem, 8vw, 6rem) | 0.95 | Display | Home hero |
| `display-l` | clamp(2.6rem, 5vw, 4.2rem) | 1.0 | Display | Page titles, case study titles |
| `h2` | clamp(2rem, 3.5vw, 3rem) | 1.05 | Display | Section heads |
| `h3` | 1.75rem (30px) | 1.15 | Display | Card titles |
| `h4` | 1.33rem (23px) | 1.3 | Body 700 | Sub-heads |
| `body-l` | 1.33rem (23px) | 1.5 | Body 400 | Intros, pull lines |
| `body` | 1rem (17px) | 1.6 | Body 400 | Reading text |
| `small` | 0.82rem (14px) | 1.5 | Body 400 | Captions |
| `label` | 0.75rem (13px) | 1.3 | Mono, caps | Eyebrows, tags, dates |

Headlines: letter-spacing -0.01em, tight leading. Body measure: 60–72 characters (`max-width: 38rem`).

## 4. Spacing and grid

- **Base unit 8px.** Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- **Section rhythm:** 96px between sections on desktop, 64px on mobile. Inside a section, 32px between heading and content and 24px between items.
- **Grid:** 12 columns, 1240px max, 24px gutters, margins `clamp(20px, 5vw, 64px)`.
- **Editorial asymmetry:** text blocks sit on 5–6 columns and images span 6–7, offset by one column, like the magazine spreads on the board. Avoid everything centered.
- **Work index:** a 3-column masonry (2 on tablet, 1 on mobile) that keeps each image's own ratio, echoing the board itself.
- **Collage overlap:** images may overlap by up to 48px with a small rotation (-3° to 3°). Never overlap text over text, and never let an overlap hide a caption.

## 5. Core UI components

**Header.** Paper background, name set in Display at 28px on the left, nav in Body 500 on the right with a Label-styled "Résumé ↗" link. The active link gets a petal pill behind it. It stays sticky with a 1px `paper-deep` bottom border on scroll.

**Hero (Home).** `display-xl` headline with one italic word in `rose`, a `body-l` intro at 6 columns, and a collage cluster on the right: 2–3 of Angela's real campaign images layered with slight rotation, one taped corner, and one sticker in cornflower or coral. A script flourish ("hello") sits near the headline.

**Project card.** Image first at its natural ratio, 4px radius, then a Label eyebrow (client · year), an `h3` title and a one-line description in `ink-soft`. Hover: the image lifts 4px with a soft shadow and the title gains an oxblood underline. The card back is `paper-deep` with no border.

**Tag / chip.** Label font, `petal` fill, `ink` text, pill radius, 4×12px padding. Use them for disciplines (Social, Brand, Content).

**Buttons.**
- Primary: `oxblood` fill, `paper` text, pill radius, 14×28px, Body 500.
- Secondary: transparent, 1.5px `ink` border, `ink` text.
- Text link: `oxblood`, underline offset 4px, 1px thick, thickening to 2px on hover.
- Focus: 2px `cornflower` outline with 3px offset on every interactive element.

**Section band ("Curriculum" pattern).** Full-width colored bands (petal, powder, lime-wash) that hold a numbered Label ("01 / Social strategy"), an `h3` and a thumbnail. Use them for capabilities or the About story.

**Case study layout.** A title block with client, role, year and discipline in a Label meta row. Then alternating text (5 cols) and image (7 cols) rows, a "Results" callout on an `oxblood` band with `paper` text and big Display numerals, and a "Next project" card at the end.

**Pull quote.** Display italic at `h2` size in `rose`, with a 4px left rule in `petal`.

**Sticker / stamp accent.** A small SVG shape (star burst, scalloped circle, stamp edge) in one pop color, rotated, carrying a 2–3 word Label ("new!", "LEGO", "NYC"). At most one per viewport.

**Image frame.** Optional torn-paper or tape treatment via an SVG mask on the top edge. Use it for hero and About images only, not inside case studies.

**Footer.** An `oxblood` band with `paper` text: an `h2` "Let's make something" line, email as a large link, LinkedIn, and a small mono line for the copyright.

## 6. Motion

Short and soft: 180–240ms ease-out. Cards lift on hover, images fade and rise 12px on scroll into view (once only), and stickers wiggle 2° on hover. Everything respects `prefers-reduced-motion`.

## 7. Imagery

Use Angela's real campaign work as the hero material. Treat process shots like collage pieces (slight rotation, overlap, tape) on the home and About pages. Inside case studies, show work straight and large so recruiters can read it. Scanned paper, petal or watercolor textures may be used as section backgrounds at low contrast only.

## 8. Visual anti-patterns

- **Pink-everything.** The board is not a pastel theme. Petal without oxblood and ink turns saccharine and juvenile. Keep the 70/20/10 balance.
- **Rainbow pages.** Using all four pop colors on one screen reads as a toy store. Two at most.
- **Text on chartreuse or white on cornflower at body size.** Both fail contrast (3.8–3.9 and 3.7). Large text only, or switch to ink.
- **Collage over content.** Rotations, tape and overlaps belong to framing moments (hero, About, section openers). Case study images and any text must stay straight, readable and uncropped.
- **Script for meaning.** The handwritten face is decoration. Never set nav, buttons, headings a reader needs, or more than one flourish per page in it.
- **Generic template signals.** Avoid centered hero + three equal icon cards, stock gradients, glassmorphism, drop-shadow-heavy cards, and default blue links. The board is flat color and paper, not glossy UI.
- **Fake texture overload.** One paper or petal texture per section, kept subtle. Grunge filters, noise overlays on everything, or fake polaroid frames on every image look like a craft-app template.
- **Too many typefaces.** Four roles is the limit. Don't add a second display face for "variety"; get variety from Instrument Serif italic and size.
- **Pure black and pure white.** Use `ink` and `paper`. `#000` on `#FFF` loses the warm, printed feel.
- **Low-res or hotlinked art scaled up.** Blurry campaign images undercut a creative portfolio more than any styling choice. Host optimized images at 2× size.
- **Motion that performs.** No parallax stacks, scroll-jacking or looping animations. The board is still images; the site should feel calm.

## 9. Mapping from the current site

The current `src/styles/global.css` uses a terracotta accent (`#b1502f`) with Fraunces and Inter. To adopt this system: swap `--color-accent` → `oxblood`, `--color-accent-soft` → `petal`, `--color-bg` → `paper`, `--color-bg-alt` → `paper-deep`, `--color-text` → `ink`, `--color-text-muted` → `ink-soft`; replace Fraunces with Instrument Serif and Inter with DM Sans; then add the pop colors and the label/script fonts as new tokens.
