// Fixed values so server and client render the same markup.
const petals = [
  { left: 8, size: 14, duration: 14, delay: 0 },
  { left: 22, size: 10, duration: 18, delay: 4 },
  { left: 38, size: 16, duration: 16, delay: 8 },
  { left: 55, size: 12, duration: 20, delay: 2 },
  { left: 68, size: 15, duration: 15, delay: 10 },
  { left: 81, size: 11, duration: 19, delay: 6 },
  { left: 92, size: 13, duration: 17, delay: 12 },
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
