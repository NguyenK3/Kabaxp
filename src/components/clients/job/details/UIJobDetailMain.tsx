// // ===================== UIJobDetailMain.tsx (compat v2 – strict typings) =====================
// "use client";
//
// import React from "react";
// import Link from "next/link";
// import { motion } from "motion/react";
// import { Sparkles, ChevronRight, CheckCircle2, Circle } from "lucide-react";
// import { Button } from "@/components/ui/button";
//
// /**
//  * Job Detail UI Kit — compatible + accessible
//  * - Supports <Section header={...}> OR <Section title="..." ...>
//  * - Strong TS typings; no `any` indexing into HUES
//  * - High-contrast color tokens (AA), mobile-first, rich states
//  */
//
// // ---- Color tokens (AA+) ----
// export const HUES = {
//   sky: {
//     text: "text-sky-900",
//     plate: "bg-sky-50 text-sky-800 ring-sky-200",
//     ring: "ring-sky-200",
//     grad: "from-sky-600 to-cyan-600",
//   },
//   emerald: {
//     text: "text-emerald-900",
//     plate: "bg-emerald-50 text-emerald-800 ring-emerald-200",
//     ring: "ring-emerald-200",
//     grad: "from-emerald-600 to-teal-600",
//   },
//   violet: {
//     text: "text-violet-900",
//     plate: "bg-violet-50 text-violet-800 ring-violet-200",
//     ring: "ring-violet-200",
//     grad: "from-violet-600 to-fuchsia-600",
//   },
//   amber: {
//     text: "text-amber-950",
//     plate: "bg-amber-50 text-amber-900 ring-amber-200",
//     ring: "ring-amber-200",
//     grad: "from-amber-600 to-orange-600",
//   },
//   rose: {
//     text: "text-rose-900",
//     plate: "bg-rose-50 text-rose-800 ring-rose-200",
//     ring: "ring-rose-200",
//     grad: "from-rose-600 to-red-600",
//   },
// } as const;
//
// export type HueKey = keyof typeof HUES;
// export type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;
//
// // ---- Utils ----
// export function cx(...classes: (string | false | null | undefined)[]) {
//   return classes.filter(Boolean).join(" ");
// }
//
// export function letters(name?: string) {
//   const s = (name ?? "").trim();
//   if (!s) return "";
//   return s
//     .split(/\s+/)
//     .map((w) => w[0])
//     .slice(0, 2)
//     .join("")
//     .toUpperCase();
// }
//
// // ---- Primitives ----
// export function FocusRing({ className = "" }: { className?: string }) {
//   return (
//     <span
//       aria-hidden
//       className={cx(
//         "pointer-events-none absolute inset-0 rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-white transition-[ring-color]",
//         className
//       )}
//     />
//   );
// }
//
// export function IconPlate({
//   icon: Icon,
//   hue = "sky",
// }: {
//   icon: IconType;
//   hue?: HueKey;
// }) {
//   const h = HUES[hue];
//   return (
//     <span
//       className={cx(
//         "grid size-9 place-items-center rounded-lg ring-1",
//         h.plate
//       )}
//       aria-hidden
//     >
//       <Icon className="size-4" />
//     </span>
//   );
// }
//
// // ---- SectionHeader (standalone) ----
// export function SectionHeader({
//   icon: Icon = Sparkles,
//   title,
//   description,
//   hue = "sky",
//   actions,
// }: {
//   icon?: IconType;
//   title: string;
//   description?: string;
//   hue?: HueKey;
//   actions?: React.ReactNode;
// }) {
//   const h = HUES[hue];
//   return (
//     <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
//       <div className="flex items-start gap-3">
//         <IconPlate
//           icon={Icon}
//           hue={hue}
//         />
//         <div className="min-w-0">
//           <h3 className={cx("text-lg fonts-semibold leading-tight", h.text)}>
//             {title}
//           </h3>
//           {description && (
//             <p className="mt-1 text-sm text-neutral-600">{description}</p>
//           )}
//         </div>
//       </div>
//       {actions}
//     </div>
//   );
// }
//
// // ---- Section (dual API: header node OR built-in header props) ----
// type SectionBase = {
//   id?: string;
//   children: React.ReactNode;
//   padded?: boolean;
//   /** Even if you pass a custom header, we allow actions for layout consistency */
//   actions?: React.ReactNode;
// };
// type SectionWithHeaderNode = SectionBase & {
//   header: React.ReactNode;
//   title?: never;
//   description?: never;
//   icon?: never;
//   hue?: never;
// };
// type SectionWithBuiltInHeader = SectionBase & {
//   header?: never;
//   title?: string; // optional to keep usage permissive (will fallback to empty)
//   description?: string;
//   icon?: IconType;
//   hue?: HueKey;
// };
// export type SectionProps = SectionWithHeaderNode | SectionWithBuiltInHeader;
//
// export function Section(props: SectionProps) {
//   const { id, children, padded = true, actions } = props as SectionBase;
//   const headerNode =
//     "header" in props && props.header ? (
//       <div className="relative">
//         {props.header}
//         {actions}
//       </div>
//     ) : (
//       <SectionHeader
//         title={("title" in props && props.title ? props.title : "") as string}
//         description={
//           ("title" in props ? props.description : undefined) as
//             | string
//             | undefined
//         }
//         icon={
//           ("title" in props ? props.icon : undefined) as IconType | undefined
//         }
//         hue={("title" in props ? props.hue : undefined) as HueKey | undefined}
//         actions={actions}
//       />
//     );
//
//   return (
//     <motion.section
//       id={id}
//       initial={{ opacity: 0, y: 12 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.25 }}
//       transition={{ duration: 0.25 }}
//       className="overflow-hidden rounded-2xl border bg-white shadow-sm ring-1 ring-black/5"
//     >
//       {headerNode}
//       <div className={cx(padded && "p-5 sm:p-6")}>{children}</div>
//     </motion.section>
//   );
// }
//
// // ---- Content blocks ----
// export function Fact({
//   icon: Icon,
//   label,
//   value,
//   hint,
//   hue = "sky",
// }: {
//   icon: IconType;
//   label: string;
//   value: React.ReactNode;
//   hint?: string;
//   hue?: HueKey;
// }) {
//   const h = HUES[hue];
//   return (
//     <div
//       className={cx(
//         "group relative flex items-start gap-3 rounded-xl bg-white/90 p-3 ring-1",
//         h.ring
//       )}
//     >
//       <span className="mt-0.5">
//         <Icon className="size-5 text-neutral-500" />
//       </span>
//       <div className="min-w-0 leading-tight">
//         <div className="text-xs text-neutral-500">{label}</div>
//         <div className="truncate text-[15px] fonts-semibold text-neutral-900">
//           {value}
//         </div>
//         {hint && <div className="text-xs text-neutral-500">{hint}</div>}
//       </div>
//       <FocusRing className="group-focus-within:ring-sky-400 group-hover:ring-sky-300" />
//     </div>
//   );
// }
//
// export function Pill({
//   children,
//   hue = "sky",
//   size = "sm",
// }: {
//   children: React.ReactNode;
//   hue?: HueKey;
//   size?: "sm" | "md";
// }) {
//   const h = HUES[hue];
//   return (
//     <span
//       className={cx(
//         "inline-flex items-center rounded-full ring-1 ring-inset",
//         h.plate,
//         size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
//       )}
//     >
//       {children}
//     </span>
//   );
// }
//
// export function BulletCheck({ children }: { children: React.ReactNode }) {
//   return (
//     <li className="flex gap-3">
//       <CheckCircle2
//         className="mt-1 size-4 flex-none text-emerald-700"
//         aria-hidden
//       />
//       <span className="text-[15px] leading-6 text-neutral-800">{children}</span>
//     </li>
//   );
// }
//
// export function Bullets({
//   items,
//   icon,
// }: {
//   items: React.ReactNode[] | string[];
//   icon?: IconType;
// }) {
//   const Icon = icon ?? Circle;
//   return (
//     <ul
//       className="grid gap-2 pl-0"
//       role="list"
//     >
//       {items.map((t: any, i: number) => (
//         <li
//           key={i}
//           className="flex gap-3"
//         >
//           <Icon
//             className="mt-1 size-3.5 text-neutral-400"
//             aria-hidden
//           />
//           <span className="text-[15px] leading-6 text-neutral-800">{t}</span>
//         </li>
//       ))}
//     </ul>
//   );
// }
//
// export function Metric({
//   label,
//   value,
//   sub,
//   icon,
// }: {
//   label: string;
//   value: string;
//   sub?: string;
//   icon?: React.ReactNode;
// }) {
//   return (
//     <div className="rounded-xl border bg-white p-4 shadow-sm ring-1 ring-neutral-200">
//       <div className="mb-1 flex items-center gap-2 text-xs text-neutral-700">
//         {icon}
//         {label}
//       </div>
//       <div className="text-lg fonts-semibold text-neutral-900">{value}</div>
//       {sub && <div className="text-xs text-neutral-600">{sub}</div>}
//     </div>
//   );
// }
//
// export function Timeline({
//   steps,
// }: {
//   steps: { title: string; desc?: string; hint?: string }[];
// }) {
//   return (
//     <ol
//       className="relative ml-1 space-y-4 border-l pl-6"
//       aria-label="Quy trình"
//     >
//       {steps.map((s, i) => (
//         <li
//           key={i}
//           className="space-y-1"
//         >
//           <span
//             className="absolute -left-1.5 mt-[2px] grid size-3 place-items-center rounded-full bg-sky-600"
//             aria-hidden
//           >
//             <Circle className="size-2 text-white" />
//           </span>
//           <div className="fonts-medium text-neutral-900">{s.title}</div>
//           {s.desc && <div className="text-sm text-neutral-600">{s.desc}</div>}
//           {s.hint && <div className="text-xs text-neutral-500">{s.hint}</div>}
//         </li>
//       ))}
//     </ol>
//   );
// }
//
// export function KRow({
//   icon: Icon,
//   k,
//   v,
// }: {
//   icon: IconType;
//   k: string;
//   v: React.ReactNode;
// }) {
//   return (
//     <div className="flex items-start gap-3 text-sm text-neutral-800">
//       <Icon className="mt-0.5 size-4 text-neutral-500" />
//       <div className="flex-1">
//         <span className="text-neutral-500">{k}:</span>{" "}
//         <span className="fonts-medium text-neutral-900">{v}</span>
//       </div>
//     </div>
//   );
// }
//
// export function FeatureCard({
//   icon: Icon,
//   title,
//   desc,
//   children,
// }: {
//   icon: IconType;
//   title: string;
//   desc?: string;
//   children?: React.ReactNode;
// }) {
//   return (
//     <div className="rounded-2xl border bg-white p-4 ring-1 ring-neutral-200">
//       <div className="mb-2 flex items-center gap-2">
//         <Icon className="size-4 text-sky-700" />
//         <div className="text-sm fonts-semibold text-neutral-900">{title}</div>
//       </div>
//       {desc && <p className="mb-3 text-sm text-neutral-600">{desc}</p>}
//       {children}
//     </div>
//   );
// }
//
// // ---- Extras used by pages ----
// export function SkillBar({ name, value }: { name: string; value: number }) {
//   return (
//     <div
//       className="space-y-1"
//       aria-label={name}
//     >
//       <div className="flex items-center justify-between text-sm">
//         <span className="fonts-medium text-neutral-800">{name}</span>
//         <span className="text-neutral-500">{value}%</span>
//       </div>
//       <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
//         <div
//           className="h-full rounded-full bg-gradient-to-r from-sky-600 to-emerald-600"
//           style={{ width: `${value}%` }}
//         />
//       </div>
//     </div>
//   );
// }
//
// export function GradientTag({
//   children,
//   index = 0,
// }: {
//   children: React.ReactNode;
//   index?: number;
// }) {
//   const palettes = [
//     "from-emerald-50 to-emerald-100 text-emerald-900 ring-emerald-200",
//     "from-sky-50 to-sky-100 text-sky-900 ring-sky-200",
//     "from-rose-50 to-rose-100 text-rose-900 ring-rose-200",
//     "from-violet-50 to-violet-100 text-violet-900 ring-violet-200",
//     "from-amber-50 to-amber-100 text-amber-950 ring-amber-200",
//   ] as const;
//   const c = palettes[index % palettes.length];
//   return (
//     <span
//       className={cx(
//         "inline-flex items-center rounded-full bg-gradient-to-br px-3 py-1 text-sm ring-1 ring-inset",
//         c
//       )}
//     >
//       {children}
//     </span>
//   );
// }
//
// export function ColorBadge({
//   hue = "emerald",
//   children,
// }: {
//   hue?: HueKey;
//   children: React.ReactNode;
// }) {
//   const h = HUES[hue];
//   return (
//     <span
//       className={cx(
//         "inline-flex items-center rounded-full px-2.5 py-1 text-xs ring-1 ring-inset",
//         h.plate
//       )}
//     >
//       {children}
//     </span>
//   );
// }
//
// export function RelatedJobItem({
//   title,
//   company,
//   location,
//   salary,
// }: {
//   title: string;
//   company: string;
//   location: string;
//   salary: string;
// }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 8 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.4 }}
//       transition={{ duration: 0.2 }}
//       className="group flex items-start gap-3 rounded-xl p-2 hover:bg-neutral-50"
//     >
//       <div className="mt-0.5 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow-sm">
//         <span className="text-xs fonts-semibold">{letters(company)}</span>
//       </div>
//       <div className="min-w-0 flex-1">
//         <Link
//           href="#"
//           className="line-clamp-1 fonts-medium text-neutral-900 hover:underline"
//         >
//           {title}
//         </Link>
//         <p className="text-xs text-neutral-600">
//           {company} • {location}
//         </p>
//         <div className="mt-1 text-xs text-neutral-600">{salary}</div>
//       </div>
//       <Button
//         size="sm"
//         variant="ghost"
//         className="px-2"
//       >
//         Chi tiết <ChevronRight className="ml-1 size-4" />
//       </Button>
//     </motion.div>
//   );
// }

