"use client";

import { useEffect } from "react";

// Fades and lifts [data-reveal] elements as they scroll into view.
// Nothing is hidden until this runs, and nothing already on screen is hidden,
// so the page reads the same with scripting off or reduced motion on.
export default function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    // Hidden states in CSS apply only under this class, so no script means nothing hidden.
    document.documentElement.classList.add("js-motion");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    const arm = (el) => {
      if (el.dataset.revealArmed) return;
      el.dataset.revealArmed = "1";
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) return; // already in view: leave it
      el.classList.add("reveal");
      io.observe(el);
    };
    const scan = (root) => {
      if (root.matches?.("[data-reveal]")) arm(root);
      root.querySelectorAll?.("[data-reveal]").forEach(arm);
    };

    // Fallback for when the observer is throttled (background tabs, restored
    // windows): reveal anything armed that is already on screen.
    const sweep = () => {
      document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
          el.classList.add("is-in");
          io.unobserve(el);
        }
      });
    };
    let lastSweep = 0;
    const onScroll = () => {
      const now = Date.now();
      if (now - lastSweep > 120) { lastSweep = now; sweep(); }
    };
    const onEnd = () => sweep();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onEnd);
    document.addEventListener("visibilitychange", onEnd);

    scan(document.body);
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n.nodeType === 1 && scan(n));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onEnd);
      document.removeEventListener("visibilitychange", onEnd);
    };
  }, []);

  return null;
}
