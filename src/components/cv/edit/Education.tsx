// import React from "react";
// import { createPortal } from "react-dom";
// import {
//   ToolbarButton,
//   uid,
//   useItemSlot,
//   useSlot,
// } from "@/components/cv/edit/BlockEditorCore";
//
// export type EduItem = {
//   id: string;
//   period: string;
//   title: string;
//   major: string;
//   notes: string[];
// };
//
// function normalize(input: any): EduItem[] {
//   const arr = Array.isArray(input) ? input : [];
//   return arr.map((raw: any) => ({
//     id: typeof raw?.id === "string" && raw.id ? raw.id : uid(),
//     period: typeof raw?.period === "string" ? raw.period : "",
//     title: typeof raw?.title === "string" ? raw.title : "",
//     major: typeof raw?.major === "string" ? raw.major : "",
//     notes: Array.isArray(raw?.notes) && raw.notes.length ? raw.notes : [""],
//   }));
// }
//
// export function useEduState(key: string) {
//   const [items, setItems] = React.useState<EduItem[]>(() => {
//     try {
//       return normalize(JSON.parse(localStorage.getItem(key) || "[]"));
//     } catch {
//       return [];
//     }
//   });
//
//   // Lưu + phát trạng thái cho template bắt được danh sách id
//   React.useEffect(() => {
//     try {
//       localStorage.setItem(key, JSON.stringify(items));
//     } catch {}
//     window.dispatchEvent(
//       new CustomEvent("cv:edu:state", { detail: { items } })
//     );
//   }, [items, key]);
//
//   return { items, setItems } as const;
// }
//
// function preventEnter(e: React.KeyboardEvent<HTMLDivElement>) {
//   if (e.key === "Enter") {
//     e.preventDefault();
//     (e.currentTarget as HTMLDivElement).blur();
//   }
// }
//
// const trimBlur =
//   (fn: (txt: string) => void): React.FocusEventHandler<HTMLDivElement> =>
//   (e) =>
//     fn((e.currentTarget as HTMLElement).innerText.trim());
//
// export function SectionEducation({ tplId }: { tplId: string }) {
//   // const { items, setItems } = useEduState(`cv:edu:${tplId}`);
//   const slot = useSlot("education", [tplId]); // ✅ 1 slot container
//   const { items, setItems } = useEduState(`cv:edu:${tplId}`);
//   if (!slot) return null;
//   return (
//     <>
//       {items.map((item, idx) => (
//         <EduItemPortal
//           key={item.id}
//           item={item}
//           idx={idx}
//           total={items.length}
//           setItems={setItems}
//           deps={[tplId, items.length]}
//         />
//       ))}
//     </>
//   );
// }
//
// function EduItemPortal({
//   item,
//   idx,
//   total,
//   setItems,
//   deps,
// }: {
//   item: EduItem;
//   idx: number;
//   total: number;
//   setItems: React.Dispatch<React.SetStateAction<EduItem[]>>;
//   deps: React.DependencyList;
// }) {
//   const slot = useItemSlot("education", item.id, deps);
//   if (!slot) return null;
//
//   return createPortal(
//     <div className="group/item relative space-y-1">
//       {/* toolbar gọn bên phải từng dòng */}
//       <div className="absolute -top-1 right-0 hidden gap-1 group-hover/item:flex">
//         <button
//           type="button"
//           className="rounded-md border border-emerald-700 bg-emerald-600 px-2 py-[2px] text-xs fonts-semibold text-white hover:bg-emerald-700"
//           onClick={() =>
//             setItems((arr) => {
//               const cp = arr.slice();
//               const id = uid();
//               cp.splice(idx + 1, 0, {
//                 id,
//                 period: "YYYY–YYYY",
//                 title: "Tên trường / Bằng cấp",
//                 major: "Chuyên ngành",
//                 notes: [""],
//               });
//               // focus vào tiêu đề item mới
//               requestAnimationFrame(() => {
//                 const el = document.querySelector(
//                   `[data-cv-section="education"][data-cv-id="${id}"] [data-edit="title"]`
//                 ) as HTMLElement | null;
//                 el?.focus();
//               });
//               return cp;
//             })
//           }
//         >
//           + Thêm
//         </button>
//         <ToolbarButton
//           title="Xoá"
//           onClick={() =>
//             setItems((arr) => {
//               const cp = arr.slice();
//               cp.splice(idx, 1);
//               return cp;
//             })
//           }
//         >
//           ✕
//         </ToolbarButton>
//       </div>
//
//       <div
//         data-edit="title"
//         contentEditable
//         suppressContentEditableWarning
//         className="fonts-semibold text-white outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//         onKeyDown={preventEnter}
//         onBlur={trimBlur((txt) =>
//           setItems((arr) => {
//             const cp = arr.slice();
//             cp[idx] = { ...cp[idx], title: txt };
//             return cp;
//           })
//         )}
//       >
//         {item.title || "Tên trường / Bằng cấp"}
//       </div>
//
//       <div className="outline-none">
//         <span
//           contentEditable
//           suppressContentEditableWarning
//           className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//           onKeyDown={preventEnter}
//           onBlur={trimBlur((txt) =>
//             setItems((arr) => {
//               const cp = arr.slice();
//               cp[idx] = { ...cp[idx], major: txt };
//               return cp;
//             })
//           )}
//         >
//           {item.major || "Chuyên ngành"}
//         </span>
//         <span> </span>
//         <span
//           contentEditable
//           suppressContentEditableWarning
//           className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
//           onKeyDown={preventEnter}
//           onBlur={trimBlur((txt) =>
//             setItems((arr) => {
//               const cp = arr.slice();
//               cp[idx] = { ...cp[idx], period: txt };
//               return cp;
//             })
//           )}
//         >
//           {(item.period && `(${item.period})`) || "(YYYY–YYYY)"}
//         </span>
//       </div>
//     </div>,
//     slot
//   );
// }
import React from "react";
import { createPortal } from "react-dom";
import {
  ToolbarButton,
  uid,
  useFlowList,
} from "@/components/cv/edit/BlockEditorCore";
import { toast } from "sonner";