// ===================== UIJobDetailMain.tsx (compat v2.1 – bright hues) =====================
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Sparkles, ChevronRight, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Job Detail UI Kit — compatible + accessible
 * - Brighter, high-contrast color tokens + optional hue for KRow
 * - Supports <Section header={...}> OR <Section title="..." ...>
 * - Strong TS typings; no `any` indexing into HUES
 */

// ---- Color tokens (AA+) ----
export const HUES = {
  sky: {
    text: "text-sky-900",
    plate: "bg-sky-50 text-sky-800 ring-sky-200",
    ring: "ring-sky-200",
    grad: "from-sky-600 to-cyan-600",
    icon: "text-sky-700",
  },
  emerald: {
    text: "text-emerald-900",
    plate: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    ring: "ring-emerald-200",
    grad: "from-emerald-600 to-teal-600",
    icon: "text-emerald-700",
  },
  violet: {
    text: "text-violet-900",
    plate: "bg-violet-50 text-violet-800 ring-violet-200",
    ring: "ring-violet-200",
    grad: "from-violet-600 to-fuchsia-600",
    icon: "text-violet-700",
  },
  amber: {
    text: "text-amber-950",
    plate: "bg-amber-50 text-amber-900 ring-amber-200",
    ring: "ring-amber-200",
    grad: "from-amber-600 to-orange-600",
    icon: "text-amber-700",
  },
  rose: {
    text: "text-rose-900",
    plate: "bg-rose-50 text-rose-800 ring-rose-200",
    ring: "ring-rose-200",
    grad: "from-rose-600 to-red-600",
    icon: "text-rose-700",
  },
} as const;

