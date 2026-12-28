/**
 * @file src/features/gaokaoFinale/DeconstructionView.tsx
 * @description 模式 A：多解法完整拆解视图（每一种解法均可独立查看剥洋葱 + 条件翻译表 + 分步逻辑与胜负手 + 数形结合动画）。
 */

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { AlternativeSolutionsDeck } from "@/features/gaokaoFinale/shared/AlternativeSolutionsDeck";
import { ConditionTable } from "@/features/gaokaoFinale/shared/ConditionTable";
import { ExtensionBlock } from "@/features/gaokaoFinale/shared/ExtensionBlock";
import { FinaleMathText } from "@/features/gaokaoFinale/shared/FinaleMathText";
import { ProgressiveHintDeck } from "@/features/gaokaoFinale/shared/ProgressiveHintDeck";
import { VisualLabBridgeCard } from "@/features/gaokaoFinale/shared/VisualLabBridgeCard";
import {
  EXTENDED_REFERENCE_BADGE,
  getAlternativeSolutionMeta,
  getQuestionFormatMeta,
  isExtendedReferenceProblem,
} from "@/math/gaokaoFinaleIndex";
import { validateProblemRedlines } from "@/math/gaokaoFinaleValidator";
import type {
  ConditionTranslationRow,
  FinaleProblem,
  LogicSkeletonStep,
  OnionDeconstruction,
} from "@/types/gaokaoFinale";

interface DeconstructionViewProps {
  readonly problem: FinaleProblem;
  readonly unlockedHintLevel: number;
  readonly isBookmarked: boolean;
  readonly isMastered: boolean;
  readonly onUnlockNextHint: () => void;
  readonly onResetHints: () => void;
  readonly onToggleBookmark: () => void;
  readonly onToggleMastered: () => void;
  readonly onSwitchToCoach: () => void;
}

