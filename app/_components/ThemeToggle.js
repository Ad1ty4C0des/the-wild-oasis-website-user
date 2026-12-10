"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

// Follows the system setting until the visitor picks; the pick is remembered.
function currentTheme() {
  const set = document.documentElement.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(currentTheme());
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setTheme(currentTheme());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
    window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  }

  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="h-10 w-10 grid place-items-center rounded-control text-ink-2 hover:text-ink hover:bg-paper-2 transition-colors duration-short ease-out"
    >
      {/* Before mount the icon is unknown; keep the box so nothing shifts. */}
      {theme === null ? (
        <span className="h-[18px] w-[18px]" />
      ) : dark ? (
        <SunIcon className="h-[18px] w-[18px] icon-turn" />
      ) : (
        <MoonIcon className="h-[18px] w-[18px] icon-turn" />
      )}
    </button>
  );
}
