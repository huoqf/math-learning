/**
 * @file src/math/gaokaoFinaleIndex.ts
 * @description 高考压轴题库双维度分类索引纯函数（按年份/试卷、按知识点），零 React/DOM 依赖。
 */

import type {
  FinaleProblem,
  FinaleQuestionCategory,
  FinaleQuestionFormat,
  MathTopic,
} from "@/types/gaokaoFinale";

export type SidebarIndexMode = "year-paper" | "topic";

export type SidebarStatusFilter = "all" | "unmastered" | "bookmarked";

export type SidebarCategoryFilter = "all" | FinaleQuestionCategory;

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

export function getQuestionFormatMeta(
  format: FinaleQuestionFormat,
): QuestionFormatMeta {
  return QUESTION_FORMAT_META[format];
}

export interface CategoryCounts {
  readonly total: number;
  readonly freeResponse: number;
  readonly objectiveFinale: number;
}

export function getCategoryCounts(
  problems: readonly FinaleProblem[],
): CategoryCounts {
  let freeResponse = 0;
  let objectiveFinale = 0;
  for (const p of problems) {
    if (p.category === "free-response") freeResponse += 1;
    else objectiveFinale += 1;
  }
  return {
    total: problems.length,
    freeResponse,
    objectiveFinale,
  };
}

export interface ProblemGroup {
  readonly key: string;
  readonly title: string;
  readonly subtitle?: string;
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

function getPaperRank(paper: string): number {
  if (paper.includes("全国一卷") || paper.includes("新课标I卷")) return 1;
  if (paper.includes("全国二卷") || paper.includes("新课标II卷")) return 2;
  return 99;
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
    yearFilter = "all",
    topicFilter = "all",
    bookmarkedIds = [],
    masteredIds = [],
  } = options;

  return problems.filter((problem) => {
    if (categoryFilter !== "all" && problem.category !== categoryFilter) {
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
    const rankDiff = getPaperRank(a.paper) - getPaperRank(b.paper);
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

  return Array.from(groupMap.entries()).map(([key, items]) => ({
    key,
    title: `${items[0].year} ${items[0].paper}`,
    subtitle: `${items.length} 题`,
    problems: items,
  }));
}

export function groupProblemsByTopic(
  problems: readonly FinaleProblem[],
): readonly ProblemGroup[] {
  const sorted = [...problems].sort((a, b) => {
    const orderA = TOPIC_ORDER_MAP.get(a.topic) ?? 99;
    const orderB = TOPIC_ORDER_MAP.get(b.topic) ?? 99;
    if (orderA !== orderB) return orderA - orderB;
    if (a.year !== b.year) return b.year - a.year;
    const rankDiff = getPaperRank(a.paper) - getPaperRank(b.paper);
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
