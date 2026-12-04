import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type { Tables } from "@/integrations/supabase/types";

export type AdminBookingRow = Tables<"bookings">;

const bookingPayloadSchema = z.object({
  reference: z.string().trim().regex(/^[A-Za-z0-9]{6}$/u, "Booking Reference must be 6 letters or numbers."),
  status: z.enum(["Issued", "Pending", "Cancelled"]),
  trip_type: z.enum(["One Way", "Round Trip"]),
  out_departure_city: z.string().trim().min(1),
  out_arrival_city: z.string().trim().min(1),
  out_departure_date: z.string().trim().min(1),
  out_departure_time: z.string().trim().min(1),
  out_arrival_date: z.string().trim().min(1),
  out_arrival_time: z.string().trim().min(1),
  out_airline: z.string().trim().min(1),
  out_flight_number: z.string().trim().min(1),
  ret_departure_city: z.string().trim().nullable(),
  ret_arrival_city: z.string().trim().nullable(),
  ret_departure_date: z.string().trim().nullable(),
  ret_departure_time: z.string().trim().nullable(),
  ret_arrival_date: z.string().trim().nullable(),
  ret_arrival_time: z.string().trim().nullable(),
  ret_airline: z.string().trim().nullable(),
  ret_flight_number: z.string().trim().nullable(),
  passenger_name: z.string().trim().min(1),
  passenger_last_name: z.string().trim().min(1),
  ticket_number: z.string().trim().regex(/^\d{13}$/u, "Ticket Number must be 13 digits."),
  fare: z.number().min(0),
  taxes: z.number().min(0),
  total_amount: z.number().min(0),
  currency: z.string().trim().min(1),
  passenger_count: z.number().int().min(1),
});

const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

const tokenSchema = z.object({
  accessToken: z.string().min(1),
});

const createSchema = z.object({
  accessToken: z.string().min(1),
  booking: bookingPayloadSchema,
});

const updateSchema = z.object({
  accessToken: z.string().min(1),
  id: z.uuid(),
  booking: bookingPayloadSchema,
});

const deleteSchema = z.object({
  accessToken: z.string().min(1),
  id: z.uuid(),
});

export const adminSignIn = createServerFn({ method: "POST" })
  .validator(signInSchema)
  .handler(async ({ data }): Promise<{ ok: true; accessToken: string; email: string } | { ok: false; message: string }> => {
    const { signInAdminWithPassword } = await import("./admin-auth.server");
    return signInAdminWithPassword(data.email, data.password);
  });

export const adminVerifySession = createServerFn({ method: "POST" })
  .validator(tokenSchema)
  .handler(async ({ data }): Promise<{ ok: true; email: string } | { ok: false; code: "unauthorized" | "forbidden"; message: string }> => {
    const { verifyAdminToken } = await import("./admin-auth.server");
    const auth = await verifyAdminToken(data.accessToken);
    if (!auth.ok) {
      return auth;
    }
    return { ok: true, email: auth.email };
  });

export const adminListBookings = createServerFn({ method: "POST" })
  .validator(tokenSchema)
  .handler(async ({ data }): Promise<{ ok: true; bookings: Array<AdminBookingRow> } | { ok: false; unauthorized?: boolean; message: string }> => {
    const { verifyAdminToken } = await import("./admin-auth.server");
    const auth = await verifyAdminToken(data.accessToken);
    if (!auth.ok) {
      return { ok: false, unauthorized: auth.code === "unauthorized", message: auth.message };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error !== null) {
      return { ok: false, message: "Could not load bookings." };
    }
    return { ok: true, bookings: rows };
  });

export const adminCreateBooking = createServerFn({ method: "POST" })
  .validator(createSchema)
  .handler(async ({ data }): Promise<{ ok: true; booking: AdminBookingRow } | { ok: false; unauthorized?: boolean; duplicate?: boolean; message: string }> => {
    const { verifyAdminToken } = await import("./admin-auth.server");
    const auth = await verifyAdminToken(data.accessToken);
    if (!auth.ok) {
      return { ok: false, unauthorized: auth.code === "unauthorized", message: auth.message };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const b = data.booking;
    const { data: row, error } = await supabaseAdmin
      .from("bookings")
      .insert({
        ...b,
        reference: b.reference.toUpperCase(),
        out_flight_number: b.out_flight_number.toUpperCase(),
        ret_flight_number: b.ret_flight_number === null ? null : b.ret_flight_number.toUpperCase(),
        passenger_last_name: b.passenger_last_name.toUpperCase(),
        currency: b.currency.toUpperCase(),
      })
      .select("*")
      .single();
    if (error !== null) {
      const duplicate = error.code === "23505";
      return {
        ok: false,
        duplicate,
        message: duplicate ? "This Booking Reference or Ticket Number already exists." : "Could not save the booking. Please check the fields.",
      };
    }
    return { ok: true, booking: row };
  });

export const adminUpdateBooking = createServerFn({ method: "POST" })
  .validator(updateSchema)
  .handler(async ({ data }): Promise<{ ok: true; booking: AdminBookingRow } | { ok: false; unauthorized?: boolean; duplicate?: boolean; message: string }> => {
    const { verifyAdminToken } = await import("./admin-auth.server");
    const auth = await verifyAdminToken(data.accessToken);
    if (!auth.ok) {
      return { ok: false, unauthorized: auth.code === "unauthorized", message: auth.message };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const b = data.booking;
    const { data: row, error } = await supabaseAdmin
      .from("bookings")
      .update({
        ...b,
        reference: b.reference.toUpperCase(),
        out_flight_number: b.out_flight_number.toUpperCase(),
        ret_flight_number: b.ret_flight_number === null ? null : b.ret_flight_number.toUpperCase(),
        passenger_last_name: b.passenger_last_name.toUpperCase(),
        currency: b.currency.toUpperCase(),
      })
      .eq("id", data.id)
      .select("*")
      .single();
    if (error !== null) {
      const duplicate = error.code === "23505";
      return {
        ok: false,
        duplicate,
        message: duplicate ? "This Booking Reference or Ticket Number already exists." : "Could not save the booking. Please check the fields.",
      };
    }
    return { ok: true, booking: row };
  });

export const adminDeleteBooking = createServerFn({ method: "POST" })
  .validator(deleteSchema)
  .handler(async ({ data }): Promise<{ ok: true } | { ok: false; unauthorized?: boolean; message: string }> => {
    const { verifyAdminToken } = await import("./admin-auth.server");
    const auth = await verifyAdminToken(data.accessToken);
    if (!auth.ok) {
      return { ok: false, unauthorized: auth.code === "unauthorized", message: auth.message };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("bookings").delete().eq("id", data.id);
    if (error !== null) {
      return { ok: false, message: "Could not delete the booking." };
    }
    return { ok: true };
  });