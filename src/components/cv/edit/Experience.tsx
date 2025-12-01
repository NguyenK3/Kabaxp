/* ---------- Experience ---------- */
import {
  ToolbarButton,
  uid,
  useItemSlot,
  useSlot,
} from "@/components/cv/edit/BlockEditorCore";
import { createPortal } from "react-dom";
import React from "react";
import { toast } from "sonner";

export type ExpItem = {
  id: string;
  period: string;
  role: string;
  company: string;
  bullets: string[];
};

const ensureIds = (arr: ExpItem[]) =>
  arr.map((it) => ({
    ...it,
    id: it.id ?? uid(),
    bullets: Array.isArray(it.bullets) ? it.bullets : [""],
  }));

export function useExpState(key: string, addEventName = "cv:exp:add") {
  // 1) Đọc localStorage và CHUẨN HOÁ id
  const [items, setItems] = React.useState<ExpItem[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return ensureIds(Array.isArray(parsed) ? parsed : []);
    } catch {
      return [];
    }
  });

  // 2) Seed từ template (chỉ khi đang rỗng) và CHUẨN HOÁ id
  React.useEffect(() => {
    const onSeed = (e: any) => {
      if (!items.length) setItems(ensureIds(e.detail?.items ?? []));
    };
    window.addEventListener("cv:exp:seed", onSeed);
    return () => window.removeEventListener("cv:exp:seed", onSeed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2b) Nếu dữ liệu cũ còn thiếu id, migrate một lần
  React.useEffect(() => {
    if (items.some((it) => !it.id)) setItems((arr) => ensureIds(arr));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 3) Lưu + phát trạng thái
  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      toast.error(
        "Không thể đọc dữ liệu kinh nghiệm làm việc từ trình duyệt. Bắt đầu với danh sách trống."
      );
    }
    window.dispatchEvent(
      new CustomEvent("cv:exp:state", { detail: { items } })
    );
  }, [items, key]);

  // Experience.tsx – trong useExpState(...)
  React.useEffect(() => {
    const onAdd = (e: any) =>
      setItems((arr) => {
        const base = {
          id: uid(),
          period: "YYYY–YYYY",
          role: "Vị trí",
          company: "Công ty",
          bullets: ["Mô tả công việc / thành tựu"],
        };
        const incoming = e?.detail?.item ?? e?.detail ?? {};
        const merged = {
          ...base,
          ...incoming,
          bullets:
            Array.isArray(incoming.bullets) && incoming.bullets.length
              ? incoming.bullets
              : base.bullets,
        };
        // ensure id & shape
        return ensureIds([...arr, merged]);
      });

    // chống đăng ký trùng như logic đang có
    const W = window as any;
    W.__cvExpSubs ??= new Set<string>();
    const subKey = `cv-exp:${key}::${addEventName}`;
    let installed = false;
    if (!W.__cvExpSubs.has(subKey)) {
      window.addEventListener(addEventName, onAdd as any);
      W.__cvExpSubs.add(subKey);
      installed = true;
    }
    return () => {
      if (installed) {
        window.removeEventListener(addEventName, onAdd as any);
        W.__cvExpSubs.delete(subKey);
      }
    };
  }, [addEventName, key]);

  return { items, setItems } as const;
}

