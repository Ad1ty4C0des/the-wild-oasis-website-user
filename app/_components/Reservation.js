import { Suspense } from "react";
import RealtimeReservation from "./RealtimeReservation";
import DemandBadge from "./DemandBadge";
import PricingInsight from "./PricingInsight";
import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";
import { getCabinDemandData } from "../_lib/demand-service";
import { auth } from "../_lib/auth";

// The booking as a letterpress card on cotton stock.
async function Reservation({ cabin }) {
  const [settings, bookedDates, demandData] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(cabin.id),
    getCabinDemandData(cabin.id),
  ]);
  const session = await auth();

  return (
    <div className="stock">
      <div className="px-lg pt-lg pb-md border-b border-card-edge">
        <p className="pressed text-sm text-muted">Reserve Cabin {cabin.name}</p>
        <div className="mt-xs flex items-baseline justify-between flex-wrap gap-sm">
          <p className="pressed num text-ink">
            <span className="font-display font-light text-display-s tracking-[var(--tracking-statement)] leading-none">
              ${cabin.regularPrice - cabin.discount}
            </span>
            {cabin.discount > 0 && (
              <span className="text-muted line-through ml-xs">
                ${cabin.regularPrice}
              </span>
            )}
            <span className="text-muted"> a night</span>
          </p>

          {demandData && (
            <DemandBadge demandLevel={demandData.currentDemandLevel} />
          )}
        </div>

        {demandData && (
          <Suspense
            fallback={<p className="mt-md text-sm text-muted">Reading the season…</p>}
          >
            <PricingInsight cabin={cabin} demandData={demandData} />
          </Suspense>
        )}
      </div>

      <RealtimeReservation
        cabin={cabin}
        settings={settings}
        initialBookedDates={bookedDates}
        user={session?.user ?? null}
        dailyDemand={demandData?.dailyDemand ?? null}
      />
    </div>
  );
}

export default Reservation;
