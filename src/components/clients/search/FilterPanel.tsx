"use client";

import React from "react";
import {
  Briefcase,
  Clock,
  Coins,
  DollarSign,
  Gift,
  GraduationCap,
  Home,
  Laptop,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { expOptions } from "@/components/clients/search/mockData";
import { Button, Chip, Input } from "@heroui/react";
import CollapsibleSection from "@/components/clients/search/CollapsibleSection";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

export type WorkKey = "remote" | "hybrid" | "on_site" | "full_time";

export type PanelPayload = {
  categories: Set<string>;
  exp: string;
  salary: { min: string; max: string };
  work: Record<WorkKey, boolean>;
  benefits: Set<string>;
};

type CurrencyCode = "VND" | "USD" | "EUR";

type CategoryOption = {
  value: string;
  label: string;
};

const CURRENCY_OPTIONS: CurrencyCode[] = ["VND", "USD", "EUR"];

function FilterPanel({
  onApply,
  categories,
}: {
  onApply?: (payload: PanelPayload) => void;
  categories: CategoryOption[];
}) {
  const [selectedCategories, setSelectedCategories] = React.useState<
    Set<string>
  >(new Set(["all"]));
  const [exp, setExp] = React.useState("all");
  const [salary, setSalary] = React.useState<{ min: string; max: string }>({
    min: "",
    max: "",
  });
  const [currency, setCurrency] = React.useState<CurrencyCode>("VND");
  const [work, setWork] = React.useState<Record<WorkKey, boolean>>({
    remote: false,
    hybrid: false,
    on_site: false,
    full_time: false,
  });
  const [selectedBenefits, setSelectedBenefits] = React.useState<Set<string>>(
    new Set()
  );

  const benefitsList = [
    { key: "health_insurance", label: "Bảo hiểm sức khoẻ", Icon: ShieldCheck },
    { key: "13th_salary", label: "Lương tháng 13", Icon: Gift },
    { key: "stock_option", label: "Cổ phiếu ESOP", Icon: Coins },
    { key: "training_budget", label: "Ngân sách đào tạo", Icon: GraduationCap },
    { key: "paid_leave", label: "Nghỉ phép có lương", Icon: Clock },
    { key: "remote_allowance", label: "Trợ cấp remote", Icon: Laptop },
  ] as const;

  // ====== categories từ backend + option "Tất cả" ======
  const categoriesWithAll = React.useMemo(
    () =>
      categories && categories.length
        ? categories.some((c) => c.value === "all")
          ? categories
          : [{ value: "all", label: "Tất cả" }, ...categories]
        : [{ value: "all", label: "Tất cả" }],
    [categories]
  );

  // Gom state hiện tại thành payload
  const buildPayload = React.useCallback(
    (): PanelPayload => ({
      categories: selectedCategories,
      exp,
      salary,
      work,
      benefits: selectedBenefits,
    }),
    [selectedCategories, exp, salary, work, selectedBenefits]
  );

  // ⚠️ Quan trọng: chỉ gọi onApply SAU render
  const didMountRef = React.useRef(false);
  React.useEffect(() => {
    if (!onApply) return;

    // Bỏ lần chạy đầu tiên để tránh gọi API ngay khi chưa chọn filter
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    onApply(buildPayload());
  }, [buildPayload, onApply]);

  // chuẩn hoá số tiền dương
  const normalizePositiveMoney = (raw: string): string | null => {
    const trimmed = raw.trim();
    if (!trimmed) return "";
    const num = Number(trimmed);
    if (!Number.isFinite(num)) return null;
    if (num <= 0) return null;
    return String(Math.floor(num));
  };

  type ToggleFn = (value: string, nextChecked?: boolean) => void;

  // ========== CATEGORY ==========
  const toggleCategory: ToggleFn = (value, nextChecked) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      const isSelected = next.has(value);
      const willSelect = nextChecked ?? !isSelected;

      if (value === "all") {
        next.clear();
        if (willSelect) next.add("all");
      } else {
        next.delete("all");
        if (willSelect) next.add(value);
        else next.delete(value);
        if (next.size === 0) next.add("all");
      }

      return next;
    });
  };

  // ========== BENEFITS ==========
  const toggleBenefit: ToggleFn = (value, nextChecked) => {
    setSelectedBenefits((prev) => {
      const next = new Set(prev);
      const shouldAdd = nextChecked ?? !next.has(value);
      if (shouldAdd) next.add(value);
      else next.delete(value);
      return next;
    });
  };

  // ========== WORK TYPE ==========
  const toggleWork = (key: WorkKey) => {
    setWork((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleExpChange = (value: string) => {
    setExp(value);
  };

  const handleSalaryMinChange = (raw: string) => {
    const trimmed = raw.trim();

    if (!trimmed) {
      setSalary((prev) => ({ ...prev, min: "" }));
      return;
    }

    const norm = normalizePositiveMoney(trimmed);
    if (norm === null) {
      toast.warning(
        "Mức lương tối thiểu phải là số dương. Bộ lọc này sẽ không được áp dụng."
      );
      setSalary((prev) => ({ ...prev, min: "" }));
      return;
    }

    setSalary((prev) => {
      const min = norm;
      let max = prev.max;
      if (max && Number(min) > Number(max)) {
        max = min;
        toast.info(
          "Lương tối thiểu lớn hơn lương tối đa, hệ thống đã điều chỉnh lương tối đa bằng lương tối thiểu."
        );
      }
      return { min, max };
    });
  };

  const handleSalaryMaxChange = (raw: string) => {
    const trimmed = raw.trim();

    if (!trimmed) {
      setSalary((prev) => ({ ...prev, max: "" }));
      return;
    }

    const norm = normalizePositiveMoney(trimmed);
    if (norm === null) {
      toast.warning(
        "Mức lương tối đa phải là số dương. Bộ lọc này sẽ không được áp dụng."
      );
      setSalary((prev) => ({ ...prev, max: "" }));
      return;
    }

    setSalary((prev) => {
      const max = norm;
      let min = prev.min;
      if (min && Number(max) < Number(min)) {
        min = max;
        toast.info(
          "Lương tối đa nhỏ hơn lương tối thiểu, hệ thống đã điều chỉnh lương tối thiểu bằng lương tối đa."
        );
      }
      return { min, max };
    });
  };

  const handleCurrencyChange = (val: CurrencyCode) => {
    setCurrency(val);
    toast.info(`Đơn vị tiền tệ: ${val}. Giá trị nhập vẫn tính theo "triệu".`);
    // currency chỉ phục vụ UI, không ảnh hưởng payload gửi lên backend
  };

  const resetAll = () => {
    setSelectedCategories(new Set<string>(["all"]));
    setExp("all");
    setSalary({ min: "", max: "" });
    setCurrency("VND");
    setWork({ remote: false, hybrid: false, on_site: false, full_time: false });
    setSelectedBenefits(new Set<string>());
    toast.info("Đã xoá toàn bộ bộ lọc.");
  };

  // summary chips
  const chips: Array<{ key: string; label: string; onClear: () => void }> = [];
  selectedCategories.forEach((c) => {
    if (c === "all") return;
    const item = categoriesWithAll.find((x) => x.value === c);
    if (item)
      chips.push({
        key: `cat-${c}`,
        label: item.label,
        onClear: () => toggleCategory(c),
      });
  });
  if (exp !== "all")
    chips.push({
      key: `exp-${exp}`,
      label: expOptions.find((e) => e.value === exp)?.label || "Kinh nghiệm",
      onClear: () => handleExpChange("all"),
    });
  if (salary.min)
    chips.push({
      key: "smin",
      label: `≥ ${salary.min} ${currency}`,
      onClear: () => handleSalaryMinChange(""),
    });
  if (salary.max)
    chips.push({
      key: "smax",
      label: `≤ ${salary.max} ${currency}`,
      onClear: () => handleSalaryMaxChange(""),
    });
  (Object.entries(work) as Array<[WorkKey, boolean]>).forEach(([k, v]) => {
    if (v)
      chips.push({
        key: `work-${k}`,
        label: k.replace("_", "-"),
        onClear: () => toggleWork(k),
      });
  });
  selectedBenefits.forEach((b) => {
    const it = benefitsList.find((x) => x.key === b);
    if (it)
      chips.push({
        key: `ben-${b}`,
        label: it.label,
        onClear: () => toggleBenefit(b),
      });
  });

  return (
    <div className="space-y-4">
      {/* summary */}
      <div className="rounded-2xl border border-sky-100 bg-white/70 p-3">
        <div className="mb-2 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-sky-600" />
          <div className="font-medium">Bộ lọc đã chọn</div>
        </div>
        {chips.length === 0 ? (
          <div className="text-foreground/60 text-sm">
            Chưa chọn bộ lọc nào.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <Chip
                key={c.key}
                variant="flat"
                color="primary"
                endContent={
                  <button
                    onClick={c.onClear}
                    aria-label={`Bỏ ${c.label}`}
                    className="ml-1 opacity-70 hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                }
              >
                {c.label}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {/* Categories */}
      <CollapsibleSection
        title="Theo danh mục/ngành"
        Icon={Briefcase}
        defaultOpen
      >
        <div className="space-y-2">
          {categoriesWithAll.map((c) => (
            <label
              key={c.value}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-sky-100 bg-white/60 p-2 hover:bg-white"
            >
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-sky-600" />
                <span className="text-sm">{c.label}</span>
              </div>
              <Checkbox
                id={`cat-${c.value}`}
                checked={selectedCategories.has(c.value)}
                onCheckedChange={() => toggleCategory(c.value)}
              />
            </label>
          ))}
        </div>
      </CollapsibleSection>

      {/* Kinh nghiệm – gọn hơn */}
      <CollapsibleSection
        title="Kinh nghiệm"
        Icon={GraduationCap}
      >
        <RadioGroup
          value={exp}
          onValueChange={handleExpChange}
          className="flex flex-wrap gap-2"
        >
          {expOptions.map((r) => {
            const isActive = exp === r.value;
            return (
              <label
                key={r.value}
                className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all md:text-sm ${
                  isActive
                    ? "border-sky-500 bg-sky-50 text-sky-700 shadow-sm"
                    : "text-foreground/80 border-sky-100 bg-white/60 hover:bg-white"
                }`}
              >
                {r.value === "all" && (
                  <GraduationCap className="h-3.5 w-3.5 text-sky-600" />
                )}
                <span className="whitespace-nowrap">{r.label}</span>
                <RadioGroupItem
                  id={`exp-${r.value}`}
                  value={r.value}
                  className="sr-only"
                />
              </label>
            );
          })}
        </RadioGroup>
      </CollapsibleSection>

      {/* Salary + currency */}
      <CollapsibleSection
        title={`Mức lương (${currency})`}
        Icon={DollarSign}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              aria-label="Lương tối thiểu"
              placeholder="Tối thiểu"
              value={salary.min}
              onValueChange={handleSalaryMinChange}
              startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
            />
            <Input
              type="number"
              aria-label="Lương tối đa"
              placeholder="Tối đa"
              value={salary.max}
              onValueChange={handleSalaryMaxChange}
              startContent={<DollarSign className="h-4 w-4 text-sky-600" />}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="mr-1">Đơn vị tiền tệ:</span>
            {CURRENCY_OPTIONS.map((opt) => (
              <Button
                key={opt}
                size="sm"
                radius="full"
                variant={currency === opt ? "solid" : "flat"}
                className="h-7 px-3 text-xs"
                onPress={() => handleCurrencyChange(opt)}
              >
                {opt}
              </Button>
            ))}
          </div>

          <p className="text-[11px] text-slate-500">
            Giá trị nhập tính theo <strong>triệu</strong> {currency}. Ví dụ: 15
            =&gt; 15 triệu {currency}.
          </p>
        </div>
      </CollapsibleSection>

      {/* Work types */}
      <CollapsibleSection
        title="Hình thức làm việc"
        Icon={Home}
      >
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => toggleWork("remote")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.remote
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Laptop className="h-4 w-4 text-sky-600" />
            <span className="text-sm">Remote</span>
          </button>
          <button
            onClick={() => toggleWork("hybrid")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.hybrid
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Home className="h-4 w-4 text-sky-600" />
            <span className="text-sm">Hybrid</span>
          </button>
          <button
            onClick={() => toggleWork("on_site")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.on_site
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Home className="h-4 w-4 text-sky-600" />
            <span className="text-sm">On-site</span>
          </button>
          <button
            onClick={() => toggleWork("full_time")}
            className={`flex items-center gap-2 rounded-xl border p-2 ${
              work.on_site
                ? "border-sky-400 bg-sky-50"
                : "border-sky-100 bg-white/60 hover:bg-white"
            }`}
          >
            <Home className="h-4 w-4 text-sky-600" />
            <span className="text-sm">Full time</span>
          </button>
        </div>
      </CollapsibleSection>

      {/* Phúc lợi (hiện đang disable, nếu bật lại thì toggleBenefit đã an toàn) */}

      <div className="flex gap-2">
        <Button
          variant="flat"
          className="flex-1"
          onPress={resetAll}
        >
          Xoá lọc
        </Button>
      </div>
    </div>
  );
}

export default FilterPanel;
