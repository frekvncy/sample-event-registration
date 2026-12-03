import FadeUp from "./FadeUp";

/* Original SVG illustrations, so the page uses no official show art. */

function SakuraArt() {
  return (
    <svg viewBox="0 0 300 200" role="img" aria-label="A sakura blossom against a dusk sky">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3E1A22" />
          <stop offset="1" stopColor="#C2404F" />
        </linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#dusk)" />
      <g transform="translate(150 100)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} rx="18" ry="34" cy="-30" fill="#F4B6C6" transform={`rotate(${r})`} opacity="0.95" />
        ))}
        <circle r="10" fill="#FBF5EC" />
      </g>
    </svg>
  );
}

function BambooArt() {
  const stalks = [40, 95, 160, 220, 265];
  return (
    <svg viewBox="0 0 300 200" role="img" aria-label="Bamboo stalks in a green grove">
      <rect width="300" height="200" fill="#14110F" />
      {stalks.map((x, i) => (
        <g key={x}>
          <rect x={x} y="0" width={14 + (i % 2) * 6} height="200" fill="#3E6B4F" />
          {[50, 110, 165].map((y) => (
            <rect key={y} x={x - 2} y={y + i * 6} width={18 + (i % 2) * 6} height="4" fill="#2C4E39" />
          ))}
        </g>
      ))}
    </svg>
  );
}

function MoonArt() {
  return (
    <svg viewBox="0 0 300 200" role="img" aria-label="A full moon over checkered rooftops">
      <defs>
        <pattern id="check" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#14110F" />
          <rect width="10" height="10" fill="#3E6B4F" />
          <rect x="10" y="10" width="10" height="10" fill="#3E6B4F" />
        </pattern>
      </defs>
      <rect width="300" height="200" fill="#1E1719" />
      <circle cx="200" cy="70" r="40" fill="#FBF5EC" />
      <circle cx="214" cy="62" r="40" fill="#1E1719" opacity="0.15" />
      <path d="M0 150 L60 120 L120 150 L180 125 L240 150 L300 130 V200 H0 Z" fill="url(#check)" />
    </svg>
  );
}

const items = [
  { Art: SakuraArt, title: "Sakura at dusk", caption: "Soft petals, deep sky." },
  { Art: BambooArt, title: "Bamboo grove", caption: "Quiet paths through the forest." },
  { Art: MoonArt, title: "Night watch", caption: "A full moon over the rooftops." },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section section--dark">
      <div className="container">
        <div className="checker-divider" aria-hidden="true" />
        <FadeUp className="section__head">
          <p className="eyebrow">Gallery</p>
          <h2 className="on-dark">Moments</h2>
        </FadeUp>
        <div className="gallery">
          {items.map(({ Art, title, caption }, i) => (
            <FadeUp as="figure" key={title} delay={i * 100} className="gallery__item">
              <div className="gallery__art">
                <Art />
              </div>
              <figcaption>
                <h3>{title}</h3>
                <p>{caption}</p>
              </figcaption>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
