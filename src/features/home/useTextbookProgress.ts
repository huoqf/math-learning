import { useCallback, useEffect, useState } from "react";

export type NodeStudyStatus = "unlearned" | "taught" | "mastered";

export const STUDY_STATUS_META: Record<
  NodeStudyStatus,
  { label: string; next: NodeStudyStatus; className: string }
> = {
  unlearned: {
    label: "未标",
    next: "taught",
    className:
      "bg-neutral-50 text-neutral-500 border-neutral-200 hover:bg-neutral-100",
  },
  taught: {
    label: "本校已讲",
    next: "mastered",
    className: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100",
  },
  mastered: {
    label: "已清零",
    next: "unlearned",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
  },
};

const STORAGE_KEY = "math_learning_textbook_progress_v1";

function readInitialProgress(): Record<string, NodeStudyStatus> {
  try {
    if (typeof window === "undefined" || !window.localStorage) return {};
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const result: Record<string, NodeStudyStatus> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v === "taught" || v === "mastered" || v === "unlearned") {
        result[k] = v;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function useTextbookProgress() {
  const [statusMap, setStatusMap] =
    useState<Record<string, NodeStudyStatus>>(readInitialProgress);

  useEffect(() => {
    try {
      if (typeof window === "undefined" || !window.localStorage) return;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(statusMap));
    } catch {
      // 忽略隐私模式或配额异常，保持内存态可用
    }
  }, [statusMap]);

  const getStatus = useCallback(
    (nodeId: string): NodeStudyStatus => statusMap[nodeId] ?? "unlearned",
    [statusMap],
  );

  const cycleStatus = useCallback((nodeId: string) => {
    setStatusMap((prev) => {
      const current: NodeStudyStatus = prev[nodeId] ?? "unlearned";
      const next = STUDY_STATUS_META[current].next;
      if (next === "unlearned") {
        return Object.fromEntries(
          Object.entries(prev).filter(([k]) => k !== nodeId),
        );
      }
      return { ...prev, [nodeId]: next };
    });
  }, []);

  const clearAll = useCallback(() => {
    setStatusMap({});
  }, []);

  return { statusMap, getStatus, cycleStatus, clearAll };
}
