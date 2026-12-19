interface WantedStarsProps {
  filledCount?: number;
  totalStars?: number;
  countdownText?: string;
  label?: string;
}

export function WantedStars({
  filledCount = 3,
  totalStars = 5,
  countdownText = "DD:HH:MM:SS",
  label = "Wanted Level Countdown",
}: WantedStarsProps) {
  return (
    <div
      className="inline-flex flex-col items-start gap-2 rounded-sm border border-white/15 bg-[rgba(10,6,20,0.75)] px-4 py-3"
      aria-label={`${label}: ${filledCount} of ${totalStars} stars`}
    >
      <div className="flex items-center gap-2" aria-hidden="true">
        {Array.from({ length: totalStars }).map((_, index) => {
          const isFilled = index < filledCount;
          return (
            <svg
              key={index}
              viewBox="0 0 24 24"
              className={`h-5 w-5 ${
                isFilled
                  ? "fill-[var(--sunset-orange)] drop-shadow-[0_0_6px_rgba(255,138,61,0.8)]"
                  : "fill-white/15"
              }`}
            >
              <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45l-5.87 3.09 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
            </svg>
          );
        })}
      </div>
      <p className="font-display text-xs tracking-widest text-[var(--text)]">
        <span className="text-[var(--muted)]">T-MINUS: </span>
        <span className="tabular-nums text-[var(--cyan)]">{countdownText}</span>
      </p>
    </div>
  );
}
