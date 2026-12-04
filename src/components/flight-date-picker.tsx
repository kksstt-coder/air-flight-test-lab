import type { ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

export function formatDateDmy(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${date.getFullYear()}`;
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date | null, b: Date): boolean {
  if (a === null) {
    return false;
  }
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

type DateRowProps = {
  outbound: Date | null;
  onOutboundChange: (date: Date) => void;
  showReturn?: boolean;
  returnDate?: Date | null;
  onReturnChange?: (date: Date) => void;
  rightSlot?: ReactElement;
};

export function FlightDateRow({
  outbound,
  onOutboundChange,
  showReturn = false,
  returnDate = null,
  onReturnChange,
  rightSlot,
}: DateRowProps): ReactElement {
  const today = startOfDay(new Date());
  const [active, setActive] = useState<"outbound" | "return" | null>(null);
  const [viewMonth, setViewMonth] = useState<Date>(() => outbound ?? today);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (containerRef.current !== null && !event.composedPath().includes(containerRef.current)) {
        setActive(null);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => { document.removeEventListener("mousedown", handlePointerDown); };
  }, []);

  function openPicker(field: "outbound" | "return") {
    const seed = field === "return" ? (returnDate ?? outbound ?? today) : (outbound ?? today);
    setViewMonth(new Date(seed.getFullYear(), seed.getMonth(), 1));
    setActive(field);
  }

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const minDate = active === "return" && outbound !== null ? startOfDay(outbound) : today;
  const selected = active === "return" ? returnDate : outbound;

  const canGoPrev = year > minDate.getFullYear() || (year === minDate.getFullYear() && month > minDate.getMonth());

  const cells: Array<number | null> = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function pickDay(day: number) {
    const picked = new Date(year, month, day);
    if (picked < minDate) {
      return;
    }
    if (active === "return") {
      onReturnChange?.(picked);
    } else {
      onOutboundChange(picked);
    }
    setActive(null);
  }

  return (
    <div ref={containerRef} className="relative">
      <div
        className={`grid h-[61px] grid-cols-2 border bg-background ${active === null ? "border-input" : "border-foreground"}`}
      >
        <button
          type="button"
          onClick={() => { openPicker("outbound"); }}
          className="min-w-0 px-2.5 py-1.5 text-left"
        >
          <span className="block text-xs text-flight-date-label">Outbound</span>
          <span className="mt-1.5 flex items-center justify-between gap-1">
            <span className={`text-base ${outbound === null ? "text-flight-placeholder" : "font-bold text-flight-ink"}`}>
              {outbound === null ? "DD/MM/YYYY" : formatDateDmy(outbound)}
            </span>
            <CalendarDays className="size-4 shrink-0 text-flight-ink" />
          </span>
        </button>

        {showReturn ? (
          <button
            type="button"
            onClick={() => { openPicker("return"); }}
            className="min-w-0 border-l border-input px-2.5 py-1.5 text-left"
          >
            <span className="block text-xs text-flight-date-label">Return</span>
            <span className="mt-1.5 flex items-center justify-between gap-1">
              <span className={`text-base ${returnDate === null ? "text-flight-placeholder" : "font-bold text-flight-ink"}`}>
                {returnDate === null ? "DD/MM/YYYY" : formatDateDmy(returnDate)}
              </span>
              <CalendarDays className="size-4 shrink-0 text-flight-ink" />
            </span>
          </button>
        ) : (
          rightSlot ?? <div />
        )}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-label={active === "return" ? "Select return date" : "Select outbound date"}
          className="absolute left-2 right-2 top-[calc(100%+4px)] z-30 rounded-sm border border-border bg-background px-4 pb-5 pt-4 shadow-xl"
        >
          <span
            aria-hidden="true"
            className={`absolute -top-[6px] size-3 rotate-45 border-l border-t border-border bg-background ${active === "return" ? "right-1/4" : "left-1/4"}`}
          />
          <div className="flex items-center justify-between">
            <button
              type="button"
              aria-label="Previous month"
              disabled={!canGoPrev}
              onClick={() => { setViewMonth(new Date(year, month - 1, 1)); }}
              className="p-1 text-flight-ink disabled:opacity-30"
            >
              <ChevronLeft className="size-5" />
            </button>
            <span className="text-lg font-bold text-flight-ink">
              {MONTHS[month]} {year}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => { setViewMonth(new Date(year, month + 1, 1)); }}
              className="p-1 text-flight-ink"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 text-center text-xs font-medium text-muted-foreground">
            {WEEKDAYS.map((d, i) => (
              <span key={`${d}-${i}`} className="py-1">{d}</span>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-sm">
            {cells.map((day, idx) => {
              if (day === null) {
                return <span key={`empty-${idx}`} />;
              }
              const cellDate = new Date(year, month, day);
              const disabled = cellDate < minDate;
              const isSelected = isSameDay(selected, cellDate);
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => { pickDay(day); }}
                  className={`mx-auto flex size-9 items-center justify-center rounded-full transition-colors ${
                    isSelected
                      ? "bg-brand-lime font-bold text-white"
                      : disabled
                        ? "text-muted-foreground/40"
                        : "font-medium text-flight-ink hover:bg-muted"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}