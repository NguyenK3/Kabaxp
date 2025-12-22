// export const ACCESS_TOKEN_KEY = "token";
//
// export function setAccessToken(token: string) {
//   if (typeof window === "undefined") return;
//   localStorage.setItem(ACCESS_TOKEN_KEY, token);
// }
//
// export function getAccessToken(): string {
//   if (typeof window === "undefined") return "";
//   return localStorage.getItem(ACCESS_TOKEN_KEY) || "";
// }
//
// export function clearAccessToken() {
//   if (typeof window === "undefined") return;
//   localStorage.removeItem(ACCESS_TOKEN_KEY);
// }
//
// // Decode base64url an toàn cho cả browser lẫn Node
// function b64urlDecode(input: string): string {
//   const base64 = input.replace(/-/g, "+").replace(/_/g, "/");
//   const padded = base64.padEnd(
//     base64.length + ((4 - (base64.length % 4)) % 4),
//     "="
//   );
//   if (typeof window === "undefined") {
//     // SSR/Node
//     return Buffer.from(padded, "base64").toString("utf8");
//   }
//   // Browser
//   return atob(padded);
// }
//
// export function parseJwt<T = any>(token: string): T | null {
//   try {
//     const parts = token.split(".");
//     if (parts.length < 2) return null;
//     const json = b64urlDecode(parts[1]);
//     return JSON.parse(json) as T;
//   } catch {
//     return null;
//   }
// }
//
// /** Lấy userId từ payload JWT (tuỳ backend đặt tên claim nào) */
// export function getCurrentUserIdFromToken(): string | number | null {
//   const token = getAccessToken();
//   if (!token) return null;
//   const payload: any = parseJwt(token);
//   // Ưu tiên các key hay gặp
//   const candidate =
//     payload?.userId ?? payload?.id ?? payload?.uid ?? payload?.sub ?? null;
//   return candidate ?? null;
// }
// src/api/token.ts
export const ACCESS_TOKEN_KEY = "token";
export const REFRESH_TOKEN_KEY = "refreshToken";

/** ====== Access token ====== */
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

/** ====== Refresh token (mới) ====== */
export function setRefreshToken(token: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(REFRESH_TOKEN_KEY, token);
}

export function getRefreshToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(REFRESH_TOKEN_KEY) || "";
}

export function clearRefreshToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/** Xoá hết token (tiện dùng khi logout / 401) */
export function clearTokens() {
  clearAccessToken();
  clearRefreshToken();
}

/** ====== JWT helpers ====== */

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
  const candidate =
    payload?.userId ?? payload?.id ?? payload?.uid ?? payload?.sub ?? null;
  return candidate ?? null;
}

/**
 * Kiểm tra access token đã hết hạn chưa.
 * JWT exp là seconds từ epoch.
 */
export function isAccessTokenExpired(token?: string): boolean {
  const t = token ?? getAccessToken();
  if (!t) return true;

  const payload: any = parseJwt(t);
  const exp = payload?.exp;

  // nếu không có exp thì coi như hết hạn để an toàn
  if (!exp || typeof exp !== "number") return true;

  const nowSec = Math.floor(Date.now() / 1000);
  return nowSec >= exp;
}

/**
 * Kiểm tra token sắp hết hạn trong bao nhiêu giây (default 60s)
 * hữu ích nếu bạn muốn refresh sớm.
 */
export function willExpireSoon(withinSeconds = 60): boolean {
  const t = getAccessToken();
  if (!t) return true;
  const payload: any = parseJwt(t);
  const exp = payload?.exp;
  if (!exp || typeof exp !== "number") return true;

  const nowSec = Math.floor(Date.now() / 1000);
  return exp - nowSec <= withinSeconds;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";
const REFRESH_PATH = "/auth/refresh"; // đổi lại nếu BE khác path

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${API_BASE}${REFRESH_PATH}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      credentials: "include",
    });

    if (!res.ok) return null;

    const data = await res.json();
    if (!data?.accessToken) return null;

    setAccessToken(data.accessToken);
    return data.accessToken as string;
  } catch (e) {
    console.error("refreshAccessToken error", e);
    return null;
  }
}

export async function apiFetch(
  input: string,
  init: RequestInit = {}
): Promise<Response> {
  let token = getAccessToken();

  // Nếu token không có / hết hạn / sắp hết hạn → cố refresh
  if (!token || isAccessTokenExpired(token) || willExpireSoon(60)) {
    const newToken = await refreshAccessToken();
    if (!newToken) {
      clearTokens();
      throw new Error("UNAUTHORIZED");
    }
    token = newToken;
  }
  const headers = new Headers(init.headers ?? {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  headers.set("Accept", "application/json");

  let res = await fetch(`${API_BASE}${input}`, {
    ...init,
    headers,
    credentials: "include",
  });

  // Nếu vẫn bị 401, thử refresh thêm lần nữa (trường hợp token vừa hết hạn giữa chừng)
  if (res.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      headers.set("Authorization", `Bearer ${newToken}`);
      res = await fetch(`${API_BASE}${input}`, {
        ...init,
        headers,
        credentials: "include",
      });
    }
  }

  if (res.status === 401) {
    clearTokens();
    throw new Error("UNAUTHORIZED");
  }

  return res;
}

export function isAuthenticated(): boolean {
  const t = getAccessToken();
  return !!t && !isAccessTokenExpired(t);
}
