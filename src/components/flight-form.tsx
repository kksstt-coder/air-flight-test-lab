import type { ReactElement } from "react";
import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlightDateRow } from "@/components/flight-date-picker";
import type { PassengerState } from "@/components/flight-passenger-picker";
import { FlightPassengerPicker } from "@/components/flight-passenger-picker";

type Airport = { city: string; country: string; code: string };

const MYANMAR_AIRPORTS: Array<Airport> = [
  { city: "Sittway", country: "Myanmar", code: "AKY" },
  { city: "Heho", country: "Myanmar", code: "HEH" },
  { city: "Homalin", country: "Myanmar", code: "HOX" },
  { city: "Kawthaung", country: "Myanmar", code: "KAW" },
  { city: "Kyaing Tong", country: "Myanmar", code: "KET" },
  { city: "Khamti", country: "Myanmar", code: "KHM" },
  { city: "Kalay", country: "Myanmar", code: "KMV" },
  { city: "Kyaukpyu", country: "Myanmar", code: "KYP" },
  { city: "Loikaw", country: "Myanmar", code: "LIW" },
  { city: "Lashio", country: "Myanmar", code: "LSH" },
  { city: "Mandalay", country: "Myanmar", code: "MDL" },
  { city: "Myeik", country: "Myanmar", code: "MGZ" },
  { city: "Myitkyina", country: "Myanmar", code: "MYT" },
  { city: "Nay Pyi Taw", country: "Myanmar", code: "NYT" },
  { city: "Nyaung U", country: "Myanmar", code: "NYU" },
  { city: "Putao", country: "Myanmar", code: "PBU" },
  { city: "Yangon", country: "Myanmar", code: "RGN" },
  { city: "Thandwe", country: "Myanmar", code: "SNW" },
  { city: "Tachileik", country: "Myanmar", code: "THL" },
  { city: "Dawei", country: "Myanmar", code: "TVY" },
  { city: "Bhamo", country: "Myanmar", code: "BMO" },
  { city: "Mawlamyine", country: "Myanmar", code: "MNU" },
];

