import { useMemo } from 'react';

// Floating golden sparks (pure CSS animation, randomised once).
export default function Embers({ count = 28 }) {
  const embers = useMemo(
    () => Array.from({ length: count }, () => ({
      left: `${Math.random() * 100}%`,
      size: `${2 + Math.random() * 4}px`,
      duration: `${8 + Math.random() * 10}s`,
      delay: `${-Math.random() * 18}s`,
      drift: `${(Math.random() - 0.5) * 120}px`,
      opacity: 0.35 + Math.random() * 0.6,
    })),
    [count]
  );
  return (
    <div className="embers" aria-hidden="true">
      {embers.map((e, i) => (
        <span
          key={i}
          style={{
            left: e.left, width: e.size, height: e.size, animationDuration: e.duration,
            animationDelay: e.delay, '--drift': e.drift, '--o': e.opacity,
          }}
        />
      ))}
    </div>
  );
}
