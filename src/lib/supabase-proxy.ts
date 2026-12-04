const ALLOWED_PREFIXES = ["auth/v1/", "rest/v1/"];

// Builds the Supabase URL a proxied request goes to, or null when the path is not an allowed API.
export function buildUpstreamUrl(supabaseUrl: string, splat: string, search: string): string | null {
  if (splat.includes("..") || !ALLOWED_PREFIXES.some((prefix) => splat.startsWith(prefix))) {
    return null;
  }
  return `${supabaseUrl.replace(/\/+$/u, "")}/${splat}${search}`;
}

const FORWARDED_REQUEST_HEADERS = [
  "accept",
  "accept-profile",
  "apikey",
  "authorization",
  "content-profile",
  "content-type",
  "prefer",
  "range",
  "x-client-info",
  "x-supabase-api-version",
];

export function pickRequestHeaders(source: Headers): Headers {
  const headers = new Headers();
  for (const name of FORWARDED_REQUEST_HEADERS) {
    const value = source.get(name);
    if (value !== null) {
      headers.set(name, value);
    }
  }
  return headers;
}

const DROPPED_RESPONSE_HEADERS = new Set(["content-encoding", "content-length", "transfer-encoding", "connection", "set-cookie"]);

export function pickResponseHeaders(source: Headers): Headers {
  const headers = new Headers();
  source.forEach((value, name) => {
    if (!DROPPED_RESPONSE_HEADERS.has(name.toLowerCase())) {
      headers.set(name, value);
    }
  });
  headers.set("cache-control", "no-store");
  return headers;
}
