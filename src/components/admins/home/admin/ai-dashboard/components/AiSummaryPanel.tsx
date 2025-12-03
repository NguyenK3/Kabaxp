"use client";

import { motion } from "motion/react";
import React from "react";
import type { AiAdminDashboardOutput } from "../types";

const TAG_LABELS: Record<string, string> = {
  growth: "Tăng trưởng",
  churn_risk: "Rủi ro churn",
  high_churn: "Churn cao",
  stable: "Ổn định",
  early_stage: "Giai đoạn đầu",
  mature: "Mature",
  revenue_up: "Doanh thu tăng",
  revenue_down: "Doanh thu giảm",
};

const TAG_CLASSES: Record<string, string> = {
  growth: "bg-emerald-500/10 text-emerald-300 border-emerald-500/40",
  churn_risk: "bg-amber-500/10 text-amber-300 border-amber-500/40",
  high_churn: "bg-red-500/10 text-red-300 border-red-500/40",
  stable: "bg-sky-500/10 text-sky-300 border-sky-500/40",
  early_stage: "bg-indigo-500/10 text-indigo-300 border-indigo-500/40",
  mature: "bg-violet-500/10 text-violet-300 border-violet-500/40",
  revenue_up: "bg-emerald-500/10 text-emerald-300 border-emerald-500/40",
  revenue_down: "bg-red-500/10 text-red-300 border-red-500/40",
};

type Props = {
  summary: AiAdminDashboardOutput | null;
};

export const AiSummaryPanel: React.FC<Props> = ({ summary }) => {
  if (!summary) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-400">
        Chưa bật phân tích AI cho dashboard năm nay.
      </div>
    );
  }

  const { highlights, growthInsights, risks, recommendations, tags } = summary;

  const isFallback = highlights?.[0]?.startsWith(
    "Không phân tích được dữ liệu từ AI"
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-950/80 to-slate-900/80 p-5 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-50">
            AI tóm tắt & gợi ý
          </h2>
          <p className="text-xs text-slate-400">
            Phân tích dựa trên toàn bộ số liệu thống kê backend.
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {(tags ?? []).map((tag) => (
            <span
              key={tag}
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                TAG_CLASSES[tag] ??
                "border-slate-600 bg-slate-700/60 text-slate-200"
              }`}
            >
              {TAG_LABELS[tag] ?? tag}
            </span>
          ))}
          {(!tags || tags.length === 0) && (
            <span className="inline-flex items-center rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] text-slate-300">
              Không có tag
            </span>
          )}
        </div>
      </div>

      {isFallback && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-200">
          <p className="font-medium">⚠️ AI chưa hoạt động đúng</p>
          <p className="mt-1 text-amber-100/90">
            Không phân tích được dữ liệu từ AI. Vui lòng kiểm tra cấu hình
            OpenRouter ở backend, sau đó load lại dashboard.
          </p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <SummaryBlock
          title="Điểm nổi bật"
          items={highlights}
        />
        <SummaryBlock
          title="Xu hướng tăng trưởng"
          items={growthInsights}
        />
        <SummaryBlock
          title="Rủi ro / Cảnh báo"
          items={risks}
        />
        <SummaryBlock
          title="Đề xuất hành động"
          items={recommendations}
        />
      </div>
    </motion.div>
  );
};

const SummaryBlock: React.FC<{ title: string; items?: string[] }> = ({
  title,
  items,
}) => {
  const list = items ?? [];
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h3>
      {list.length === 0 && (
        <p className="text-xs text-slate-500">Chưa có dữ liệu.</p>
      )}
      {list.length > 0 && (
        <ul className="space-y-1.5 text-xs text-slate-200">
          {list.map((item, idx) => (
            <li
              key={idx}
              className="flex gap-2"
            >
              <span className="mt-[5px] h-[5px] w-[5px] rounded-full bg-sky-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
