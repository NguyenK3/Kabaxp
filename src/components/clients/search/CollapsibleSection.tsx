import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import React from "react";

// Collapsible section helper
function CollapsibleSection({
  title,
  Icon,
  children,
  defaultOpen = true,
}: {
  title: string;
  Icon: React.ElementType;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-white/90 to-sky-50/50 p-3 shadow-sm">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-xl px-1 py-1 text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-sky-600" />
          <span className="text-sm font-medium">{title}</span>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }}>
          <ChevronDown className="text-foreground/60 h-4 w-4" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden"
      >
        <div className="mt-2">{children}</div>
      </motion.div>
    </div>
  );
}

export default CollapsibleSection;
