/**
 * @file src/features/gaokaoFinale/shared/ConditionTable.tsx
 * @description 跨学科可复用：审题人视角——四列条件翻译表（桌面端表格 / 窄屏卡片自适应）。
 */

import { FinaleMathText } from "@/features/gaokaoFinale/shared/FinaleMathText";
import type { ConditionTranslationRow } from "@/types/gaokaoFinale";

interface ConditionTableProps {
  readonly rows: readonly ConditionTranslationRow[];
}

export function ConditionTable({ rows }: ConditionTableProps) {
  return (
    <div className="space-y-3">
      <div className="hidden overflow-x-auto rounded-xl border border-neutral-200 lg:block">
        <table className="w-full border-collapse text-left text-[length:var(--finale-sub-size)]">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-100/80 text-sm font-semibold text-neutral-700">
              <th className="w-[24%] px-4 py-3.5">题干原话 / 结构特征</th>
              <th className="w-[22%] px-4 py-3.5">触发的知识点或核心模型</th>
              <th className="w-[26%] px-4 py-3.5">隐藏约束 / 易踩陷阱</th>
              <th className="w-[28%] px-4 py-3.5">第一动作（动笔先写什么）</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 bg-white">
            {rows.map((row, idx) => (
              <tr key={idx} className="align-top hover:bg-neutral-50/70">
                <td className="px-4 py-3.5 text-neutral-800">
                  <FinaleMathText
                    text={row.signal}
                    className="text-[length:var(--finale-sub-size)]"
                  />
                </td>
                <td className="px-4 py-3.5 text-sky-800">
                  <FinaleMathText
                    text={row.triggeredModel}
                    className="text-[length:var(--finale-sub-size)]"
                  />
                </td>
                <td className="px-4 py-3.5 text-amber-900">
                  <FinaleMathText
                    text={row.hiddenTrap}
                    className="text-[length:var(--finale-sub-size)]"
                  />
                </td>
                <td className="px-4 py-3.5 text-emerald-900">
                  <FinaleMathText
                    text={row.firstAction}
                    className="text-[length:var(--finale-sub-size)]"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 lg:hidden">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className="space-y-2.5 rounded-xl border border-neutral-200 bg-white p-4"
          >
            <div>
              <div className="text-[13px] font-semibold text-neutral-600">
                题干信号
              </div>
              <FinaleMathText
                text={row.signal}
                className="mt-1 text-[length:var(--finale-sub-size)] text-neutral-800"
              />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-sky-700">
                触发模型
              </div>
              <FinaleMathText
                text={row.triggeredModel}
                className="mt-1 text-[length:var(--finale-sub-size)] text-sky-800"
              />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-amber-700">
                隐藏约束 / 陷阱
              </div>
              <FinaleMathText
                text={row.hiddenTrap}
                className="mt-1 text-[length:var(--finale-sub-size)] text-amber-900"
              />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-emerald-700">
                第一动作
              </div>
              <FinaleMathText
                text={row.firstAction}
                className="mt-1 text-[length:var(--finale-sub-size)] text-emerald-900"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
