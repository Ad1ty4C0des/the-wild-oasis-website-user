import { auth } from "@/app/_lib/auth";
import ReservationList from "@/app/_components/ResevationList";
import HairlineFigure from "@/app/_components/HairlineFigure";
import { getBookings } from "@/app/_lib/data-service";
import Link from "next/link";

export const metadata = {
  title: "Reservations",
};

export default async function Page() {
  const session = await auth();
  const bookings = await getBookings(session.user.guestId);

  return (
    <div>
      <h1 className="text-display-s">Your reservations</h1>
      <p className="lead mt-md mb-xl">
        Manage your upcoming stays and review past escapes.
      </p>

      {bookings.length === 0 ? (
        <div className="ruled pt-xl grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-cols items-center">
          <div>
            <p className="text-lg text-ink">You have no reservations yet.</p>
            <Link className="link inline-block mt-md" href="/cabins">
              Explore our luxury cabins
            </Link>
          </div>
          <HairlineFigure label="A timber cabin among pines, drawn in line" />
        </div>
      ) : (
        <ReservationList bookings={bookings} />
      )}
    </div>
  );
}
