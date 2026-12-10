"use client";

import { differenceInDays } from "date-fns";
import { useReservation } from "./ReservationContext";
import { createBooking } from "../_lib/actions";
import SubmitButton from "./SubmitButton";

function ReservationForm({ cabin, user }) {
  const { range, resetRange } = useReservation();

  const { maxCapacity, regularPrice, discount, id } = cabin;

  const startDate = range.from;
  const endDate = range.to;

  const numNights = differenceInDays(endDate, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  const createBookingWithData = createBooking.bind(null, bookingData);

  return (
    <div className="flex flex-col">
      <form
        action={async (formData) => {
          await createBookingWithData(formData);
          resetRange();
        }}
        className="px-lg pb-lg pt-xs flex gap-lg flex-col"
      >
        <div>
          <label htmlFor="numGuests" className="field-label">
            Guests
          </label>
          <select name="numGuests" id="numGuests" className="field" required>
            <option value="" key="">
              Select guests…
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="observations" className="field-label">
            Special requests
          </label>
          <textarea
            name="observations"
            id="observations"
            className="field"
            placeholder="Any pets, allergies, etc.?"
          />
        </div>

        {!(startDate && endDate) ? (
          <p className="text-sm text-muted text-center py-xs">
            Select dates to reserve
          </p>
        ) : (
          <SubmitButton pendingLabel={"Reserving…"}>Reserve</SubmitButton>
        )}
      </form>

      <div className="px-lg py-sm flex justify-between items-center gap-md border-t border-card-edge text-sm">
        <p className="text-muted">Logged in as</p>
        <div className="flex gap-xs items-center">
          <img
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-full"
            src={user.image}
            alt={user.name}
          />
          <p className="text-ink">{user.name}</p>
        </div>
      </div>
    </div>
  );
}

export default ReservationForm;
