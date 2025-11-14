"use client";

import { useCallback, useRef, useState } from "react";

export type HistoryApi<T> = {
  /** snapshot hiện tại */
  current: T | null;
  /** có thể Undo / Redo không */
  canUndo: boolean;
  canRedo: boolean;
  /** ghi lại trạng thái mới (ghi vào past, xóa future) */
  record: (snap: T) => void;
  /** lấy 1 bước về trước, trả về snapshot để bạn apply */
  undo: () => T | null;
  /** tiến 1 bước, trả về snapshot để bạn apply */
  redo: () => T | null;
};

/** Lưu tối đa `limit` bản (mặc định 50) */
export function useHistory<T>(limit = 50): HistoryApi<T> {
  const past = useRef<T[]>([]);
  const future = useRef<T[]>([]);
  const current = useRef<T | null>(null);
  const [, force] = useState(0);

  const record = useCallback(
    (snap: T) => {
      if (current.current !== null) past.current.push(current.current);
      current.current = snap;
      future.current = [];
      if (past.current.length > limit) past.current.shift();
      force((x) => x + 1);
    },
    [limit]
  );

  const undo = useCallback((): T | null => {
    if (past.current.length === 0) return null;
    const prev = past.current.pop()!;
    if (current.current !== null) future.current.push(current.current);
    current.current = prev;
    force((x) => x + 1);
    return prev;
  }, []);

  const redo = useCallback((): T | null => {
    if (future.current.length === 0) return null;
    const next = future.current.pop()!;
    if (current.current !== null) past.current.push(current.current);
    current.current = next;
    force((x) => x + 1);
    return next;
  }, []);

  return {
    current: current.current,
    canUndo: past.current.length > 0,
    canRedo: future.current.length > 0,
    record,
    undo,
    redo,
  };
}
