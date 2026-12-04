import type { ReactElement } from "react";
import { useState } from "react";
import { Check, ChevronDown, Minus, Plus, X } from "lucide-react";

export type PassengerState = {
  adults: number;
  children: number;
  infants: number;
  flexible: boolean;
  promoCode: string;
};

type RowProps = {
  label: string;
  subtitle?: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
};

function CounterRow({ label, subtitle, value, min, max, onChange }: RowProps): ReactElement {
  const canDec = value > min;
  const canInc = value < max;
  return (
    <div className="flex items-center justify-between border-b border-border py-4">
      <div>
        <p className="text-sm font-bold text-flight-ink">{label}</p>
        {subtitle !== undefined && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={!canDec}
          onClick={() => { onChange(value - 1); }}
          className="flex size-8 items-center justify-center rounded-full border-2 border-flight-ink text-flight-ink disabled:border-muted-foreground/25 disabled:text-muted-foreground/25"
        >
          <Minus className="size-4" strokeWidth={2.5} />
        </button>
        <span className="w-4 text-center text-base font-bold text-flight-ink">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={!canInc}
          onClick={() => { onChange(value + 1); }}
          className="flex size-8 items-center justify-center rounded-full border-2 border-flight-ink text-flight-ink disabled:border-muted-foreground/25 disabled:text-muted-foreground/25"
        >
          <Plus className="size-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

export function FlightPassengerPicker({
  value,
  onChange,
}: {
  value: PassengerState;
  onChange: (next: PassengerState) => void;
}): ReactElement {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<PassengerState>(value);
  const [otherOpen, setOtherOpen] = useState(true);

  const total = value.adults + value.children + value.infants;

  function openModal() {
    setDraft(value);
    setOpen(true);
  }

  function accept() {
    onChange(draft);
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="block h-16 w-full border border-input bg-background px-2.5 py-1.5 text-left"
      >
        <span className="block text-xs text-flight-label">
          {value.adults} Adult, {value.infants} Infant, {value.children} Children
        </span>
        <span className="mt-2 flex items-center justify-between">
          <span className="text-base text-flight-ink">
            {total} {total === 1 ? "passenger" : "passengers"}
          </span>
          <ChevronDown className="size-5 text-flight-ink" strokeWidth={3} />
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Passengers"
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-background px-6 py-10"
        >
          <div className="w-full max-w-md">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-xl font-bold text-flight-ink">Passengers</h2>
              <button
                type="button"
                aria-label="Close passengers"
                onClick={() => { setOpen(false); }}
                className="p-1 text-flight-ink"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-2">
              <CounterRow
                label="Adult(s)"
                value={draft.adults}
                min={1}
                max={9}
                onChange={(adults) => {
                  setDraft((cur) => ({ ...cur, adults, infants: Math.min(cur.infants, adults) }));
                }}
              />
              <CounterRow
                label="Child(ren)"
                subtitle="from 2 to 12 year(s) old"
                value={draft.children}
                min={0}
                max={9}
                onChange={(children) => { setDraft((cur) => ({ ...cur, children })); }}
              />
              <CounterRow
                label="Infant(s)"
                subtitle="until 2 year(s) old"
                value={draft.infants}
                min={0}
                max={draft.adults}
                onChange={(infants) => { setDraft((cur) => ({ ...cur, infants })); }}
              />
            </div>

            <button
              type="button"
              onClick={() => { setDraft((cur) => ({ ...cur, flexible: !cur.flexible })); }}
              className="mt-6 flex items-center gap-3 text-sm text-flight-ink"
            >
              <span
                className={`flex size-5 items-center justify-center rounded-full border-2 ${
                  draft.flexible ? "border-brand-lime text-brand-lime" : "border-muted-foreground/40 text-transparent"
                }`}
              >
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span>My travel dates are flexible</span>
            </button>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => { setOtherOpen((cur) => !cur); }}
                className="flex w-full items-center justify-between border-b border-border pb-2 text-sm font-bold text-flight-ink"
              >
                <span>Other</span>
                <ChevronDown className={`size-5 transition-transform ${otherOpen ? "" : "-rotate-90"}`} />
              </button>
              {otherOpen && (
                <label className="mt-4 block text-sm text-flight-ink">
                  <span>Promotional Code</span>
                  <input
                    type="text"
                    value={draft.promoCode}
                    onChange={(e) => { setDraft((cur) => ({ ...cur, promoCode: e.target.value })); }}
                    className="mt-2 w-full border-b border-border bg-transparent pb-2 text-sm outline-hidden focus:border-foreground"
                  />
                </label>
              )}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={accept}
                className="w-56 rounded-full bg-brand-lime py-2.5 text-base font-bold text-white"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}