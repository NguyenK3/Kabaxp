export const ACCESS_TOKEN_KEY = "token";

export function setAccessToken(token: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function getAccessToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(ACCESS_TOKEN_KEY) || "";
}

export function clearAccessToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}

// Decode base64url an toàn cho cả browser lẫn Node
function b64urlDecode(input: string): string {
  const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "="
  );
  if (typeof window === "undefined") {
    // SSR/Node
    return Buffer.from(padded, "base64").toString("utf8");
  }
  // Browser
  return atob(padded);
}

export function parseJwt<T = any>(token: string): T | null {
  try {
    const parts = token.split(".");
    if (parts.length < 2) return null;
    const json = b64urlDecode(parts[1]);
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

/** Lấy userId từ payload JWT (tuỳ backend đặt tên claim nào) */
export function getCurrentUserIdFromToken(): string | number | null {
  const token = getAccessToken();
  if (!token) return null;
  const payload: any = parseJwt(token);
  // Ưu tiên các key hay gặp
  const candidate =
    payload?.userId ?? payload?.id ?? payload?.uid ?? payload?.sub ?? null;
  return candidate ?? null;
}
