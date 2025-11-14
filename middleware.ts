// middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Đặt env: CORS_ALLOW_ORIGINS="http://localhost:3000,https://your-frontend.example"
const ALLOWLIST = (process.env.CORS_ALLOW_ORIGINS ?? "http://localhost:3000")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, "")); // bỏ dấu / cuối

function buildCorsHeaders(req: NextRequest): Headers {
  const origin = req.headers.get("origin") ?? "";
  const normalized = origin.replace(/\/$/, "");
  const allowed = origin && ALLOWLIST.includes(normalized);

  const h = new Headers();
  if (allowed) {
    h.set("Access-Control-Allow-Origin", origin); // ❌ không dùng '*'
    h.set("Vary", "Origin"); // để proxy/CDN cache theo Origin
    h.set("Access-Control-Allow-Credentials", "true"); // nếu FE dùng credentials: 'include'
  }
  // Tối thiểu cho preflight/requests
  h.set("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
  // Nếu FE gửi Authorization/JSON/Range… nhớ whitelist
  h.set("Access-Control-Allow-Headers", "Authorization, Content-Type, Range");
  // Nếu FE đọc tên file/size
  h.set(
    "Access-Control-Expose-Headers",
    "Content-Disposition, Content-Length, Content-Type, Accept-Ranges"
  );
  return h;
}

export function middleware(req: NextRequest) {
  // Handle preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: buildCorsHeaders(req) });
  }

  // Gắn CORS cho các request khác
  const res = NextResponse.next();
  const cors = buildCorsHeaders(req);
  cors.forEach((v, k) => res.headers.set(k, v));
  return res;
}

// Áp dụng cho các route cần CORS (thay đổi theo app của bạn)
export const config = {
  matcher: [
    "/:path*", // API routes (App Router / Pages API)
    "/auth/:path*", // nếu bạn có endpoint login/logout
    // '/files/:path*', // nếu bạn phục vụ file qua Next (hoặc proxy route)
  ],
};
