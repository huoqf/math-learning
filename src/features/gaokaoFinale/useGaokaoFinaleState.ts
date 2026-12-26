/**
 * @file src/features/gaokaoFinale/useGaokaoFinaleState.ts
 * @description 纯 React Hooks 状态管理 + localStorage 持久化。
 * 敏感 API Key 与实时连通状态（connectionInfo）仅保存于内存，修改配置后自动要求重新检测连接。
 */

import { useCallback, useEffect, useState } from "react";
import { testLlmConnection } from "@/features/gaokaoFinale/coachService";
import type { FinaleFontScale } from "@/theme";
import type {
  CoachMessage,
  CoachMode,
  ErrorCategory,
  LlmConfig,
  LlmConnectionInfo,
  ProblemCoachSession,
} from "@/types/gaokaoFinale";

const STORAGE_KEY = "mathvision-gaokao-finale-v1";
export const DEFAULT_FINALE_PROBLEM_ID = "2025-qg1-math-18";

interface PersistedState {
  selectedProblemId: string;
  activeMode: CoachMode;
  fontScale: FinaleFontScale;
  unlockedHintLevels: Record<string, number>;
  bookmarkedIds: string[];
  masteredIds: string[];
  coachSessions: Record<string, ProblemCoachSession>;
  llmConfig: {
    baseUrl: string;
    model: string;
  };
}

