/* ============================== Block editor core ============================== */
import React from "react";

export const uid = () => Math.random().toString(36).slice(2, 9);

// export function useSlot(section: string, deps: React.DependencyList) {
//   const [slot, setSlot] = React.useState<HTMLElement | null>(null);
//   React.useEffect(() => {
//     const selectors = [`#cv-${section}`, `[data-cv-section="${section}"]`];
//     let found: HTMLElement | null = null;
//     for (const s of selectors) {
//       const el = document.querySelector(s) as HTMLElement | null;
//       if (el) {
//         found = el;
//         break;
//       }
//     }
//     setSlot(found);
//     // depend theo section + deps (vd tplId)
//   }, [section, ...deps]);
//   return slot;
// }
// export function useSlot(section: string, deps: React.DependencyList = []) {
//   const [slot, setSlot] = React.useState<HTMLElement | null>(null);
//
//   React.useEffect(() => {
//     const selectors = [`#cv-${section}`, `[data-cv-section="${section}"]`];
//
//     const pickReal = (): HTMLElement | null => {
//       const all = selectors.flatMap((s) =>
//         Array.from(document.querySelectorAll<HTMLElement>(s))
//       );
//       if (!all.length) return null;
//
//       // Chỉ lấy phần tử KHÔNG nằm trong measuring layer
//       const real = all.filter((el) => !el.closest("[data-measure]"));
//       if (!real.length) return null; // <<— quan trọng: đừng fallback về bản đo
//       return real.at(-1)!; // ưu tiên phần render thực tế
//     };
//
//     const tryPick = () => {
//       const el = pickReal();
//       if (el) {
//         setSlot(el);
//         return true;
//       }
//       return false;
//     };
//
//     // thử 1 lần; nếu chưa có thì quan sát DOM cho đến khi có “bản thật”
//     if (!tryPick()) {
//       const obs = new MutationObserver(() => {
//         if (tryPick()) obs.disconnect();
//       });
//       obs.observe(document.body, { childList: true, subtree: true });
//       return () => obs.disconnect();
//     }
//   }, [section, ...deps]);
//
//   return slot;
// }
//
// export function useItemSlot(
//   section: string,
//   id: string,
//   deps: React.DependencyList = []
// ) {
//   const [slot, setSlot] = React.useState<HTMLElement | null>(null);
//
//   React.useEffect(() => {
//     const selectors = [
//       `[data-cv-section="${section}"][data-cv-id="${id}"]`,
//       `#cv-${section}-${id}`,
//     ];
//
//     const pickReal = (): HTMLElement | null => {
//       const all = selectors.flatMap((s) =>
//         Array.from(document.querySelectorAll<HTMLElement>(s))
//       );
//       if (!all.length) return null;
//       const real = all.filter((el) => !el.closest("[data-measure]"));
//       if (!real.length) return null;
//       return real.at(-1)!;
//     };
//
//     const tryPick = () => {
//       const el = pickReal();
//       if (el) {
//         setSlot(el);
//         return true;
//       }
//       return false;
//     };
//
//     if (!tryPick()) {
//       const obs = new MutationObserver(() => {
//         if (tryPick()) obs.disconnect();
//       });
//       obs.observe(document.body, { childList: true, subtree: true });
//       return () => obs.disconnect();
//     }
//   }, [section, id, ...deps]);
//
//   return slot;
// }

// BlockEditorCore.tsx
// export function useSlot(section: string, deps: React.DependencyList = []) {
//   const [slot, setSlot] = React.useState<HTMLElement | null>(null);
//
//   React.useEffect(() => {
//     const selectors = [`[data-cv-section="${section}"]`, `#cv-${section}`];
//     const pick = () => {
//       const all = selectors.flatMap((s) =>
//         Array.from(document.querySelectorAll<HTMLElement>(s))
//       );
//       const real = all.filter((el) => !el.closest("[data-measure]"));
//       return real.at(0) ?? null;
//     };
//
//     let cur: HTMLElement | null = null;
//     const update = () => {
//       const el = pick();
//       if (el !== cur) {
//         cur = el;
//         setSlot(el);
//       }
//     };
//
//     update(); // pick ngay lần đầu
//     const obs = new MutationObserver(() => {
//       // gộp về 1 frame để tránh update dồn dập
//       requestAnimationFrame(update);
//     });
//     obs.observe(document.body, { childList: true, subtree: true });
//
//     window.addEventListener("resize", update);
//     return () => {
//       obs.disconnect();
//       window.removeEventListener("resize", update);
//     };
//   }, [section, ...deps]);
//
//   return slot;
// }

