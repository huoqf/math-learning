/**
 * @file src/features/gaokaoFinale/shared/VisualLabBridgeCard.tsx
 * @description 数形结合动态实验台桥接卡片：区分「本题专属定制真题动画」与「站内通用实验台」，附观看与调参指引。
 */

import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles, SlidersHorizontal } from "lucide-react";
import { FinaleMathText } from "@/features/gaokaoFinale/shared/FinaleMathText";
import type { VisualLabLink } from "@/types/gaokaoFinale";

interface VisualLabBridgeCardProps {
  readonly links: readonly VisualLabLink[];
  readonly heading?: string;
}

export function VisualLabBridgeCard({
  links,
  heading = "数形结合 · 配套动态实验与真题动画",
}: VisualLabBridgeCardProps) {
  if (links.length === 0) return null;

  return (
    <section className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 via-white to-sky-50/40 p-5 shadow-sm md:p-6">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-neutral-900">{heading}</h2>
        </div>
        <span className="rounded-full border border-indigo-200 bg-white px-3 py-0.5 text-[13px] font-medium text-indigo-700">
          {links.length} 个可交互实验入口
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {links.map((link, idx) => {
          const isDedicated = Boolean(link.isDedicatedAnimation);
          return (
            <div
              key={`${link.route}-${idx}`}
              className={`flex flex-col rounded-xl border p-4 transition ${
                isDedicated
                  ? "border-purple-300 bg-purple-50/60"
                  : "border-sky-200 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[13px] font-semibold ${
                    isDedicated
                      ? "border-purple-300 bg-purple-100 text-purple-800"
                      : "border-sky-200 bg-sky-50 text-sky-800"
                  }`}
                >
                  {isDedicated ? (
                    <Sparkles className="h-3.5 w-3.5" />
                  ) : (
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  )}
                  {isDedicated ? "本题专属数形结合动画" : "站内通用实验台"}
                </span>
              </div>

              <div className="mt-2.5 text-base font-bold text-neutral-900">
                <FinaleMathText text={link.label} inline />
              </div>

              <FinaleMathText
                text={link.usageTip}
                className="mt-1.5 flex-1 text-[length:var(--finale-sub-size)] leading-relaxed text-neutral-700"
              />

              <Link
                to={link.route}
                className={`mt-3.5 inline-flex items-center gap-1.5 self-start rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition ${
                  isDedicated
                    ? "bg-purple-700 text-white hover:bg-purple-600"
                    : "border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                }`}
              >
                {isDedicated ? "打开本题专属动态动画" : "前往动态实验台动手探索"}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
