import type { ReactElement } from "react";
import { useCallback, useEffect, useState } from "react";

import type { AdminBookingRow } from "@/components/admin-booking-form";
import { AdminBookingForm } from "@/components/admin-booking-form";
import { adminDeleteBooking, adminListBookings } from "@/lib/admin-booking.functions";

export function AdminBookingList({
  accessToken,
  onUnauthorized,
}: {
  accessToken: string;
  onUnauthorized: () => void;
}): ReactElement {
  const [rows, setRows] = useState<Array<AdminBookingRow>>([]);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminBookingRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await adminListBookings({ data: { accessToken } });
      if (!result.ok) {
        if (result.unauthorized === true) {
          onUnauthorized();
          return;
        }
        setError(result.message);
        return;
      }
      setError("");
      setRows(result.bookings);
    } catch {
      setError("Could not load bookings.");
    } finally {
      setLoading(false);
    }
  }, [accessToken, onUnauthorized]);

  useEffect(() => {
    void load();
  }, [load]);

  async function remove(row: AdminBookingRow) {
    if (!window.confirm(`Delete booking ${row.reference}?`)) {
      return;
    }
    try {
      const result = await adminDeleteBooking({ data: { accessToken, id: row.id } });
      if (!result.ok) {
        if (result.unauthorized === true) {
          onUnauthorized();
          return;
        }
        setError(result.message);
        return;
      }
      void load();
    } catch {
      setError("Could not delete the booking.");
    }
  }

  if (editing !== null) {
    return (
      <AdminBookingForm
        key={editing.id}
        accessToken={accessToken}
        booking={editing}
        onUnauthorized={onUnauthorized}
        onDone={() => { setEditing(null); void load(); }}
      />
    );
  }

  const q = query.trim().toUpperCase();
  const shown = q
    ? rows.filter((r) => [r.reference, r.ticket_number, r.passenger_last_name, r.passenger_name].some((val) => val.toUpperCase().includes(q)))
    : rows;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">All Bookings</h2>
        <button type="button" onClick={() => void load()} className="text-sm font-bold underline">Refresh</button>
      </div>
      <input
        aria-label="Search bookings"
        placeholder="Search reference, ticket number or name"
        value={query}
        onChange={(e) => { setQuery(e.target.value); }}
        className="w-full rounded-md border bg-background px-3 py-2"
      />
      {error && <p role="alert" className="rounded-md bg-booking-error/20 p-3 text-sm font-bold">{error}</p>}
      {loading ? <p className="text-sm">Loading...</p> : shown.length === 0 ? <p className="text-sm">No bookings found.</p> : (
        <ul className="space-y-2">
          {shown.map((r) => (
            <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md bg-background p-3 shadow-sm">
              <div className="min-w-0 text-sm">
                <p className="truncate font-bold">{r.reference} · {r.status} · {r.trip_type}</p>
                <p className="truncate">{r.passenger_name} · {r.ticket_number}</p>
                <p className="truncate text-muted-foreground">{r.out_departure_city} → {r.out_arrival_city} · {r.out_departure_date}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => { setEditing(r); }} className="rounded-full border border-foreground bg-brand-lime px-3 py-1 text-sm font-bold">Edit</button>
                <button type="button" onClick={() => void remove(r)} className="rounded-full border border-foreground px-3 py-1 text-sm font-bold">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
