"use client";

import { useEffect, useRef, useState } from "react";

// Tweens a number to its new value (500ms, ease-out); instant under reduced motion.
export default function CountUp({ value, prefix = "" }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const start = from.current;
    if (start === value || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = value;
      setShown(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now(), dur = 500;
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const v = Math.round(start + (value - start) * ease(k));
      from.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="num">
      {prefix}
      {shown}
    </span>
  );
}