export type EduItem = {
  id: string;
  period: string;
  title: string;
  major: string;
  notes: string[];
};

function normalize(input: any): EduItem[] {
  const arr = Array.isArray(input) ? input : [];
  return arr.map((raw: any) => ({
    id: typeof raw?.id === "string" && raw.id ? raw.id : uid(),
    period: typeof raw?.period === "string" ? raw.period : "",
    title: typeof raw?.title === "string" ? raw.title : "",
    major: typeof raw?.major === "string" ? raw.major : "",
    notes: Array.isArray(raw?.notes) && raw?.notes.length ? raw.notes : [""],
  }));
}

export function useEduState(key: string) {
  const [items, setItems] = React.useState<EduItem[]>(() => {
    try {
      return normalize(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      return [];
    }
  });
  React.useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      toast.error(
        "Không thể lưu dữ liệu học vấn vào trình duyệt. Thay đổi của bạn có thể không được lưu."
      );
    }
  }, [items, key]);
  return { items, setItems } as const;
}

function preventEnter(e: React.KeyboardEvent<HTMLDivElement>) {
  if (e.key === "Enter") {
    e.preventDefault();
    (e.currentTarget as HTMLDivElement).blur();
  }
}

const trimBlur =
  (fn: (txt: string) => void): React.FocusEventHandler<HTMLDivElement> =>
  (e) =>
    fn((e.currentTarget as HTMLElement).innerText.trim());

export function SectionEducation({ tplId }: { tplId: string }) {
  const { items, setItems } = useEduState(`cv:edu:${tplId}`);

  // ⬇️ Mounts được chia trang tự động (flow) theo chiều cao sidebar
  const mounts = useFlowList("education", items.length, [tplId, items.length]);
  if (mounts.length !== items.length) return null;

  return (
    <>
      {items.map((item, idx) =>
        createPortal(
          <div className="group/item relative space-y-1">
            <div className="absolute -top-1 right-0 hidden gap-1 group-hover/item:flex">
              <button
                type="button"
                className="rounded-md border border-emerald-700 bg-emerald-600 px-2 py-[2px] text-xs font-semibold text-white hover:bg-emerald-700"
                onClick={() =>
                  setItems((arr) => {
                    const cp = arr.slice();
                    const id = uid();
                    cp.splice(idx + 1, 0, {
                      id,
                      period: "YYYY–YYYY",
                      title: "Tên trường / Bằng cấp",
                      major: "Chuyên ngành",
                      notes: [""],
                    });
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
                    cp.splice(idx, 1);
                    return cp;
                  })
                }
              >
                ✕
              </ToolbarButton>
            </div>

            <div
              data-edit="title"
              contentEditable
              suppressContentEditableWarning
              className="font-semibold text-white outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
              onKeyDown={preventEnter}
              onBlur={trimBlur((txt) =>
                setItems((arr) => {
                  const cp = arr.slice();
                  cp[idx] = { ...cp[idx], title: txt };
                  return cp;
                })
              )}
            >
              {item.title || "Tên trường / Bằng cấp"}
            </div>

            <div className="outline-none">
              <span
                contentEditable
                suppressContentEditableWarning
                className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
                onKeyDown={preventEnter}
                onBlur={trimBlur((txt) =>
                  setItems((arr) => {
                    const cp = arr.slice();
                    cp[idx] = { ...cp[idx], major: txt };
                    return cp;
                  })
                )}
              >
                {item.major || "Chuyên ngành"}
              </span>
              <span> </span>
              <span
                contentEditable
                suppressContentEditableWarning
                className="outline-none focus:outline-dashed focus:outline-2 focus:outline-offset-2 focus:outline-blue-400"
                onKeyDown={preventEnter}
                onBlur={trimBlur((txt) =>
                  setItems((arr) => {
                    const cp = arr.slice();
                    cp[idx] = { ...cp[idx], period: txt };
                    return cp;
                  })
                )}
              >
                {(item.period && `(${item.period})`) || "(YYYY–YYYY)"}
              </span>
            </div>
          </div>,
          mounts[idx]
        )
      )}
    </>
  );
}