export type HueKey = keyof typeof HUES;
export type IconType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// ---- Utils ----
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function letters(name?: string) {
  const s = (name ?? "").trim();
  if (!s) return "";
  return s
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// ---- Primitives ----
export function FocusRing({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        "pointer-events-none absolute inset-0 rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-white transition-[ring-color]",
        className
      )}
    />
  );
}

export function IconPlate({
  icon: Icon,
  hue = "sky",
  size = "md",
}: {
  icon: IconType;
  hue?: HueKey;
  size?: "sm" | "md";
}) {
  const h = HUES[hue];
  const dim = size === "sm" ? "size-7" : "size-9";
  const ic = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span
      className={cx("grid place-items-center rounded-lg ring-1", dim, h.plate)}
      aria-hidden
    >
      <Icon className={ic} />
    </span>
  );
}

// ---- SectionHeader (standalone) ----
export function SectionHeader({
  icon: Icon = Sparkles,
  title,
  description,
  hue = "sky",
  actions,
}: {
  icon?: IconType;
  title: string;
  description?: string;
  hue?: HueKey;
  actions?: React.ReactNode;
}) {
  const h = HUES[hue];
  return (
    <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <IconPlate
          icon={Icon}
          hue={hue}
        />
        <div className="min-w-0">
          <h3 className={cx("fonts-semibold text-lg leading-tight", h.text)}>
            {title}
          </h3>
          {description && (
            <p className="mt-1 text-sm text-neutral-600">{description}</p>
          )}
        </div>
      </div>
      {actions}
    </div>
  );
}

