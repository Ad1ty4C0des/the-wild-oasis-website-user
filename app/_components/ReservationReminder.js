"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { format } from "date-fns";
import { useReservation } from "./ReservationContext";

function ReservationReminder() {
  const { range, resetRange } = useReservation();

  if (!range.from || !range.to) return null;

  return (
    <div className="fixed bottom-lg left-1/2 -translate-x-1/2 z-toast w-[min(92vw,480px)]">
    <div
      role="status"
      className="stock rise pl-lg pr-sm py-md flex gap-md items-center"
    >
      <p className="text-sm text-ink-2 flex-1">
        Don&apos;t forget to reserve your dates from{" "}
        <span className="text-ink num">
          {format(new Date(range.from), "MMM dd yyyy")}
        </span>{" "}
        to{" "}
        <span className="text-ink num">
          {format(new Date(range.to), "MMM dd yyyy")}
        </span>
      </p>
      <button
        type="button"
        aria-label="Clear the selected dates"
        className="h-10 w-10 grid place-items-center rounded-control text-ink-2 hover:text-ink hover:bg-paper-2 transition-colors duration-short"
        onClick={resetRange}
      >
        <XMarkIcon className="h-[18px] w-[18px]" />
      </button>
    </div>
    </div>
  );
}

export default ReservationReminder;
