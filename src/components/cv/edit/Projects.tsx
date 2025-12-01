// /* ---------- Projects ---------- */
// import { createPortal } from "react-dom";
// import {
//   ToolbarButton,
//   uid,
//   useSlot,
// } from "@/components/cv/edit/BlockEditorCore";
// import React from "react";
//
// export type ProjItem = {
//   id: string;
//   name: string;
//   role: string;
//   tech: string;
//   bullets: string[];
// };
//
// export function useProjState(key: string) {
//   const [items, setItems] = React.useState<ProjItem[]>(() => {
//     try {
//       return JSON.parse(localStorage.getItem(key) || "[]");
//     } catch (err) {
//       /* ignore */
//       return [];
//     }
//   });
//   React.useEffect(() => {
//     try {
//       localStorage.setItem(key, JSON.stringify(items));
//     } catch (err) {
//       /* ignore */
//     }
//   }, [items, key]);
//   return { items, setItems } as const;
// }
//
// export function SectionProjects({ tplId }: { tplId: string }) {
//   const slot = useSlot("projects", [tplId]);
//   const { items, setItems } = useProjState(`cv:projects:${tplId}`);
//   if (!slot) return null;
//
//   return createPortal(
//     <div
//       data-noedit
//       className="relative my-2 rounded-lg border border-zinc-300 bg-white p-2"
//     >
//       <div className="mb-2 border-b-2 border-zinc-900 px-2.5 py-1.5 text-sm fonts-bold">
//         DỰ ÁN
//         <span className="absolute right-2 top-2 flex gap-1.5">
//           <ToolbarButton
//             title="Lên"
//             onClick={() => setItems((a) => a)}
//           >
//             ▲
//           </ToolbarButton>
//           <ToolbarButton
//             title="Xuống"
//             onClick={() => setItems((a) => a)}
//           >
//             ▼
//           </ToolbarButton>
//           <button
//             className="rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-sm fonts-semibold text-white hover:bg-emerald-700"
//             onClick={() =>
//               setItems((a) => [
//                 ...a,
//                 {
//                   id: uid(),
//                   name: "Tên dự án",
//                   role: "Vai trò",
//                   tech: "Công nghệ",
//                   bullets: ["Mô tả"],
//                 },
//               ])
//             }
//           >
//             + Thêm
//           </button>
//         </span>
//       </div>
//
//       <div className="space-y-3">
//         {items.map((b, idx) => (
//           <div
//             key={b.id}
//             className="relative rounded-lg border border-zinc-200 bg-white p-2.5"
//           >
//             <div className="absolute -left-11 top-2 flex gap-1.5">
//               <ToolbarButton title="Khối">≡</ToolbarButton>
//               <ToolbarButton
//                 title="Lên"
//                 onClick={() =>
//                   setItems((arr) => {
//                     if (idx === 0) return arr;
//                     const cp = arr.slice();
//                     const [it] = cp.splice(idx, 1);
//                     cp.splice(idx - 1, 0, it);
//                     return cp;
//                   })
//                 }
//               >
//                 ▲
//               </ToolbarButton>
//               <ToolbarButton
//                 title="Xuống"
//                 onClick={() =>
//                   setItems((arr) => {
//                     if (idx === arr.length - 1) return arr;
//                     const cp = arr.slice();
//                     const [it] = cp.splice(idx, 1);
//                     cp.splice(idx + 1, 0, it);
//                     return cp;
//                   })
//                 }
//               >
//                 ▼
//               </ToolbarButton>
//             </div>
//
//             <div className="text-[15px] fonts-semibold">
//               <span
//                 contentEditable
//                 suppressContentEditableWarning
//                 className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                 onInput={(e: any) =>
//                   setItems((arr) => {
//                     const cp = arr.slice();
//                     cp[idx] = { ...cp[idx], name: e.currentTarget.innerText };
//                     return cp;
//                   })
//                 }
//               >
//                 {b.name}
//               </span>
//               <span className="mx-2">•</span>
//               <span
//                 contentEditable
//                 suppressContentEditableWarning
//                 className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                 onInput={(e: any) =>
//                   setItems((arr) => {
//                     const cp = arr.slice();
//                     cp[idx] = { ...cp[idx], role: e.currentTarget.innerText };
//                     return cp;
//                   })
//                 }
//               >
//                 {b.role}
//               </span>
//               <span className="mx-2 text-[13px] text-zinc-600">
//                 (
//                 <span
//                   contentEditable
//                   suppressContentEditableWarning
//                   className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                   onInput={(e: any) =>
//                     setItems((arr) => {
//                       const cp = arr.slice();
//                       cp[idx] = { ...cp[idx], tech: e.currentTarget.innerText };
//                       return cp;
//                     })
//                   }
//                 >
//                   {b.tech}
//                 </span>
//                 )
//               </span>
//             </div>
//
//             <ul className="mt-1 list-disc pl-5 text-[14px]">
//               {b.bullets.map((t, i) => (
//                 <li key={i}>
//                   <span
//                     contentEditable
//                     suppressContentEditableWarning
//                     className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                     onInput={(e: any) =>
//                       setItems((arr) => {
//                         const cp = arr.slice();
//                         const text = e.currentTarget.innerText;
//                         cp[idx] = {
//                           ...cp[idx],
//                           bullets: cp[idx].bullets.map((x, k) =>
//                             k === i ? text : x
//                           ),
//                         };
//                         return cp;
//                       })
//                     }
//                     onKeyDown={(e: any) => {
//                       if (e.key === "Enter") {
//                         e.preventDefault();
//                         setItems((arr) => {
//                           const cp = arr.slice();
//                           cp[idx] = {
//                             ...cp[idx],
//                             bullets: [
//                               ...cp[idx].bullets.slice(0, i + 1),
//                               "",
//                               ...cp[idx].bullets.slice(i + 1),
//                             ],
//                           };
//                           return cp;
//                         });
//                       }
//                       if (
//                         e.key === "Backspace" &&
//                         e.currentTarget.innerText === ""
//                       ) {
//                         e.preventDefault();
//                         setItems((arr) => {
//                           const cp = arr.slice();
//                           cp[idx] = {
//                             ...cp[idx],
//                             bullets: cp[idx].bullets.filter((_, k) => k !== i),
//                           };
//                           return cp;
//                         });
//                       }
//                     }}
//                   >
//                     {t || "Mô tả dự án / thành tựu"}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//
//             <div className="absolute right-2 top-2 flex gap-1.5">
//               <ToolbarButton
//                 title="Lên"
//                 onClick={() =>
//                   setItems((arr) => {
//                     if (idx === 0) return arr;
//                     const cp = arr.slice();
//                     const [it] = cp.splice(idx, 1);
//                     cp.splice(idx - 1, 0, it);
//                     return cp;
//                   })
//                 }
//               >
//                 ▲
//               </ToolbarButton>
//               <ToolbarButton
//                 title="Xuống"
//                 onClick={() =>
//                   setItems((arr) => {
//                     if (idx === arr.length - 1) return arr;
//                     const cp = arr.slice();
//                     const [it] = cp.splice(idx, 1);
//                     cp.splice(idx + 1, 0, it);
//                     return cp;
//                   })
//                 }
//               >
//                 ▼
//               </ToolbarButton>
//               <button
//                 className="rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-[13px] fonts-semibold text-white hover:bg-emerald-700"
//                 onClick={() =>
//                   setItems((arr) => {
//                     const cp = arr.slice();
//                     cp.splice(idx + 1, 0, {
//                       id: uid(),
//                       name: "Tên dự án",
//                       role: "Vai trò",
//                       tech: "Công nghệ",
//                       bullets: ["Mô tả"],
//                     });
//                     return cp;
//                   })
//                 }
//               >
//                 + Thêm
//               </button>
//               <ToolbarButton
//                 title="Xoá"
//                 onClick={() =>
//                   setItems((arr) => arr.filter((_, k) => k !== idx))
//                 }
//               >
//                 ✕
//               </ToolbarButton>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>,
//     slot
//   );
// }
/* ---------- Projects (final) ---------- */
import { createPortal } from "react-dom";
import {
  ToolbarButton,
  uid,
  useSlot,
} from "@/components/cv/edit/BlockEditorCore";
import React from "react";
import { toast } from "sonner";

