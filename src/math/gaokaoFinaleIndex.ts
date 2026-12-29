/**
 * @file src/math/gaokaoFinaleIndex.ts
 * @description 高考压轴题库双维度分类索引纯函数（按年份/试卷、按知识点），零 React/DOM 依赖。
 */

import type {
  AlternativeSolutionSuitability,
  FinaleMaterialRole,
  FinaleProblem,
  FinaleQuestionCategory,
  FinaleQuestionFormat,
  MathTopic,
  PaperSeries,
} from "@/types/gaokaoFinale";

export type SidebarIndexMode = "year-paper" | "topic";

export type SidebarStatusFilter = "all" | "unmastered" | "bookmarked";

export type SidebarCategoryFilter = "all" | FinaleQuestionCategory;

export type SidebarPaperFilter = "all" | PaperSeries;

export const EXTENDED_REFERENCE_BADGE = {
  label: "拓展参考素材",
  shortLabel: "拓展参考",
  badgeClass: "border-purple-200 bg-purple-50 text-purple-800",
} as const;

export function getPaperSeries(paper: string): PaperSeries {
  if (
    paper.includes("二卷") ||
    paper.includes("II卷") ||
    paper.includes("Ⅱ卷")
  ) {
    return "paper-2";
  }
  return "paper-1";
}

export function getProblemPaperSeries(
  problem: Pick<FinaleProblem, "paper" | "paperSeries">,
): PaperSeries {
  return problem.paperSeries ?? getPaperSeries(problem.paper);
}

export function getDefaultMaterialRoleBySeries(
  series: PaperSeries,
): FinaleMaterialRole {
  return series === "paper-2" ? "extended-reference" : "core";
}

export function getProblemMaterialRole(
  problem: Pick<FinaleProblem, "paper" | "paperSeries" | "materialRole">,
): FinaleMaterialRole {
  return (
    problem.materialRole ??
    getDefaultMaterialRoleBySeries(getProblemPaperSeries(problem))
  );
}

export function isExtendedReferenceProblem(
  problem: Pick<FinaleProblem, "paper" | "paperSeries" | "materialRole">,
): boolean {
  return getProblemMaterialRole(problem) === "extended-reference";
}

export interface PaperSeriesCounts {
  readonly total: number;
  readonly paper1: number;
  readonly paper2: number;
}

export function getPaperSeriesCounts(
  problems: readonly FinaleProblem[],
): PaperSeriesCounts {
  let paper1 = 0;
  let paper2 = 0;
  for (const p of problems) {
    if (getProblemPaperSeries(p) === "paper-2") paper2 += 1;
    else paper1 += 1;
  }
  return {
    total: problems.length,
    paper1,
    paper2,
  };
}

export interface QuestionFormatMeta {
  readonly label: string;
  readonly shortLabel: string;
  readonly badgeClass: string;
}

export const QUESTION_FORMAT_META: Readonly<
  Record<FinaleQuestionFormat, QuestionFormatMeta>
> = {
  "free-response": {
    label: "解答大题",
    shortLabel: "大题",
    badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-700",
  },
  "single-choice": {
    label: "单选小压轴",
    shortLabel: "单选小压轴",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
  },
  "multi-choice": {
    label: "多选小压轴",
    shortLabel: "多选小压轴",
    badgeClass: "border-rose-200 bg-rose-50 text-rose-800",
  },
  "fill-blank": {
    label: "填空小压轴",
    shortLabel: "填空小压轴",
    badgeClass: "border-teal-200 bg-teal-50 text-teal-800",
  },
};

export const REGULAR_OBJECTIVE_FORMAT_META: Readonly<
  Record<Exclude<FinaleQuestionFormat, "free-response">, QuestionFormatMeta>
> = {
  "single-choice": {
    label: "单选题",
    shortLabel: "单选",
    badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
  },
  "multi-choice": {
    label: "多选题",
    shortLabel: "多选",
    badgeClass: "border-violet-200 bg-violet-50 text-violet-800",
  },
  "fill-blank": {
    label: "填空题",
    shortLabel: "填空",
    badgeClass: "border-cyan-200 bg-cyan-50 text-cyan-800",
  },
};