const DEFAULT_PERSISTED: PersistedState = {
  selectedProblemId: DEFAULT_FINALE_PROBLEM_ID,
  activeMode: "deconstruct",
  fontScale: "standard",
  unlockedHintLevels: {},
  bookmarkedIds: [],
  masteredIds: [],
  coachSessions: {},
  llmConfig: {
    baseUrl: "http://localhost:8080/v1",
    model: "",
  },
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
      llmConfig: {
        baseUrl:
          parsed.llmConfig?.baseUrl ?? DEFAULT_PERSISTED.llmConfig.baseUrl,
        model: parsed.llmConfig?.model ?? DEFAULT_PERSISTED.llmConfig.model,
      },
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function createInitialSession(
  problemId: string,
  openingMessage: string,
): ProblemCoachSession {
  const now = Date.now();
  return {
    problemId,
    currentStepIndex: 0,
    completed: false,
    messages: [
      {
        id: `${problemId}-open-${now}`,
        role: "coach",
        content: openingMessage,
        timestamp: now,
        checkpointIndex: 0,
      },
    ],
    diagnosticHistory: [],
  };
}

export function useGaokaoFinaleState() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  // 敏感 API Key 与实时连通性状态仅保存在内存
  const [apiKey, setApiKey] = useState("");
  const [connectionInfo, setConnectionInfo] = useState<LlmConnectionInfo>({
    status: "unconfigured",
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 忽略无痕模式或存储空间已满异常
    }
  }, [state]);

  const selectProblem = useCallback((problemId: string) => {
    setState((prev) => ({ ...prev, selectedProblemId: problemId }));
  }, []);

  const setActiveMode = useCallback((mode: CoachMode) => {
    setState((prev) => ({ ...prev, activeMode: mode }));
  }, []);

  const setFontScale = useCallback((fontScale: FinaleFontScale) => {
    setState((prev) => ({ ...prev, fontScale }));
  }, []);

  const unlockNextHint = useCallback((problemId: string, maxLevel: number) => {
    setState((prev) => {
      const current = prev.unlockedHintLevels[problemId] ?? 0;
      const next = Math.min(current + 1, maxLevel);
      return {
        ...prev,
        unlockedHintLevels: { ...prev.unlockedHintLevels, [problemId]: next },
      };
    });
  }, []);

  const resetHints = useCallback((problemId: string) => {
    setState((prev) => ({
      ...prev,
      unlockedHintLevels: { ...prev.unlockedHintLevels, [problemId]: 0 },
    }));
  }, []);

  const toggleBookmark = useCallback((problemId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(problemId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== problemId)
          : [...prev.bookmarkedIds, problemId],
      };
    });
  }, []);

  const toggleMastered = useCallback((problemId: string) => {
    setState((prev) => {
      const exists = prev.masteredIds.includes(problemId);
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((id) => id !== problemId)
          : [...prev.masteredIds, problemId],
      };
    });
  }, []);

  const initCoachSession = useCallback(
    (problemId: string, openingMessage: string) => {
      setState((prev) => {
        if (prev.coachSessions[problemId]) return prev;
        return {
          ...prev,
          coachSessions: {
            ...prev.coachSessions,
            [problemId]: createInitialSession(problemId, openingMessage),
          },
        };
      });
    },
    [],
  );

  const appendCoachMessages = useCallback(
    (
      problemId: string,
      messages: readonly CoachMessage[],
      nextStepIndex: number,
      completed: boolean,
      newDiagnostic?: ErrorCategory,
    ) => {
      setState((prev) => {
        const existing = prev.coachSessions[problemId] ?? {
          problemId,
          currentStepIndex: 0,
          completed: false,
          messages: [],
          diagnosticHistory: [],
        };
        return {
          ...prev,
          coachSessions: {
            ...prev.coachSessions,
            [problemId]: {
              ...existing,
              currentStepIndex: nextStepIndex,
              completed,
              messages: [...existing.messages, ...messages],
              diagnosticHistory: newDiagnostic
                ? [...existing.diagnosticHistory, newDiagnostic]
                : existing.diagnosticHistory,
            },
          },
        };
      });
    },
    [],
  );

  const resetCoachSession = useCallback(
    (problemId: string, openingMessage: string) => {
      setState((prev) => ({
        ...prev,
        coachSessions: {
          ...prev.coachSessions,
          [problemId]: createInitialSession(problemId, openingMessage),
        },
      }));
    },
    [],
  );

  const setLlmConfig = useCallback((partial: Partial<LlmConfig>) => {
    if (typeof partial.apiKey === "string") {
      setApiKey(partial.apiKey);
    }
    if (
      typeof partial.baseUrl === "string" ||
      typeof partial.model === "string"
    ) {
      setState((prev) => ({
        ...prev,
        llmConfig: {
          baseUrl: partial.baseUrl ?? prev.llmConfig.baseUrl,
          model: partial.model ?? prev.llmConfig.model,
        },
      }));
    }
    // 任意配置变更后重置连通状态，必须重新检测通过才解锁模式 B
    setConnectionInfo((prev) =>
      prev.status === "unconfigured" ? prev : { status: "unconfigured" },
    );
  }, []);

  const llmConfig: LlmConfig = {
    baseUrl: state.llmConfig.baseUrl,
    model: state.llmConfig.model,
    apiKey,
  };

  const checkLlmConnection = useCallback(async () => {
    setConnectionInfo({ status: "checking" });
    const result = await testLlmConnection({
      baseUrl: state.llmConfig.baseUrl,
      model: state.llmConfig.model,
      apiKey,
    });
    setConnectionInfo(result);
    // 若用户尚未填写模型名且接口返回了模型列表，自动填入第一个模型
    if (
      result.status === "connected" &&
      !state.llmConfig.model.trim() &&
      result.availableModels &&
      result.availableModels.length > 0
    ) {
      setState((prev) => ({
        ...prev,
        llmConfig: {
          ...prev.llmConfig,
          model: result.availableModels![0],
        },
      }));
    }
  }, [state.llmConfig.baseUrl, state.llmConfig.model, apiKey]);

  return {
    selectedProblemId: state.selectedProblemId,
    activeMode: state.activeMode,
    fontScale: state.fontScale,
    unlockedHintLevels: state.unlockedHintLevels,
    bookmarkedIds: state.bookmarkedIds,
    masteredIds: state.masteredIds,
    coachSessions: state.coachSessions,
    llmConfig,
    connectionInfo,
    selectProblem,
    setActiveMode,
    setFontScale,
    unlockNextHint,
    resetHints,
    toggleBookmark,
    toggleMastered,
    initCoachSession,
    appendCoachMessages,
    resetCoachSession,
    setLlmConfig,
    checkLlmConnection,
  };
}