// ---- Section (dual API: header node OR built-in header props) ----
type SectionBase = {
  id?: string;
  children: React.ReactNode;
  padded?: boolean;
  /** Even if you pass a custom header, we allow actions for layout consistency */
  actions?: React.ReactNode;
};
type SectionWithHeaderNode = SectionBase & {
  header: React.ReactNode;
  title?: never;
  description?: never;
  icon?: never;
  hue?: never;
};
type SectionWithBuiltInHeader = SectionBase & {
  header?: never;
  title?: string; // optional to keep usage permissive (will fallback to empty)
  description?: string;
  icon?: IconType;
  hue?: HueKey;
};
export type SectionProps = SectionWithHeaderNode | SectionWithBuiltInHeader;

export function Section(props: SectionProps) {
  const { id, children, padded = true, actions } = props as SectionBase;
  const headerNode =
    "header" in props && props.header ? (
      <div className="relative">
        {props.header}
        {actions}
      </div>
    ) : (
      <SectionHeader
        title={("title" in props && props.title ? props.title : "") as string}
        description={
          ("title" in props ? props.description : undefined) as
            | string
            | undefined
        }
        icon={
          ("title" in props ? props.icon : undefined) as IconType | undefined
        }
        hue={("title" in props ? props.hue : undefined) as HueKey | undefined}
        actions={actions}
      />
    );

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden rounded-2xl border bg-white shadow-sm ring-1 ring-black/5"
    >
      {headerNode}
      <div className={cx(padded && "p-5 sm:p-6")}>{children}</div>
    </motion.section>
  );
}

