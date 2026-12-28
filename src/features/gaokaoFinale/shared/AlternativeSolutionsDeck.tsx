/**
 * @file src/features/gaokaoFinale/shared/AlternativeSolutionsDeck.tsx
 * @description 一题多解横向对比视图：汇总解法一与所有另解的视角、省时策略、拆解完备度与动画入口，并支持一键跳入对应解法的完整剥洋葱拆解。
 */

import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Compass,
  Layers,
  Scale,
  Sparkles,
} from "lucide-react";
import { FinaleMathText } from "@/features/gaokaoFinale/shared/FinaleMathText";
import { getAlternativeSolutionMeta } from "@/math/gaokaoFinaleIndex";
import type {
  AlternativeSolution,
  VisualLabLink,
} from "@/types/gaokaoFinale";

interface AlternativeSolutionsDeckProps {
  readonly primaryLabel: string;
  readonly primaryVisualLinks?: readonly VisualLabLink[];
  readonly solutions: readonly AlternativeSolution[];
  readonly onSelectRoute: (routeId: "primary" | string) => void;
}

export function AlternativeSolutionsDeck({
  primaryLabel,
  primaryVisualLinks = [],
  solutions,
  onSelectRoute,
}: AlternativeSolutionsDeckProps) {
  if (solutions.length === 0) return null;

  return (
    <section className="space-y-4 rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-sm md:p-6">
      <div>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
          <Layers className="h-4 w-4" />
          共 {solutions.length + 1} 种高中课标内解法 · 横向对比
        </span>
        <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
          一题多解 —— 解法选择与考场时间权衡
        </h2>
        <p className="mt-1 text-[length:var(--finale-sub-size)] text-neutral-600">
          点击任意解法卡片底部的按钮，可切入该解法独立的「剥洋葱 + 条件翻译表 + 分步逻辑与胜负手」完整拆解。
        </p>
      </div>

      {/* 解法一（主路线）摘要卡片 */}
      <article className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex h-7 items-center justify-center rounded-full bg-indigo-700 px-3 text-sm font-bold text-white">
              解法 1
            </span>
            <h3 className="text-base font-bold text-neutral-900">
              {primaryLabel}
            </h3>
          </div>
          <span className="rounded-full border border-indigo-300 bg-indigo-50 px-3 py-0.5 text-[13px] font-semibold text-indigo-800">
            主路线 · 完整规范通法
          </span>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {primaryVisualLinks.slice(0, 2).map((vl, idx) => (
              <Link
                key={idx}
                to={vl.route}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-[13px] font-medium transition ${
                  vl.isDedicatedAnimation
                    ? "bg-purple-700 text-white hover:bg-purple-600"
                    : "border border-sky-200 bg-white text-sky-800 hover:bg-sky-50"
                }`}
              >
                {vl.isDedicatedAnimation && (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                {vl.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onSelectRoute("primary")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-indigo-500"
          >
            查看解法 1 完整拆解
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </article>

      {/* 各另解摘要卡片 */}
      <div className="space-y-4">
        {solutions.map((sol, idx) => {
          const suitabilityMeta = getAlternativeSolutionMeta(sol.suitableFor);
          const hasFullBreakdown = Boolean(
            sol.onion || sol.conditionTable || sol.logicSteps,
          );

          return (
            <article
              key={sol.id}
              className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-7 items-center justify-center rounded-full bg-emerald-700 px-3 text-sm font-bold text-white">
                    解法 {idx + 2}
                  </span>
                  <h3 className="text-base font-bold text-neutral-900">
                    <FinaleMathText text={sol.title} inline />
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-0.5 text-[13px] font-medium text-neutral-700">
                    <Compass className="h-3.5 w-3.5 text-indigo-600" />
                    视角：{sol.perspective}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-0.5 text-[13px] font-semibold ${suitabilityMeta.badgeClass}`}
                  >
                    {suitabilityMeta.label}
                  </span>
                  {hasFullBreakdown && (
                    <span className="rounded-full border border-emerald-300 bg-white px-2.5 py-0.5 text-[13px] font-semibold text-emerald-700">
                      含独立剥洋葱 + 翻译表 + 胜负手
                    </span>
                  )}
                </div>
              </div>

              {sol.timeSavingNote && (
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-[length:var(--finale-sub-size)] leading-relaxed text-emerald-900">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <div>
                    <span className="font-semibold text-emerald-800">
                      考场省时与策略：
                    </span>
                    <FinaleMathText text={sol.timeSavingNote} inline />
                  </div>
                </div>
              )}

              <div className="mt-3 rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-[length:var(--finale-sub-size)] leading-relaxed text-indigo-950">
                <span className="font-semibold text-indigo-700">核心切入：</span>
                <FinaleMathText text={sol.keyIdea} inline />
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-[length:var(--finale-sub-size)] leading-relaxed text-amber-950">
                <Scale className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <div>
                  <span className="font-semibold text-amber-800">
                    优劣与考场边界：
                  </span>
                  <FinaleMathText text={sol.prosAndCons} inline />
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {(sol.visualLinks ?? []).slice(0, 2).map((vl, vIdx) => (
                    <Link
                      key={vIdx}
                      to={vl.route}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-[13px] font-medium transition ${
                        vl.isDedicatedAnimation
                          ? "bg-purple-700 text-white hover:bg-purple-600"
                          : "border border-sky-200 bg-white text-sky-800 hover:bg-sky-50"
                      }`}
                    >
                      {vl.isDedicatedAnimation && (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      {vl.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectRoute(sol.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-emerald-600"
                >
                  查看解法 {idx + 2} 完整剥洋葱与步骤
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
