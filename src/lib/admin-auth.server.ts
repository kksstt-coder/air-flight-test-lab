import { createClient } from "@supabase/supabase-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";

function createServerAuthClient() {
  const supabaseUrl = process.env["SUPABASE_URL"];
  const publishableKey = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (supabaseUrl === undefined || supabaseUrl.length === 0 || publishableKey === undefined || publishableKey.length === 0) {
    throw new Error("Missing Supabase server configuration.");
  }
  return createClient<Database>(supabaseUrl, publishableKey, {
    auth: {
      storage: undefined,
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (publishableKey.startsWith("sb_") && headers.get("Authorization") === `Bearer ${publishableKey}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", publishableKey);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export type AdminAuthResult =
  | { ok: true; userId: string; email: string }
  | { ok: false; code: "unauthorized" | "forbidden"; message: string };

export type AdminSignInResult =
  | { ok: true; accessToken: string; email: string }
  | { ok: false; message: string };

export async function signInAdminWithPassword(email: string, password: string): Promise<AdminSignInResult> {
  const client = createServerAuthClient();
  const { data, error } = await client.auth.signInWithPassword({ email: email.trim(), password });
  if (error !== null || data.session === null || data.user === null) {
    const invalid = error?.code === "invalid_credentials" || (error?.message.toLowerCase().includes("invalid login") ?? false);
    return { ok: false, message: invalid ? "Email or password is incorrect." : (error?.message ?? "Unable to sign in.") };
  }
  const { data: isAdmin, error: roleError } = await supabaseAdmin.rpc("has_role", {
    _user_id: data.user.id,
    _role: "admin",
  });
  if (roleError !== null || !isAdmin) {
    return { ok: false, message: "This account does not have admin access." };
  }
  return {
    ok: true,
    accessToken: data.session.access_token,
    email: data.user.email ?? email.trim(),
  };
}

export async function verifyAdminToken(accessToken: string): Promise<AdminAuthResult> {
  const token = accessToken.trim();
  if (token.length === 0) {
    return { ok: false, code: "unauthorized", message: "Please sign in again." };
  }
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error !== null || data.user === null) {
    return { ok: false, code: "unauthorized", message: "Session expired. Please sign in again." };
  }
  const { data: isAdmin, error: roleError } = await supabaseAdmin.rpc("has_role", {
    _user_id: data.user.id,
    _role: "admin",
  });
  if (roleError !== null || !isAdmin) {
    return { ok: false, code: "forbidden", message: "This account does not have admin access." };
  }
  return { ok: true, userId: data.user.id, email: data.user.email ?? "" };
}