export function getQuestionFormatMeta(
  format: FinaleQuestionFormat,
  category?: FinaleQuestionCategory,
): QuestionFormatMeta {
  if (category === "objective-regular" && format !== "free-response") {
    return REGULAR_OBJECTIVE_FORMAT_META[format];
  }
  return QUESTION_FORMAT_META[format];
}

export interface AlternativeSolutionMeta {
  readonly label: string;
  readonly badgeClass: string;
}

export const ALTERNATIVE_SOLUTION_SUITABILITY_META: Readonly<
  Record<AlternativeSolutionSuitability, AlternativeSolutionMeta>
> = {
  "objective-fast": {
    label: "选填省时速解",
    badgeClass: "border-emerald-300 bg-emerald-50 text-emerald-800",
  },
  "free-response-rigorous": {
    label: "解答严谨通法",
    badgeClass: "border-indigo-300 bg-indigo-50 text-indigo-800",
  },
  all: {
    label: "选填 / 解答通用",
    badgeClass: "border-sky-300 bg-sky-50 text-sky-800",
  },
};

export function getAlternativeSolutionMeta(
  suitableFor: AlternativeSolutionSuitability,
): AlternativeSolutionMeta {
  return ALTERNATIVE_SOLUTION_SUITABILITY_META[suitableFor];
}

export interface CategoryCounts {
  readonly total: number;
  readonly freeResponse: number;
  readonly objectiveFinale: number;
  readonly objectiveRegular: number;
}

export function getCategoryCounts(
  problems: readonly FinaleProblem[],
): CategoryCounts {
  let freeResponse = 0;
  let objectiveFinale = 0;
  let objectiveRegular = 0;
  for (const p of problems) {
    if (p.category === "free-response") freeResponse += 1;
    else if (p.category === "objective-regular") objectiveRegular += 1;
    else objectiveFinale += 1;
  }
  return {
    total: problems.length,
    freeResponse,
    objectiveFinale,
    objectiveRegular,
  };
}

export interface ProblemGroup {
  readonly key: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly badgeLabel?: string;
  readonly badgeClass?: string;
  readonly problems: readonly FinaleProblem[];
}

export interface TopicCatalogItem {
  readonly id: MathTopic;
  readonly label: string;
}

export interface TopicSummary extends TopicCatalogItem {
  readonly count: number;
}

export interface ProblemFilterOptions {
  readonly statusFilter?: SidebarStatusFilter;
  readonly categoryFilter?: SidebarCategoryFilter;
  readonly paperFilter?: SidebarPaperFilter;
  readonly yearFilter?: number | "all";
  readonly topicFilter?: MathTopic | "all";
  readonly bookmarkedIds?: readonly string[];
  readonly masteredIds?: readonly string[];
}

export const MATH_TOPIC_CATALOG: readonly TopicCatalogItem[] = [
  { id: "function-derivative", label: "函数与导数" },
  { id: "conic-section", label: "解析几何" },
  { id: "solid-geometry", label: "立体几何" },
  { id: "probability-statistics", label: "概率与统计" },
  { id: "sequence", label: "数列综合" },
  { id: "new-definition", label: "新定义压轴" },
  { id: "trigonometry-vector", label: "三角与向量" },
];

const TOPIC_LABEL_MAP = new Map<MathTopic, string>(
  MATH_TOPIC_CATALOG.map((item) => [item.id, item.label]),
);

const TOPIC_ORDER_MAP = new Map<MathTopic, number>(
  MATH_TOPIC_CATALOG.map((item, idx) => [item.id, idx]),
);

function getPaperRank(
  problem: Pick<FinaleProblem, "paper" | "paperSeries">,
): number {
  return getProblemPaperSeries(problem) === "paper-1" ? 1 : 2;
}