// export function SectionExperience({ tplId }: { tplId: string }) {
//   // const slot = useSlot("experience", [tplId]);
//   const container = useSlot("experience", [tplId]);
//   const { items, setItems } = useExpState(`cv:exp:${tplId}`);
//   if (!container) return null;
//
//   return createPortal(
//     <>
//       {items.map((item, idx) => (
//         <ExpItemPortal
//           key={item.id}
//           tplId={tplId}
//           item={item}
//           idx={idx}
//           total={items.length}
//           setItems={setItems}
//           portalKey={item.id}
//         />
//       ))}
//     </>,
//     container
//     // <div
//     //   // data-noedit
//     //   className="relative my-2 rounded-lg border border-zinc-300 bg-white p-2"
//     // >
//     //   <div className="space-y-3">
//     //     {items.map((b, idx) => (
//     //       <div
//     //         key={b.id}
//     //         // className="relative rounded-lg border border-zinc-200 bg-white p-2.5"
//     //         className="group relative rounded-lg border border-zinc-200 bg-white p-2.5 pt-11"
//     //       >
//     //         {/*<div className="absolute -left-11 top-2 flex gap-1.5">*/}
//     //         {/*<div className="absolute -top-9 left-2 z-20 flex gap-1.5">*/}
//     //         <div className="absolute right-2 top-2 z-20 flex gap-1.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
//     //           <ToolbarButton title="Khối">≡</ToolbarButton>
//     //           <ToolbarButton
//     //             title="Lên"
//     //             onClick={() =>
//     //               setItems((arr) => {
//     //                 if (idx === 0) return arr;
//     //                 const cp = arr.slice();
//     //                 const [it] = cp.splice(idx, 1);
//     //                 cp.splice(idx - 1, 0, it);
//     //                 return cp;
//     //               })
//     //             }
//     //           >
//     //             ▲
//     //           </ToolbarButton>
//     //           <ToolbarButton
//     //             title="Xuống"
//     //             onClick={() =>
//     //               setItems((arr) => {
//     //                 if (idx === arr.length - 1) return arr;
//     //                 const cp = arr.slice();
//     //                 const [it] = cp.splice(idx, 1);
//     //                 cp.splice(idx + 1, 0, it);
//     //                 return cp;
//     //               })
//     //             }
//     //           >
//     //             ▼
//     //           </ToolbarButton>
//     //         </div>
//     //
//     //         {/*<div className="grid grid-cols-[180px_1fr] gap-4">*/}
//     //         {/*  <div className="text-[14px] text-zinc-800">*/}
//     //         {/*    <div*/}
//     //         {/*      contentEditable*/}
//     //         {/*      suppressContentEditableWarning*/}
//     //         {/*      className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"*/}
//     //         {/*      onInput={(e: any) =>*/}
//     //         {/*        setItems((arr) => {*/}
//     //         {/*          const cp = arr.slice();*/}
//     //         {/*          cp[idx] = {*/}
//     //         {/*            ...cp[idx],*/}
//     //         {/*            period: e.currentTarget.innerText,*/}
//     //         {/*          };*/}
//     //         {/*          return cp;*/}
//     //         {/*        })*/}
//     //         {/*      }*/}
//     //         {/*    >*/}
//     //         {/*      {b.period}*/}
//     //         {/*    </div>*/}
//     //         {/*  </div>*/}
//     //         {/*  <div>*/}
//     //         {/*    <div className="flex flex-wrap gap-2 text-[15px] fonts-semibold">*/}
//     //         {/*      <span*/}
//     //         {/*        contentEditable*/}
//     //         {/*        suppressContentEditableWarning*/}
//     //         {/*        className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"*/}
//     //         {/*        onInput={(e: any) =>*/}
//     //         {/*          setItems((arr) => {*/}
//     //         {/*            const cp = arr.slice();*/}
//     //         {/*            cp[idx] = {*/}
//     //         {/*              ...cp[idx],*/}
//     //         {/*              role: e.currentTarget.innerText,*/}
//     //         {/*            };*/}
//     //         {/*            return cp;*/}
//     //         {/*          })*/}
//     //         {/*        }*/}
//     //         {/*      >*/}
//     //         {/*        {b.role}*/}
//     //         {/*      </span>*/}
//     //         {/*      <span>•</span>*/}
//     //         {/*      <span*/}
//     //         {/*        contentEditable*/}
//     //         {/*        suppressContentEditableWarning*/}
//     //         {/*        className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"*/}
//     //         {/*        onInput={(e: any) =>*/}
//     //         {/*          setItems((arr) => {*/}
//     //         {/*            const cp = arr.slice();*/}
//     //         {/*            cp[idx] = {*/}
//     //         {/*              ...cp[idx],*/}
//     //         {/*              company: e.currentTarget.innerText,*/}
//     //         {/*            };*/}
//     //         {/*            return cp;*/}
//     //         {/*          })*/}
//     //         {/*        }*/}
//     //         {/*      >*/}
//     //         {/*        {b.company}*/}
//     //         {/*      </span>*/}
//     //         {/*    </div>*/}
//     //         {/*    <ul className="mt-1 list-disc pl-5 text-[14px]">*/}
//     //         {/*      {b.bullets.map((t, i) => (*/}
//     //         {/*        <li key={i}>*/}
//     //         {/*          <span*/}
//     //         {/*            contentEditable*/}
//     //         {/*            suppressContentEditableWarning*/}
//     //         {/*            className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"*/}
//     //         {/*            onInput={(e: any) =>*/}
//     //         {/*              setItems((arr) => {*/}
//     //         {/*                const cp = arr.slice();*/}
//     //         {/*                const text = e.currentTarget.innerText;*/}
//     //         {/*                cp[idx] = {*/}
//     //         {/*                  ...cp[idx],*/}
//     //         {/*                  bullets: cp[idx].bullets.map((x, k) =>*/}
//     //         {/*                    k === i ? text : x*/}
//     //         {/*                  ),*/}
//     //         {/*                };*/}
//     //         {/*                return cp;*/}
//     //         {/*              })*/}
//     //         {/*            }*/}
//     //         {/*            onKeyDown={(e: any) => {*/}
//     //         {/*              if (e.key === "Enter") {*/}
//     //         {/*                e.preventDefault();*/}
//     //         {/*                setItems((arr) => {*/}
//     //         {/*                  const cp = arr.slice();*/}
//     //         {/*                  cp[idx] = {*/}
//     //         {/*                    ...cp[idx],*/}
//     //         {/*                    bullets: [*/}
//     //         {/*                      ...cp[idx].bullets.slice(0, i + 1),*/}
//     //         {/*                      "",*/}
//     //         {/*                      ...cp[idx].bullets.slice(i + 1),*/}
//     //         {/*                    ],*/}
//     //         {/*                  };*/}
//     //         {/*                  return cp;*/}
//     //         {/*                });*/}
//     //         {/*              }*/}
//     //         {/*              if (*/}
//     //         {/*                e.key === "Backspace" &&*/}
//     //         {/*                e.currentTarget.innerText === ""*/}
//     //         {/*              ) {*/}
//     //         {/*                e.preventDefault();*/}
//     //         {/*                setItems((arr) => {*/}
//     //         {/*                  const cp = arr.slice();*/}
//     //         {/*                  cp[idx] = {*/}
//     //         {/*                    ...cp[idx],*/}
//     //         {/*                    bullets: cp[idx].bullets.filter(*/}
//     //         {/*                      (_, k) => k !== i*/}
//     //         {/*                    ),*/}
//     //         {/*                  };*/}
//     //         {/*                  return cp;*/}
//     //         {/*                });*/}
//     //         {/*              }*/}
//     //         {/*            }}*/}
//     //         {/*          >*/}
//     //         {/*            {t || "Mô tả công việc / thành tựu"}*/}
//     //         {/*          </span>*/}
//     //         {/*        </li>*/}
//     //         {/*      ))}*/}
//     //         {/*    </ul>*/}
//     //         {/*  </div>*/}
//     //         {/*</div>*/}
//     //         <div className="flex items-start justify-between gap-4">
//     //           <div>
//     //             <div
//     //               contentEditable
//     //               suppressContentEditableWarning
//     //               className="text-base fonts-semibold text-gray-900 outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//     //               onInput={(e: any) =>
//     //                 setItems((arr) => {
//     //                   const cp = [...arr];
//     //                   cp[idx] = { ...cp[idx], role: e.currentTarget.innerText };
//     //                   return cp;
//     //                 })
//     //               }
//     //             >
//     //               {b.role}
//     //             </div>
//     //             <div
//     //               contentEditable
//     //               suppressContentEditableWarning
//     //               className="text-[15px] text-gray-700 outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//     //               onInput={(e: any) =>
//     //                 setItems((arr) => {
//     //                   const cp = [...arr];
//     //                   cp[idx] = {
//     //                     ...cp[idx],
//     //                     company: e.currentTarget.innerText,
//     //                   };
//     //                   return cp;
//     //                 })
//     //               }
//     //             >
//     //               {b.company}
//     //             </div>
//     //           </div>
//     //
//     //           <div
//     //             contentEditable
//     //             suppressContentEditableWarning
//     //             className="shrink-0 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//     //             onInput={(e: any) =>
//     //               setItems((arr) => {
//     //                 const cp = [...arr];
//     //                 cp[idx] = { ...cp[idx], period: e.currentTarget.innerText };
//     //                 return cp;
//     //               })
//     //             }
//     //           >
//     //             {b.period}
//     //           </div>
//     //         </div>
//     //
//     //         <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-7 text-gray-700">
//     //           {b.bullets.map((t, i) => (
//     //             <li key={i}>
//     //               <span
//     //                 contentEditable
//     //                 suppressContentEditableWarning
//     //                 className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//     //                 onInput={(e: any) =>
//     //                   setItems((arr) => {
//     //                     const cp = [...arr];
//     //                     const text = e.currentTarget.innerText;
//     //                     cp[idx] = {
//     //                       ...cp[idx],
//     //                       bullets: cp[idx].bullets.map((x, k) =>
//     //                         k === i ? text : x
//     //                       ),
//     //                     };
//     //                     return cp;
//     //                   })
//     //                 }
//     //                 onKeyDown={(e: any) => {
//     //                   /* Enter = thêm dòng, Backspace = xoá dòng trống – giữ nguyên logic hiện tại */
//     //                 }}
//     //               >
//     //                 {t || "Mô tả công việc / thành tựu"}
//     //               </span>
//     //             </li>
//     //           ))}
//     //         </ul>
//     //         {/*<div className="absolute right-2 top-2 flex gap-1.5">*/}
//     //         <div className="absolute right-2 top-2 z-20 flex gap-1.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
//     //           <ToolbarButton
//     //             title="Lên"
//     //             onClick={() =>
//     //               setItems((arr) => {
//     //                 if (idx === 0) return arr;
//     //                 const cp = arr.slice();
//     //                 const [it] = cp.splice(idx, 1);
//     //                 cp.splice(idx - 1, 0, it);
//     //                 return cp;
//     //               })
//     //             }
//     //           >
//     //             ▲
//     //           </ToolbarButton>
//     //           <ToolbarButton
//     //             title="Xuống"
//     //             onClick={() =>
//     //               setItems((arr) => {
//     //                 if (idx === arr.length - 1) return arr;
//     //                 const cp = arr.slice();
//     //                 const [it] = cp.splice(idx, 1);
//     //                 cp.splice(idx + 1, 0, it);
//     //                 return cp;
//     //               })
//     //             }
//     //           >
//     //             ▼
//     //           </ToolbarButton>
//     //           <button
//     //             className="rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-[13px] fonts-semibold text-white hover:bg-emerald-700"
//     //             onClick={() =>
//     //               setItems((arr) => {
//     //                 const cp = arr.slice();
//     //                 cp.splice(idx + 1, 0, {
//     //                   id: uid(),
//     //                   period: "2022 – nay",
//     //                   role: "Vị trí",
//     //                   company: "Công ty",
//     //                   bullets: ["Mô tả"],
//     //                 });
//     //                 return cp;
//     //               })
//     //             }
//     //           >
//     //             + Thêm
//     //           </button>
//     //           <ToolbarButton
//     //             title="Xoá"
//     //             onClick={() =>
//     //               setItems((arr) => arr.filter((_, k) => k !== idx))
//     //             }
//     //           >
//     //             ✕
//     //           </ToolbarButton>
//     //         </div>
//     //       </div>
//     //     ))}
//     //   </div>
//     // </div>,
//     // slot
//   );
// }
export function SectionExperience({ tplId }: { tplId: string }) {
  const addEvt = `cv:exp:add:${tplId}`; // tên sự kiện riêng của template này
  const { items, setItems } = useExpState(`cv:exp:${tplId}`, addEvt);

  return (
    <>
      {items.map((item, idx) => (
        <ExpItemPortal
          key={item.id}
          tplId={tplId}
          item={item}
          idx={idx}
          total={items.length}
          setItems={setItems}
          portalKey={item.id}
        />
      ))}
    </>
  );
}

