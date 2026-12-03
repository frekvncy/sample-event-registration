# DESIGN.md

Fan-made design notes for the Nezuko Kamado page. These are fan-style choices, not official brand specs. Treat the hex values as a starting point.

## Color palette

| Role | Name | Hex | Use |
|---|---|---|---|
| Primary | Sakura Pink | `#F4B6C6` | Headings on dark, highlights, hover states |
| Accent | Ember Red | `#C2404F` | Buttons, key links, small emphasis |
| Base dark | Charcoal Ink | `#14110F` | Hero, nav, footer backgrounds |
| Secondary | Bamboo Green | `#3E6B4F` | Dividers, tags, secondary buttons |
| Light surface | Cream Paper | `#FBF5EC` | Light section backgrounds |
| Muted text | Ash Gray | `#6B6660` | Captions and meta text on cream |

Pink on charcoal has strong contrast. Use Ash Gray for captions and larger text on cream, not for small body copy.

Hero gradient: `linear-gradient(135deg, #14110F 0%, #3E1A22 55%, #C2404F 100%)`

## Typography

- **Headings:** Shippori Mincho (Google Fonts), weights 600 and 800
- **Body:** Zen Kaku Gothic New (Google Fonts), weights 400 and 500
- **Scale:** H1 3.5–4.5rem, H2 2.25rem, H3 1.5rem, body 1rem with a 1.6 line height
- **Line length:** keep paragraphs around 65 characters wide

## Motifs and patterns

- **Checkered pattern:** a thin section divider, or low opacity behind the footer.
- **Seigaiha (wave) pattern:** a subtle background for the about section.
- **Sakura petals:** a few slow falling petals in the hero. Turn them off under `prefers-reduced-motion`.
- **Bamboo line art:** thin green borders on cards and the nav underline.

## Layout

- Max content width 1140px, 12-column grid, 8px base spacing unit
- Sections alternate between Charcoal Ink and Cream Paper
- Border radius 4px
- Tinted shadow: `0 12px 30px rgba(194, 64, 79, 0.18)`
- Buttons: angular rectangles with a small checkered corner accent

## Page structure

1. **Nav:** logo left, links right, bamboo-green underline on hover
2. **Hero:** dark gradient, large serif title, one ember CTA, petals drifting
3. **About:** cream section with a short story block and seigaiha background
4. **Gallery:** three-column grid, 4px radius, 4px lift on hover
5. **Quote band:** charcoal with a pink serif line
6. **Footer:** charcoal, checkered divider, small links

## Motion

- Durations 200–300ms, `ease-out`
- Hover lift 4px plus shadow change
- Fade-up on scroll, once per element

## CSS tokens

```css
:root {
  --sakura: #F4B6C6;
  --ember: #C2404F;
  --ink: #14110F;
  --bamboo: #3E6B4F;
  --cream: #FBF5EC;
  --ash: #6B6660;

  --font-display: "Shippori Mincho", serif;
  --font-body: "Zen Kaku Gothic New", sans-serif;

  --radius: 4px;
  --shadow-soft: 0 12px 30px rgba(194, 64, 79, 0.18);
  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

## Assets

- Use original illustrations or licensed art, not official show art or logos.
- Export images as WebP. Use Lucide for icons.
- Use sakura or paper textures from sources with clear licenses.

## Build checklist

1. **Day 1:** set up tokens, load fonts, build base layout and nav
2. **Day 2:** build hero with gradient, title, CTA, and petal animation
3. **Day 3:** build about, gallery, quote band, and footer
4. **Day 4:** responsive checks at 375px, 768px, and 1280px; reduced-motion and contrast checks
