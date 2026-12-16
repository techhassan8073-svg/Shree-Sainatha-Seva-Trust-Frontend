import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

// Counts up from 0 to `value` the first time it scrolls into view.
export default function Counter({ value = 0, format = (n) => Math.round(n).toLocaleString('en-IN'), duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, Number(value) || 0, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return <span ref={ref}>{format(display)}</span>;
}
