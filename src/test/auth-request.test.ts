import { afterEach, describe, expect, it, vi } from "vitest";
import { authRequest } from "@/lib/auth-request";

afterEach(() => { vi.useRealTimers(); });

describe("Admin authentication requests", () => {
  it("returns a completed sign-in result", async () => {
    await expect(authRequest(Promise.resolve({ error: null }))).resolves.toEqual({ error: null });
  });
  it("propagates a network failure instead of leaving sign-in pending", async () => {
    await expect(authRequest(Promise.reject(new Error("Network unavailable")))).rejects.toThrow("Network unavailable");
  });
  it("stops waiting when the authentication service never responds", async () => {
    vi.useFakeTimers();
    const pending = authRequest(new Promise<never>(() => {}));
    const assertion = expect(pending).rejects.toThrow("Check your internet connection");
    await vi.advanceTimersByTimeAsync(20_000);
    await assertion;
    expect(vi.getTimerCount()).toBe(0);
  });
});