// ---- Content blocks ----
export function Fact({
  icon: Icon,
  label,
  value,
  hint,
  hue = "sky",
}: {
  icon: IconType;
  label: string;
  value: React.ReactNode;
  hint?: string;
  hue?: HueKey;
}) {
  const h = HUES[hue];
  return (
    <div
      className={cx(
        "group relative flex items-start gap-3 rounded-xl bg-white/90 p-3 ring-1",
        h.ring
      )}
    >
      <span className="mt-0.5">
        <Icon className="size-5 text-neutral-500" />
      </span>
      <div className="min-w-0 leading-tight">
        <div className="text-xs text-neutral-500">{label}</div>
        <div className="truncate text-[15px] font-semibold text-neutral-900">
          {value}
        </div>
        {hint && <div className="text-xs text-neutral-500">{hint}</div>}
      </div>
      <FocusRing className="group-focus-within:ring-sky-400 group-hover:ring-sky-300" />
    </div>
  );
}

export function Pill({
  children,
  hue = "sky",
  size = "sm",
}: {
  children: React.ReactNode;
  hue?: HueKey;
  size?: "sm" | "md";
}) {
  const h = HUES[hue];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full ring-1 ring-inset",
        h.plate,
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
      )}
    >
      {children}
    </span>
  );
}

export function BulletCheck({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <CheckCircle2
        className="mt-1 size-4 flex-none text-emerald-700"
        aria-hidden
      />
      <span className="text-[15px] leading-6 text-neutral-800">{children}</span>
    </li>
  );
}

