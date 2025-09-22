// ==========================
// MegaMenu (Organism composed from atoms/molecules)
// ==========================
import { ChevronDown } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { KxSectionTitle } from "@/components/clients/home/atoms/KxAtoms";
import { KxList } from "@/components/clients/home/molecules/KxMolecules";
import { getIconForLabel } from "@/components/clients/home/helpers";
import { Image } from "@heroui/react";
import { MENU_DATA } from "@/components/clients/home/data";
import React from "react";
import { brand } from "@/components/clients/home/tokens/brand";

function MegaMenu({ kind }: { kind: keyof typeof MENU_DATA }) {
  const [open, setOpen] = React.useState(false);
  const data = MENU_DATA[kind];

  return (
    <div
      className="relative"
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center text-[15px] font-medium text-slate-700 hover:text-slate-900"
        onMouseEnter={() => setOpen(true)}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {kind === "jobs"
          ? "Việc làm"
          : kind === "cv"
            ? "Tạo CV"
            : kind === "tools"
              ? "Công cụ"
              : "Cẩm nang nghề nghiệp"}
        <ChevronDown className="ml-1 h-4 w-4 opacity-70" />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className={`min-w-auto absolute left-0 top-full mt-3 hidden w-fit max-w-[1000px] rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-xl ${brand.ring} backdrop-blur md:block`}
            onMouseEnter={() => setOpen(true)}
          >
            {/* jobs & cv layout */}
            {data.left && data.right && (
              <div className="grid auto-cols-auto grid-flow-col gap-x-10 gap-y-6">
                <div className="min-w-[200px]">
                  {data.left.map((section, idx) => (
                    <div
                      key={idx}
                      className={idx ? "mt-6" : ""}
                    >
                      {section.title && (
                        <KxSectionTitle accent={kind === "cv"}>
                          {section.title}
                        </KxSectionTitle>
                      )}
                      {section.items && <KxList items={section.items} />}
                    </div>
                  ))}
                </div>

                {data.right.map((col, i) => (
                  <div
                    key={i}
                    className="min-w-[220px]"
                  >
                    <KxSectionTitle>
                      {kind === "jobs"
                        ? i === 0
                          ? "VIỆC LÀM THEO VỊ TRÍ"
                          : "NHÓM NGÀNH PHỔ BIẾN"
                        : kind === "cv"
                          ? i === 0
                            ? "TÁC VỤ NHANH"
                            : "TÀI LIỆU LIÊN QUAN"
                          : "DANH MỤC"}
                    </KxSectionTitle>
                    <ul className="mt-3 space-y-2 text-[15px] text-slate-800">
                      {col.map((label, j) => {
                        const Icon = getIconForLabel(label);
                        return (
                          <li
                            key={j}
                            className="group flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 hover:border-slate-200 hover:bg-slate-50"
                          >
                            {Icon && (
                              <Icon className="h-5 w-5 text-green-600" />
                            )}
                            <span className="truncate">{label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* tools layout */}
            {data.full && (
              <div className="grid auto-cols-auto grid-flow-col gap-x-12 gap-y-6">
                {data.full.map((section, idx) => (
                  <div
                    key={idx}
                    className="min-w-[220px]"
                  >
                    {section.title && (
                      <KxSectionTitle>{section.title}</KxSectionTitle>
                    )}
                    <KxList items={section.items} />
                  </div>
                ))}
              </div>
            )}

            {/* guide layout */}
            {data.left && data.featureCards && (
              <div className="grid auto-cols-auto grid-flow-col gap-x-10 gap-y-6">
                <div className="min-w-[220px]">
                  {data.left.map((section, idx) => (
                    <div key={idx}>
                      {section.items && <KxList items={section.items} />}
                    </div>
                  ))}
                </div>
                <div className="min-w-[300px] max-w-[400px]">
                  <div className="text-sm font-semibold text-slate-600">
                    {data.featureCards.heading}
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-4">
                    {data.featureCards.items.map((p, i) => (
                      <a
                        key={i}
                        href="#"
                        className="flex gap-3 rounded-xl p-2 hover:bg-slate-50"
                      >
                        <Image
                          src={p.image}
                          alt=""
                          className="h-20 w-28 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <div className="line-clamp-2 text-[15px] font-semibold text-slate-800">
                            {p.title}
                          </div>
                          <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                            {p.excerpt}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                  <a
                    href="#"
                    className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold"
                    style={{ color: brand.green }}
                  >
                    Xem thêm bài viết nổi bật →
                  </a>
                </div>
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { MegaMenu };