export function getAvailableYears(
  problems: readonly FinaleProblem[],
): readonly number[] {
  const unique = Array.from(new Set(problems.map((p) => p.year)));
  return unique.sort((a, b) => b - a);
}

export function getTopicSummaries(
  problems: readonly FinaleProblem[],
): readonly TopicSummary[] {
  const counts = new Map<MathTopic, number>();
  for (const p of problems) {
    counts.set(p.topic, (counts.get(p.topic) ?? 0) + 1);
  }
  return MATH_TOPIC_CATALOG.map((item) => ({
    ...item,
    count: counts.get(item.id) ?? 0,
  })).filter((item) => item.count > 0);
}

export function filterFinaleProblems(
  problems: readonly FinaleProblem[],
  options: ProblemFilterOptions,
): readonly FinaleProblem[] {
  const {
    statusFilter = "all",
    categoryFilter = "all",
    paperFilter = "all",
    yearFilter = "all",
    topicFilter = "all",
    bookmarkedIds = [],
    masteredIds = [],
  } = options;

  return problems.filter((problem) => {
    if (categoryFilter !== "all" && problem.category !== categoryFilter) {
      return false;
    }
    if (
      paperFilter !== "all" &&
      getProblemPaperSeries(problem) !== paperFilter
    ) {
      return false;
    }
    if (yearFilter !== "all" && problem.year !== yearFilter) return false;
    if (topicFilter !== "all" && problem.topic !== topicFilter) return false;
    if (statusFilter === "bookmarked" && !bookmarkedIds.includes(problem.id)) {
      return false;
    }
    if (statusFilter === "unmastered" && masteredIds.includes(problem.id)) {
      return false;
    }
    return true;
  });
}

export function groupProblemsByYearPaper(
  problems: readonly FinaleProblem[],
): readonly ProblemGroup[] {
  const sorted = [...problems].sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    const rankDiff = getPaperRank(a) - getPaperRank(b);
    if (rankDiff !== 0) return rankDiff;
    if (a.paper !== b.paper) return a.paper.localeCompare(b.paper, "zh-CN");
    return a.questionNumber - b.questionNumber;
  });

  const groupMap = new Map<string, FinaleProblem[]>();
  for (const problem of sorted) {
    const key = `${problem.year}-${problem.paper}`;
    const list = groupMap.get(key);
    if (list) {
      list.push(problem);
    } else {
      groupMap.set(key, [problem]);
    }
  }

  return Array.from(groupMap.entries()).map(([key, items]) => {
    const isExtRef = items.every((item) => isExtendedReferenceProblem(item));
    return {
      key,
      title: `${items[0].year} ${items[0].paper}`,
      subtitle: `${items.length} 题`,
      ...(isExtRef
        ? {
            badgeLabel: EXTENDED_REFERENCE_BADGE.label,
            badgeClass: EXTENDED_REFERENCE_BADGE.badgeClass,
          }
        : {}),
      problems: items,
    };
  });
}

export function groupProblemsByTopic(
  problems: readonly FinaleProblem[],
): readonly ProblemGroup[] {
  const sorted = [...problems].sort((a, b) => {
    const orderA = TOPIC_ORDER_MAP.get(a.topic) ?? 99;
    const orderB = TOPIC_ORDER_MAP.get(b.topic) ?? 99;
    if (orderA !== orderB) return orderA - orderB;
    if (a.year !== b.year) return b.year - a.year;
    const rankDiff = getPaperRank(a) - getPaperRank(b);
    if (rankDiff !== 0) return rankDiff;
    return a.questionNumber - b.questionNumber;
  });

  const groupMap = new Map<MathTopic, FinaleProblem[]>();
  for (const problem of sorted) {
    const list = groupMap.get(problem.topic);
    if (list) {
      list.push(problem);
    } else {
      groupMap.set(problem.topic, [problem]);
    }
  }

  return Array.from(groupMap.entries()).map(([topic, items]) => ({
    key: `topic-${topic}`,
    title: TOPIC_LABEL_MAP.get(topic) ?? topic,
    subtitle: `${items.length} 题`,
    problems: items,
  }));
}
