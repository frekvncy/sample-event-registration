// Fixed values so server and client render the same markup.
const petals = [
  { left: 8, size: 14, duration: 22, delay: 0 },
  { left: 22, size: 10, duration: 26, delay: 4 },
  { left: 38, size: 16, duration: 24, delay: 8 },
  { left: 55, size: 12, duration: 28, delay: 2 },
  { left: 68, size: 15, duration: 23, delay: 10 },
  { left: 81, size: 11, duration: 27, delay: 6 },
  { left: 92, size: 13, duration: 25, delay: 12 },
];

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `-${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