export function Bullets({
  items,
  icon,
}: {
  items: React.ReactNode[] | string[];
  icon?: IconType;
}) {
  const Icon = icon ?? Circle;
  return (
    <ul
      className="grid gap-2 pl-0"
      role="list"
    >
      {items.map((t: any, i: number) => (
        <li
          key={i}
          className="flex gap-3"
        >
          <Icon
            className="mt-1 size-3.5 text-neutral-400"
            aria-hidden
          />
          <span className="text-[15px] leading-6 text-neutral-800">{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Metric({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm ring-1 ring-neutral-200">
      <div className="mb-1 flex items-center gap-2 text-xs text-neutral-700">
        {icon}
        {label}
      </div>
      <div className="text-lg font-semibold text-neutral-900">{value}</div>
      {sub && <div className="text-xs text-neutral-600">{sub}</div>}
    </div>
  );
}

export function Timeline({
  steps,
}: {
  steps: { title: string; desc?: string; hint?: string }[];
}) {
  return (
    <ol
      className="relative ml-1 space-y-4 border-l pl-6"
      aria-label="Quy trình"
    >
      {steps.map((s, i) => (
        <li
          key={i}
          className="space-y-1"
        >
          <span
            className="absolute -left-1.5 mt-[2px] grid size-3 place-items-center rounded-full bg-sky-600"
            aria-hidden
          >
            <Circle className="size-2 text-white" />
          </span>
          <div className="font-medium text-neutral-900">{s.title}</div>
          {s.desc && <div className="text-sm text-neutral-600">{s.desc}</div>}
          {s.hint && <div className="text-xs text-neutral-500">{s.hint}</div>}
        </li>
      ))}
    </ol>
  );
}

export function KRow({
  icon: Icon,
  k,
  v,
  hue = "sky",
}: {
  icon: IconType;
  k: string;
  v: React.ReactNode;
  hue?: HueKey;
}) {
  const h = HUES[hue];
  return (
    <div className="flex items-start gap-3 text-sm text-neutral-800">
      <Icon className={cx("mt-0.5 size-4", h.icon)} />
      <div className="flex-1">
        <span className="text-neutral-500">{k}:</span>{" "}
        <span className="font-medium text-neutral-900">{v}</span>
      </div>
    </div>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  desc,
  children,
}: {
  icon: IconType;
  title: string;
  desc?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-white p-4 ring-1 ring-neutral-200">
      <div className="mb-2 flex items-center gap-2">
        <Icon className="size-4 text-sky-700" />
        <div className="text-sm font-semibold text-neutral-900">{title}</div>
      </div>
      {desc && <p className="mb-3 text-sm text-neutral-600">{desc}</p>}
      {children}
    </div>
  );
}

// ---- Extras used by pages ----
export function SkillBar({ name, value }: { name: string; value: number }) {
  return (
    <div
      className="space-y-1"
      aria-label={name}
    >
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-neutral-800">{name}</span>
        <span className="text-neutral-500">{value}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-600 to-emerald-600"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function GradientTag({
  children,
  index = 0,
}: {
  children: React.ReactNode;
  index?: number;
}) {
  const palettes = [
    "from-emerald-50 to-emerald-100 text-emerald-900 ring-emerald-200",
    "from-sky-50 to-sky-100 text-sky-900 ring-sky-200",
    "from-rose-50 to-rose-100 text-rose-900 ring-rose-200",
    "from-violet-50 to-violet-100 text-violet-900 ring-violet-200",
    "from-amber-50 to-amber-100 text-amber-950 ring-amber-200",
  ] as const;
  const c = palettes[index % palettes.length];
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full bg-gradient-to-br px-3 py-1 text-sm ring-1 ring-inset",
        c
      )}
    >
      {children}
    </span>
  );
}

export function ColorBadge({
  hue = "emerald",
  children,
}: {
  hue?: HueKey;
  children: React.ReactNode;
}) {
  const h = HUES[hue];
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs ring-1 ring-inset",
        h.plate
      )}
    >
      {children}
    </span>
  );
}

export function RelatedJobItem({
  title,
  company,
  location,
  salary,
  href = "#",
  hint,
}: {
  title: string;
  company: string;
  location: string;
  salary: string;
  href?: string;
  hint?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.2 }}
      className="group flex items-start gap-3 rounded-xl p-2 hover:bg-neutral-50"
    >
      <div className="mt-0.5 grid size-10 place-items-center rounded-lg bg-gradient-to-br from-sky-600 to-emerald-600 text-white shadow-sm">
        <span className="text-xs font-semibold">{letters(company)}</span>
      </div>
      <div className="min-w-0 flex-1">
        <Link
          href={href}
          className="line-clamp-1 font-medium text-neutral-900 hover:underline"
        >
          {title}
        </Link>
        <p className="text-xs text-neutral-600">
          {company} • {location}
        </p>
        <div className="mt-1 text-xs text-neutral-600">{salary}</div>
      </div>
      <Button
        size="sm"
        variant="ghost"
        className="px-2"
      >
        Chi tiết <ChevronRight className="ml-1 size-4" />
      </Button>
    </motion.div>
  );
}
