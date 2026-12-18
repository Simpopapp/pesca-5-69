import { useEffect, useState } from "react";

import { HOURS_PLATE_ORDER, formatHours, todayHours, type HourEntry } from "@/content/hours";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Placa de horários. O dia de hoje só é lido depois da hidratação,
 * para não divergir entre servidor e navegador.
 */
export function HoursPlate({ className }: { className?: string | undefined }) {
  const [today, setToday] = useState<HourEntry | null>(null);

  useEffect(() => {
    setToday(todayHours());
  }, []);

  return (
    <div
      className={cn(
        "border border-line bg-paper p-6 shadow-sm sm:p-8",
        className,
      )}
    >
      <p className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        Horário de funcionamento
      </p>

      <dl className="mt-5 space-y-2">
        {HOURS_PLATE_ORDER.map((entry) => {
          const isToday = today?.day === entry.day;
          return (
            <div
              key={entry.day}
              className={cn(
                "flex items-baseline justify-between gap-4 border-b border-dashed border-line pb-2 font-sans text-sm last:border-b-0",
                isToday && "text-foreground",
                !isToday && "text-muted-foreground",
              )}
            >
              <dt className={cn("font-medium", isToday && "text-clay")}>{entry.day}</dt>
              <dd className={cn("tabular-nums", entry.closed && "text-clay")}>
                {formatHours(entry)}
              </dd>
            </div>
          );
        })}
      </dl>

      <p className="mt-5 font-sans text-xs leading-relaxed text-muted-foreground">
        {SITE.hoursNote}
      </p>
    </div>
  );
}
