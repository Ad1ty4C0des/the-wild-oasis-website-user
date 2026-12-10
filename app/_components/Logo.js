import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-sm text-ink no-underline rounded-control"
    >
      <Image
        src={logo}
        quality={100}
        height="40"
        width="40"
        alt="The Wild Oasis logo"
        className="logo-mark"
      />
      <span className="hidden sm:block font-display text-xl font-normal tracking-normal">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
