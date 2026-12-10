import Link from "next/link";
import { auth } from "../_lib/auth";
import ThemeToggle from "./ThemeToggle";

export default async function Navigation() {
  const session = await auth();

  return (
    <nav aria-label="Main">
      <ul className="flex items-center gap-sm md:gap-lg text-sm md:text-md">
        <li>
          <Link href="/cabins" className="nav-link">
            Cabins
          </Link>
        </li>
        <li>
          <Link href="/about" className="nav-link">
            About
          </Link>
        </li>
        <li>
          {session?.user?.image ? (
            <Link href="/account" className="nav-link flex items-center gap-xs">
              <img
                className="h-7 w-7 rounded-full"
                src={session.user.image}
                alt={session.user.name}
                referrerPolicy="no-referrer"
              />
              <span className="hidden sm:inline">Guest area</span>
            </Link>
          ) : (
            <Link href="/account" className="nav-link">
              Guest area
            </Link>
          )}
        </li>
        <li>
          <ThemeToggle />
        </li>
        <li className="hidden sm:block">
          <Link href="/cabins" className="btn btn-small">
            Book now
          </Link>
        </li>
      </ul>
    </nav>
  );
}
