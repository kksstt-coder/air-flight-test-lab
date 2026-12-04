import { createFileRoute } from "@tanstack/react-router";

import { buildUpstreamUrl, pickRequestHeaders, pickResponseHeaders } from "@/lib/supabase-proxy";

// Relays the admin page's sign-in and booking requests through this site, so admins
// whose network cannot reach the Supabase domain directly can still sign in.
async function relay({ request }: { request: Request }): Promise<Response> {
  const supabaseUrl = process.env["SUPABASE_URL"] ?? "https://mmvnwlolvwiuwwlfsvwb.supabase.co";
  if (supabaseUrl === "") {
    return new Response("Service unavailable", { status: 503 });
  }
  const url = new URL(request.url);
  const target = buildUpstreamUrl(supabaseUrl, url.pathname.replace(/^\/api\/sb\//u, ""), url.search);
  if (target === null) {
    return new Response("Not found", { status: 404 });
  }
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const init: RequestInit = { method: request.method, headers: pickRequestHeaders(request.headers) };
  if (hasBody) {
    init.body = await request.arrayBuffer();
  }
  const upstream = await fetch(target, init);
  return new Response(upstream.body, { status: upstream.status, headers: pickResponseHeaders(upstream.headers) });
}

export const Route = createFileRoute("/api/sb/$")({
  server: {
    handlers: {
      GET: relay,
      POST: relay,
      PATCH: relay,
      PUT: relay,
      DELETE: relay,
    },
  },
});
