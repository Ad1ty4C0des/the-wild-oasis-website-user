import SubmitButton from "@/app/_components/SubmitButton";
import { updateBooking } from "@/app/_lib/actions";
import { getBooking, getCabin } from "@/app/_lib/data-service";

export default async function Page({ params }) {
  const { bookingId } = params;
  const { numGuests, observations, cabinId } = await getBooking(bookingId);
  const { maxCapacity } = await getCabin(cabinId);

  return (
    <div>
      <h1 className="text-display-s">
        Edit reservation <span className="num">#{bookingId}</span>
      </h1>
      <p className="lead mt-md mb-xl">
        Update details for your upcoming stay.
      </p>

      <form
        action={updateBooking}
        className="stock p-lg md:p-xl flex gap-lg flex-col"
      >
        <input type="hidden" value={bookingId} name="bookingId" />
        <div>
          <label htmlFor="numGuests" className="field-label">
            How many guests?
          </label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="field"
            required
          >
            <option value="" key="">
              Select number of guests…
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
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            id="observations"
            defaultValue={observations}
            className="field"
          />
        </div>

        <div className="flex justify-end pt-xs">
          <div className="w-full sm:w-auto sm:min-w-[240px]">
            <SubmitButton pendingLabel={"Updating…"}>
              Update reservation
            </SubmitButton>
          </div>
        </div>
      </form>
    </div>
  );
}
