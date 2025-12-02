export function getApiBase() {
  const env = process.env.NEXT_PUBLIC_API_BASE?.trim();
  const base = env
    ? env.replace(/\/+$/, "")
    : typeof window !== "undefined"
      ? window.location.origin.replace(/\/+$/, "")
      : "";

  if (typeof window !== "undefined") {
    console.log("[API_BASE]", base);
  }
  return base;
}

export async function fetchJSON(path: string, init: RequestInit = {}) {
  const base = getApiBase();
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`;
  const res = await fetch(url, { credentials: "include", ...init });
  const text = await res.text();

  const looksHTML = /^<!doctype html>/i.test(text) || /<html[\s>]/i.test(text);
  if (!res.ok || looksHTML) {
    const msg = looksHTML
      ? 'Có vẻ FE đang gọi nhầm HTML (404). Hãy đặt NEXT_PUBLIC_API_BASE="http://localhost:8080".'
      : text || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  try {
    return JSON.parse(text);
  } catch {
    return text as any;
  }
}
