"use client";

import { useEffect, useRef } from "react";

// Marks the header once the page scrolls, so CSS can slim it: the bar's
// paper and hairline fade in and the logo eases smaller (transform only).
export default function HeaderShell({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.toggleAttribute("data-scrolled", window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header ref={ref} className="site-header sticky top-0 z-sticky">
      {children}
    </header>
  );
}
