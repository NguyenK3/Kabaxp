"use client";

import React, { useEffect, useMemo, useState } from "react";
import type {
  CompanyBackend,
  CompanyUI,
} from "@/components/clients/company/company";
import { api } from "@/components/clients/company/api";
import { toUICompany } from "@/components/clients/company/mappers";
import Link from "next/link";

// ====== UI helpers ======
const SIZE_OPTIONS = [
  { label: "—", value: undefined },
  { label: "1 - 10", value: 10 },
  { label: "50 - 100", value: 50 },
  { label: "100 - 200", value: 200 },
  { label: "200 - 500", value: 500 },
  { label: "500 - 1000", value: 1000 },
];

const CUR_YEAR = new Date().getFullYear();

function useDebounced<T>(value: T, delay = 500) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

// ====== Card ======
function CompanyCard({ c }: { c: CompanyUI }) {
  const initials =
    c?.name
      ?.split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "CO";

  return (
    <Link
      href={`/company/${c.id}`}
      aria-label={`Xem chi tiết ${c.name}`}
      className="block h-full"
    >
      <div className="flex h-full cursor-pointer items-start gap-3 rounded-2xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold">
          {c.logoCompany ? (
            <img
              src={c.logoCompany}
              alt={c.name}
              className="h-12 w-12 rounded-lg object-cover"
            />
          ) : (
            initials
          )}
        </div>
        <div className="flex-1">
          <h4 className="line-clamp-2 font-semibold text-gray-900">{c.name}</h4>
          <div className="mt-1 text-sm text-gray-600">
            {c.industryCompany ?? "—"}
          </div>
          <div className="mt-2 text-xs text-gray-500">
            Quy mô: {c.scaleCompany ?? "—"} • Thành lập: {c.yearFounded ?? "—"}
          </div>
        </div>
      </div>
    </Link>
  );
}