// ── Component con cho MỖI item: hook gọi ở top-level nên không phạm rule-of-hooks
function ExpItemPortal({
  tplId,
  item,
  idx,
  total,
  setItems,
  portalKey,
}: {
  tplId: string;
  item: ExpItem;
  idx: number;
  total: number;
  setItems: React.Dispatch<React.SetStateAction<ExpItem[]>>;
  portalKey: string;
}) {
  const slot = useItemSlot("experience", item.id, [tplId, total]);
  if (!slot) return null;

  return createPortal(
    <div className="group rounded-lg border border-gray-200/70 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div
            contentEditable
            suppressContentEditableWarning
            className="text-base font-semibold text-gray-900 outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
            onInput={(e: any) => {
              const text = (e.currentTarget as HTMLElement).innerText;
              setItems((arr) => {
                const cp = [...arr];
                cp[idx] = { ...cp[idx], role: text };
                return cp;
              });
            }}
          >
            {item.role}
          </div>
          <div
            contentEditable
            suppressContentEditableWarning
            className="text-[15px] text-gray-700 outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
            onInput={(e: any) => {
              const text = (e.currentTarget as HTMLElement).innerText;
              setItems((arr) => {
                const cp = [...arr];
                cp[idx] = { ...cp[idx], company: text };
                return cp;
              });
            }}
          >
            {item.company}
          </div>
        </div>

        <div
          contentEditable
          suppressContentEditableWarning
          className="shrink-0 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
          onInput={(e: any) => {
            const text = (e.currentTarget as HTMLElement).innerText;
            setItems((arr) => {
              const cp = [...arr];
              cp[idx] = { ...cp[idx], period: text };
              return cp;
            });
          }}
        >
          {item.period}
        </div>
      </div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-7 text-gray-700">
        {item.bullets.map((t, i) => (
          <li
            key={i}
            className="group/bullet relative"
          >
            <span
              contentEditable
              suppressContentEditableWarning
              data-edit-bullet
              data-idx={i}
              className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
              onInput={(e: any) => {
                const el = e.currentTarget as HTMLElement;
                const id = item.id;
                const idxBullet = i;
                const sel = window.getSelection();
                const anchor = sel?.focusOffset ?? el.textContent?.length ?? 0;

                setItems((arr) => {
                  const cp = [...arr];
                  const text = el.innerText;
                  const next = cp[idx].bullets.slice();
                  next[idxBullet] = text;
                  cp[idx] = { ...cp[idx], bullets: next };
                  return cp;
                });

                requestAnimationFrame(() => {
                  const root = document.querySelector(
                    `[data-cv-id="${id}"]`
                  ) as HTMLElement | null;
                  const target = root?.querySelector(
                    `[data-edit-bullet][data-idx="${idxBullet}"]`
                  ) as HTMLElement | null;
                  if (!target) return;
                  const range = document.createRange();
                  const len = (target.textContent || "").length;
                  const pos = Math.min(anchor, len);
                  const node = target.firstChild || target;
                  range.setStart(
                    node,
                    Math.min(pos, node.textContent?.length ?? 0)
                  );
                  range.collapse(true);
                  const s = window.getSelection();
                  s?.removeAllRanges();
                  s?.addRange(range);
                });
              }}
              onKeyDown={(e: any) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  setItems((arr) => {
                    const cp = [...arr];
                    const next = cp[idx].bullets.slice();
                    next.splice(i + 1, 0, "");
                    cp[idx] = { ...cp[idx], bullets: next };
                    return cp;
                  });
                }
                if (
                  e.key === "Backspace" &&
                  (e.currentTarget as HTMLElement).innerText.trim() === ""
                ) {
                  e.preventDefault();
                  setItems((arr) => {
                    const cp = [...arr];
                    const next = cp[idx].bullets.slice();
                    next.splice(i, 1);
                    cp[idx] = { ...cp[idx], bullets: next };
                    return cp;
                  });
                }
              }}
            >
              {t || "Mô tả công việc / thành tựu"}
            </span>

            {/* Nút thêm 1 bullet ngay dưới dòng hiện tại */}
            <button
              type="button"
              title="Thêm 1 bullet dưới dòng này"
              onClick={() =>
                setItems((arr) => {
                  const cp = [...arr];
                  const next = cp[idx].bullets.slice();
                  next.splice(i + 1, 0, "");
                  cp[idx] = { ...cp[idx], bullets: next };

                  requestAnimationFrame(() => {
                    const root = document.querySelector(
                      `[data-cv-id="${item.id}"]`
                    ) as HTMLElement | null;
                    const el = root?.querySelector(
                      `[data-edit-bullet][data-idx="${i + 1}"]`
                    ) as HTMLElement | null;
                    if (el) {
                      el.focus();
                      const s = window.getSelection();
                      s?.selectAllChildren(el);
                      s?.collapseToEnd();
                    }
                  });
                  return cp;
                })
              }
              className="ml-2 hidden rounded-md border border-emerald-700 bg-emerald-600 px-2 py-[2px] text-xs font-semibold text-white hover:bg-emerald-700 group-hover/bullet:inline-block"
            >
              + Thêm
            </button>
            {/* ✅ Nút xoá bullet hiện tại (đặt ngay cạnh nút + Thêm) */}
            <button
              type="button"
              title="Xoá bullet này"
              aria-label="Xoá bullet này"
              onClick={() =>
                setItems((arr) => {
                  const cp = [...arr];
                  const next = cp[idx].bullets.slice();

                  // xoá đúng dòng hiện tại
                  next.splice(i, 1);

                  // luôn giữ tối thiểu 1 bullet để dễ thao tác
                  if (next.length === 0) next.push("");

                  cp[idx] = { ...cp[idx], bullets: next };

                  // sau khi rerender, focus dòng kế cận (ưu tiên cùng vị trí i)
                  requestAnimationFrame(() => {
                    const root = document.querySelector(
                      `[data-cv-id="${item.id}"]`
                    ) as HTMLElement | null;
                    const targetIdx = i < next.length ? i : Math.max(0, i - 1);
                    const el = root?.querySelector(
                      `[data-edit-bullet][data-idx="${targetIdx}"]`
                    ) as HTMLElement | null;
                    if (el) {
                      el.focus();
                      const s = window.getSelection();
                      s?.selectAllChildren(el);
                      s?.collapseToEnd();
                    }
                  });

                  return cp;
                })
              }
              className="ml-1 hidden rounded-md border border-rose-700 bg-rose-600 px-2 py-[2px] text-xs font-semibold text-white hover:bg-rose-700 group-hover/bullet:inline-block"
            >
              Xoá
            </button>
          </li>
        ))}
      </ul>

      {/* Nút thao tác từng card */}
      <div className="absolute right-2 top-2 z-20 flex gap-1.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
        <ToolbarButton
          title="Lên"
          onClick={() =>
            setItems((arr) => {
              if (idx === 0) return arr;
              const cp = [...arr];
              const [it] = cp.splice(idx, 1);
              cp.splice(idx - 1, 0, it);
              return cp;
            })
          }
        >
          ▲
        </ToolbarButton>
        <ToolbarButton
          title="Xuống"
          onClick={() =>
            setItems((arr) => {
              if (idx === arr.length - 1) return arr;
              const cp = [...arr];
              const [it] = cp.splice(idx, 1);
              cp.splice(idx + 1, 0, it);
              return cp;
            })
          }
        >
          ▼
        </ToolbarButton>
        <button
          className="rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-[13px] font-semibold text-white hover:bg-emerald-700"
          // Experience.tsx – trong ExpItemPortal, handler của nút + Thêm (ở card)
          onClick={() =>
            setItems((arr) => {
              const cp = [...arr];
              cp.splice(idx + 1, 0, {
                id: uid(),
                period: "YYYY–YYYY",
                role: "Vị trí",
                company: "Công ty",
                bullets: ["Mô tả công việc / thành tựu"],
              });
              return cp;
            })
          }
        >
          + Thêm
        </button>
        <ToolbarButton
          title="Xoá"
          onClick={() => setItems((arr) => arr.filter((_, k) => k !== idx))}
        >
          ✕
        </ToolbarButton>
      </div>
    </div>,
    slot,
    portalKey
  );
}
