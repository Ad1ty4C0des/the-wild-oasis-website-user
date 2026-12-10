import Link from "next/link";
import HairlineFigure from "@/app/_components/HairlineFigure";

export default function Page() {
  return (
    <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl grid grid-cols-1 md:grid-cols-12 gap-cols items-center">
      <div className="md:col-span-6">
        <h1 className="text-display-s">Thank you for your reservation</h1>
        <p className="lead mt-lg">
          Your escape into nature awaits. We&apos;ll prepare everything for
          your arrival.
        </p>
        <Link href="/account/reservations" className="btn mt-xl">
          Manage your reservations
        </Link>
      </div>
      <div className="md:col-span-5 md:col-start-8">
        <HairlineFigure label="A timber cabin among pines, drawn in line" />
      </div>
    </div>
  );
}
