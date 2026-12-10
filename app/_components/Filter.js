"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const FILTERS = [
  ["all", "All cabins"],
  ["small", "1–3 guests"],
  ["medium", "4–7 guests"],
  ["large", "8–10 guests"],
];

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const groupRef = useRef(null);
  const [marker, setMarker] = useState(null);

  const activeFilter = searchParams.get("capacity") ?? "all";

  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", filter);
    router.replace(`${pathName}?${params.toString()}`, { scroll: false });
  }

  // The marker slides (transform) to the active button; its width is set, not animated.
  useLayoutEffect(() => {
    const measure = () => {
      const btn = groupRef.current?.querySelector('[aria-pressed="true"]');
      if (btn) setMarker({ x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeFilter]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label="Filter cabins by guests"
      className="relative inline-flex flex-wrap items-center gap-2xs p-2xs rounded-control bg-paper-2"
    >
      {marker && (
        <span
          aria-hidden="true"
          className="filter-marker absolute left-0 top-0 rounded-control bg-card"
          style={{ width: marker.w, height: marker.h, transform: `translate(${marker.x}px, ${marker.y}px)` }}
        />
      )}
      {FILTERS.map(([filter, label]) => (
        <FilterButton key={filter} filter={filter} handleFilter={handleFilter} activeFilter={activeFilter}>
          {label}
        </FilterButton>
      ))}
    </div>
  );
}

function FilterButton({ filter, handleFilter, activeFilter, children }) {
  const active = filter === activeFilter;
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`relative min-h-[40px] px-md rounded-control text-sm transition-colors duration-short ease-out ${
        active ? "text-ink" : "text-ink-2 hover:text-ink"
      }`}
      onClick={() => handleFilter(filter)}
    >
      {children}
    </button>
  );
}

export default Filter;
