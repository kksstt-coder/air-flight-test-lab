import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

import logo from "@/assets/logo.png";
import { AdminBookingForm } from "@/components/admin-booking-form";
import { AdminBookingList } from "@/components/admin-booking-list";
import { adminSupabase as supabase } from "@/lib/admin-supabase";
import { authRequest } from "@/lib/auth-request";

export const Route = createFileRoute("/adminlogin-007")({
  head: () => ({ meta: [
    { title: "Admin — Air Thanlwin" },
    { name: "description", content: "Air Thanlwin administrator sign-in and booking management." },
    { property: "og:title", content: "Admin — Air Thanlwin" },
    { property: "og:description", content: "Air Thanlwin administrator sign-in and booking management." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: AdminPage,
});

function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, next) => { setSession(next); });
    void (async () => {
      const { data: d } = await supabase.auth.getSession();
      setSession(d.session);
      setReady(true);
    })();
    return () => { data.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (session === null) {
      setIsAdmin(null);
      return;
    }
    void (async () => {
      const { data } = await supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" });
      setIsAdmin(Boolean(data));
    })();
  }, [session]);

  return (
    <div className="min-h-screen bg-muted">
      <header className="flex h-11 items-center justify-between border-b border-booking-header-border bg-linear-to-b from-background to-booking-header px-4">
        <img src={logo} alt="Air Thanlwin" width={362} height={90} className="h-9 w-auto" />
        {session && (
          <button type="button" onClick={() => void supabase.auth.signOut()} className="text-sm font-bold underline">
            Sign out
          </button>
        )}
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6">
        {ready ? session === null ? (
          <LoginForm />
        ) : isAdmin === null ? (
          <p className="text-center text-sm">Checking access...</p>
        ) : isAdmin ? (
          <AdminPanel />
        ) : (
          <p role="alert" className="rounded-md bg-booking-error/20 p-4 text-center">This account does not have admin access.</p>
        ) : null}
      </main>
    </div>
  );
}

function AdminPanel() {
  const [tab, setTab] = useState<"add" | "list">("list");
  const btn = (t: "add" | "list", label: string) => (
    <button type="button" onClick={() => { setTab(t); }} aria-pressed={tab === t} className={`flex-1 rounded-full border border-foreground py-2 font-bold ${tab === t ? "bg-brand-magenta" : "bg-background"}`}>{label}</button>
  );
  return (
    <div className="space-y-5">
      <div className="flex gap-2">{btn("list", "Check / Edit Bookings")}{btn("add", "Add Booking")}</div>
      {tab === "add" ? <AdminBookingForm /> : <AdminBookingList />}
    </div>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { error: err } = await authRequest(supabase.auth.signInWithPassword({ email: email.trim(), password }));
      if (err !== null) {
        setError(err.code === "invalid_credentials" ? "Email or password is incorrect." : err.message);
      }
    } catch (error_) {
      setError(error_ instanceof Error ? error_.message : "Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={(e) => void submit(e)} className="mx-auto max-w-sm space-y-4 rounded-md bg-background p-6 shadow-md">
      <h1 className="text-center text-xl font-bold">Admin Login</h1>
      <label className="block text-sm">
        Email
        <input type="email" required value={email} onChange={(e) => { setEmail(e.target.value); }} className="mt-1 w-full rounded-md border px-3 py-2" />
      </label>
      <label className="block text-sm">
        Password
        <input type="password" required value={password} onChange={(e) => { setPassword(e.target.value); }} className="mt-1 w-full rounded-md border px-3 py-2" />
      </label>
      {error && <p role="alert" className="text-sm font-bold text-destructive">{error}</p>}
      <button type="submit" disabled={busy} className="w-full rounded-full border border-foreground bg-brand-magenta py-2 font-bold disabled:opacity-70">
        {busy ? "Signing in..." : "Login"}
      </button>
    </form>
  );
}
