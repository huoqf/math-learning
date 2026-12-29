/**
 * @file src/features/gaokaoFinale/ProblemSidebar.tsx
 * @description 左侧压轴题库双维度分类索引：按「年份 / 试卷」与「知识点」两大类切换，支持筛选、分组折叠与大字清晰排版。
 */

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, FileText } from "lucide-react";
import { PDF_ARCHIVE_CATALOG } from "@/data/gaokaoFinale";
import {
  EXTENDED_REFERENCE_BADGE,
  filterFinaleProblems,
  getAvailableYears,
  getCategoryCounts,
  getPaperSeriesCounts,
  getQuestionFormatMeta,
  getTopicSummaries,
  groupProblemsByTopic,
  groupProblemsByYearPaper,
  isExtendedReferenceProblem,
  type SidebarCategoryFilter,
  type SidebarIndexMode,
  type SidebarPaperFilter,
  type SidebarStatusFilter,
} from "@/math/gaokaoFinaleIndex";
import type { FinaleProblem, MathTopic } from "@/types/gaokaoFinale";

interface ProblemSidebarProps {
  readonly problems: readonly FinaleProblem[];
  readonly selectedProblemId: string;
  readonly bookmarkedIds: readonly string[];
  readonly masteredIds: readonly string[];
  readonly onSelect: (problemId: string) => void;
}

const STATUS_FILTERS: readonly {
  readonly id: SidebarStatusFilter;
  readonly label: string;
}[] = [
  { id: "all", label: "全部" },
  { id: "unmastered", label: "未掌握" },
  { id: "bookmarked", label: "已收藏" },
];

