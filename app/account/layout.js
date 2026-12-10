import SideNavigation from "@/app/_components/SideNavigation";

export default function Layout({ children }) {
  return (
    <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl w-full">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-x-2xl gap-y-xl">
        <SideNavigation />
        <div className="min-w-0 max-w-[880px]">{children}</div>
      </div>
    </div>
  );
}