export type ProjItem = {
  id: string;
  name: string; // Tên dự án
  role: string; // Vai trò
  tech: string; // Công nghệ / stack
  bullets: string[]; // mô tả / thành tựu
};

function normalize(input: any): ProjItem[] {
  const arr: any[] = Array.isArray(input) ? input : [];
  return arr.map((raw) => ({
    id: typeof raw?.id === "string" && raw.id ? raw.id : uid(),
    name: typeof raw?.name === "string" ? raw.name : "Tên dự án",
    role: typeof raw?.role === "string" ? raw.role : "Vai trò",
    tech: typeof raw?.tech === "string" ? raw.tech : "Công nghệ",
    bullets:
      Array.isArray(raw?.bullets) && raw.bullets.length ? raw.bullets : [""],
  }));
}

export function useProjState(key: string) {
  const [items, setItems] = React.useState<ProjItem[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return normalize(parsed);
    } catch {
      return [];
    }
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      toast.error(
        "Không thể lưu dự án làm việc nào vào trình duyệt. Thay đổi của bạn có thể không được lưu."
      );
    }
  }, [items, key]);
  return { items, setItems } as const;
}

function focusProjTitle(id: string) {
  requestAnimationFrame(() => {
    const el = document.querySelector(
      `[data-cv-proj="${id}"] [data-edit="name"]`
    ) as HTMLElement | null;
    if (!el) return;
    el.focus();
    const s = window.getSelection?.();
    if (s) {
      const r = document.createRange();
      r.selectNodeContents(el);
      s.removeAllRanges();
      s.addRange(r);
    }
  });
}

