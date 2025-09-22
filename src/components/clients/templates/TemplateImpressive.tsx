import * as React from "react";

/** ===================== Types (khớp builder của bạn) ===================== */
type Experience = {
  role: string;
  company?: string;
  time?: string;
  bullets?: string[];
};
type Education = { degree: string; school?: string; time?: string };
type Award = { year?: string; title: string };
type Certificate = { year?: string; title: string };
type Activity = { title: string; desc?: string };

export type CVData = {
  name: string;
  title?: string;
  avatarUrl?: string;
  contacts?: Array<{ label?: string; value: string } | string>;
  summary?: string;
  experience?: Experience[];
  education?: Education[];
  skills?: string[];
  hobbies?: string[];
  awards?: Award[];
  certificates?: Certificate[];
  activities?: Activity[];
  reference?: string;
};

export type Theme = {
  primaryColor: string; // ex: "#2563EB"
  fontSize: number; // ex: 14..16
  lineHeight: number; // ex: 1.6..1.8
  radius: number; // border radius px
};

export type TemplateProps = { data: CVData; theme: Theme; className?: string };

/** ===================== Small helpers ===================== */
const alpha = (hex: string, a = 0.08) => {
  if (!hex?.startsWith("#")) return hex;
  const h = hex.slice(1);
  const r = parseInt(h.slice(0, 2), 16),
    g = parseInt(h.slice(2, 4), 16),
    b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};
const dot = (color: string) => (
  <span
    className="inline-block h-2 w-2 rounded"
    style={{ background: color }}
  />
);

function SectionHeading({
  color,
  children,
}: {
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      {dot(color)}
      <h2 className="text-[0.95em] font-semibold uppercase tracking-wide text-slate-900">
        {children}
      </h2>
    </div>
  );
}

