import { useEffect, useState } from 'react';

const PETALS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7) % 98}%`,
  size: 12 + (i % 4) * 5,
  duration: 9 + (i % 6) * 2.4,
  delay: (i % 7) * 1.1,
  drift: i % 2 === 0 ? 'drift-right' : 'drift-left',
}));

const SIDE_CHARMS = ['🌸', '✨', '🎀', '💖', '🌸', '✨'];

export default function SideDecorations() {
  const [sparkles, setSparkles] = useState([]);

  // Efek percikan hati kecil saat layar diklik / ditap
  useEffect(() => {
    const handlePointerDown = (e) => {
      const id = Date.now() + Math.random();
      const newSparkle = {
        id,
        x: e.clientX,
        y: e.clientY,
        symbol: ['✨', '💖', '🌸'][Math.floor(Math.random() * 3)],
      };
      setSparkles((prev) => [...prev.slice(-8), newSparkle]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== id));
      }, 700);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <>
      {/* Kelopak sakura melayang (tampil halus di HP & desktop) */}
      <div className="floating-bg" aria-hidden="true">
        {PETALS.map((petal) => (
          <span
            key={petal.id}
            className={`sakura-petal ${petal.drift}`}
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 0.72}px`,
              animationDuration: `${petal.duration}s`,
              animationDelay: `${petal.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Cahaya sudut lembut (kiri & kanan atas) */}
      <div className="ambient-glow glow-left" aria-hidden="true" />
      <div className="ambient-glow glow-right" aria-hidden="true" />

      {/* Untaian dekorasi sisi kiri & kanan */}
      <aside className="side-garland side-left" aria-hidden="true">
        <div className="garland-line" />
        {SIDE_CHARMS.map((icon, i) => (
          <span
            key={`l-${i}`}
            className="garland-charm"
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            {icon}
          </span>
        ))}
      </aside>

      <aside className="side-garland side-right" aria-hidden="true">
        <div className="garland-line" />
        {[...SIDE_CHARMS].reverse().map((icon, i) => (
          <span
            key={`r-${i}`}
            className="garland-charm"
            style={{ animationDelay: `${i * 0.5 + 0.3}s` }}
          >
            {icon}
          </span>
        ))}
      </aside>

      {/* Percikan tiap tap/klik */}
      <div className="tap-sparkle-layer" aria-hidden="true">
        {sparkles.map((sp) => (
          <span
            key={sp.id}
            className="tap-sparkle"
            style={{ left: `${sp.x}px`, top: `${sp.y}px` }}
          >
            {sp.symbol}
          </span>
        ))}
      </div>
    </>
  );
}