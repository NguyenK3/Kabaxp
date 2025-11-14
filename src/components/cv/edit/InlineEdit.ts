/* ============================== Inline edit ============================== */
import React from "react";

export function isLeafTextEl(el: Element): boolean {
  if (!(el instanceof HTMLElement)) return false;
  if (el.closest("[data-noedit]")) return false;
  const tag = el.tagName.toLowerCase();
  if (
    ["svg", "img", "button", "input", "textarea", "select", "a"].includes(tag)
  )
    return false;
  if (el.children.length > 0) return false;
  const text = (el.textContent || "").trim();
  if (!text) return false;
  if (/^•+$/.test(text)) return false;
  const allow = [
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "p",
    "li",
    "span",
    "div",
    "small",
    "em",
    "strong",
    "dd",
    "dt",
    "figcaption",
    "td",
    "th",
  ];
  return allow.includes(tag);
}

export function pathOf(el: Element, root: Element): string {
  const parts: string[] = [];
  let cur: Element | null = el;
  while (cur && cur !== root) {
    let idx = 0;
    let sib: Element | null = cur;
    while ((sib = sib.previousElementSibling as Element | null)) idx++;
    parts.push(`${cur.tagName.toLowerCase()}:${idx}`);
    cur = cur.parentElement;
  }
  return parts.reverse().join(" > ");
}

export function applySavedText(
  el: HTMLElement,
  key: string,
  store: Record<string, string>
): void {
  if (store[key] !== undefined && el.innerText !== store[key])
    el.innerText = store[key];
}

export function useDirectInlineEditing({
  containerRef,
  enabled,
  store,
  onChange,
  storageKey,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  enabled: boolean;
  store: Record<string, string>;
  onChange: (k: string, v: string) => void;
  storageKey: string;
}) {
  const obsRef = React.useRef<MutationObserver | null>(null);
  // ngay trong component
  const storeRef = React.useRef(store);
  React.useEffect(() => {
    storeRef.current = store;
  }, [store]);

  React.useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const rootEl: Element = root;

    function wire(el: HTMLElement) {
      const key = pathOf(el, rootEl);
      el.setAttribute("data-edit-key", key);
      el.setAttribute("contenteditable", enabled ? "true" : "false");
      if (document.activeElement !== el) {
        applySavedText(el, key, storeRef.current);
      }

      const handler = (e: Event) =>
        onChange(key, (e.currentTarget as HTMLElement).innerText);
      el.addEventListener("input", handler);
      el.addEventListener("blur", () => {
        try {
          localStorage.setItem(storageKey, JSON.stringify(store));
        } catch (err) {
          /* ignore */
        }
      });
      (el as any)._cleanup = () => el.removeEventListener("input", handler);
    }

    function unwire(el: HTMLElement) {
      if ((el as any)._cleanup) (el as any)._cleanup();
      el.removeAttribute("contenteditable");
    }

    function scan() {
      const sel =
        "h1,h2,h3,h4,h5,h6,p,li,span,div,small,em,strong,dd,dt,figcaption,td,th";
      rootEl
        .querySelectorAll<HTMLElement>(sel)
        .forEach((el) => (isLeafTextEl(el) ? wire(el) : unwire(el)));
    }

    scan();
    if (obsRef.current) obsRef.current.disconnect();
    const obs = new MutationObserver(() => scan());
    obs.observe(rootEl, { childList: true, subtree: true });
    obsRef.current = obs;

    return () => {
      obs.disconnect();
      rootEl.querySelectorAll<HTMLElement>("[data-edit-key]").forEach(unwire);
    };
  }, [containerRef, enabled, onChange, storageKey, store]);
}
