"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Building2, Search, ArrowRight, Users } from "lucide-react";
import {
  isEmployee,
  isEmployeeWithToken,
} from "@/components/admins/jobs/jobsApi";

type Company = {
  id: number;
  name: string;
  logoCompany?: string | null;
  industryCompany?: string | null;
  sizeCompany?: number | null;
  foundedYear?: number | null;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

/** Gọi API list company theo backend hiện có: GET /companies
 * Hỗ trợ q, page, pageSize, sort theo service. */
async function fetchCompanies(params: {
  q?: string;
  page?: number;
  pageSize?: number;
  sort?: "name:asc" | "name:desc" | "addedDate:asc" | "addedDate:desc";
}) {
  const qs = new URLSearchParams();
  if (params.q) qs.set("q", params.q);
  qs.set("page", String(params.page ?? 1));
  qs.set("pageSize", String(params.pageSize ?? 12));
  qs.set("sort", params.sort ?? "name:asc");
  const res = await fetch(`${API_BASE}/companies?${qs.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Load companies failed (${res.status})`);
  return res.json() as Promise<{
    total: number;
    page: number;
    pageSize: number;
    items: Company[];
  }>;
}

export default function SelectCompanyPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [total, setTotal] = useState(0);

  async function load() {
    try {
      setLoading(true);
      const data = await fetchCompanies({
        q,
        page: 1,
        pageSize: 12,
        sort: "name:asc",
      });
      setCompanies(data.items || []);
      setTotal(data.total || 0);
    } catch (e: any) {
      toast.error("Không tải được danh sách công ty", {
        description: e?.message,
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(); /* eslint-disable react-hooks/exhaustive-deps */
  }, []);

  // async function choose(c: Company) {
  //   const ok = await isEmployeeWithToken(c.id);
  //   if (!ok) {
  //     toast.error("Bạn không thuộc công ty này, không thể tiếp tục.");
  //     return; // CHẶN điều hướng
  //   }
  //
  //   // OK -> lưu + điều hướng
  //   localStorage.setItem("companyId", String(c.id));
  //   localStorage.setItem("companyName", c.name);
  //
  //   // ✅ Điều hướng động theo ?next=..., mặc định về Jobs nếu không có
  //   const pathname =
  //     typeof window !== "undefined" ? window.location.pathname : "";
  //   const fallback = pathname.startsWith("/admin/subscriptions")
  //     ? "/admin/subscriptions"
  //     : "/admin/jobs";
  //   const next = sp.get("next") || fallback;
  //
  //   const url = new URL(next, window.location.origin);
  //   url.searchParams.set("companyId", String(c.id));
  //   url.searchParams.set("companyName", c.name.trim());
  //   router.push(url.pathname + url.search);
  //   toast.success(`Đã chọn: ${c.name}`);
  // }

  function withCompanyParams(href: string, c: Company) {
    const base =
      typeof window !== "undefined"
        ? window.location.origin
        : "http://localhost";
    const u = new URL(href, base);
    u.searchParams.set("companyId", String(c.id));
    u.searchParams.set("companyName", c.name.trim());
    return u.pathname + u.search + u.hash;
  }

  async function choose(c: Company) {
    const ok = await isEmployeeWithToken(c.id);
    if (!ok) {
      toast.error("Bạn không thuộc công ty này, không thể tiếp tục.");
      return;
    }

    // Lưu context
    localStorage.setItem("companyId", String(c.id));
    localStorage.setItem("companyName", c.name);

    // Xác định fallback + lấy nhiều next (?next=/a&next=/b...)
    const pathname =
      typeof window !== "undefined" ? window.location.pathname : "";
    // const fallback = pathname.startsWith("/admin/subscriptions")
    //   ? "/admin/subscriptions"
    //   : pathname.startsWith("/admin/applications")
    //     ? "/admin/applications"
    //     : "/admin/jobs";

    const fallback = pathname.startsWith("/admin/subscriptions")
      ? "/admin/subscriptions"
      : pathname.startsWith("/admin/applications")
        ? "/admin/applications"
        : pathname.startsWith("/admin/jobs")
          ? "/admin/jobs"
          : "/admin";

    const allNext = sp.getAll("next"); // <-- nhiều next
    const primary = allNext[0] || fallback;

    // Thêm các trang bạn muốn “truyền sẵn” (tuỳ app)
    const extras = [
      "/admin",
      "/admin/jobs",
      "/admin/applications",
      "/admin/subscriptions",
      "/companies/:companyId/ai-dashboard",
    ];

    // Hợp nhất, loại trùng, giữ thứ tự
    const targets = Array.from(
      new Set([primary, ...allNext.slice(1), ...extras])
    );

    // Prefetch cho mượt
    for (const t of targets) {
      const href = withCompanyParams(t, c);
      try {
        router.prefetch(href);
      } catch {
        /* empty */
      }
    }

    // Điều hướng URL chính (đã gắn companyId/companyName)
    router.push(withCompanyParams(primary, c));
    toast.success(`Đã chọn: ${c.name}`);
  }

  const grid = useMemo(() => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card
              key={i}
              className="rounded-2xl"
            >
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="w-full">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="mt-2 h-3 w-1/3" />
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }
    if (!companies.length) {
      return (
        <div className="text-muted-foreground">
          Không có công ty nào phù hợp.
        </div>
      );
    }
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((c) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="rounded-2xl">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                {c.logoCompany ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.logoCompany}
                    alt={c.name}
                    className="ring-muted h-10 w-10 rounded-full object-cover ring-1"
                  />
                ) : (
                  <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-full">
                    <Building2 className="text-muted-foreground h-5 w-5" />
                  </div>
                )}
                <div className="min-w-0">
                  <CardTitle className="truncate text-base">{c.name}</CardTitle>
                  <CardDescription className="mt-0.5 flex items-center gap-2">
                    {c.industryCompany ? (
                      <Badge variant="secondary">{c.industryCompany}</Badge>
                    ) : null}
                    {typeof c.sizeCompany === "number" ? (
                      <span className="text-muted-foreground inline-flex items-center text-xs">
                        <Users className="mr-1 h-3.5 w-3.5" />
                        {c.sizeCompany.toLocaleString("vi-VN")}
                      </span>
                    ) : null}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button onClick={() => choose(c)}>
                  Chọn công ty <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    );
  }, [companies, loading]);

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Chọn công ty của bạn</h1>
          <p className="text-muted-foreground text-sm">
            Hãy chọn công ty trước khi vào trang quản trị Jobs.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="text-muted-foreground absolute left-2 top-2.5 h-4 w-4" />
            <Input
              placeholder="Tìm theo tên công ty…"
              className="w-[280px] pl-8"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
            />
          </div>
          <Button
            variant="outline"
            onClick={load}
          >
            Tìm
          </Button>
        </div>
      </div>

      {grid}

      <div className="text-muted-foreground mt-4 text-sm">
        Tổng số: {total.toLocaleString("vi-VN")}
      </div>
    </div>
  );
}
