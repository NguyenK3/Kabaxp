"use client";
import * as React from "react";
import { toast } from "sonner";
import {
  RecommendCandidatesFilters,
  recommendCandidatesNoAI,
} from "@/components/admins/home/company/jobs.recommend";

export function RecommendCandidatesPanel({ jobId }: { jobId: number }) {
  const [loading, setLoading] = React.useState(false);
  const [rawText, setRawText] = React.useState<string | null>(null);
  const [items, setItems] = React.useState<any[] | null>(null);

  // defaults: FE phải gửi đủ field (tránh schema parse fail)
  const [filters, setFilters] = React.useState<RecommendCandidatesFilters>({
    limit: 50,
    includeApplied: false,
    stages: [],
    minSkillCoverage: 0.3,
    excludeUserIds: [],
    requireResumeParsing: true,
  });

  async function run() {
    setLoading(true);
    setRawText(null);
    setItems(null);

    try {
      const result = await recommendCandidatesNoAI(jobId, filters);

      if (result.items?.length) {
        setItems(result.items);
        toast.success(`Đã gợi ý ${result.items.length} ứng viên`);
      } else {
        setRawText(result.rawText ?? "(empty)");
        toast.message("Backend trả về raw text (không parse được JSON)");
      }
    } catch (e) {
      console.error(e);
      toast.error("Gợi ý ứng viên thất bại");
      setRawText(String((e as any)?.message ?? e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button
          className="rounded-lg border px-3 py-2"
          onClick={run}
          disabled={loading}
        >
          {loading ? "Đang gợi ý..." : "Gợi ý ứng viên"}
        </button>

        <label className="flex items-center gap-2 text-sm">
          Limit
          <input
            className="w-20 rounded border px-2 py-1"
            type="number"
            value={filters.limit}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                limit: Math.max(1, Number(e.target.value || 1)),
              }))
            }
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          Include applied
          <input
            type="checkbox"
            checked={filters.includeApplied}
            onChange={(e) =>
              setFilters((f) => ({ ...f, includeApplied: e.target.checked }))
            }
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          Require resume parsing
          <input
            type="checkbox"
            checked={filters.requireResumeParsing}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                requireResumeParsing: e.target.checked,
              }))
            }
          />
        </label>
      </div>

      {/* RESULTS */}
      {items?.length ? (
        <div className="space-y-2">
          {items.map((it, idx) => (
            <div
              key={it.userId ?? idx}
              className="rounded-lg border p-3"
            >
              <div className="font-medium">
                User #{it.userId}{" "}
                {typeof it.score !== "undefined" ? (
                  <span className="text-sm opacity-70">
                    — score: {it.score}
                  </span>
                ) : null}
              </div>

              {Array.isArray(it.matchedSkills) && it.matchedSkills.length ? (
                <div className="mt-1 text-sm">
                  <span className="opacity-70">Matched skills:</span>{" "}
                  {it.matchedSkills.join(", ")}
                </div>
              ) : null}

              {Array.isArray(it.reasons) && it.reasons.length ? (
                <ul className="mt-2 list-disc pl-5 text-sm">
                  {it.reasons.slice(0, 5).map((r: string, i: number) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {/* RAW FALLBACK */}
      {rawText ? (
        <pre className="whitespace-pre-wrap rounded-lg border p-3 text-xs">
          {rawText}
        </pre>
      ) : null}
    </div>
  );
}
