"use client";

import SignOutButton from "./SignOutButton";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/account" },
  { name: "Reservations", href: "/account/reservations" },
  { name: "Guest profile", href: "/account/profile" },
];

function SideNavigation() {
  const pathName = usePathname();

  return (
    <aside className="lg:sticky lg:top-[104px] self-start">
      <nav aria-label="Guest area">
        <ul className="ruled">
          {navLinks.map((link) => {
            const active = pathName === link.href;
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between h-12 no-underline transition-colors duration-short ease-out ${
                    active ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  <span>{link.name}</span>
                  {active && (
                    <span aria-hidden="true" className="h-px w-lg bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
          <li>
            <SignOutButton />
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default SideNavigation;
