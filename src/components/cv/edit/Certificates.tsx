// /* ---------- Certificates ---------- */
// import {
//   ToolbarButton,
//   uid,
//   useSlot,
// } from "@/components/cv/edit/BlockEditorCore";
// import { createPortal } from "react-dom";
// import React from "react";
//
// export type CertItem = {
//   id: string;
//   name: string;
//   issuer: string;
//   year: string;
// };
//
// export function useCertState(key: string) {
//   const [items, setItems] = React.useState<CertItem[]>(() => {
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
// export function SectionCertificates({ tplId }: { tplId: string }) {
//   const slot = useSlot("certificates", [tplId]);
//   const { items, setItems } = useCertState(`cv:certs:${tplId}`);
//   if (!slot) return null;
//
//   return createPortal(
//     <div
//       data-noedit
//       className="relative my-2 rounded-lg border border-zinc-300 bg-white p-2"
//     >
//       <div className="mb-2 border-b-2 border-zinc-900 px-2.5 py-1.5 text-sm fonts-bold">
//         CHỨNG CHỈ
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
//                   name: "Tên chứng chỉ",
//                   issuer: "Đơn vị cấp",
//                   year: "2024",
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
//             <div className="grid grid-cols-[1fr_120px] gap-4">
//               <div className="text-[14px]">
//                 <div className="text-[15px] fonts-semibold">
//                   <span
//                     contentEditable
//                     suppressContentEditableWarning
//                     className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                     onInput={(e: any) =>
//                       setItems((arr) => {
//                         const cp = arr.slice();
//                         cp[idx] = {
//                           ...cp[idx],
//                           name: e.currentTarget.innerText,
//                         };
//                         return cp;
//                       })
//                     }
//                   >
//                     {b.name}
//                   </span>
//                 </div>
//                 <div className="text-zinc-600">
//                   <span
//                     contentEditable
//                     suppressContentEditableWarning
//                     className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                     onInput={(e: any) =>
//                       setItems((arr) => {
//                         const cp = arr.slice();
//                         cp[idx] = {
//                           ...cp[idx],
//                           issuer: e.currentTarget.innerText,
//                         };
//                         return cp;
//                       })
//                     }
//                   >
//                     {b.issuer}
//                   </span>
//                 </div>
//               </div>
//               <div className="text-right text-[14px]">
//                 <span
//                   contentEditable
//                   suppressContentEditableWarning
//                   className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//                   onInput={(e: any) =>
//                     setItems((arr) => {
//                       const cp = arr.slice();
//                       cp[idx] = { ...cp[idx], year: e.currentTarget.innerText };
//                       return cp;
//                     })
//                   }
//                 >
//                   {b.year}
//                 </span>
//               </div>
//             </div>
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
//                       name: "Tên chứng chỉ",
//                       issuer: "Đơn vị cấp",
//                       year: "2024",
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

/* ---------- Education (final) ---------- */
import { createPortal } from "react-dom";
import {
  ToolbarButton,
  uid,
  useSlot,
} from "@/components/cv/edit/BlockEditorCore";
import React from "react";
import { toast } from "sonner";

export type EduItem = {
  id: string;
  period: string;
  title: string;
  major: string;
  notes: string[];
};

/* Chuẩn hoá dữ liệu từ localStorage */
function normalizeEduItems(input: any): EduItem[] {
  const arr: any[] = Array.isArray(input) ? input : [];
  return arr.map((raw) => {
    const id =
      typeof raw?.id === "string" && raw.id.length > 0 ? raw.id : uid();
    const period = typeof raw?.period === "string" ? raw.period : "";
    const title = typeof raw?.title === "string" ? raw.title : "";
    const major = typeof raw?.major === "string" ? raw.major : "";
    let notes: string[] = Array.isArray(raw?.notes) ? raw.notes : [];
    notes = notes.map((n) => (typeof n === "string" ? n : "")).filter(Boolean);
    if (notes.length === 0) notes = [""];
    return { id, period, title, major, notes };
  });
}

export function useEduState(key: string) {
  const [items, setItems] = React.useState<EduItem[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return normalizeEduItems(parsed);
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      toast.error(
        "Không thể lưu chứng chỉ vào trình duyệt. Thay đổi của bạn có thể không được lưu."
      );
    }
  }, [items, key]);

  return { items, setItems } as const;
}

/* Utils */
function preventMultiline(e: React.KeyboardEvent<HTMLDivElement>) {
  if (e.key === "Enter") {
    e.preventDefault();
    (e.currentTarget as HTMLDivElement).blur();
  }
}

