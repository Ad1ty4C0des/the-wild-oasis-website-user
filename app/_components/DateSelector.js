"use client";

import { useMemo } from "react";
import {
  differenceInDays,
  isPast,
  isSameDay,
  isWithinInterval,
} from "date-fns";

import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { useReservation } from "./ReservationContext";
import CountUp from "./CountUp";

function isAlreadyBooked(range, datesArr) {
  return (
    range?.from &&
    range?.to &&
    datesArr.some((date) =>
      isWithinInterval(date, { start: range.from, end: range.to })
    )
  );
}

function DateSelector({ cabin, bookedDates, settings, dailyDemand = null }) {
  const { range, setRange, resetRange } = useReservation();

  // In react-day-picker v9, onSelect can pass undefined when deselecting
  function handleSelect(selectedRange) {
    setRange(selectedRange ?? { from: undefined, to: undefined });
  }

  const displayRange = isAlreadyBooked(range, bookedDates)
    ? {}
    : range ?? {};

  const { regularPrice, discount } = cabin;
  const numNights =
    displayRange?.from && displayRange?.to
      ? differenceInDays(displayRange.to, displayRange.from)
      : 0;
  const cabinPrice = numNights * (regularPrice - discount);

  // SETTINGS
  const { minBookingLength, maxBookingLength } = settings;

  // Build heatmap modifiers from dailyDemand
  const { demandModifiers, demandModifiersClassNames } = useMemo(() => {
    if (!dailyDemand || Object.keys(dailyDemand).length === 0) {
      return { demandModifiers: {}, demandModifiersClassNames: {} };
    }

    const groups = {
      low: [],
      moderate: [],
      high: [],
      peak: [],
    };

    for (const [dateStr, level] of Object.entries(dailyDemand)) {
      if (groups[level]) {
        // Construct date using UTC or local parts to avoid timezone shift
        const [year, month, day] = dateStr.split("-").map(Number);
        groups[level].push(new Date(year, month - 1, day));
      }
    }

    const modifiers = {};
    const modifiersClassNames = {};

    if (groups.low.length) {
      modifiers.demandLow = groups.low;
      modifiersClassNames.demandLow = "demand-low";
    }
    if (groups.moderate.length) {
      modifiers.demandModerate = groups.moderate;
      modifiersClassNames.demandModerate = "demand-moderate";
    }
    if (groups.high.length) {
      modifiers.demandHigh = groups.high;
      modifiersClassNames.demandHigh = "demand-high";
    }
    if (groups.peak.length) {
      modifiers.demandPeak = groups.peak;
      modifiersClassNames.demandPeak = "demand-peak";
    }

    return {
      demandModifiers: modifiers,
      demandModifiersClassNames: modifiersClassNames,
    };
  }, [dailyDemand]);

  const legend = [
    ["low", "Low"],
    ["moderate", "Moderate"],
    ["high", "High"],
    ["peak", "Peak"],
  ];

  return (
    <div className="flex flex-col">
      <DayPicker
        className="pt-xs pb-sm px-md place-self-center"
        mode="range"
        onSelect={handleSelect}
        selected={displayRange}
        min={minBookingLength + 1}
        max={maxBookingLength}
        startMonth={new Date(2025, 7)}
        endMonth={new Date(2030, 11)}
        captionLayout="dropdown"
        navLayout="around"
        numberOfMonths={1}
        animate
        disabled={(curDate) =>
          isPast(curDate) ||
          bookedDates.some((date) => isSameDay(date, curDate))
        }
        modifiers={demandModifiers}
        modifiersClassNames={demandModifiersClassNames}
      />

      {/* Demand legend: what the shading on each day means */}
      {dailyDemand && (
        <div className="mx-lg pb-md flex items-center justify-center gap-md flex-wrap text-xs text-muted">
          <span>Demand</span>
          {legend.map(([level, label]) => (
            <span key={level} className="flex items-center gap-2xs">
              <span aria-hidden="true" className={`inline-block h-[10px] w-[10px] rounded-[1px] swatch-${level}`} />
              {label}
            </span>
          ))}
        </div>
      )}

      {/* Price breakdown */}
      {numNights > 0 && (
        <dl className="mx-lg mb-md ruled num rise">
          <div className="flex justify-between py-xs text-ink-2">
            <dt>
              ${regularPrice - discount} × {numNights} nights
            </dt>
            <dd className="m-0"><CountUp value={cabinPrice} prefix="$" /></dd>
          </div>
          <div className="flex justify-between py-xs text-ink">
            <dt>Total</dt>
            <dd className="m-0 font-display text-xl"><CountUp value={cabinPrice} prefix="$" /></dd>
          </div>
        </dl>
      )}

      {range?.from || range?.to ? (
        <div className="px-lg pb-sm">
          <button type="button" className="link text-sm" onClick={resetRange}>
            Clear dates
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default DateSelector;
