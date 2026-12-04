const TOKEN_KEY = "air-thanlwin-admin-token";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const token = window.localStorage.getItem(TOKEN_KEY);
    return token !== null && token.length > 0 ? token : null;
  } catch {
    return null;
  }
}

export function setAdminToken(token: string): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Ignore storage write errors in restricted browsing modes.
  }
}

export function clearAdminToken(): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore storage errors.
  }
}