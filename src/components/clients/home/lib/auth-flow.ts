// src/lib/auth-flow.ts
import { ReadonlyURLSearchParams } from "next/navigation";

export function getNextParam(
  sp?: ReadonlyURLSearchParams | URLSearchParams | null
) {
  if (!sp) return "/";
  const n = sp.get("next");
  // Chặn open redirect; chỉ cho phép đường dẫn nội bộ
  if (!n || !n.startsWith("/")) return "/";
  return n;
}

export function withNext(href: string, next: string) {
  try {
    const url = new URL(href, "http://local"); // base giả để thao tác
    if (next && next.startsWith("/")) url.searchParams.set("next", next);
    const q = url.searchParams.toString();
    return q ? `${url.pathname}?${q}` : url.pathname;
  } catch {
    // href tương đối đơn giản: /auth/login
    const hasQuery = href.includes("?");
    return `${href}${hasQuery ? "&" : "?"}next=${encodeURIComponent(next)}`;
  }
}

export function redirectAfterAuth(
  router: { push: (p: string) => void },
  next?: string,
  fallback = "/"
) {
  router.push(next && next.startsWith("/") ? next : fallback);
}