function Airports({ leg }: { leg: number }) {
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [active, setActive] = useState<"Departure" | "Arrival" | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (boxRef.current !== null && !event.composedPath().includes(boxRef.current)) {
        setActive(null);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => { document.removeEventListener("mousedown", handlePointerDown); };
  }, []);

  const query = (active === "Arrival" ? arrival : departure).trim().toLowerCase();
  const filtered = query.length === 0
    ? MYANMAR_AIRPORTS
    : MYANMAR_AIRPORTS.filter((a) =>
        a.city.toLowerCase().includes(query) ||
        a.country.toLowerCase().includes(query) ||
        a.code.toLowerCase().includes(query),
      );

  function selectAirport(airport: Airport) {
    const formatted = `${airport.city} (${airport.code})`;
    if (active === "Departure") {
      setDeparture(formatted);
    } else if (active === "Arrival") {
      setArrival(formatted);
    }
    setActive(null);
  }

  function swapAirports() {
    setDeparture(arrival);
    setArrival(departure);
  }

  return (
    <div ref={boxRef} className="relative">
      <div className="relative grid h-16 grid-cols-2 border border-input bg-background">
        {(["Departure", "Arrival"] as const).map((label) => {
          const isFocused = active === label;
          const value = label === "Departure" ? departure : arrival;
          return (
            <label
              key={label}
              className={`relative min-w-0 px-2.5 py-1.5 ${label === "Arrival" ? "border-l pl-5" : ""} ${isFocused ? "z-10 ring-1 ring-inset ring-foreground" : ""}`}
            >
              <span className={`block text-xs ${isFocused ? "font-bold text-flight-ink" : "text-flight-label"}`}>{label}</span>
              <input
                aria-label={`${label} ${leg}`}
                placeholder="Airport or country"
                value={value}
                onFocus={() => { setActive(label); }}
                onChange={(e) => {
                  if (label === "Departure") {
                    setDeparture(e.target.value);
                  } else {
                    setArrival(e.target.value);
                  }
                  setActive(label);
                }}
                className="mt-1.5 w-full min-w-0 bg-transparent text-base text-flight-ink outline-hidden placeholder:text-flight-placeholder"
              />
              {isFocused && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[6px] left-1/2 z-20 size-2.5 -translate-x-1/2 rotate-45 border-r border-b border-foreground bg-background"
                />
              )}
            </label>
          );
        })}
        <button
          type="button"
          aria-label={`Swap airports ${leg}`}
          onClick={swapAirports}
          className="absolute bottom-1.5 left-1/2 z-20 flex size-7 -translate-x-1/2 items-center justify-center rounded-full bg-brand-lime/70 text-flight-ink hover:bg-brand-lime"
        >
          <ArrowLeftRight className="size-4" />
        </button>
      </div>

      {active !== null && (
        <div
          role="listbox"
          aria-label={`${active} airports`}
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 overflow-hidden rounded-sm border border-foreground/70 bg-background shadow-lg"
        >
          <div className="bg-muted px-3 py-2.5 text-sm font-bold text-flight-ink">All airports</div>
          <ul className="max-h-60 overflow-y-auto divide-y divide-border">
            {filtered.length === 0 ? (
              <li className="px-3 py-3 text-sm text-muted-foreground">No airports found</li>
            ) : (
              filtered.map((airport) => (
                <li key={airport.code}>
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); selectAirport(airport); }}
                    className="flex w-full items-center gap-3 px-3 py-3 text-left text-sm text-flight-ink hover:bg-muted/60"
                  >
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand-lime" />
                    <span>
                      <strong className="font-bold">{airport.city}</strong>{" "}
                      <span className="font-normal">{airport.country}</span>{" "}
                      <strong className="font-bold">{airport.code}</strong>
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export function FlightForm(): ReactElement {
  const [trip, setTrip] = useState("One way");
  const [outboundDate, setOutboundDate] = useState<Date | null>(() => new Date());
  const [returnDate, setReturnDate] = useState<Date | null>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d;
  });
  const [leg2Date, setLeg2Date] = useState<Date | null>(null);
  const [passengers, setPassengers] = useState<PassengerState>({
    adults: 1,
    children: 0,
    infants: 0,
    flexible: true,
    promoCode: "",
  });

  return (
    <div className={`rounded-b-md rounded-tr-md bg-brand-lime px-4 pt-4 text-flight-ink shadow-md ${trip === "Multi city" ? "pb-6" : "pb-2.5"}`}>
      <div className="mb-6 flex justify-center gap-2.5">
        {["One way", "Round trip", "Multi city"].map((type) => (
          <Button key={type} type="button" aria-pressed={trip === type} onClick={() => { setTrip(type); }} className="h-6 rounded-md bg-brand-magenta px-3 text-xs font-normal text-flight-ink shadow-none hover:bg-brand-magenta/90">
            {type}
          </Button>
        ))}
      </div>
      <div className={trip === "Multi city" ? "space-y-1.5" : "space-y-2.5"}>
        <Airports leg={1} />
        <FlightDateRow
          outbound={outboundDate}
          onOutboundChange={setOutboundDate}
          showReturn={trip === "Round trip"}
          returnDate={returnDate}
          onReturnChange={setReturnDate}
        />
        {trip === "Multi city" && (
          <>
            <Airports leg={2} />
            <FlightDateRow
              outbound={leg2Date}
              onOutboundChange={setLeg2Date}
              rightSlot={
                <div className="flex items-end justify-center pb-2">
                  <Button type="button" variant="ghost" className="h-7 gap-2 px-2 text-xs font-bold text-flight-ink [&_svg]:size-5">Delete <Trash2 className="fill-current" /></Button>
                </div>
              }
            />
          </>
        )}
        <FlightPassengerPicker value={passengers} onChange={setPassengers} />
      </div>
      <Button type="button" className={`h-9 w-full rounded-full border border-flight-ink bg-brand-magenta text-base font-bold text-flight-ink shadow-none hover:bg-brand-magenta/90 ${trip === "Multi city" ? "mt-4" : "mt-2.5"}`}>Search</Button>
    </div>
  );
}