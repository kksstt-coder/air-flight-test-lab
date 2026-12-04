import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type { Booking } from "./booking-search";
import { bookingFromRow } from "./booking-search";

const lookupSchema = z.object({
  mode: z.enum(["reservation", "ticket"]),
  number: z.string().trim().min(1).max(20),
  lastName: z.string().trim().min(1).max(60),
});

/** Public lookup: returns a booking only when the number AND last name both match. */
export const lookupBooking = createServerFn({ method: "GET" })
  .validator(lookupSchema)
  .handler(async ({ data }): Promise<Booking | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const column = data.mode === "reservation" ? "reference" : "ticket_number";
    const { data: row, error } = await supabaseAdmin
      .from("bookings")
      .select("*")
      .eq(column, data.number.toUpperCase())
      .ilike("passenger_last_name", data.lastName.replaceAll(/[%_]/gu, ""))
      .maybeSingle();
    if (error !== null || row === null) {
      return null;
    }
    return bookingFromRow(row);
  });