export function SectionProjects({ tplId }: { tplId: string }) {
  const slot = useSlot("projects", [tplId]); // tìm đúng slot thực trên template
  const { items, setItems } = useProjState(`cv:projects:${tplId}`);
  if (!slot) return null;

  const addAtEnd = () =>
    setItems((arr) => {
      const id = uid();
      const cp = [
        ...arr,
        {
          id,
          name: "Tên dự án",
          role: "Vai trò",
          tech: "Công nghệ",
          bullets: [""],
        },
      ];
      focusProjTitle(id);
      return cp;
    });

  const addAfter = (idx: number) =>
    setItems((arr) => {
      const cp = arr.slice();
      const id = uid();
      cp.splice(idx + 1, 0, {
        id,
        name: "Tên dự án",
        role: "Vai trò",
        tech: "Công nghệ",
        bullets: [""],
      });
      focusProjTitle(id);
      return cp;
    });

  const removeAt = (idx: number) =>
    setItems((arr) => {
      const cp = arr.slice();
      const nextId = cp[idx + 1]?.id ?? cp[idx - 1]?.id;
      cp.splice(idx, 1);
      if (nextId) focusProjTitle(nextId);
      return cp;
    });

  return createPortal(
    <div className="group relative mt-2">
      {/* + Thêm cấp section (luôn thấy để khởi tạo khi rỗng) */}
      <button
        type="button"
        className="absolute -top-8 right-0 z-30 rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-sm font-semibold text-white hover:bg-emerald-700"
        onClick={addAtEnd}
      >
        + Thêm
      </button>

      <div className="space-y-3">
        {items.map((p, idx) => (
          <div
            key={p.id}
            data-cv-proj={p.id}
            className="group/item relative rounded-lg border border-gray-200/70 p-4 pr-32"
          >
            {/* Toolbar từng dự án (ngoài vùng editable, không đè chữ) */}
            <div className="absolute right-3 top-3 z-30 flex gap-1 opacity-0 transition-opacity group-hover/item:opacity-100">
              <button
                className="rounded-md border border-emerald-700 bg-emerald-600 px-2 py-[2px] text-xs font-semibold text-white hover:bg-emerald-700"
                onClick={() => addAfter(idx)}
              >
                + Thêm
              </button>
              <ToolbarButton
                title="Xoá"
                onClick={() => removeAt(idx)}
              >
                ✕
              </ToolbarButton>
            </div>

            {/* Tiêu đề dự án */}
            <div className="text-base font-semibold text-gray-900">
              <span
                data-edit="name"
                contentEditable
                suppressContentEditableWarning
                className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
                onBlur={(e) => {
                  const text = (
                    e.currentTarget as HTMLElement
                  ).innerText.trim();
                  setItems((arr) => {
                    const cp = arr.slice();
                    cp[idx] = { ...cp[idx], name: text || "Tên dự án" };
                    return cp;
                  });
                }}
              >
                {p.name || "Tên dự án"}
              </span>
            </div>

            {/* Vai trò + công nghệ (meta) */}
            <div className="text-[15px] text-gray-700">
              <span
                contentEditable
                suppressContentEditableWarning
                className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
                onBlur={(e) => {
                  const text = (
                    e.currentTarget as HTMLElement
                  ).innerText.trim();
                  setItems((arr) => {
                    const cp = arr.slice();
                    cp[idx] = { ...cp[idx], role: text || "Vai trò" };
                    return cp;
                  });
                }}
              >
                {p.role || "Vai trò"}
              </span>
              <span className="text-gray-500"> • </span>
              <span className="text-[13px] text-gray-600">
                (
                <span
                  contentEditable
                  suppressContentEditableWarning
                  className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
                  onBlur={(e) => {
                    const text = (
                      e.currentTarget as HTMLElement
                    ).innerText.trim();
                    setItems((arr) => {
                      const cp = arr.slice();
                      cp[idx] = { ...cp[idx], tech: text || "Công nghệ" };
                      return cp;
                    });
                  }}
                >
                  {p.tech || "Công nghệ"}
                </span>
                )
              </span>
            </div>

            {/* Bullets mô tả */}
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-7 text-gray-700">
              {p.bullets.map((t, i) => (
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
                      const text = el.innerText; // đọc trước (tránh SyntheticEvent pooling)
                      setItems((arr) => {
                        const cp = arr.slice();
                        const next = cp[idx].bullets.slice();
                        next[i] = text;
                        cp[idx] = { ...cp[idx], bullets: next };
                        return cp;
                      });
                    }}
                    onKeyDown={(e: any) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        setItems((arr) => {
                          const cp = arr.slice();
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
                          const cp = arr.slice();
                          const next = cp[idx].bullets.slice();
                          next.splice(i, 1);
                          if (next.length === 0) next.push("");
                          cp[idx] = { ...cp[idx], bullets: next };
                          return cp;
                        });
                      }
                    }}
                  >
                    {t || "Mô tả dự án / thành tựu"}
                  </span>

                  {/* Nút thêm/xoá bullet (tùy chọn; để gọn bạn có thể giữ Enter/Backspace) */}
                  <div className="absolute -right-1 top-0 hidden gap-1 group-hover/bullet:flex">
                    <button
                      className="rounded-md border border-emerald-700 bg-emerald-600 px-2 py-[2px] text-xs font-semibold text-white hover:bg-emerald-700"
                      onClick={() =>
                        setItems((arr) => {
                          const cp = arr.slice();
                          const next = cp[idx].bullets.slice();
                          next.splice(i + 1, 0, "");
                          cp[idx] = { ...cp[idx], bullets: next };
                          return cp;
                        })
                      }
                    >
                      + Thêm
                    </button>
                    <ToolbarButton
                      title="Xoá"
                      onClick={() =>
                        setItems((arr) => {
                          const cp = arr.slice();
                          const next = cp[idx].bullets.slice();
                          next.splice(i, 1);
                          if (next.length === 0) next.push("");
                          cp[idx] = { ...cp[idx], bullets: next };
                          return cp;
                        })
                      }
                    >
                      ✕
                    </ToolbarButton>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>,
    slot
  );
}