function OnionSection({
  onion,
  moduleLabel,
  title,
}: {
  readonly onion: OnionDeconstruction;
  readonly moduleLabel: string;
  readonly title: string;
}) {
  return (
    <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
      <div>
        <span className="text-sm font-semibold text-indigo-600">
          {moduleLabel}
        </span>
        <h2 className="mt-0.5 text-xl font-bold text-neutral-900">{title}</h2>
      </div>

      <div>
        <h3 className="mb-3 text-base font-semibold text-neutral-800">
          底层母题（点击可直达站内动态可视化实验室）
        </h3>
        <div
          className={`grid gap-3.5 ${
            onion.baseModels.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {onion.baseModels.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-xl border border-neutral-200 bg-neutral-50/60 p-4"
            >
              <div className="text-sm font-semibold text-indigo-700">
                母题 {idx + 1} · <FinaleMathText text={item.name} inline />
              </div>
              <div className="mt-1 text-[13px] text-neutral-600">
                {item.textbookModule}
              </div>
              <FinaleMathText
                text={item.coreIdea}
                className="mt-2.5 flex-1 text-[length:var(--finale-sub-size)] text-neutral-800"
              />
              {item.relatedRoute && (
                <Link
                  to={item.relatedRoute}
                  className="mt-3.5 inline-flex items-center gap-1.5 self-start rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-[13px] font-medium text-indigo-700 transition hover:bg-indigo-50"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {item.relatedRouteLabel ?? "打开配套动态实验"}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-4">
          <h3 className="text-base font-semibold text-sky-800">知识拼接点</h3>
          <ul className="mt-2.5 space-y-2.5 text-neutral-800">
            {onion.stitchingPoints.map((pt, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="mt-0.5 text-sky-600">•</span>
                <FinaleMathText
                  text={pt}
                  className="flex-1 text-[length:var(--finale-sub-size)] leading-relaxed"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
          <h3 className="text-base font-semibold text-amber-800">外观伪装术</h3>
          <ul className="mt-2.5 space-y-2.5 text-neutral-800">
            {onion.disguises.map((item, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="mt-0.5 text-amber-600">•</span>
                <FinaleMathText
                  text={item}
                  className="flex-1 text-[length:var(--finale-sub-size)] leading-relaxed"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ConditionSection({
  rows,
  moduleLabel,
  title,
}: {
  readonly rows: readonly ConditionTranslationRow[];
  readonly moduleLabel: string;
  readonly title: string;
}) {
  return (
    <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
      <div>
        <span className="text-sm font-semibold text-indigo-600">
          {moduleLabel}
        </span>
        <h2 className="mt-0.5 text-xl font-bold text-neutral-900">{title}</h2>
      </div>
      <ConditionTable rows={rows} />
    </section>
  );
}

function LogicStepsSection({
  steps,
  moduleLabel,
  title,
}: {
  readonly steps: readonly LogicSkeletonStep[];
  readonly moduleLabel: string;
  readonly title: string;
}) {
  return (
    <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
      <div>
        <span className="text-sm font-semibold text-indigo-600">
          {moduleLabel}
        </span>
        <h2 className="mt-0.5 text-xl font-bold text-neutral-900">{title}</h2>
      </div>

      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div
            key={step.id}
            className={`rounded-xl border p-5 md:p-6 ${
              step.isDecisiveMove
                ? "border-rose-300 bg-rose-50/40"
                : "border-neutral-200 bg-neutral-50/40"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-sm font-bold text-white">
                  {idx + 1}
                </span>
                <h3 className="text-base font-semibold text-neutral-900">
                  <FinaleMathText text={step.title} inline />
                </h3>
                {step.isDecisiveMove && (
                  <span className="rounded-full border border-rose-300 bg-rose-100 px-2.5 py-0.5 text-[13px] font-semibold text-rose-800">
                    破题胜负手
                  </span>
                )}
              </div>
              {step.scorePoint && (
                <span className="text-sm font-medium text-neutral-600">
                  {step.scorePoint}
                </span>
              )}
            </div>

            {step.motivation && (
              <div className="mt-3.5 rounded-lg border border-rose-200 bg-white p-3.5 text-[length:var(--finale-sub-size)] leading-relaxed text-rose-900">
                <span className="font-semibold text-rose-700">思考动机：</span>
                <FinaleMathText
                  text={step.motivation}
                  className="mt-1 text-[length:var(--finale-sub-size)]"
                />
              </div>
            )}

            <FinaleMathText
              text={step.derivation}
              className="mt-3.5 space-y-2 text-[length:var(--finale-body-size)] leading-8 text-neutral-800"
            />

            {step.extensionNote && <ExtensionBlock content={step.extensionNote} />}
          </div>
        ))}
      </div>
    </section>
  );
}

