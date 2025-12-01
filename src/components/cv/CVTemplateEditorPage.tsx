"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";

import { TemplateStandard } from "@/components/cv/edit/DynamicTemplates";
import TemplateTwoPage from "@/components/cv/TemplateTwo";

type TemplateId = "std" | "std2";

type Props = {
  templateId: TemplateId;
};

const TEMPLATE_REGISTRY: Record<
  TemplateId,
  {
    name: string;
    subtitle: string;
    Component: React.ComponentType<any>;
  }
> = {
  std: {
    name: "Mẫu tiêu chuẩn",
    subtitle: "CV 2 cột tối giản, ATS-friendly",
    Component: TemplateStandard,
  },
  std2: {
    name: "Mẫu tiêu chuẩn 2",
    subtitle: "Hai cột, nhiều nội dung, tối ưu in ấn",
    Component: TemplateTwoPage,
  },
};

export default function CVTemplateEditorPage({ templateId }: Props) {
  const router = useRouter();

  // Nếu lỡ nhận templateId lạ thì fallback về std
  const meta = TEMPLATE_REGISTRY[templateId] ?? TEMPLATE_REGISTRY.std;
  const TemplateComp = meta.Component;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Header kết nối ngược về CVTemplatePage */}
      <header className="border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => router.push("/cv")} // 👉 sửa /cv thành route thật đang dùng cho CVTemplatePage
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại thư viện mẫu</span>
          </button>

          <div className="min-w-0 flex-1 px-3">
            <div className="truncate text-sm font-semibold text-slate-900">
              {meta.name}
            </div>
            <div className="truncate text-xs text-slate-500">
              {meta.subtitle}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-slate-500 sm:inline">
              AI đã được tích hợp sẵn trong template
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              <Sparkles className="h-3 w-3" />
              AI CV Builder
            </span>
          </div>
        </div>
      </header>

      {/* Nội dung template editor (TemplateStandard / TemplateTwoPage) */}
      <main className="flex-1">
        <TemplateComp />
      </main>
    </div>
  );
}
