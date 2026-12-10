import Link from "next/link";
import HairlineFigure from "@/app/_components/HairlineFigure";

function NotFound() {
  return (
    <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl grid grid-cols-1 md:grid-cols-12 gap-cols items-center">
      <div className="md:col-span-6">
        <h1 className="text-display-s">This page could not be found</h1>
        <p className="lead mt-lg">
          The trail you&apos;re looking for doesn&apos;t exist. Perhaps it
          leads back to the oasis.
        </p>
        <Link href="/" className="btn mt-xl">
          Return home
        </Link>
      </div>
      <div className="md:col-span-5 md:col-start-8">
        <HairlineFigure label="A timber cabin among pines, drawn in line" />
      </div>
    </div>
  );
}

export default NotFound;