function trimOnBlur(
  updater: (txt: string) => void
): React.FocusEventHandler<HTMLDivElement> {
  return (e) => {
    const txt = (e.currentTarget as HTMLElement).innerText.trim();
    updater(txt);
  };
}

function focusEditable(selector: string) {
  requestAnimationFrame(() => {
    const el = document.querySelector(selector) as HTMLElement | null;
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

function AddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      className="rounded-md border border-emerald-700 bg-emerald-600 px-2.5 py-1 text-sm font-semibold text-white hover:bg-emerald-700"
      onClick={onClick}
    >
      + Thêm
    </button>
  );
}

export function SectionCertificates({ tplId }: { tplId: string }) {
  const slot = useSlot("education", [tplId]);
  const { items, setItems } = useEduState(`cv:edu:${tplId}`);
  if (!slot) return null;

  const addAtEnd = () =>
    setItems((a) => [
      ...a,
      {
        id: uid(),
        period: "YYYY–YYYY",
        title: "Tên trường / Bằng cấp",
        major: "Chuyên ngành",
        notes: [""],
      },
    ]);

  const addAfter = (idx: number) =>
    setItems((arr) => {
      const cp = arr.slice();
      const newId = uid();
      cp.splice(idx + 1, 0, {
        id: newId,
        period: "YYYY–YYYY",
        title: "Tên trường / Bằng cấp",
        major: "Chuyên ngành",
        notes: [""],
      });
      focusEditable(`[data-cv-id="${newId}"] [data-edit="title"]`);
      return cp;
    });

  const removeAt = (idx: number) =>
    setItems((arr) => {
      const cp = arr.slice();
      const nextId = cp[idx + 1]?.id ?? cp[idx - 1]?.id;
      cp.splice(idx, 1);
      if (nextId) {
        focusEditable(`[data-cv-id="${nextId}"] [data-edit="title"]`);
      }
      return cp;
    });

  /* Render: chỉ portal nội dung (header chip đã có trong template) */
  return createPortal(
    <div className="group relative mt-2 space-y-2 text-[15px] leading-6 text-white/90">
      {/* Nút + Thêm toàn section: luôn hiển thị để khởi tạo khi rỗng */}
      <div className="absolute -top-8 right-0 z-30">
        <AddButton onClick={addAtEnd} />
      </div>

      {items.map((b, idx) => (
        <div
          key={b.id}
          data-cv-id={b.id}
          className="group/item relative space-y-1 pr-32"
        >
          {/* Toolbar từng dòng (đặt ngoài contentEditable, không chồng lên chữ) */}
          <div className="absolute right-0 top-0 z-30 flex gap-1 opacity-0 transition-opacity group-hover/item:opacity-100">
            <button
              type="button"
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

          {/* Dòng 1: Trường/Bằng cấp */}
          <div
            data-edit="title"
            contentEditable
            suppressContentEditableWarning
            className="font-semibold text-white outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
            onKeyDown={preventMultiline}
            onBlur={trimOnBlur((txt) =>
              setItems((arr) => {
                const cp = arr.slice();
                cp[idx] = { ...cp[idx], title: txt };
                return cp;
              })
            )}
          >
            {b.title || "Tên trường / Bằng cấp"}
          </div>

          {/* Dòng 2: Chuyên ngành + (Thời gian) */}
          <div className="outline-none">
            <span
              contentEditable
              suppressContentEditableWarning
              className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
              onKeyDown={preventMultiline}
              onBlur={trimOnBlur((txt) =>
                setItems((arr) => {
                  const cp = arr.slice();
                  cp[idx] = { ...cp[idx], major: txt };
                  return cp;
                })
              )}
            >
              {b.major || "Chuyên ngành"}
            </span>
            <span> </span>
            <span
              contentEditable
              suppressContentEditableWarning
              className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
              onKeyDown={preventMultiline}
              onBlur={trimOnBlur((txt) =>
                setItems((arr) => {
                  const cp = arr.slice();
                  // thay "-" bằng "–" nếu người dùng nhập dấu gạch ngang
                  const nice = txt.replace(/-/g, "–");
                  cp[idx] = { ...cp[idx], period: nice };
                  return cp;
                })
              )}
            >
              {(b.period && `(${b.period})`) || "(YYYY–YYYY)"}
            </span>
          </div>
        </div>
      ))}
    </div>,
    slot
  );
}