function SafeContacts({
  items,
}: {
  items: (string | { value: string })[] | undefined;
}) {
  if (!items?.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9em] text-slate-700">
      {items.map((c, i) => (
        <li
          key={i}
          className="truncate"
        >
          {typeof c === "string" ? c : c.value}
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items }: { items: string[] | undefined }) {
  if (!items?.length) return null;
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.98em] text-slate-800">
      {items.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
  );
}

/** ========================================================================
 *  T1. Prime 2025 — stripe trái, 2fr/1fr, card mảnh (hiện đại/chuẩn ATS)
 * ======================================================================== */
export function TemplatePrime2025({ data, theme, className }: TemplateProps) {
  const accent = theme.primaryColor,
    soft = alpha(accent, 0.08);
  return (
    <div
      className={`relative h-full w-full overflow-hidden border border-black/5 bg-white shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
      }}
    >
      <div
        className="absolute left-0 top-0 h-full w-[6px]"
        style={{ background: accent }}
      />
      <header className="grid gap-4 border-b border-black/5 p-6 pl-8 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-slate-900">
            {data.name || "Họ tên"}
          </h1>
          {data.title && (
            <div className="mt-1 text-[0.95em] text-slate-600">
              {data.title}
            </div>
          )}
        </div>
        <SafeContacts items={data.contacts} />
        {data.summary && (
          <p className="col-span-full mt-1 text-[0.98em] text-slate-800">
            {data.summary}
          </p>
        )}
      </header>

      <main className="grid gap-6 p-6 pl-8 md:grid-cols-[2fr_1fr]">
        <div className="min-w-0">
          {!!data.experience?.length && (
            <section>
              <SectionHeading color={accent}>Kinh nghiệm</SectionHeading>
              <div className="mt-2 space-y-4">
                {data.experience!.map((ex, i) => (
                  <article
                    key={i}
                    className="rounded-xl border border-black/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-[1.05em] font-semibold text-slate-900">
                          {ex.role || "—"}
                          {ex.company && (
                            <span className="font-normal text-slate-600">
                              {" "}
                              · {ex.company}
                            </span>
                          )}
                        </h3>
                      </div>
                      {ex.time && (
                        <time className="shrink-0 rounded-full bg-slate-50 px-2 py-1 text-[12px] text-slate-700 ring-1 ring-black/5">
                          {ex.time}
                        </time>
                      )}
                    </div>
                    <Bullets items={ex.bullets} />
                  </article>
                ))}
              </div>
            </section>
          )}

          {!!data.activities?.length && (
            <section className="mt-6">
              <SectionHeading color={accent}>Hoạt động</SectionHeading>
              <div className="mt-2 space-y-2">
                {data.activities!.map((a, i) => (
                  <div key={i}>
                    <div className="font-medium text-slate-900">{a.title}</div>
                    {a.desc && (
                      <div className="text-[0.98em] text-slate-700">
                        {a.desc}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="min-w-0">
          {!!data.education?.length && (
            <section>
              <SectionHeading color={accent}>Học vấn</SectionHeading>
              <ul className="mt-2 space-y-2 text-[0.98em]">
                {data.education!.map((e, i) => (
                  <li
                    key={i}
                    className="rounded-lg border border-black/5 p-3"
                  >
                    <div className="font-medium text-slate-900">{e.degree}</div>
                    {e.school && (
                      <div className="text-slate-700">{e.school}</div>
                    )}
                    {e.time && <div className="text-slate-500">{e.time}</div>}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!!data.skills?.length && (
            <section className="mt-6">
              <SectionHeading color={accent}>Kỹ năng</SectionHeading>
              <ul className="mt-2 flex flex-wrap gap-2">
                {data.skills!.map((s, i) => (
                  <li
                    key={i}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 text-[12.5px] text-slate-700"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!!data.hobbies?.length && (
            <section className="mt-6">
              <SectionHeading color={accent}>Sở thích</SectionHeading>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.98em] text-slate-800">
                {data.hobbies!.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </section>
          )}
          {data.reference && (
            <section className="mt-6">
              <SectionHeading color={accent}>Người giới thiệu</SectionHeading>
              <div className="mt-2 rounded-xl border border-black/5 p-3 text-[0.98em] text-slate-800">
                {data.reference}
              </div>
            </section>
          )}
        </aside>
      </main>
      <div
        className="h-[6px] w-full"
        style={{ background: soft }}
      />
    </div>
  );
}

/** ========================================================================
 *  T2. Minimal One — 1 cột kiểu Harvard, sạch, dễ quét
 * ======================================================================== */
export function TemplateMinimalOne({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor;
  return (
    <div
      className={`h-full w-full border border-black/5 bg-white p-8 shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
      }}
    >
      <header className="border-b border-black/10 pb-3">
        <h1 className="text-4xl font-bold text-slate-900">
          {data.name || "Họ tên"}
        </h1>
        {data.title && (
          <div className="text-[0.95em] text-slate-600">{data.title}</div>
        )}
        <div className="mt-2 text-[0.92em]">
          <SafeContacts items={data.contacts} />
        </div>
      </header>

      {data.summary && (
        <p className="mt-4 text-[1.02em] text-slate-800">{data.summary}</p>
      )}

      {!!data.experience?.length && (
        <>
          <h2
            className="mt-6 text-lg font-semibold"
            style={{ color: c }}
          >
            Kinh nghiệm
          </h2>
          <div className="mt-1 space-y-4">
            {data.experience!.map((ex, i) => (
              <div key={i}>
                <div className="flex items-start justify-between gap-2">
                  <div className="font-medium">
                    {ex.role}
                    {ex.company && ` · ${ex.company}`}
                  </div>
                  {ex.time && (
                    <div className="text-xs text-slate-600">{ex.time}</div>
                  )}
                </div>
                <Bullets items={ex.bullets} />
              </div>
            ))}
          </div>
        </>
      )}

      {!!data.education?.length && (
        <>
          <h2
            className="mt-6 text-lg font-semibold"
            style={{ color: c }}
          >
            Học vấn
          </h2>
          <ul className="mt-1 space-y-1.5 text-[0.98em]">
            {data.education!.map((e, i) => (
              <li key={i}>
                <span className="font-medium">{e.degree}</span>
                {e.school && ` · ${e.school}`}{" "}
                {e.time && <span className="text-slate-600">— {e.time}</span>}
              </li>
            ))}
          </ul>
        </>
      )}

      {!!data.skills?.length && (
        <>
          <h2
            className="mt-6 text-lg font-semibold"
            style={{ color: c }}
          >
            Kỹ năng
          </h2>
          <div className="mt-1 flex flex-wrap gap-2">
            {data.skills!.map((s, i) => (
              <span
                key={i}
                className="rounded border border-black/10 px-2.5 py-1 text-[12.5px]"
              >
                {s}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** ========================================================================
 *  T3. Swiss Two-Col — lưới Thụy Sĩ, nhịp chữ mạnh, cột phụ hẹp
 * ======================================================================== */
export function TemplateSwiss({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor;
  return (
    <div
      className={`h-full w-full border border-black/5 bg-white p-6 shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
      }}
    >
      <div className="mb-4 grid gap-2 md:grid-cols-[2fr_1fr]">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {data.name || "Họ tên"}
          </h1>
          {data.title && <div className="text-slate-600">{data.title}</div>}
        </div>
        <div className="md:text-right">
          <SafeContacts items={data.contacts} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
        <div>
          {data.summary && <p className="text-slate-800">{data.summary}</p>}
          {!!data.experience?.length && (
            <>
              <h2
                className="mt-4 text-lg font-semibold"
                style={{ color: c }}
              >
                Kinh nghiệm
              </h2>
              <div className="mt-1 space-y-3">
                {data.experience!.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-black/10 p-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="font-medium">
                        {ex.role}
                        {ex.company && ` · ${ex.company}`}
                      </div>
                      {ex.time && (
                        <div className="text-xs text-slate-600">{ex.time}</div>
                      )}
                    </div>
                    <Bullets items={ex.bullets} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <aside>
          {!!data.education?.length && (
            <>
              <h2
                className="text-lg font-semibold"
                style={{ color: c }}
              >
                Học vấn
              </h2>
              <ul className="mt-1 space-y-1.5 text-[0.98em]">
                {data.education!.map((e, i) => (
                  <li
                    key={i}
                    className="rounded border border-black/10 p-2.5"
                  >
                    <div className="font-medium">{e.degree}</div>
                    {e.school && (
                      <div className="text-slate-700">{e.school}</div>
                    )}
                    {e.time && <div className="text-slate-500">{e.time}</div>}
                  </li>
                ))}
              </ul>
            </>
          )}
          {!!data.skills?.length && (
            <>
              <h2
                className="mt-4 text-lg font-semibold"
                style={{ color: c }}
              >
                Kỹ năng
              </h2>
              <ul className="mt-1 grid grid-cols-1 gap-1.5 text-[0.98em]">
                {data.skills!.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2"
                  >
                    {dot(c)}
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

/** ========================================================================
 *  T4. Timeline Pro — timeline dọc nổi bật kinh nghiệm
 * ======================================================================== */
export function TemplateTimelinePro({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor;
  return (
    <div
      className={`h-full w-full border border-black/5 bg-white p-6 shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
      }}
    >
      <header className="mb-3">
        <h1 className="text-3xl font-bold text-slate-900">
          {data.name || "Họ tên"}
        </h1>
        {data.title && <div className="text-slate-600">{data.title}</div>}
        <div className="mt-1">
          <SafeContacts items={data.contacts} />
        </div>
      </header>

      {!!data.summary && <p className="mb-4 text-slate-800">{data.summary}</p>}

      {!!data.experience?.length && (
        <section className="relative pl-5">
          <div className="absolute left-1 top-0 h-full w-px bg-black/10" />
          <h2
            className="mb-2 text-lg font-semibold"
            style={{ color: c }}
          >
            Kinh nghiệm
          </h2>
          <div className="space-y-4">
            {data.experience!.map((ex, i) => (
              <div
                key={i}
                className="relative"
              >
                <span
                  className="absolute -left-[6px] top-2 h-3 w-3 rounded-full"
                  style={{ background: c }}
                />
                <div className="flex items-start justify-between">
                  <div className="font-medium">
                    {ex.role}
                    {ex.company && ` · ${ex.company}`}
                  </div>
                  {ex.time && (
                    <div className="text-xs text-slate-600">{ex.time}</div>
                  )}
                </div>
                <Bullets items={ex.bullets} />
              </div>
            ))}
          </div>
        </section>
      )}

      {!!data.education?.length && (
        <>
          <h2
            className="mt-5 text-lg font-semibold"
            style={{ color: c }}
          >
            Học vấn
          </h2>
          <ul className="mt-1 space-y-1.5 text-[0.98em]">
            {data.education!.map((e, i) => (
              <li key={i}>
                <span className="font-medium">{e.degree}</span>
                {e.school && ` · ${e.school}`}{" "}
                {e.time && <span className="text-slate-600">— {e.time}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/** ========================================================================
 *  T5. Sidebar Soft — sidebar sáng 30%, card sạch (dịch vụ/marketing hợp)
 * ======================================================================== */
export function TemplateSidebarSoft({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor,
    bgSide = alpha(c, 0.05);
  return (
    <div
      className={`flex h-full w-full overflow-hidden border border-black/5 bg-white shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
      }}
    >
      <aside
        className="w-[30%] border-r border-black/10 p-5"
        style={{ background: bgSide }}
      >
        <h1 className="mb-1 text-2xl font-bold text-slate-900">
          {data.name || "Họ tên"}
        </h1>
        {data.title && <div className="text-slate-600">{data.title}</div>}
        <div className="mt-3 text-[0.95em] text-slate-700">
          <SafeContacts items={data.contacts} />
        </div>
        {!!data.skills?.length && (
          <>
            <h3
              className="mt-5 text-sm font-semibold"
              style={{ color: c }}
            >
              Kỹ năng
            </h3>
            <ul className="mt-1 grid grid-cols-1 gap-1.5 text-[0.95em]">
              {data.skills!.map((s, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2"
                >
                  {dot(c)}
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>
      <main className="flex-1 p-6">
        {data.summary && <p className="text-slate-800">{data.summary}</p>}
        {!!data.experience?.length && (
          <>
            <h2
              className="mt-4 text-lg font-semibold"
              style={{ color: c }}
            >
              Kinh nghiệm
            </h2>
            <div className="mt-1 space-y-3">
              {data.experience!.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-black/10 p-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="font-medium">
                      {ex.role}
                      {ex.company && ` · ${ex.company}`}
                    </div>
                    {ex.time && (
                      <div className="text-xs text-slate-600">{ex.time}</div>
                    )}
                  </div>
                  <Bullets items={ex.bullets} />
                </div>
              ))}
            </div>
          </>
        )}
        {!!data.education?.length && (
          <>
            <h2
              className="mt-4 text-lg font-semibold"
              style={{ color: c }}
            >
              Học vấn
            </h2>
            <ul className="mt-1 space-y-1.5 text-[0.98em]">
              {data.education!.map((e, i) => (
                <li key={i}>
                  <span className="font-medium">{e.degree}</span>
                  {e.school && ` · ${e.school}`}{" "}
                  {e.time && <span className="text-slate-600">— {e.time}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}

/** ========================================================================
 *  T6. Mono Elegant — đơn sắc, heading serif (ấn tượng/nhã)
 * ======================================================================== */
export function TemplateMonoElegant({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor;
  return (
    <div
      className={`h-full w-full border border-black/5 bg-white p-7 shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
        color: "#111827",
      }}
    >
      <header>
        <h1 className="font-serif text-4xl font-bold tracking-tight">
          {data.name || "Họ tên"}
        </h1>
        {data.title && (
          <div className="mt-0.5 font-serif text-[1.05em] text-slate-700">
            {data.title}
          </div>
        )}
        <div className="mt-2">
          <SafeContacts items={data.contacts} />
        </div>
      </header>

      {data.summary && <p className="mt-4 text-[1.02em]">{data.summary}</p>}

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <section>
          <h2
            className="font-serif text-lg font-semibold"
            style={{ color: c }}
          >
            Kinh nghiệm
          </h2>
          <div className="mt-1 space-y-3">
            {data.experience?.map((ex, i) => (
              <div key={i}>
                <div className="flex items-start justify-between">
                  <div className="font-medium">
                    {ex.role}
                    {ex.company && ` · ${ex.company}`}
                  </div>
                  {ex.time && (
                    <div className="text-xs text-slate-600">{ex.time}</div>
                  )}
                </div>
                <Bullets items={ex.bullets} />
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2
            className="font-serif text-lg font-semibold"
            style={{ color: c }}
          >
            Học vấn & Kỹ năng
          </h2>
          <ul className="mt-1 space-y-1.5 text-[0.98em]">
            {data.education?.map((e, i) => (
              <li key={i}>
                <span className="font-medium">{e.degree}</span>
                {e.school && ` · ${e.school}`}{" "}
                {e.time && <span className="text-slate-600">— {e.time}</span>}
              </li>
            ))}
          </ul>
          {!!data.skills?.length && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {data.skills!.map((s, i) => (
                <li
                  key={i}
                  className="rounded border border-black/10 px-2.5 py-1 text-[12.5px]"
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/** ========================================================================
 *  T7. Compact One — tối ưu 1 trang, spacing chặt, nhiều nội dung
 * ======================================================================== */
export function TemplateCompactOne({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor;
  return (
    <div
      className={`h-full w-full border border-black/5 bg-white p-5 shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: Math.max(12, theme.fontSize - 1),
        lineHeight: Math.max(1.45, theme.lineHeight - 0.1),
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {data.name || "Họ tên"}
          </h1>
          {data.title && <div className="text-slate-600">{data.title}</div>}
        </div>
        <div className="max-w-[60%] text-right">
          <SafeContacts items={data.contacts} />
        </div>
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <section>
          {data.summary && <p className="text-slate-800">{data.summary}</p>}
          {!!data.experience?.length && (
            <>
              <h2
                className="mt-2 text-sm font-semibold"
                style={{ color: c }}
              >
                Kinh nghiệm
              </h2>
              <div className="space-y-2">
                {data.experience!.map((ex, i) => (
                  <div key={i}>
                    <div className="flex items-start justify-between">
                      <div className="font-medium">
                        {ex.role}
                        {ex.company && ` · ${ex.company}`}
                      </div>
                      {ex.time && (
                        <div className="text-[11px] text-slate-600">
                          {ex.time}
                        </div>
                      )}
                    </div>
                    <Bullets items={ex.bullets} />
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
        <section>
          {!!data.education?.length && (
            <>
              <h2
                className="text-sm font-semibold"
                style={{ color: c }}
              >
                Học vấn
              </h2>
              <ul className="mt-1 space-y-1 text-[0.95em]">
                {data.education!.map((e, i) => (
                  <li key={i}>
                    <span className="font-medium">{e.degree}</span>
                    {e.school && ` · ${e.school}`}{" "}
                    {e.time && (
                      <span className="text-slate-600">— {e.time}</span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          {!!data.skills?.length && (
            <>
              <h2
                className="mt-2 text-sm font-semibold"
                style={{ color: c }}
              >
                Kỹ năng
              </h2>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {data.skills!.map((s, i) => (
                  <span
                    key={i}
                    className="rounded border border-black/10 px-2 py-0.5 text-[12px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

/** ========================================================================
 *  T8. Top Block — block màu phần đầu + avatar, phần thân tối giản
 * ======================================================================== */
export function TemplateTopBlock({ data, theme, className }: TemplateProps) {
  const c = theme.primaryColor,
    soft = alpha(c, 0.12);
  return (
    <div
      className={`h-full w-full overflow-hidden border border-black/5 bg-white shadow-sm ${className ?? ""}`}
      style={{
        borderRadius: theme.radius,
        fontSize: theme.fontSize,
        lineHeight: theme.lineHeight,
      }}
    >
      <div
        className="relative bg-white p-6"
        style={{ background: soft }}
      >
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 overflow-hidden rounded-full ring-2 ring-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="avatar"
              src={data.avatarUrl || "https://placehold.co/160x160?text=Avatar"}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              {data.name || "Họ tên"}
            </h1>
            {data.title && <div className="text-slate-700">{data.title}</div>}
            <div className="mt-1 text-[0.92em] text-slate-800">
              <SafeContacts items={data.contacts} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-2">
        <section className="min-w-0">
          {data.summary && <p className="text-slate-800">{data.summary}</p>}
          {!!data.experience?.length && (
            <>
              <h2
                className="mt-4 text-lg font-semibold"
                style={{ color: c }}
              >
                Kinh nghiệm
              </h2>
              <div className="mt-1 space-y-3">
                {data.experience!.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-black/10 p-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="font-medium">
                        {ex.role}
                        {ex.company && ` · ${ex.company}`}
                      </div>
                      {ex.time && (
                        <div className="text-xs text-slate-600">{ex.time}</div>
                      )}
                    </div>
                    <Bullets items={ex.bullets} />
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
        <aside className="min-w-0">
          {!!data.education?.length && (
            <>
              <h2
                className="text-lg font-semibold"
                style={{ color: c }}
              >
                Học vấn
              </h2>
              <ul className="mt-1 space-y-1.5 text-[0.98em]">
                {data.education!.map((e, i) => (
                  <li key={i}>
                    <span className="font-medium">{e.degree}</span>
                    {e.school && ` · ${e.school}`}{" "}
                    {e.time && (
                      <span className="text-slate-600">— {e.time}</span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}
          {!!data.skills?.length && (
            <>
              <h2
                className="mt-4 text-lg font-semibold"
                style={{ color: c }}
              >
                Kỹ năng
              </h2>
              <ul className="mt-1 flex flex-wrap gap-2">
                {data.skills!.map((s, i) => (
                  <li
                    key={i}
                    className="rounded-full border border-black/10 px-3 py-1 text-[12.5px]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

/** ===================== Registry gợi ý (thêm vào registry của bạn) ===================== */
export const CV_TEMPLATES: Record<
  string,
  React.ComponentType<TemplateProps>
> = {
  prime: TemplatePrime2025,
  minimal: TemplateMinimalOne,
  swiss: TemplateSwiss,
  timeline: TemplateTimelinePro,
  sidebar: TemplateSidebarSoft,
  mono: TemplateMonoElegant,
  compact: TemplateCompactOne,
  topblock: TemplateTopBlock,
  // nếu bạn đã có "impress-6" từ trước, vẫn có thể map song song:
  // "impress-6": TemplateImpressive6,
};
