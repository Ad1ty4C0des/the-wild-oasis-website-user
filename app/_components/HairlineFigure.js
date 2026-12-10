"use client";

import { useEffect, useRef } from "react";

// Hosts the Hairline "Vacancy" figure (hairline/vacancy.js) on the
// @lucasmarkes/hairline kernel, both served unchanged from /public/hairline.
// The figure registers itself through window.hairline(figure); this host
// mounts it into its own stage, painted in the Atelier tokens.

const KERNEL = "/hairline/kernel.js";
const FIGURE = "/hairline/vacancy.js";

function loadScript(src) {
  const found = document.querySelector(`script[data-hl="${src}"]`);
  if (found) return found.__ready;
  const el = document.createElement("script");
  el.src = src;
  el.async = false;
  el.dataset.hl = src;
  el.__ready = new Promise((resolve, reject) => {
    el.onload = resolve;
    el.onerror = reject;
  });
  document.head.appendChild(el);
  return el.__ready;
}

function getFigure() {
  if (window.__hlVacancy) return Promise.resolve(window.__hlVacancy);
  return new Promise((resolve, reject) => {
    window.hairline = (figure) => {
      window.__hlVacancy = figure;
      resolve(figure);
    };
    loadScript(KERNEL)
      .then(() => loadScript(FIGURE))
      .catch(reject);
  });
}

export default function HairlineFigure({ label }) {
  const stageRef = useRef(null);
  const readRef = useRef(null);

  useEffect(() => {
    let handle = null;
    let cancelled = false;
    let io = null, playing = null, timer = 0;
    const stage = stageRef.current;

    getFigure()
      .then((figure) => {
        if (cancelled || !stage || !window.HL) return;
        window.HL.inject(document);
        stage.setAttribute("data-hairline", figure.name);
        const svg = window.HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
        const read = {
          set textContent(v) {
            if (readRef.current) readRef.current.textContent = v == null ? "" : String(v);
          },
          get textContent() {
            return readRef.current?.textContent ?? "";
          },
        };
        handle = figure.mount({ stage, svg, read }, figure.range[1]);

        // Play the figure's tour once when it scrolls into view, then rest.
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches && window.HL.tour) {
          io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting || cancelled) return;
            io.disconnect();
            playing = window.HL.tour(stage, figure.tour || window.HL.LAP, () => {});
            timer = setTimeout(() => playing?.stop(), 5200);
          }, { threshold: 0.5 });
          io.observe(stage);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      io?.disconnect();
      clearTimeout(timer);
      playing?.stop();
      if (handle) handle.destroy();
      stage?.replaceChildren();
    };
  }, []);

  return (
    <figure className="m-0 relative">
      <div
        ref={stageRef}
        role="img"
        aria-label={label}
        className="hairline-stage w-full aspect-[5/4]"
      />
      <figcaption
        ref={readRef}
        aria-hidden="true"
        className="absolute top-0 right-0 text-xs text-muted num"
      >
        rest
      </figcaption>
    </figure>
  );
}
