import Navigation from "@/app/_components/Navigation";
import Logo from "@/app/_components/Logo";
import HeaderShell from "@/app/_components/HeaderShell";

function Header() {
  return (
    <HeaderShell>
      <div className="relative max-w-container mx-auto px-gutter h-[72px] flex items-center justify-between gap-lg">
        <Logo />
        <Navigation />
      </div>
    </HeaderShell>
  );
}

export default Header;
