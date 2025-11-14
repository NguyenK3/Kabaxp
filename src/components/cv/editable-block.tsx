"use client";

import "./editable-block.css";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  Move,
  Settings2,
} from "lucide-react";

/**
 * EditableBlock
 *  - Shows a subtle overlay and a small toolbar when hovered/focused.
 *  - Buttons are enabled/disabled based on whether the corresponding handler
 *    exists. => pass `undefined` at boundaries to disable Up/Down.
 */
export type ToolbarPlacement =
  | "outside-start"
  | "outside-end"
  | "inside-start"
  | "inside-end";

export type EditableBlockProps = {
  /** Visual variant. "item" is usually for list rows; "section" for larger blocks */
  variant?: "item" | "section";
  /** Density tweaks paddings of the chrome elements (not your children) */
  density?: "normal" | "compact";
  /** Toolbar position relative to the block */
  toolbarPlacement?: ToolbarPlacement;
  /** If true, hide the resize handles */
  hideResizeHandles?: boolean;

  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;

  // Handlers. Pass `undefined` if the action is not applicable (to auto-disable button).
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onAdd?: () => void;
  onDelete?: () => void;
  onSettings?: () => void;
};

export default function EditableBlock({
  variant = "section",
  density = "normal",
  toolbarPlacement = "outside-end",
  hideResizeHandles = false,
  className,
  style,
  children,
  onMoveUp,
  onMoveDown,
  onAdd,
  onDelete,
  onSettings,
}: EditableBlockProps) {
  const isInside =
    toolbarPlacement === "inside-start" || toolbarPlacement === "inside-end";

  // Toolbar position classes
  const posClass =
    variant === "item" && isInside
      ? cn(
          "top-0 -translate-y-1/2",
          toolbarPlacement === "inside-end" ? "right-2" : "left-2"
        )
      : toolbarPlacement === "outside-start"
        ? "-top-2 -left-2"
        : toolbarPlacement === "outside-end"
          ? "-top-2 -right-2"
          : toolbarPlacement === "inside-start"
            ? "top-1 left-1"
            : "top-1 right-1";

  const btnSize = density === "compact" ? "h-6 w-6" : "h-7 w-7";
  const iconSize = density === "compact" ? 14 : 16;

  return (
    <div
      className={cn(
        "eb relative rounded-lg border border-transparent bg-transparent p-3",
        variant === "item" && "p-2",
        className
      )}
      style={style}
      tabIndex={0}
    >
      {/* Overlay */}
      <div className="eb__overlay pointer-events-none absolute inset-0 rounded-lg ring-1 ring-white" />

      {/* Toolbar */}
      <div className={cn("eb__toolbar absolute z-10 flex gap-1", posClass)}>
        <Button
          type="button"
          variant="secondary"
          size="icon"
          className={cn("border-gray-400 bg-white backdrop-blur", btnSize)}
          title="Kéo để di chuyển (đang tắt kéo)"
          disabled
        >
          <Move size={iconSize} />
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          className={cn("border-gray-400 bg-white backdrop-blur", btnSize)}
          title="Lên"
          onClick={onMoveUp}
          disabled={!onMoveUp}
        >
          <ArrowUp size={iconSize} />
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          className={cn("border-gray-400 bg-white backdrop-blur", btnSize)}
          title="Xuống"
          onClick={onMoveDown}
          disabled={!onMoveDown}
        >
          <ArrowDown size={iconSize} />
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          className={cn("border-gray-400 bg-white backdrop-blur", btnSize)}
          title="Thêm"
          onClick={onAdd}
          disabled={!onAdd}
        >
          <Plus size={iconSize} />
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          className={cn("border-gray-400 bg-white backdrop-blur", btnSize)}
          title="Xóa"
          onClick={onDelete}
          disabled={!onDelete}
        >
          <Trash2 size={iconSize} />
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="icon"
          className={cn("border-gray-400 bg-white backdrop-blur", btnSize)}
          title="Thiết lập"
          onClick={onSettings}
          disabled={!onSettings}
        >
          <Settings2 size={iconSize} />
        </Button>
      </div>

      {/* Content */}
      <div className={cn("relative")}>{children}</div>

      {/* Resize handles (visual only) */}
      {!hideResizeHandles && (
        <>
          {[
            "top-2 left-2",
            "top-2 right-2",
            "bottom-2 left-2",
            "bottom-2 right-2",
          ].map((pos, i) => (
            <div
              key={i}
              className={cn("eb__resize pointer-events-none absolute", pos)}
            >
              <div className="h-3 w-3 rounded-sm border border-white/80 bg-black/30" />
            </div>
          ))}
        </>
      )}
    </div>
  );
}
