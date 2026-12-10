import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
import DeleteReservation from "@/app/_components/DeleteReservation";
import Image from "next/image";
import Link from "next/link";

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  }).replace("about ", "");

function ReservationCard({ booking, onDelete }) {
  const {
    id,
    guestId,
    startDate,
    endDate,
    numNights,
    totalPrice,
    numGuests,
    status,
    created_at,
    cabins: { name, image },
  } = booking;

  const past = isPast(new Date(startDate));

  return (
    <li className="grid grid-cols-[96px_minmax(0,1fr)] sm:grid-cols-[136px_minmax(0,1fr)_auto] gap-x-lg gap-y-sm py-lg">
      <div className="photo-tile aspect-[4/3] self-start">
        <Image src={image} fill sizes="136px" alt={`Cabin ${name}`} className="photo object-cover" />
      </div>

      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-md flex-wrap">
          <h3>
            {numNights} nights in Cabin {name}
          </h3>
          <span className={`text-sm ${past ? "text-muted" : "text-accent"}`}>
            {past ? "Past" : "Upcoming"}
          </span>
        </div>

        <p className="mt-2xs text-ink-2">
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}
          ) &ndash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>

        <dl className="mt-sm flex flex-wrap gap-x-xl gap-y-2xs text-sm num">
          <div className="flex gap-xs">
            <dt className="text-muted">Total</dt>
            <dd className="m-0 text-ink">${totalPrice}</dd>
          </div>
          <div className="flex gap-xs">
            <dt className="text-muted">Guests</dt>
            <dd className="m-0 text-ink">{numGuests}</dd>
          </div>
          <div className="flex gap-xs">
            <dt className="text-muted">Booked</dt>
            <dd className="m-0 text-ink-2">
              {format(new Date(created_at), "EEE, MMM dd yyyy, p")}
            </dd>
          </div>
        </dl>
      </div>

      <div className="col-start-2 sm:col-start-3 sm:row-start-1 flex sm:flex-col items-start gap-x-lg gap-y-xs text-sm">
        {!isPast(startDate) ? (
          <>
            <Link href={`/account/reservations/edit/${id}`} className="link">
              Edit
            </Link>
            <DeleteReservation bookingId={id} onDelete={onDelete} />
          </>
        ) : null}
      </div>
    </li>
  );
}

export default ReservationCard;
