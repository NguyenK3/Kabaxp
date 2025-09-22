// ==========================
// Molecules
// ==========================

import { AnimatePresence, m } from "motion/react";
import {
  KxDropdownShell,
  KxMenuItem,
} from "@/components/clients/home/atoms/KxAtoms";
import { IconType } from "@/components/clients/home/types";
import React from "react";

function KxDropdown({
  open,
  title,
  widthClass,
  onMouseEnter,
  children,
}: React.PropsWithChildren<{
  open: boolean;
  title: string;
  widthClass?: string;
  onMouseEnter?: () => void;
}>) {
  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.18 }}
          onMouseEnter={onMouseEnter}
          className="absolute right-0"
        >
          <KxDropdownShell
            title={title}
            widthClass={widthClass}
          >
            {children}
          </KxDropdownShell>
        </m.div>
      )}
    </AnimatePresence>
  );
}

function KxList({ items }: { items: { label: string; icon?: IconType }[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((i, idx) => (
        <KxMenuItem
          key={idx}
          icon={i.icon}
        >
          {i.label}
        </KxMenuItem>
      ))}
    </ul>
  );
}

export { KxDropdown, KxList };
