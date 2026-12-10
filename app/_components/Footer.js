import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-paper-2 mt-section-s">
      <div className="max-w-container mx-auto px-gutter pt-2xl pb-xl">
        <p className="font-display font-light text-ink text-display-s tracking-[var(--tracking-statement)] leading-none">
          The Wild Oasis
        </p>
        <p className="mt-md max-w-[40ch]">
          Modern organic luxury escapes. Disconnect to reconnect.
        </p>

        <div className="mt-2xl pt-md border-t border-rule flex flex-col-reverse md:flex-row md:items-center justify-between gap-md text-sm">
          <p className="text-muted">
            © {new Date().getFullYear()} The Wild Oasis. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-lg gap-y-xs">
            <li>
              <Link href="/about" className="nav-link">
                About
              </Link>
            </li>
            <li>
              <Link href="/cabins" className="nav-link">
                Cabins
              </Link>
            </li>
            <li>
              <Link href="/account" className="nav-link">
                Guest area
              </Link>
            </li>
            <li>
              <a href="#" className="nav-link">
                Privacy policy
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Sustainability
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