export function ProblemSidebar({
  problems,
  selectedProblemId,
  bookmarkedIds,
  masteredIds,
  onSelect,
}: ProblemSidebarProps) {
  const [indexMode, setIndexMode] = useState<SidebarIndexMode>("year-paper");
  const [categoryFilter, setCategoryFilter] =
    useState<SidebarCategoryFilter>("all");
  const [paperFilter, setPaperFilter] = useState<SidebarPaperFilter>("all");
  const [yearFilter, setYearFilter] = useState<number | "all">("all");
  const [topicFilter, setTopicFilter] = useState<MathTopic | "all">("all");
  const [statusFilter, setStatusFilter] = useState<SidebarStatusFilter>("all");
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<string, boolean>
  >({});
  const [archiveExpanded, setArchiveExpanded] = useState(false);

  const availableYears = useMemo(() => getAvailableYears(problems), [problems]);
  const topicSummaries = useMemo(() => getTopicSummaries(problems), [problems]);
  const categoryCounts = useMemo(() => getCategoryCounts(problems), [problems]);
  const paperCounts = useMemo(() => getPaperSeriesCounts(problems), [problems]);

  const yearCountMap = useMemo(() => {
    const map = new Map<number, number>();
    for (const p of problems) {
      map.set(p.year, (map.get(p.year) ?? 0) + 1);
    }
    return map;
  }, [problems]);

  const filteredProblems = useMemo(
    () =>
      filterFinaleProblems(problems, {
        statusFilter,
        categoryFilter,
        paperFilter,
        yearFilter: indexMode === "year-paper" ? yearFilter : "all",
        topicFilter: indexMode === "topic" ? topicFilter : "all",
        bookmarkedIds,
        masteredIds,
      }),
    [
      problems,
      statusFilter,
      categoryFilter,
      paperFilter,
      indexMode,
      yearFilter,
      topicFilter,
      bookmarkedIds,
      masteredIds,
    ],
  );

  const groups = useMemo(
    () =>
      indexMode === "year-paper"
        ? groupProblemsByYearPaper(filteredProblems)
        : groupProblemsByTopic(filteredProblems),
    [indexMode, filteredProblems],
  );

  // 确保当前选中题所在分组自动展开
  useEffect(() => {
    const activeGroup = groups.find((g) =>
      g.problems.some((p) => p.id === selectedProblemId),
    );
    if (!activeGroup) return;
    setCollapsedGroups((prev) =>
      prev[activeGroup.key] ? { ...prev, [activeGroup.key]: false } : prev,
    );
  }, [selectedProblemId, groups]);

  const masteredCount = useMemo(
    () => problems.filter((p) => masteredIds.includes(p.id)).length,
    [problems, masteredIds],
  );

  function toggleGroup(key: string) {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    // audit-disable-next-line arch/no-nested-vertical-scroll
    <aside className="flex w-full flex-col gap-4 border-b border-neutral-200 bg-white p-4 lg:h-full lg:w-[350px] lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r xl:w-[370px]">
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[15px] font-bold tracking-tight text-neutral-800">
            高考真题库（新课标精校）
          </h2>
          <span className="text-[13px] font-medium text-neutral-500">
            已录 {problems.length} 题 · 已掌握 {masteredCount} 题
          </span>
        </div>

        {/* 一级分类索引切换：按年份/试卷 vs 按知识点 */}
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
          <button
            type="button"
            onClick={() => setIndexMode("year-paper")}
            className={`rounded-lg px-2.5 py-2 text-sm font-semibold transition ${
              indexMode === "year-paper"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            按年份 / 试卷
          </button>
          <button
            type="button"
            onClick={() => setIndexMode("topic")}
            className={`rounded-lg px-2.5 py-2 text-sm font-semibold transition ${
              indexMode === "topic"
                ? "bg-white text-indigo-700 shadow-sm"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            按知识点
          </button>
        </div>

        {/* 二级快速筛选胶囊 */}
        {indexMode === "year-paper" ? (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setYearFilter("all")}
              className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                yearFilter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              全部 ({problems.length})
            </button>
            {availableYears.map((year) => {
              const active = yearFilter === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setYearFilter(year)}
                  className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  }`}
                >
                  {year} ({yearCountMap.get(year) ?? 0})
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTopicFilter("all")}
              className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                topicFilter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              全部 ({problems.length})
            </button>
            {topicSummaries.map((item) => {
              const active = topicFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTopicFilter(item.id)}
                  className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                    active
                      ? "bg-indigo-600 text-white"
                      : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                  }`}
                >
                  {item.label} ({item.count})
                </button>
              );
            })}
          </div>
        )}

        {/* 卷别快捷筛选：一/I 卷 vs 二/II 卷（拓展参考素材） */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-2">
          <span className="text-[13px] text-neutral-500">卷别：</span>
          <button
            type="button"
            onClick={() => setPaperFilter("all")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              paperFilter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            全部 ({paperCounts.total})
          </button>
          <button
            type="button"
            onClick={() => setPaperFilter("paper-1")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              paperFilter === "paper-1"
                ? "bg-indigo-600 text-white"
                : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            }`}
          >
            一 / I 卷 ({paperCounts.paper1})
          </button>
          <button
            type="button"
            onClick={() => setPaperFilter("paper-2")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              paperFilter === "paper-2"
                ? "bg-purple-600 text-white"
                : "bg-purple-50 text-purple-800 hover:bg-purple-100"
            }`}
          >
            二 / II 卷 · 拓展参考 ({paperCounts.paper2})
          </button>
        </div>

        {/* 题型快捷筛选：解答大题 vs 选填小压轴 */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-2">
          <span className="text-[13px] text-neutral-500">题型：</span>
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === "all"
                ? "bg-indigo-600 text-white"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            全部 ({categoryCounts.total})
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter("free-response")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === "free-response"
                ? "bg-indigo-600 text-white"
                : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            }`}
          >
            解答大题 ({categoryCounts.freeResponse})
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter("objective-finale")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === "objective-finale"
                ? "bg-amber-600 text-white"
                : "bg-amber-50 text-amber-800 hover:bg-amber-100"
            }`}
          >
            选填小压轴 ({categoryCounts.objectiveFinale})
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter("objective-regular")}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === "objective-regular"
                ? "bg-sky-600 text-white"
                : "bg-sky-50 text-sky-800 hover:bg-sky-100"
            }`}
          >
            选填基础/中档 ({categoryCounts.objectiveRegular})
          </button>
        </div>

        {/* 状态快捷筛选 */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="text-[13px] text-neutral-500">状态：</span>
          {STATUS_FILTERS.map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
                  active
                    ? "bg-neutral-800 text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 可折叠分组题目列表 */}
      {groups.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-5 text-center text-sm text-neutral-500">
          当前筛选条件下暂无题目
        </div>
      ) : (
        <div className="space-y-3">
          {groups.map((group) => {
            const isCollapsed = Boolean(collapsedGroups[group.key]);
            return (
              <div
                key={group.key}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50/40"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  className="flex w-full items-center justify-between bg-neutral-100/80 px-3.5 py-2.5 text-left transition hover:bg-neutral-100"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-neutral-800">
                      {group.title}
                    </span>
                    {group.subtitle && (
                      <span className="rounded-full bg-white px-2 py-0.5 text-[13px] font-medium text-neutral-600 border border-neutral-200">
                        {group.subtitle}
                      </span>
                    )}
                    {group.badgeLabel && (
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[13px] font-medium ${group.badgeClass ?? EXTENDED_REFERENCE_BADGE.badgeClass}`}
                      >
                        {group.badgeLabel}
                      </span>
                    )}
                  </div>
                  {isCollapsed ? (
                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                  ) : (
                    <ChevronUp className="h-4 w-4 text-neutral-500" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="space-y-2 p-2.5">
                    {group.problems.map((problem) => {
                      const isSelected = problem.id === selectedProblemId;
                      const isBookmarked = bookmarkedIds.includes(problem.id);
                      const isMastered = masteredIds.includes(problem.id);
                      const formatMeta = getQuestionFormatMeta(
                        problem.questionFormat,
                        problem.category,
                      );
                      const altCount =
                        problem.deconstruction.alternativeSolutions?.length ??
                        0;

                      return (
                        <button
                          key={problem.id}
                          type="button"
                          onClick={() => onSelect(problem.id)}
                          className={`w-full rounded-xl border p-3.5 text-left transition ${
                            isSelected
                              ? "border-indigo-400 bg-indigo-50/70 shadow-sm"
                              : "border-neutral-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/20"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[13px]">
                            <span className="font-semibold text-indigo-700">
                              {indexMode === "year-paper"
                                ? `第 ${problem.questionNumber} 题`
                                : `${problem.year} ${problem.paper} · 第 ${problem.questionNumber} 题`}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`rounded border px-2 py-0.5 text-[13px] font-semibold ${formatMeta.badgeClass}`}
                              >
                                {formatMeta.label}
                              </span>
                              <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[13px] font-medium text-neutral-700">
                                {problem.totalScore} 分
                              </span>
                            </div>
                          </div>
                          <div className="mt-1.5 text-[15px] font-semibold leading-snug text-neutral-900">
                            {problem.title}
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px]">
                            <span className="rounded bg-neutral-100 px-2 py-0.5 text-neutral-700">
                              {problem.topicLabel}
                            </span>
                            {altCount > 0 && (
                              <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
                                多解 ({altCount + 1} 法)
                              </span>
                            )}
                            {isExtendedReferenceProblem(problem) && (
                              <span
                                className={`rounded border px-2 py-0.5 font-medium ${EXTENDED_REFERENCE_BADGE.badgeClass}`}
                              >
                                {EXTENDED_REFERENCE_BADGE.label}
                              </span>
                            )}
                            {isBookmarked && (
                              <span className="rounded bg-amber-100 px-2 py-0.5 font-medium text-amber-800">
                                已收藏
                              </span>
                            )}
                            {isMastered && (
                              <span className="rounded bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800">
                                已掌握
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 本地 高考真题/ PDF 存档进度 */}
      <div className="mt-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
        <button
          type="button"
          onClick={() => setArchiveExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-neutral-700"
        >
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-neutral-500" />
            本地真题卷库（{PDF_ARCHIVE_CATALOG.length} 份）
          </span>
          {archiveExpanded ? (
            <ChevronUp className="h-4 w-4 text-neutral-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-neutral-500" />
          )}
        </button>
        {archiveExpanded && (
          <div className="mt-3 space-y-2.5">
            <p className="rounded-lg border border-neutral-200 bg-white/80 px-3 py-2 text-[13px] leading-relaxed text-neutral-500">
              选录口径：2026 全国一/二卷、2025 全国一/二卷、2024 新课标 I 卷共 5
              套均已升级为全卷 19 题 + 独立多路线；2024 新课标 II 卷与 2023
              新课标 I/II 卷目前为压轴精选子集，2022/2021 新高考卷待录入。
            </p>
            <ul className="space-y-2 text-[13px]">
              {PDF_ARCHIVE_CATALOG.map((item) => (
                <li
                  key={item.filename}
                  className="rounded-lg border border-neutral-200 bg-white p-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-neutral-800">
                        {item.year} {item.paper}
                      </span>
                      {item.materialRole === "extended-reference" && (
                        <span
                          className={`rounded border px-2 py-0.5 text-[13px] font-medium ${EXTENDED_REFERENCE_BADGE.badgeClass}`}
                        >
                          {EXTENDED_REFERENCE_BADGE.label}
                        </span>
                      )}
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 text-[13px] font-medium ${
                        item.status === "partial"
                          ? "bg-indigo-100 text-indigo-700"
                          : item.status === "complete"
                            ? item.coverageScope === "full-paper"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-emerald-100 text-emerald-700"
                            : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {item.status === "partial"
                        ? `已录 ${item.ingestedProblemIds.length} 题`
                        : item.status === "complete"
                          ? item.coverageScope === "full-paper"
                            ? `全卷 ${item.ingestedProblemIds.length} 题已录完`
                            : "压轴已录完"
                          : "待录入"}
                    </span>
                  </div>
                  <p className="mt-1 leading-relaxed text-neutral-600">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