// ====== Search Bar ======
function SearchBar(props: {
  q: string;
  setQ: (s: string) => void;
  industry: string;
  setIndustry: (s: string) => void;
  sizeMin?: number;
  setSizeMin: (n?: number) => void;
  sizeMax?: number;
  setSizeMax: (n?: number) => void;
  foundedFrom?: number;
  setFoundedFrom: (n?: number) => void;
  foundedTo?: number;
  setFoundedTo: (n?: number) => void;
  includeDeleted: boolean;
  setIncludeDeleted: (b: boolean) => void;
  sort: "name:asc" | "name:desc" | "addedDate:desc" | "addedDate:asc";
  setSort: (
    s: "name:asc" | "name:desc" | "addedDate:desc" | "addedDate:asc"
  ) => void;
  industries: string[];
  onSearch: () => void;
  onReset: () => void;
}) {
  const {
    q,
    setQ,
    industry,
    setIndustry,
    sizeMin,
    setSizeMin,
    sizeMax,
    setSizeMax,
    foundedFrom,
    setFoundedFrom,
    foundedTo,
    setFoundedTo,
    includeDeleted,
    setIncludeDeleted,
    sort,
    setSort,
    industries,
    onSearch,
    onReset,
  } = props;

  // Suggest như cũ (giữ logic) — tinh chỉnh styling
  const [suggest, setSuggest] = React.useState<
    Array<{ id: number; name: string }>
  >([]);
  const [openSuggest, setOpenSuggest] = React.useState(false);
  const boxRef = React.useRef<HTMLDivElement>(null);
  const debouncedQ = useDebounced(q, 400);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      if (!debouncedQ || debouncedQ.trim().length < 2) {
        if (alive) setSuggest([]);
        return;
      }
      try {
        const res = await api.suggestCompanies(debouncedQ, 5);
        if (alive) setSuggest(res.companies || []);
      } catch {
        if (alive) setSuggest([]);
      }
    })();
    return () => {
      alive = false;
    };
  }, [debouncedQ]);

  React.useEffect(() => {
    const fn = (e: MouseEvent) => {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target as Node)) setOpenSuggest(false);
    };
    window.addEventListener("click", fn);
    return () => window.removeEventListener("click", fn);
  }, []);

  // UI helpers
  const inputBase =
    "h-10 rounded-full border-0 bg-gray-50/70 px-4 outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-pink-500 transition";
  const selectBase =
    "h-10 rounded-full border-0 bg-gray-50/70 px-4 ring-1 ring-gray-200 focus:ring-2 focus:ring-pink-500";
  const chip =
    "inline-flex items-center gap-2 rounded-full bg-gray-50/80 ring-1 ring-gray-200 px-3 h-10";

  return (
    <section
      role="search"
      aria-label="Tìm kiếm công ty"
      className="mb-5 max-w-full overflow-hidden rounded-3xl border border-gray-100 bg-white/80 p-4 shadow-sm backdrop-blur-sm"
    >
      {/* Hàng 1: Ô tìm nhanh + nút hành động */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div
          ref={boxRef}
          className="relative w-full"
        >
          <div className="flex items-center gap-2 rounded-full bg-gray-50/60 px-3 ring-1 ring-gray-200">
            {/* icon search (svg inline để không cần lib) */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="opacity-60"
            >
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zM4 9.5C4 6.46 6.46 4 9.5 4S15 6.46 15 9.5 12.54 15 9.5 15 4 12.54 4 9.5"
              />
            </svg>
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setOpenSuggest(true);
              }}
              onFocus={() => setOpenSuggest(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSearch();
              }}
              placeholder="Tìm theo tên, email, mô tả…"
              className="flex-1 bg-transparent py-2 outline-none"
              aria-label="Từ khóa"
            />
          </div>

          {/* Suggestion dropdown (đẹp, nổi nhẹ) */}
          {openSuggest && suggest.length > 0 && (
            <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
              {suggest.map((it) => (
                <button
                  key={it.id}
                  className="block w-full truncate px-4 py-2 text-left hover:bg-gray-50"
                  onClick={() => {
                    setQ(it.name);
                    setOpenSuggest(false);
                    onSearch();
                  }}
                >
                  {it.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:ml-auto">
          <button
            onClick={onSearch}
            className="h-10 rounded-full bg-pink-600 px-5 text-white shadow-sm transition hover:bg-pink-700 active:scale-[0.99]"
          >
            Tìm
          </button>
          <button
            onClick={onReset}
            className="h-10 w-fit rounded-full border border-gray-200 bg-white px-5 text-gray-700 hover:bg-gray-50"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Hàng 2: Bộ lọc nâng cao (gọn – pill, separator mảnh) */}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {/* Ngành */}
        <div className={chip}>
          <span className="text-xs text-gray-500">Ngành</span>
          <select
            aria-label="Ngành"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={`${selectBase} bg-white/0 px-0 ring-0`}
          >
            <option value="all">Tất cả</option>
            {industries.map((x) => (
              <option
                key={x}
                value={x}
              >
                {x}
              </option>
            ))}
          </select>
        </div>

        {/* Divider */}
        <span className="hidden h-5 w-px bg-gray-200 lg:block" />

        {/* Quy mô */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Quy mô</span>
          <select
            aria-label="Quy mô tối thiểu"
            value={sizeMin ?? ""}
            onChange={(e) =>
              setSizeMin(e.target.value ? Number(e.target.value) : undefined)
            }
            className={selectBase}
          >
            {SIZE_OPTIONS.map((o) => (
              <option
                key={`min-${o.label}`}
                value={o.value ?? ""}
              >
                Min: {o.label}
              </option>
            ))}
          </select>
          <select
            aria-label="Quy mô tối đa"
            value={sizeMax ?? ""}
            onChange={(e) =>
              setSizeMax(e.target.value ? Number(e.target.value) : undefined)
            }
            className={selectBase}
          >
            {SIZE_OPTIONS.map((o) => (
              <option
                key={`max-${o.label}`}
                value={o.value ?? ""}
              >
                Max: {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Divider */}
        <span className="hidden h-5 w-px bg-gray-200 lg:block" />

        {/* Thành lập */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Thành lập</span>
          <input
            type="number"
            placeholder="Từ"
            value={foundedFrom ?? ""}
            onChange={(e) =>
              setFoundedFrom(
                e.target.value ? Number(e.target.value) : undefined
              )
            }
            className={inputBase + " w-24 text-sm"}
            min={1900}
            max={new Date().getFullYear()}
          />
          <input
            type="number"
            placeholder="Đến"
            value={foundedTo ?? ""}
            onChange={(e) =>
              setFoundedTo(e.target.value ? Number(e.target.value) : undefined)
            }
            className={inputBase + " w-24 text-sm"}
            min={1900}
            max={new Date().getFullYear()}
          />
        </div>

        {/* Divider */}
        <span className="hidden h-5 w-px bg-gray-200 lg:block" />

        {/* Sắp xếp */}
        <div className={chip}>
          <span className="text-xs text-gray-500">Sắp xếp</span>
          <select
            aria-label="Sắp xếp"
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className={`${selectBase} bg-white/0 px-0 ring-0`}
          >
            <option value="name:asc">Tên (A → Z)</option>
            <option value="name:desc">Tên (Z → A)</option>
            <option value="addedDate:desc">Mới thêm (mới → cũ)</option>
            <option value="addedDate:asc">Mới thêm (cũ → mới)</option>
          </select>
        </div>

        {/* Divider */}
        <span className="hidden h-5 w-px bg-gray-200 lg:block" />

        {/* Toggle đã xóa */}
        <label className="inline-flex select-none items-center gap-3">
          <span className="text-sm text-gray-600">Hiển thị đã xóa</span>
          <span className="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-gray-200 transition">
            <input
              type="checkbox"
              className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0"
              checked={includeDeleted}
              onChange={(e) => setIncludeDeleted(e.target.checked)}
              aria-label="Hiển thị đã xóa"
            />
            <span className="pointer-events-none ml-[2px] h-5 w-5 rounded-full bg-white shadow ring-1 ring-gray-300 transition-transform peer-checked:translate-x-5" />
            <span className="absolute inset-0 rounded-full transition peer-checked:bg-pink-500/60" />
          </span>
        </label>
      </div>
    </section>
  );
}

// ====== Page ======
const CompaniesHomePage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<CompanyUI[]>([]);
  const [category, setCategory] = useState<string>("all");

  // phân trang
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [total, setTotal] = useState<number>(0);

  // search states
  const [q, setQ] = useState("");
  const [industry, setIndustry] = useState<string>("all");
  const [sizeMin, setSizeMin] = useState<number | undefined>(undefined);
  const [sizeMax, setSizeMax] = useState<number | undefined>(undefined);
  const [foundedFrom, setFoundedFrom] = useState<number | undefined>(undefined);
  const [foundedTo, setFoundedTo] = useState<number | undefined>(undefined);
  const [includeDeleted, setIncludeDeleted] = useState(false);
  const [sort, setSort] = useState<
    "name:asc" | "name:desc" | "addedDate:desc" | "addedDate:asc"
  >("name:asc");

  const totalPages = useMemo(
    () => (pageSize ? Math.max(1, Math.ceil(total / pageSize)) : 1),
    [total, pageSize]
  );

  async function fetchCompanies(opts?: {
    page?: number;
    showLoading?: boolean;
  }) {
    const targetPage = opts?.page ?? page;

    try {
      if (opts?.showLoading ?? true) setLoading(true);
      setError(null);

      const res = await api.listCompanies({
        page: targetPage,
        pageSize,
        q: q || undefined,
        industry: industry === "all" ? undefined : industry,
        sizeMin,
        sizeMax,
        foundedFrom,
        foundedTo,
        includeDeleted,
        sort,
      });

      const ui = (res.items as CompanyBackend[]).map(toUICompany);
      setItems(ui);
      setPage(res.page);
      setPageSize(res.pageSize);
      setTotal(res.total);
    } catch (e: any) {
      setError(e?.message || "Không thể tải danh sách công ty");
    } finally {
      setLoading(false);
    }
  }

  // initial load
  useEffect(() => {
    fetchCompanies({ page: 1, showLoading: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Build categories từ industry thực tế (data-driven)
  const categories = useMemo(() => {
    const uniq = Array.from(
      new Set(items.map((c) => c.industryCompany).filter(Boolean))
    ) as string[];
    return [{ key: "all", label: "Tất cả" }].concat(
      uniq.map((it) => ({ key: it, label: it }))
    );
  }, [items]);

  const industries = useMemo(
    () => categories.filter((c) => c.key !== "all").map((c) => c.key),
    [categories]
  );

  const filtered = useMemo(() => {
    if (category === "all") return items;
    return items.filter((c) => c.industryCompany === category);
  }, [items, category]);

  // handlers
  const onSearch = () => {
    setPage(1);
    fetchCompanies({ page: 1, showLoading: true });
  };

  const onReset = () => {
    setQ("");
    setIndustry("all");
    setSizeMin(undefined);
    setSizeMax(undefined);
    setFoundedFrom(undefined);
    setFoundedTo(undefined);
    setIncludeDeleted(false);
    setSort("name:asc");
    setCategory("all");
    setPage(1);
    fetchCompanies({ page: 1, showLoading: true });
  };

  const handlePrevPage = () => {
    if (page <= 1 || loading) return;
    fetchCompanies({ page: page - 1, showLoading: true });
  };

  const handleNextPage = () => {
    if (page >= totalPages || loading) return;
    fetchCompanies({ page: page + 1, showLoading: true });
  };

  return (
    <>
      <div className={"mx-auto w-[70%]"}>
        {/* 🔎 Search Bar (kết nối BE) */}
        <SearchBar
          q={q}
          setQ={setQ}
          industry={industry}
          setIndustry={setIndustry}
          sizeMin={sizeMin}
          setSizeMin={setSizeMin}
          sizeMax={sizeMax}
          setSizeMax={setSizeMax}
          foundedFrom={foundedFrom}
          setFoundedFrom={setFoundedFrom}
          foundedTo={foundedTo}
          setFoundedTo={setFoundedTo}
          includeDeleted={includeDeleted}
          setIncludeDeleted={setIncludeDeleted}
          sort={sort}
          setSort={setSort}
          industries={industries}
          onSearch={onSearch}
          onReset={onReset}
        />
      </div>
      <div className={"mx-auto w-[70%]"}>
        <h3 className="mb-5 text-2xl font-semibold text-pink-500">
          Danh sách các company
        </h3>

        {/* Bộ lọc nhanh theo ngành (từ data thực tế) */}
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`rounded-full px-4 py-1 text-sm ${
                category === cat.key
                  ? "bg-pink-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* States */}
        {loading && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl bg-gray-100"
              />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="rounded-lg border bg-white p-4 text-gray-600">
            Chưa có công ty nào khớp bộ lọc.
          </div>
        )}

        {/* List công ty */}
        {!loading && !error && filtered.length > 0 && (
          <>
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((c) => (
                <CompanyCard
                  key={c.id}
                  c={c}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-6 flex flex-col items-center justify-between gap-3 md:flex-row">
              <div className="text-sm text-gray-600">
                Trang {page}/{totalPages} • Tổng {total} company
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevPage}
                  disabled={page <= 1 || loading}
                  className={`h-9 rounded-full px-4 text-sm ${
                    page <= 1 || loading
                      ? "cursor-not-allowed bg-gray-100 text-gray-400"
                      : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50"
                  }`}
                >
                  ← Trước
                </button>
                <button
                  onClick={handleNextPage}
                  disabled={page >= totalPages || loading}
                  className={`h-9 rounded-full px-4 text-sm ${
                    page >= totalPages || loading
                      ? "cursor-not-allowed bg-gray-100 text-gray-400"
                      : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50"
                  }`}
                >
                  Sau →
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CompaniesHomePage;