export function useSlot(section: string, deps: React.DependencyList = []) {
  const [slot, setSlot] = React.useState<HTMLElement | null>(null);

  React.useEffect(() => {
    const selectors = [`[data-cv-section="${section}"]`, `#cv-${section}`];

    const ensureMount = (host: HTMLElement): HTMLElement => {
      const attr = "data-cv-mount";
      let mount = host.querySelector<HTMLElement>(`[${attr}="${section}"]`);
      if (!mount) {
        mount = document.createElement("div");
        mount.setAttribute(attr, section);
        host.appendChild(mount);
      }
      // để nút toolbars không bị cắt
      mount.style.position = "relative";
      mount.style.overflow = "visible";
      return mount;
    };

    const getHosts = (): HTMLElement[] => {
      const all = selectors.flatMap((s) =>
        Array.from(document.querySelectorAll<HTMLElement>(s))
      );
      // bỏ lớp đo ẩn
      // AFTER
      const real = Array.from(
        new Set(all.filter((el) => !el.closest("[data-measure]")))
      );
      return real.map(ensureMount);
    };

    const placingRef = { current: false }; // khoá reflow
    const currentRef = { current: null as HTMLElement | null };
    const rafRef = { current: 0 as number | 0 };

    const measureOverflow = (mount: HTMLElement): boolean => {
      const aside = mount.closest("aside") as HTMLElement | null;
      if (!aside) return false;
      return aside.scrollHeight > aside.clientHeight + 1;
    };

    const setTarget = (mount: HTMLElement) => {
      if (currentRef.current !== mount) {
        currentRef.current = mount;
        setSlot(mount);
      }
    };

    const place = () => {
      if (placingRef.current) return; // đang đặt rồi thì bỏ
      placingRef.current = true;

      const hosts = getHosts();
      if (!hosts.length) {
        currentRef.current = null;
        setSlot(null);
        placingRef.current = false;
        return;
      }

      // luôn thử từ trang 1
      let i = 0;

      const step = () => {
        const mount = hosts[i];
        setTarget(mount); // đổi container (nếu cần)

        // chờ portal thật sự gắn xong rồi mới đo
        requestAnimationFrame(() => {
          const overflow = measureOverflow(hosts[i]);
          if (overflow && i < hosts.length - 1) {
            i += 1;
            step(); // thử trang kế tiếp trong CÙNG 1 lượt
          } else {
            placingRef.current = false; // xong
          }
        });
      };

      step();
    };

    const schedule = () => {
      if (placingRef.current) return; // đang đặt: đừng xếp thêm
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(place);
    };

    // lần đầu + lắng nghe thay đổi
    schedule();
    const obs = new MutationObserver(schedule);
    obs.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);

    return () => {
      obs.disconnect();
      window.removeEventListener("resize", schedule);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [section, ...deps]);

  return slot;
}

// BlockEditorCore.tsx
// export function useSlot(section: string, deps: React.DependencyList = []) {
//   const [slot, setSlot] = React.useState<HTMLElement | null>(null);
//
//   React.useEffect(() => {
//     const selectors = [`[data-cv-section="${section}"]`, `#cv-${section}`];
//
//     const ensureMount = (host: HTMLElement): HTMLElement => {
//       const attr = "data-cv-mount";
//       let mount = host.querySelector<HTMLElement>(`[${attr}="${section}"]`);
//       if (!mount) {
//         mount = document.createElement("div");
//         mount.setAttribute(attr, section);
//         host.appendChild(mount);
//       }
//       mount.style.position = "relative";
//       mount.style.overflow = "visible";
//       return mount;
//     };
//
//     const getHosts = (): HTMLElement[] => {
//       const all = selectors.flatMap((s) =>
//         Array.from(document.querySelectorAll<HTMLElement>(s))
//       );
//       const real = Array.from(
//         new Set(all.filter((el) => !el.closest("[data-measure]")))
//       );
//       return real.map(ensureMount);
//     };
//
//     // ⬇️ NEW: Ẩn/hiện chip theo việc mount có item hay không
//     // Thay thế phần set display trước đây:
//     const syncChipsVisibility = (hosts: HTMLElement[]) => {
//       hosts.forEach((h) => {
//         const chipBox = h.closest<HTMLElement>("[data-cv-chip]");
//         if (chipBox && chipBox.getAttribute("data-cv-chip") === section) {
//           const hasItems = h.childElementCount > 0;
//           const cur = chipBox.getAttribute("data-chip-visible") === "true";
//
//           if (cur !== hasItems) {
//             chipBox.setAttribute(
//               "data-chip-visible",
//               hasItems ? "true" : "false"
//             );
//             // GIỮ CHỖ: không dùng display:none để tránh co chiều cao
//             chipBox.style.visibility = hasItems ? "visible" : "hidden";
//             chipBox.style.opacity = hasItems ? "1" : "0";
//             chipBox.style.pointerEvents = hasItems ? "" : "none";
//           }
//         }
//       });
//     };
//
//     const placingRef = { current: false };
//     const currentRef = { current: null as HTMLElement | null };
//     const rafRef = { current: 0 as number | 0 };
//
//     const measureOverflow = (mount: HTMLElement): boolean => {
//       const aside = mount.closest("aside") as HTMLElement | null;
//       if (!aside) return false;
//       return aside.scrollHeight > aside.clientHeight + 1;
//     };
//
//     const setTarget = (mount: HTMLElement) => {
//       if (currentRef.current !== mount) {
//         currentRef.current = mount;
//         setSlot(mount);
//       }
//     };
//
//     const place = () => {
//       if (placingRef.current) return;
//       placingRef.current = true;
//
//       const hosts = getHosts();
//       if (!hosts.length) {
//         currentRef.current = null;
//         setSlot(null);
//         placingRef.current = false;
//         return;
//       }
//
//       let i = 0;
//       const step = () => {
//         const mount = hosts[i];
//         setTarget(mount);
//
//         requestAnimationFrame(() => {
//           const overflow = measureOverflow(hosts[i]);
//           if (overflow && i < hosts.length - 1) {
//             i += 1;
//             step();
//           } else {
//             // ⬇️ NEW: sau khi “chốt” mount, đồng bộ hiển thị chip
//             syncChipsVisibility(hosts);
//             placingRef.current = false;
//           }
//         });
//       };
//
//       step();
//     };
//
//     const schedule = () => {
//       if (placingRef.current) return;
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//       rafRef.current = requestAnimationFrame(place);
//     };
//
//     schedule();
//     const obs = new MutationObserver(schedule);
//     obs.observe(document.body, { childList: true, subtree: true });
//     window.addEventListener("resize", schedule);
//
//     return () => {
//       obs.disconnect();
//       window.removeEventListener("resize", schedule);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, [section, ...deps]);
//
//   return slot;
// }

export function useFlowList(
  section: string,
  count: number,
  deps: React.DependencyList = []
) {
  const [targets, setTargets] = React.useState<HTMLElement[]>([]);

  React.useEffect(() => {
    const selectors = [`[data-cv-section="${section}"]`, `#cv-${section}`];

    const ensureMount = (host: HTMLElement): HTMLElement => {
      const attr = "data-cv-mount";
      let mount = host.querySelector<HTMLElement>(`[${attr}="${section}"]`);
      if (!mount) {
        mount = document.createElement("div");
        mount.setAttribute(attr, section);
        host.appendChild(mount);
      }
      mount.style.position = "relative";
      mount.style.overflow = "visible";
      return mount;
    };

    const getHosts = (): HTMLElement[] => {
      const all = selectors.flatMap((s) =>
        Array.from(document.querySelectorAll<HTMLElement>(s))
      );
      // bỏ lớp đo ẩn + dedupe
      const real = Array.from(
        new Set(all.filter((el) => !el.closest("[data-measure]")))
      );
      return real.map(ensureMount);
    };

    const hosts = getHosts();
    if (!hosts.length) {
      setTargets([]);
      return;
    }

    // tạo wrapper cho từng item
    const wrappers = Array.from({ length: count }, (_, i) => {
      const w = document.createElement("div");
      w.setAttribute("data-cv-flow-item", `${section}:${i}`);
      w.style.position = "relative";
      return w;
    });

    // dọn mount & đưa tất cả item tạm thời vào trang 1
    // hosts.forEach((h) => ensureMount(h).replaceChildren());
    // const first = ensureMount(hosts[0]);
    hosts.forEach((h) => h.replaceChildren());
    const first = hosts[0];
    wrappers.forEach((w) => first.appendChild(w));

    const measureOverflow = (mount: HTMLElement): boolean => {
      const aside = mount.closest("aside") as HTMLElement | null;
      if (!aside) return false;
      return aside.scrollHeight > aside.clientHeight + 1;
    };

    // BlockEditorCore.tsx – trong useFlowList(...)
    // Thay thế phần set display trước đây:
    // BlockEditorCore.tsx – trong useFlowList(...)
    const syncChipsVisibility = (hosts: HTMLElement[]) => {
      hosts.forEach((h) => {
        const chipBox = h.closest<HTMLElement>("[data-cv-chip]");
        if (chipBox && chipBox.getAttribute("data-cv-chip") === section) {
          const hasItems = h.childElementCount > 0;
          const cur = chipBox.getAttribute("data-chip-visible") === "true";
          if (cur !== hasItems) {
            chipBox.setAttribute(
              "data-chip-visible",
              hasItems ? "true" : "false"
            );
            // ⬇️ THAY ĐỔI Ở ĐÂY
            // xoá các dòng cũ:
            chipBox.style.visibility = hasItems ? "visible" : "hidden";
            chipBox.style.opacity = hasItems ? "1" : "0";
            chipBox.style.pointerEvents = hasItems ? "" : "none";
          }
        }
      });
    };

    // ... trong useFlowList(...)
    const rebalance = () => {
      // ✅ Luôn lấy hosts mới nhất theo DOM hiện tại
      const hosts = getHosts();
      if (!hosts.length) return;

      // ✅ Reset: đưa toàn bộ wrapper về trang 1 theo đúng thứ tự ban đầu
      hosts.forEach((h) => h.replaceChildren());
      const first = hosts[0];
      wrappers.forEach((w) => first.appendChild(w));

      // 1) Forward pass: đẩy bớt xuống trang sau cho tới khi không tràn
      for (let i = 0; i < hosts.length - 1; i++) {
        const cur = hosts[i];
        const next = hosts[i + 1];
        while (measureOverflow(cur)) {
          const last = cur.lastElementChild as HTMLElement | null;
          if (!last) break;
          next.insertBefore(last, next.firstChild);
        }
      }

      // 2) Backward fill: kéo ngược lại để LẤP KÍN tối đa trang trước
      for (let i = hosts.length - 2; i >= 0; i--) {
        const cur = hosts[i];
        const next = hosts[i + 1];
        while (next.firstElementChild) {
          const take = next.firstElementChild as HTMLElement;
          cur.appendChild(take);
          if (measureOverflow(cur)) {
            next.insertBefore(take, next.firstChild);
            break;
          }
        }
      }

      // Cập nhật hiện/ẩn chip mà vẫn giữ chiều cao (visibility, không dùng display)
      syncChipsVisibility(hosts);
    };

    // chạy sau khi portal xong
    requestAnimationFrame(() => {
      rebalance();
      setTargets(wrappers);
    });

    const schedule = () => requestAnimationFrame(rebalance);
    const obs = new MutationObserver(schedule);
    obs.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);

    return () => {
      obs.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [section, count, ...deps]);

  return targets;
}

export function useItemSlot(
  section: string,
  id: string,
  deps: React.DependencyList = []
) {
  const [slot, setSlot] = React.useState<HTMLElement | null>(null);

  React.useEffect(() => {
    const selectors = [
      `[data-cv-section="${section}"][data-cv-id="${id}"]`,
      `#cv-${section}-${id}`,
    ];
    const pick = () => {
      const all = selectors.flatMap((s) =>
        Array.from(document.querySelectorAll<HTMLElement>(s))
      );
      const real = all.filter((el) => !el.closest("[data-measure]"));
      return real.at(-1) ?? null;
    };

    let cur: HTMLElement | null = null;
    const update = () => {
      const el = pick();
      if (el !== cur) {
        cur = el;
        setSlot(el);
      }
    };

    update();
    const obs = new MutationObserver(() => requestAnimationFrame(update));
    obs.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("resize", update);
    return () => {
      obs.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [section, id, ...deps]);

  return slot;
}

export function ToolbarButton({
  title,
  onClick,
  children,
}: {
  title: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="inline-grid h-[26px] w-[30px] place-items-center rounded-md border border-zinc-300 bg-zinc-200 text-[13px] text-zinc-900 hover:bg-zinc-200/70"
    >
      {children}
    </button>
  );
}
