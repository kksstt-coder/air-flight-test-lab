import { describe, expect, it } from "vitest";
import { buildUpstreamUrl } from "@/lib/supabase-proxy";

const BASE = "https://example.supabase.co";

describe("Admin Supabase relay", () => {
  it("forwards sign-in requests to the auth API", () => {
    expect(buildUpstreamUrl(BASE, "auth/v1/token", "?grant_type=password")).toBe(`${BASE}/auth/v1/token?grant_type=password`);
  });
  it("forwards booking requests to the data API", () => {
    expect(buildUpstreamUrl(`${BASE}/`, "rest/v1/bookings", "?select=*")).toBe(`${BASE}/rest/v1/bookings?select=*`);
  });
  it("refuses any other Supabase API", () => {
    expect(buildUpstreamUrl(BASE, "storage/v1/object/x", "")).toBeNull();
  });
  it("refuses path traversal out of an allowed API", () => {
    expect(buildUpstreamUrl(BASE, "rest/v1/../../pg/query", "")).toBeNull();
  });
});