export function DeconstructionView({
  problem,
  unlockedHintLevel,
  isBookmarked,
  isMastered,
  onUnlockNextHint,
  onResetHints,
  onToggleBookmark,
  onToggleMastered,
  onSwitchToCoach,
}: DeconstructionViewProps) {
  const [showOfficialAnswer, setShowOfficialAnswer] = useState(false);
  const [showVariantRef, setShowVariantRef] = useState(false);
  const [activeRoute, setActiveRoute] = useState<"primary" | "compare" | string>(
    "primary",
  );

  // 切换题目时重置解法视角为解法一
  useEffect(() => {
    setActiveRoute("primary");
    setShowOfficialAnswer(false);
    setShowVariantRef(false);
  }, [problem.id]);

  const report = useMemo(() => validateProblemRedlines(problem), [problem]);
  const formatMeta = getQuestionFormatMeta(
    problem.questionFormat,
    problem.category,
  );
  const isExtendedRef = isExtendedReferenceProblem(problem);

  const anchorBadge =
    problem.answerAnchorStatus === "pdf_verified"
      ? {
          label: "PDF 参考答案已核对",
          cls: "border-emerald-300 bg-emerald-50 text-emerald-800",
        }
      : problem.answerAnchorStatus === "pdf_typo_fixed"
        ? {
            label: "PDF 参考答案已核对（已修正排版笔误）",
            cls: "border-sky-300 bg-sky-50 text-sky-800",
          }
        : {
            label: "未提供参考答案，关键数值与临界条件请二次核对",
            cls: "border-amber-300 bg-amber-50 text-amber-800",
          };

  const {
    primaryMethodLabel = "主路线 · 规范通法",
    visualLinks: primaryVisualLinks = [],
    onion,
    conditionTable,
    logicSteps,
    alternativeSolutions = [],
    hintCards,
    microVariant,
  } = problem.deconstruction;

  const activeAlt = useMemo(
    () =>
      activeRoute !== "primary" && activeRoute !== "compare"
        ? alternativeSolutions.find((sol) => sol.id === activeRoute)
        : undefined,
    [activeRoute, alternativeSolutions],
  );
  const activeAltIndex = activeAlt
    ? alternativeSolutions.findIndex((sol) => sol.id === activeAlt.id)
    : -1;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      {/* 题头卡片 */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 font-semibold text-indigo-700">
                {problem.year} {problem.paper} · 第 {problem.questionNumber} 题
              </span>
              <span
                className={`rounded-full border px-3 py-0.5 font-semibold ${formatMeta.badgeClass}`}
              >
                {formatMeta.label}
              </span>
              {isExtendedRef && (
                <span
                  className={`rounded-full border px-3 py-0.5 font-semibold ${EXTENDED_REFERENCE_BADGE.badgeClass}`}
                >
                  {EXTENDED_REFERENCE_BADGE.label}
                </span>
              )}
              <span className="rounded-full bg-neutral-100 px-3 py-0.5 text-neutral-700">
                {problem.totalScore} 分
              </span>
              <span className="rounded-full bg-neutral-100 px-3 py-0.5 text-neutral-700">
                {problem.textbookVersion}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-neutral-900">
              {problem.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isBookmarked
                  ? "border-amber-300 bg-amber-50 text-amber-800"
                  : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? "已收藏" : "收藏"}
            </button>
            <button
              type="button"
              onClick={onToggleMastered}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isMastered
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isMastered ? "已掌握" : "标记掌握"}
            </button>
            <button
              type="button"
              onClick={onSwitchToCoach}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              进入教练模式陪练
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 锚定与红线状态 */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px]">
          <span
            className={`rounded-full border px-3 py-1 font-medium ${anchorBadge.cls}`}
          >
            {anchorBadge.label}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-medium ${
              report.passed
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border-rose-300 bg-rose-50 text-rose-800"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            课标红线自检：
            {report.passed ? "通过（0 违规）" : `${report.errors.length} 项待修`}
          </span>
          <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-neutral-600">
            胜负手 {report.decisiveMoveCount} 处 · 拓展隔离{" "}
            {report.isolatedExtensionCount} 处
          </span>
          {report.alternativeSolutionCount > 0 && (
            <span className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
              一题多解：共 {report.alternativeSolutionCount + 1} 种完整路线
            </span>
          )}
        </div>

        {isExtendedRef && (
          <div className="mt-3.5 rounded-lg border border-purple-200 bg-purple-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-purple-900">
            <span className="font-semibold text-purple-800">
              {EXTENDED_REFERENCE_BADGE.label}：
            </span>
            本题选自全国二卷 / 新课标 II 卷，作为一卷主考训练之外的横向拓展与同源模型对照参考。
          </div>
        )}

        {problem.answerAnchorNote && (
          <div className="mt-3.5 rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-sky-900">
            <span className="font-semibold text-sky-800">校对与锚定说明：</span>
            <FinaleMathText text={problem.answerAnchorNote} inline />
          </div>
        )}

        {/* 原题题干 */}
        <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50/80 p-5">
          <div className="mb-2.5 text-sm font-semibold text-neutral-600">
            原题题干（来源：{problem.sourcePdf} · {problem.sourcePages}）
          </div>
          <FinaleMathText
            text={problem.stem}
            className="space-y-2 text-[length:var(--finale-body-size)] leading-8 text-neutral-900"
          />
        </div>

        {/* 默认折叠核对参考答案 */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => setShowOfficialAnswer((prev) => !prev)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            {showOfficialAnswer
              ? "▾ 收起核对参考答案"
              : "▸ 查看核对参考答案（建议先看拆解或提示卡）"}
          </button>
          {showOfficialAnswer && (
            <div className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
              <FinaleMathText
                text={problem.officialAnswer}
                className="space-y-1.5 text-[length:var(--finale-body-size)] leading-relaxed text-emerald-950"
              />
            </div>
          )}
        </div>
      </section>

      {/* 一题多解 · 多路线完整拆解切换栏 */}
      {alternativeSolutions.length > 0 && (
        <section className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <Layers className="h-4 w-4 text-emerald-700" />
            多路线完整拆解切换（每种解法均配有独立剥洋葱、条件翻译表与胜负手）
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveRoute("primary")}
              className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                activeRoute === "primary"
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                  : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              解法 1 · {primaryMethodLabel}
            </button>
            {alternativeSolutions.map((sol, idx) => {
              const active = activeRoute === sol.id;
              const meta = getAlternativeSolutionMeta(sol.suitableFor);
              return (
                <button
                  key={sol.id}
                  type="button"
                  onClick={() => setActiveRoute(sol.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                    active
                      ? "border-emerald-700 bg-emerald-700 text-white shadow-sm"
                      : "border-emerald-200 bg-emerald-50/50 text-emerald-900 hover:bg-emerald-100/70"
                  }`}
                >
                  <span>
                    解法 {idx + 2} · {sol.perspective}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[13px] font-medium ${
                      active
                        ? "bg-white/20 text-white"
                        : meta.badgeClass
                    }`}
                  >
                    {meta.label}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setActiveRoute("compare")}
              className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                activeRoute === "compare"
                  ? "border-neutral-800 bg-neutral-800 text-white shadow-sm"
                  : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              全部解法横向对比（{alternativeSolutions.length + 1} 法）
            </button>
          </div>
        </section>
      )}

      {/* 视图 A：解法 1（主路线完整拆解） */}
      {activeRoute === "primary" && (
        <>
          {primaryVisualLinks.length > 0 && (
            <VisualLabBridgeCard links={primaryVisualLinks} />
          )}

          <OnionSection
            onion={onion}
            moduleLabel="解法 1 · 模块 1"
            title="出题人视角 —— 剥洋葱（正向包装还原）"
          />

          <ConditionSection
            rows={conditionTable}
            moduleLabel="解法 1 · 模块 2"
            title="审题人视角 —— 条件翻译表（逆向破题地图）"
          />

          <LogicStepsSection
            steps={logicSteps}
            moduleLabel="解法 1 · 模块 3"
            title="逻辑主线与“胜负手”标注"
          />

          {alternativeSolutions.length > 0 && (
            <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="text-sm font-medium text-emerald-950">
                想看更省时的选填技巧或另一种严谨通法？切换下方其他解法路线：
              </div>
              <div className="flex flex-wrap gap-2">
                {alternativeSolutions.map((sol, idx) => (
                  <button
                    key={sol.id}
                    type="button"
                    onClick={() => setActiveRoute(sol.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-[13px] font-semibold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    切到解法 {idx + 2}（{sol.perspective}）
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* 视图 B：另解完整拆解（专属剥洋葱 + 条件翻译表 + 分步逻辑与胜负手 + 数形结合） */}
      {activeAlt && (
        <>
          <section className="space-y-3 rounded-2xl border border-emerald-300 bg-emerald-50/40 p-5 shadow-sm md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-7 items-center justify-center rounded-full bg-emerald-700 px-3 text-sm font-bold text-white">
                  解法 {activeAltIndex + 2}
                </span>
                <h2 className="text-xl font-bold text-neutral-900">
                  <FinaleMathText text={activeAlt.title} inline />
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-0.5 text-[13px] font-medium text-neutral-700">
                  <Compass className="h-3.5 w-3.5 text-indigo-600" />
                  视角：{activeAlt.perspective}
                </span>
                <span
                  className={`rounded-full border px-3 py-0.5 text-[13px] font-semibold ${getAlternativeSolutionMeta(activeAlt.suitableFor).badgeClass}`}
                >
                  {getAlternativeSolutionMeta(activeAlt.suitableFor).label}
                </span>
              </div>
            </div>

            {activeAlt.timeSavingNote && (
              <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-white px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-emerald-900">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <div>
                  <span className="font-semibold text-emerald-800">
                    考场省时与策略：
                  </span>
                  <FinaleMathText text={activeAlt.timeSavingNote} inline />
                </div>
              </div>
            )}

            <div className="rounded-lg border border-indigo-200 bg-white px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-indigo-950">
              <span className="font-semibold text-indigo-700">核心切入：</span>
              <FinaleMathText text={activeAlt.keyIdea} inline />
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-amber-950">
              <Scale className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <span className="font-semibold text-amber-800">
                  优劣与考场边界：
                </span>
                <FinaleMathText text={activeAlt.prosAndCons} inline />
              </div>
            </div>
          </section>

          {activeAlt.visualLinks && activeAlt.visualLinks.length > 0 && (
            <VisualLabBridgeCard
              links={activeAlt.visualLinks}
              heading={`解法 ${activeAltIndex + 2} · 配套数形结合动画与实验台`}
            />
          )}

          {activeAlt.onion && (
            <OnionSection
              onion={activeAlt.onion}
              moduleLabel={`解法 ${activeAltIndex + 2} · 模块 1`}
              title="本解法剥洋葱 —— 底层母题与切换思路"
            />
          )}

          {activeAlt.conditionTable && activeAlt.conditionTable.length > 0 && (
            <ConditionSection
              rows={activeAlt.conditionTable}
              moduleLabel={`解法 ${activeAltIndex + 2} · 模块 2`}
              title="本解法条件翻译表 —— 什么信号触发本方法"
            />
          )}

          {activeAlt.logicSteps && activeAlt.logicSteps.length > 0 ? (
            <LogicStepsSection
              steps={activeAlt.logicSteps}
              moduleLabel={`解法 ${activeAltIndex + 2} · 模块 3`}
              title="本解法逻辑主线与“胜负手”标注"
            />
          ) : (
            <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
              <div>
                <span className="text-sm font-semibold text-emerald-700">
                  解法 {activeAltIndex + 2} · 推导过程
                </span>
                <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
                  完整推导
                </h2>
              </div>
              <FinaleMathText
                text={activeAlt.derivation}
                className="space-y-2 text-[length:var(--finale-body-size)] leading-8 text-neutral-800"
              />
            </section>
          )}
        </>
      )}

      {/* 视图 C：全部解法横向对比 */}
      {activeRoute === "compare" && alternativeSolutions.length > 0 && (
        <AlternativeSolutionsDeck
          primaryLabel={primaryMethodLabel}
          primaryVisualLinks={primaryVisualLinks}
          solutions={alternativeSolutions}
          onSelectRoute={(routeId) => setActiveRoute(routeId)}
        />
      )}

      {/* 模块 4：苏格拉底阶梯提示卡 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-indigo-600">模块 4</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            苏格拉底阶梯提示卡（供家长/学生自练）
          </h2>
        </div>
        <ProgressiveHintDeck
          cards={hintCards}
          unlockedLevel={unlockedHintLevel}
          onUnlockNext={onUnlockNextHint}
          onReset={onResetHints}
        />
      </section>

      {/* 模块 5：结构脱敏微变式口述题 */}
      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-indigo-600">模块 5</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            结构脱敏 · <FinaleMathText text={microVariant.title} inline />
          </h2>
        </div>

        <div className="space-y-3.5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4">
          <FinaleMathText
            text={microVariant.statement}
            className="text-[length:var(--finale-body-size)] text-neutral-900"
          />
          <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] text-indigo-900">
            <span className="font-semibold text-indigo-700">口述要求：</span>
            <FinaleMathText text={microVariant.oralRequirement} inline />
          </div>
          <div>
            <button
              type="button"
              onClick={() => setShowVariantRef((prev) => !prev)}
              className="text-sm font-medium text-emerald-700 hover:text-emerald-800"
            >
              {showVariantRef
                ? "▾ 隐藏参考切入方向"
                : "▸ 口述完成后核对切入方向"}
            </button>
            {showVariantRef && (
              <div className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5">
                <FinaleMathText
                  text={microVariant.referenceApproach}
                  className="text-[length:var(--finale-sub-size)] text-emerald-950"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
