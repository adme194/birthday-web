const HEARTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3) % 96}%`,
  size: 14 + (i % 4) * 8,
  duration: 10 + (i % 5) * 3,
  delay: (i % 6) * 1.4,
}));

export default function FloatingHearts() {
  return (
    <div className="floating-bg" aria-hidden="true">
      {HEARTS.map((heart) => (
        <span
          key={heart.id}
          className="bg-heart"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}