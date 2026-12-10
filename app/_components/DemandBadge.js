function DemandBadge({ demandLevel = "low" }) {
  const config = {
    low: { label: "Low season", tip: "Best rates available" },
    moderate: { label: "Moderate demand", tip: "Good availability" },
    high: { label: "High demand", tip: "Booking up quickly" },
    peak: { label: "Peak season", tip: "Limited dates left" },
  };

  const level = config[demandLevel] ? demandLevel : "low";
  const { label, tip } = config[level];

  return (
    <p className="text-sm text-right">
      <span className="flex items-center justify-end gap-xs text-ink">
        <span aria-hidden="true" className={`inline-block h-[10px] w-[10px] rounded-[1px] swatch-${level}`} />
        {label}
      </span>
      <span className="block text-muted">{tip}</span>
    </p>
  );
}

export default DemandBadge;
