import React from "react";
import {
  BadgeCheck,
  Boxes,
  Brain,
  ChevronDown,
  Code2,
  Smartphone,
  Tag,
  Wifi,
} from "lucide-react";
import { Select, SelectItem } from "@heroui/react";

function iconForTag(t: string): React.ElementType {
  return t.includes("React Native")
    ? Smartphone
    : t.includes("React")
      ? Code2
      : t.includes("Next")
        ? Code2
        : t.includes("Node")
          ? Code2
          : t.includes("TypeScript")
            ? BadgeCheck
            : t.includes("Python")
              ? Code2
              : t.includes("AI")
                ? Brain
                : t.includes("Kubernetes")
                  ? Boxes
                  : t.includes("Microservices")
                    ? Boxes
                    : t.includes("Remote")
                      ? Wifi
                      : Tag;
}

function matchExpFilter(jobExp: string, value: string) {
  if (value === "all") return true;
  const years = parseInt(jobExp);
  switch (value) {
    case "lt1":
      return years < 1 || jobExp.includes("Dưới 1");
    case "1y":
      return years === 1;
    case "2y":
      return years === 2;
    case "3y":
      return years === 3;
    case "4y":
      return years === 4;
    case "5y":
      return years === 5;
    case "gt5":
      return years > 5 || jobExp.includes("+");
    default:
      return true;
  }
}

export type Option = { label: string; value: string };

function LabeledIconSelect({
  icon: Icon,
  label,
  selectedKey,
  onChange,
  items,
}: {
  icon: React.ElementType;
  label: string;
  selectedKey: string;
  onChange: (val: string) => void;
  items: Option[];
}) {
  return (
    <div className="relative isolate">
      <div className="flex min-h-12 items-center gap-2 truncate rounded-xl border border-sky-100 bg-white/80 p-2 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <Icon className="h-4 w-4 shrink-0 text-sky-600" />
        <Select
          aria-label={label}
          selectedKeys={new Set([selectedKey])}
          onSelectionChange={(keys) => {
            const [k] = Array.from(keys as Set<React.Key>);
            if (k) onChange(String(k));
          }}
          className="min-w-0 flex-1 rounded-2xl"
          startContent={<ChevronDown className="h-4 w-4" />}
          disallowEmptySelection
        >
          {items.map((o) => (
            <SelectItem
              key={o.value}
              className={"border-2 border-emerald-50 bg-white"}
            >
              {o.label}
            </SelectItem>
          ))}
        </Select>
      </div>
    </div>
  );
}

export { iconForTag, matchExpFilter, LabeledIconSelect };
