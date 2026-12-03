# DESIGN.md

Design reference for the event registration site. The look is a worn, late-night print: grainy dark sections, duotone photography, brush lettering and hand-drawn doodles, all in the palette below.

## 1. Mood

- Late-night party flyer, slightly beaten up. Dark, warm, grainy.
- One accent colour (Ember Red) carries the emphasis. Everything else leans on Charcoal Ink and Cream Paper.
- Hand-made marks (scribbled underlines, stars, crown, speech bubble) on top of clean, wide-tracked caps.
- Tone of copy: short, dry, a bit wistful.

## 2. Color palette

| Role | Name | Hex | Use |
|---|---|---|---|
| Primary | Sakura Pink | `#F4B6C6` | Headings on dark, highlights, hover states |
| Accent | Ember Red | `#C2404F` | Buttons, key links, small emphasis |
| Base dark | Charcoal Ink | `#14110F` | Hero, nav, footer backgrounds |
| Secondary | Bamboo Green | `#3E6B4F` | Dividers, tags, secondary buttons |
| Light surface | Cream Paper | `#FBF5EC` | Light section backgrounds |
| Light surface 2 | Blush | `#FDF0F1` | Alternate light sections, icon circles, selected states |
| Card surface | Paper | `#FFFDF9` | Cards, FAQ items, form panel |
| Accent hover | Deep Ember | `#A8323F` | Button hover, text on pink tints |
| Muted text | Ash Gray | `#6B6660` | Captions and meta text on cream |

Pink on charcoal has strong contrast. Use Ash Gray for captions and larger text on cream, not for small body copy.

Hero gradient: `linear-gradient(160deg, #1F1519 0%, #4A2230 50%, #B8505F 100%)`, with a soft sakura radial glow behind the title.

```css
:root {
  --sakura: #F4B6C6;
  --ember: #C2404F;
  --ink: #14110F;
  --bamboo: #3E6B4F;
  --cream: #FBF5EC;
  --blush: #FDF0F1;
  --paper: #FFFDF9;
  --ember-deep: #A8323F;
  --ash: #6B6660;
}
```

Tints of these colours (the same hex at lower opacity) are fine for borders, dividers and hover fills. Don't add hues from outside the palette.

## 3. Typography

| Role | Font (Google Fonts) | Notes |
|---|---|---|
| Display | Rock Salt, fallback Permanent Marker | Event title only. Cream Paper on dark, with the year in Ember Red. Rotate -4° to -6°. |
| Script | Caveat (600) | Taglines, section headings, doodle labels. Uppercase, slight rotation. |
| Label | Syncopate (700), fallback Montserrat | All caps, `letter-spacing: 0.35em`. Nav, buttons, field labels, footer strip. |
| Body | Inter (400/500) | Anything longer than two lines. |

Load the fonts with `next/font/google` in `app/layout.tsx`, which sets these variables on `<html>`:

```css
--font-display: "Rock Salt", "Permanent Marker", cursive;
--font-script: "Caveat", cursive;
--font-label: "Syncopate", "Montserrat", sans-serif;
--font-body: "Inter", system-ui, sans-serif;
```

Scale (mobile → desktop, use `clamp()`):

- Display: 56px → 128px, line-height 0.95
- H2 (script): 28px → 44px
- Label: 11px → 13px
- Body: 16px → 18px, line-height 1.6, max width 60ch

## 4. Texture and imagery

- **Grain:** full-page SVG noise overlay, `opacity: 0.08`, `mix-blend-mode: overlay`, `pointer-events: none`.
- **Paper wear:** faint lighter vignette and scuffed edges on the hero only. One image, low opacity.
- **Photos:** duotone. Greyscale image, then map shadows to Charcoal Ink and highlights to Ember Red. CSS shortcut: `filter: grayscale(1) contrast(1.2)` with an Ember Red layer on `mix-blend-mode: multiply`.
- **Doodles:** inline SVG, 1.5px stroke, no fill: Cream Paper on dark sections, Charcoal Ink on light ones. Stars, crown, scribbled underline, oval callout, crossed-eyes smiley. Max three or four per viewport.
- **Glow:** the soft sakura radial behind the hero title. Nowhere else.
- **Hero ornament:** the slow falling sakura petals.

## 5. Layout

- Mobile first; the hero keeps a tall, poster-like (9:16) feel on phones.
- Content width 1120px max, 24px side padding (16px under 480px).
- Spacing scale: 4, 8, 16, 24, 40, 64, 104.
- Text is centred in the hero and section intros, left-aligned in body copy.
- Doodles and photos may break the grid and overlap section edges slightly.
- Corners stay sharp: 0, or 2px at most.

Page order (section anchors must match `Nav.tsx` and `Footer.tsx`):

1. **Nav:** label-font links, Ember Red Register button
2. **Hero:** event title in display type, tagline in script, callout bubble, CTA and live seats count
3. **Details:** date, time, venue and tickets as cards
4. **Schedule:** the evening's running order
5. **Register:** short intro beside the form
6. **FAQ:** accordion with a scribbled-underline heading
7. **Footer:** pipe-separated label strip, contact

## 6. Components

**Button, primary**
- Ember Red background, Cream Paper text, label font, 14px 28px padding, no radius or 2px at most.
- Hover: Deep Ember background, translate -1px. Focus: 2px Sakura Pink outline on dark (Ember Red on light), 3px offset.

**Button, ghost**
- 1px border and text in Cream Paper on dark (Charcoal Ink on light), transparent. Hover fills with a low-opacity Ember Red tint.

**Underlined heading**
- Script or label text with a hand-drawn SVG underline beneath, not `text-decoration`.

**Callout bubble**
- SVG oval outline, script text inside, rotated about -8°. Decorative; one per page.

**Card**
- Paper background on light sections, Charcoal Ink on dark ones. 1px border from a low-opacity tint of the section's text colour, 24px padding, no shadow. Hover border goes Ember Red.

**Pipe strip**
- Label font, items separated by `|` with 24px gaps. Cream Paper at reduced opacity on the dark footer. Wraps to two lines on mobile.

**Form field**
- Paper fill, 1px low-opacity Charcoal Ink border, Charcoal Ink text, label-font labels above. Focus border Ember Red. Errors in Ember Red.

## 7. Motion

- Keep it slight. Fade and 12px rise on scroll, 400ms, ease-out, once per element.
- The hero ornament may drift or sway slowly (20s+ loop).
- Doodles can draw in once via `stroke-dashoffset`.
- Respect `prefers-reduced-motion`: turn off everything except opacity fades, including the petals and the spinner.

## 8. Accessibility

- Cream Paper and Sakura Pink on Charcoal Ink are fine for body-size text. Ember Red on Charcoal Ink is for large text (24px+) and graphics only.
- Display and script fonts never carry essential information alone below 24px.
- Decorative SVGs get `aria-hidden="true"`. Duotone photos get real alt text.
- Visible focus states on everything interactive.
- Minimum tap target 44px.

## 9. Where things live

- Tokens: CSS variables in `:root` of `app/globals.css`; the fonts come from `next/font` in `app/layout.tsx`.
- Styles: plain global CSS in `app/globals.css`, split into section blocks.
- Images: WebP only (`next.config.ts` serves WebP only), e.g. the hero photo and grain texture in `public/`.
- Doodles: inline SVG in components. Use `lucide-react` for functional icons.
- Use original art or licensed images only.

## 10. Don'ts

- No gradients other than the hero gradient and its glow.
- No rounded, friendly UI. Corners stay sharp.
- No emoji in place of doodles.
- No colours outside the palette.
