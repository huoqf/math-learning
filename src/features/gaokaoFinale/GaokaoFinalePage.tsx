/**
 * @file src/features/gaokaoFinale/GaokaoFinalePage.tsx
 * @description 新高考压轴题双向拆解（模式 A）与苏格拉底教练（模式 B，需接入大模型）独立专题主页面。
 */

import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FINALE_PROBLEMS, getFinaleProblemById } from "@/data/gaokaoFinale";
import { DeconstructionView } from "@/features/gaokaoFinale/DeconstructionView";
import { ProblemSidebar } from "@/features/gaokaoFinale/ProblemSidebar";
import { SocraticCoachView } from "@/features/gaokaoFinale/SocraticCoachView";
import { useGaokaoFinaleState } from "@/features/gaokaoFinale/useGaokaoFinaleState";
import { FINALE_FONT_SCALE_OPTIONS } from "@/theme";

// audit-disable-next-line arch/no-nested-vertical-scroll
const MAIN_SCROLL_CLASS = "flex-1 overflow-y-auto";

export default function GaokaoFinalePage() {
  const [searchParams] = useSearchParams();
  const queryProblemId = searchParams.get("id");

  const {
    selectedProblemId,
    activeMode,
    fontScale,
    unlockedHintLevels,
    bookmarkedIds,
    masteredIds,
    coachSessions,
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
  } = useGaokaoFinaleState();

  const currentProblem = useMemo(
    () => getFinaleProblemById(selectedProblemId) ?? FINALE_PROBLEMS[0],
    [selectedProblemId],
  );

  useEffect(() => {
    if (
      queryProblemId &&
      queryProblemId !== selectedProblemId &&
      getFinaleProblemById(queryProblemId)
    ) {
      selectProblem(queryProblemId);
    }
  }, [queryProblemId, selectedProblemId, selectProblem]);

  const unlockedLevel = unlockedHintLevels[currentProblem.id] ?? 0;
  const isBookmarked = bookmarkedIds.includes(currentProblem.id);
  const isMastered = masteredIds.includes(currentProblem.id);
  const currentSession = coachSessions[currentProblem.id];
  const isLlmConnected = connectionInfo.status === "connected";

  return (
    <div
      className="finale-reading-scope flex h-full flex-col bg-neutral-50 lg:flex-row"
      data-finale-font={fontScale}
    >
      <ProblemSidebar
        problems={FINALE_PROBLEMS}
        selectedProblemId={currentProblem.id}
        bookmarkedIds={bookmarkedIds}
        masteredIds={masteredIds}
        onSelect={selectProblem}
      />

      <div className="flex min-h-0 flex-1 flex-col">
        {/* 二级模式切换栏 + 三档字号开关 */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white px-4 py-3 md:px-6">
          <div className="text-sm font-medium text-neutral-600">
            2019 新教材新课标 · 命题拆解与苏格拉底陪练
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
              <span className="px-2 text-[13px] font-medium text-neutral-500">
                字号
              </span>
              {FINALE_FONT_SCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontScale(opt.id)}
                  className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition ${
                    fontScale === opt.id
                      ? "bg-white text-indigo-700 shadow-sm"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
              <button
                type="button"
                onClick={() => setActiveMode("deconstruct")}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                  activeMode === "deconstruct"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-neutral-700 hover:text-neutral-900"
                }`}
              >
                模式 A：双向深度拆解
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("coach")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                  activeMode === "coach"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-neutral-700 hover:text-neutral-900"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isLlmConnected
                      ? "bg-emerald-300 ring-2 ring-emerald-500/40"
                      : "bg-neutral-400"
                  }`}
                  title={isLlmConnected ? "大模型已连通" : "未连接大模型"}
                />
                模式 B：苏格拉底教练（需接入大模型）
              </button>
            </div>
          </div>
        </div>

        {/* 主内容单一滚动区 */}
        <div className={MAIN_SCROLL_CLASS}>
          {activeMode === "deconstruct" ? (
            <DeconstructionView
              problem={currentProblem}
              unlockedHintLevel={unlockedLevel}
              isBookmarked={isBookmarked}
              isMastered={isMastered}
              onUnlockNextHint={() =>
                unlockNextHint(
                  currentProblem.id,
                  currentProblem.deconstruction.hintCards.length,
                )
              }
              onResetHints={() => resetHints(currentProblem.id)}
              onToggleBookmark={() => toggleBookmark(currentProblem.id)}
              onToggleMastered={() => toggleMastered(currentProblem.id)}
              onSwitchToCoach={() => setActiveMode("coach")}
            />
          ) : (
            <SocraticCoachView
              problem={currentProblem}
              session={currentSession}
              llmConfig={llmConfig}
              connectionInfo={connectionInfo}
              onInitSession={() =>
                initCoachSession(
                  currentProblem.id,
                  currentProblem.coachScript.openingMessage,
                )
              }
              onAppendMessages={(
                messages,
                nextStepIndex,
                completed,
                newDiagnostic,
              ) =>
                appendCoachMessages(
                  currentProblem.id,
                  messages,
                  nextStepIndex,
                  completed,
                  newDiagnostic,
                )
              }
              onResetSession={() =>
                resetCoachSession(
                  currentProblem.id,
                  currentProblem.coachScript.openingMessage,
                )
              }
              onSetLlmConfig={setLlmConfig}
              onCheckConnection={() => void checkLlmConnection()}
              onSwitchToDeconstruct={() => setActiveMode("deconstruct")}
            />
          )}
        </div>
      </div>
    </div>
  );
}
