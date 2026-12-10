import { Suspense } from "react";
import CabinList from "@/app/_components/CabinList";
import Spinner from "@/app/_components/Spinner";
import Filter from "@/app/_components/Filter";
import ReservationReminder from "../_components/ReservationReminder";

export const revalidate = 3600;

export const metadata = {
  title: "Cabins",
};

export default function Page({ searchParams }) {
  const filter = searchParams?.capacity ?? "all";

  return (
    <div className="max-w-container mx-auto px-gutter pt-2xl md:pt-3xl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-cols items-end pb-lg stagger">
        <h1 className="md:col-span-6">Our cabins</h1>
        <p className="md:col-span-5 md:col-start-8">
          Discover your perfect sanctuary. Each of our cabins is uniquely
          designed to blend luxurious comfort with the raw beauty of the
          surrounding wilderness.
        </p>
      </div>

      <div className="py-lg">
        <Filter />
      </div>

      <Suspense fallback={<Spinner />} key={filter}>
        <CabinList filter={filter} />
        <ReservationReminder />
      </Suspense>
    </div>
  );
}
