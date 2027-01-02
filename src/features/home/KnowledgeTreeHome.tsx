import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  ArrowRight,
  GraduationCap,
  Compass,
  Calculator,
  Activity,
  Flame,
  Layers,
  Sparkles,
  Award,
  BookOpen,
  Target,
  Box,
  LayoutGrid,
} from "lucide-react";
import { knowledgeTree } from "@/data/knowledgeTree";
import {
  ANIMATION_ROUTE_MAP,
  GAOKAO_VIEW_SUPPORTED_ROUTES,
  PATH_TO_LABEL,
} from "@/data/routeEntries";
import {
  CURRICULUM_STRANDS,
  SYLLABUS_BOOKS,
  resolveCurriculumStrand,
  resolveSecondaryCoding,
  resolveSyllabus,
  type SyllabusBook,
} from "@/data/syllabus";
import { renderMixedLatex } from "@/components/UI";
import type {
  CurriculumStrandKey,
  KnowledgeNode,
  GaokaoTopicKey,
  QuestionCategory,
} from "@/data/types";
import { TextbookStructureMatrix } from "./TextbookStructureMatrix";
import { CODING_BADGE_STYLES, STRAND_STYLES } from "./textbookTheme";
import { STUDY_STATUS_META, useTextbookProgress } from "./useTextbookProgress";

const STRAND_META_MAP = new Map(
  CURRICULUM_STRANDS.map((s) => [s.key, s] as const),
);

const BOOK_META: Record<
  string,
  { subtitle: string; gradient: string; bgLight: string; borderLight: string }
> = {
  必修一: {
    subtitle: "集合逻辑 · 不等式 · 函数 · 指数与对数 · 三角函数",
    gradient: "from-blue-600 to-indigo-600",
    bgLight: "bg-blue-50/50",
    borderLight: "border-blue-100",
  },
  必修二: {
    subtitle: "平面向量 · 解三角形 · 复数 · 立体几何初步 · 统计与概率基础",
    gradient: "from-emerald-600 to-teal-600",
    bgLight: "bg-emerald-50/50",
    borderLight: "border-emerald-100",
  },
  选择性必修一: {
    subtitle: "空间向量与立体几何 · 直线和圆 · 圆锥曲线方程",
    gradient: "from-indigo-600 to-cyan-600",
    bgLight: "bg-indigo-50/50",
    borderLight: "border-indigo-100",
  },
  选择性必修二: {
    subtitle: "数列 · 一元函数的导数及其应用",
    gradient: "from-rose-600 to-amber-600",
    bgLight: "bg-rose-50/50",
    borderLight: "border-rose-100",
  },
  选择性必修三: {
    subtitle: "计数原理 · 随机变量及其分布 · 成对数据统计分析",
    gradient: "from-amber-600 to-orange-600",
    bgLight: "bg-amber-50/50",
    borderLight: "border-amber-100",
  },
};

// 章节到新高考专题的健壮回退映射
const CHAPTER_TO_GAOKAO_TOPIC: Record<string, GaokaoTopicKey> = {
  集合与常用逻辑: "algebra_basics",
  不等式: "algebra_basics",
  函数概念与性质: "func_derivative",
  导数及其应用: "func_derivative",
  数列: "sequence_series",
  平面向量: "vector_triangle",
  复数: "vector_triangle",
  平面向量与复数: "vector_triangle",
  立体几何与空间向量: "solid_geometry",
  解析几何: "conic_geometry",
  三角函数: "vector_triangle",
  解三角形: "vector_triangle",
  概率与统计: "probability_statistics",
};

// 新高考大专题与代数基础工具配置（严格对接 2024-2026 新课标命题结构）
const GAOKAO_TOPIC_CONFIGS: Array<{
  key: GaokaoTopicKey;
  title: string;
  badge: string;
  description: string;
  icon: typeof Flame;
  gradient: string;
  borderLight: string;
  bgLight: string;
  textColor: string;
}> = [
  {
    key: "algebra_basics",
    title: "代数基础工具与不等式通法",
    badge: "高考基本功 · 必备基石",
    description:
      "集合与常用逻辑、充要条件、一元二次不等式、基本不等式配凑与绝对值不等式，贯穿全卷的代数基石与运算底座",
    icon: Calculator,
    gradient: "from-blue-600 to-indigo-600",
    borderLight: "border-blue-200",
    bgLight: "bg-blue-50/60",
    textColor: "text-blue-700",
  },
  {
    key: "func_derivative",
    title: "函数性质与导数压轴通法",
    badge: "大题高频 · 15–17分",
    description:
      "求导公式表与四则运算法则打底，切线方程、单调性与极值、复合函数求导、恒成立与双变量压轴（极值点偏移 / 隐零点 / 端点效应）及生活优化建模",
    icon: Flame,
    gradient: "from-rose-500 to-red-600",
    borderLight: "border-rose-200",
    bgLight: "bg-rose-50/60",
    textColor: "text-rose-700",
  },
  {
    key: "conic_geometry",
    title: "圆锥曲线通法与新高考破题工具",
    badge: "解析大题 · 15–17分",
    description:
      "直线与圆基础、联立韦达弦长通法、点差中点弦、单参数设点降维、非对称韦达消元与齐次化斜率消元（拓展）",
    icon: Compass,
    gradient: "from-indigo-500 to-blue-600",
    borderLight: "border-indigo-200",
    bgLight: "bg-indigo-50/60",
    textColor: "text-indigo-700",
  },
  {
    key: "solid_geometry",
    title: "立体几何空间直观与代数建系",
    badge: "解答必考 · 13–15分",
    description:
      "旋转体、球的体积与表面积公式推导（祖暅原理）、空间公理与基本事实、位置判定、空间向量基底、四大外接球模型、动态翻折、动点轨迹与空间角距",
    icon: Box,
    gradient: "from-emerald-500 to-teal-600",
    borderLight: "border-emerald-200",
    bgLight: "bg-emerald-50/60",
    textColor: "text-emerald-700",
  },
  {
    key: "probability_statistics",
    title: "概率统计与概率递推",
    badge: "建模解答 · 15–17分",
    description:
      "古典概型、计数原理与经典排列组合模型、全概贝叶斯诊断、状态递推建模、正态分布与列联表检验",
    icon: Target,
    gradient: "from-amber-500 to-orange-600",
    borderLight: "border-amber-200",
    bgLight: "bg-amber-50/60",
    textColor: "text-amber-700",
  },
  {
    key: "sequence_series",
    title: "数列递推、求和与跨章压轴",
    badge: "选填+解答轮动 · 10–17分",
    description:
      "等差等比性质、Sn与an互化、平移构造等比、错位裂项放缩求和、数学归纳法与递推综合探索",
    icon: Layers,
    gradient: "from-cyan-500 to-sky-600",
    borderLight: "border-cyan-200",
    bgLight: "bg-cyan-50/60",
    textColor: "text-cyan-700",
  },
  {
    key: "vector_triangle",
    title: "三角函数、平面向量与解三角形",
    badge: "解答核心 · 13–15分",
    description:
      "三角函数图像与恒等变换、正余弦定理解三角形最值、投影向量与极化恒等式、阿波罗尼斯圆与复数代数及几何",
    icon: Award,
    gradient: "from-purple-500 to-fuchsia-600",
    borderLight: "border-purple-200",
    bgLight: "bg-purple-50/60",
    textColor: "text-purple-700",
  },
  {
    key: "new_definition",
    title: "新高考 19 题新定义与创新压轴",
    badge: "压轴创新 · 17分",
    description:
      "可分数列与模同余构造、函数迭代不动点、曼哈顿广义距离等新高考第 19 题创新阅读与严谨证明",
    icon: Sparkles,
    gradient: "from-fuchsia-600 to-rose-600",
    borderLight: "border-fuchsia-200",
    bgLight: "bg-fuchsia-50/60",
    textColor: "text-fuchsia-700",
  },
];

// 重要性标签映射
const IMPORTANCE_MAP: Record<
  KnowledgeNode["importance"],
  { label: string; className: string }
> = {
  basic: {
    label: "基础",
    className: "bg-success-50 text-success-700 border-success-200",
  },
  core: {
    label: "核心",
    className: "bg-primary-50 text-primary-700 border-primary-200",
  },
  gaokao: {
    label: "高考高频",
    className: "bg-warning-50 text-warning-700 border-warning-200",
  },
  hard: {
    label: "重难点",
    className: "bg-danger-50 text-danger-700 border-danger-200",
  },
  extend: {
    label: "拓展",
    className: "bg-purple-50 text-purple-700 border-purple-200",
  },
};

// 试卷题型定位标签
const QUESTION_CATEGORY_MAP: Record<
  QuestionCategory,
  { label: string; className: string }
> = {
  foundation: {
    label: "客观基础",
    className: "bg-neutral-100 text-neutral-600 border-neutral-200",
  },
  solution_first: {
    label: "解答必得",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  multi_select_hard: {
    label: "客观压轴",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  solution_final: {
    label: "大题压轴",
    className: "bg-rose-50 text-rose-700 border-rose-200",
  },
};

export function KnowledgeTreeHome() {
  const navigate = useNavigate();
  // 视图模式：新高考专题地图 (gaokao) vs 教材同步一览 (textbook)
  const [viewMode, setViewMode] = useState<"gaokao" | "textbook">("gaokao");
  // 二轮专题题型分层筛选
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | QuestionCategory
  >("all");
  // 教材同步视图组织方式：五册 × 1+3+1 全景矩阵 (matrix) vs 按人教A版五册递进 (book)
  const [textbookLayout, setTextbookLayout] = useState<"matrix" | "book">(
    "matrix",
  );
  // 教材同步分册过滤
  const [bookFilter, setBookFilter] = useState<string>("all");
  // 教材同步 1+3+1 泳道过滤
  const [strandFilter, setStrandFilter] = useState<"all" | CurriculumStrandKey>(
    "all",
  );
  // 教材同步二次编码与进度过滤
  const [codingFilter, setCodingFilter] = useState<
    "all" | "secondary" | "unmastered"
  >("all");
  const { getStatus, cycleStatus, clearAll } = useTextbookProgress();

  // 1. 检查节点是否激活并返回对应路由
  const getNodeRoute = (node: KnowledgeNode): string | null => {
    if (node.route && PATH_TO_LABEL[node.route]) {
      return node.route;
    }

    for (const animId of node.animationIds) {
      if (ANIMATION_ROUTE_MAP[animId]) {
        return ANIMATION_ROUTE_MAP[animId];
      }
    }
    return null;
  };

  // 2. 统计数据
  const stats = useMemo(() => {
    let activeCount = 0;
    let methodCount = 0;
    const chapterSet = new Set<string>();
    knowledgeTree.forEach((node) => {
      chapterSet.add(node.chapter);
      if (getNodeRoute(node)) {
        activeCount++;
      }
      if (node.examMethod) {
        methodCount++;
      }
    });
    return {
      total: knowledgeTree.length,
      active: activeCount,
      methods: methodCount,
      chapters: chapterSet.size,
    };
  }, []);

  // 3. 人教A版五册递进聚合（分册 -> 章节 -> 节点，应用泳道/二次编码/进度筛选）
  const bookGroupedData = useMemo(() => {
    const result: Record<string, Record<string, KnowledgeNode[]>> = {};
    for (const book of SYLLABUS_BOOKS) {
      result[book] = {};
    }

    knowledgeTree.forEach((node) => {
      if (
        strandFilter !== "all" &&
        resolveCurriculumStrand(node) !== strandFilter
      ) {
        return;
      }
      if (codingFilter === "secondary" && !resolveSecondaryCoding(node)) {
        return;
      }
      if (codingFilter === "unmastered" && getStatus(node.id) === "mastered") {
        return;
      }
      const book = node.syllabus?.book ?? resolveSyllabus(node).book;
      if (!result[book]) {
        result[book] = {};
      }
      if (!result[book][node.chapter]) {
        result[book][node.chapter] = [];
      }
      result[book][node.chapter].push(node);
    });

    return result;
  }, [strandFilter, codingFilter, getStatus]);

  // 4. 新高考专题聚合（七大攻坚专题 + 代数基础工具，按高考考频与大题重要度优先排序）
  const gaokaoGroupedData = useMemo(() => {
    const result: Record<GaokaoTopicKey, KnowledgeNode[]> = {
      algebra_basics: [],
      func_derivative: [],
      conic_geometry: [],
      solid_geometry: [],
      probability_statistics: [],
      sequence_series: [],
      vector_triangle: [],
      new_definition: [],
    };

    const importanceRank: Record<KnowledgeNode["importance"], number> = {
      gaokao: 4,
      hard: 4,
      core: 3,
      basic: 2,
      extend: 1,
    };

    const categoryRank: Record<QuestionCategory, number> = {
      solution_first: 4,
      solution_final: 4,
      multi_select_hard: 3,
      foundation: 2,
    };

    knowledgeTree.forEach((node) => {
      const topicKey =
        node.gaokaoTopic ||
        CHAPTER_TO_GAOKAO_TOPIC[node.chapter] ||
        "algebra_basics";
      result[topicKey].push(node);
    });

    (Object.keys(result) as GaokaoTopicKey[]).forEach((key) => {
      result[key].sort((a, b) => {
        const impDiff =
          (importanceRank[b.importance] ?? 0) -
          (importanceRank[a.importance] ?? 0);
        if (impDiff !== 0) return impDiff;

        const weightDiff = (b.examWeight ?? 0) - (a.examWeight ?? 0);
        if (weightDiff !== 0) return weightDiff;

        const catA = a.questionCategory ? categoryRank[a.questionCategory] : 0;
        const catB = b.questionCategory ? categoryRank[b.questionCategory] : 0;
        return catB - catA;
      });
    });

    return result;
  }, []);

  // 节点 ID -> 标题映射（用于展示先修知识依赖链）
  const nodeTitleMap = useMemo(
    () => new Map(knowledgeTree.map((n) => [n.id, n.title])),
    [],
  );

  // 渲染单一知识节点卡片
  const renderNodeCard = (node: KnowledgeNode) => {
    const route = getNodeRoute(node);
    const isActive = !!route;
    const imp = IMPORTANCE_MAP[node.importance] || IMPORTANCE_MAP.core;
    const qCategory = node.questionCategory
      ? QUESTION_CATEGORY_MAP[node.questionCategory]
      : null;
    const prereqTitles = (node.prerequisites ?? [])
      .map((id) => nodeTitleMap.get(id))
      .filter((t): t is string => Boolean(t));
    const secondaryCoding = resolveSecondaryCoding(node);
    const studyStatus = getStatus(node.id);
    const studyMeta = STUDY_STATUS_META[studyStatus];

    return (
      <div key={node.id} className="relative">
        {/* 树干节点指示点 */}
        <div className="absolute -left-[21px] top-4 flex items-center justify-center w-2.5 h-2.5">
          {isActive ? (
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500" />
            </span>
          ) : (
            <span className="h-2 w-2 rounded-full bg-neutral-200" />
          )}
        </div>

        {isActive ? (
          <div
            onClick={() =>
              navigate(
                viewMode === "gaokao" &&
                  route &&
                  GAOKAO_VIEW_SUPPORTED_ROUTES.has(route)
                  ? `${route}?view=gaokao`
                  : route,
              )
            }
            className="group border border-neutral-200 hover:border-primary-400 bg-white p-3.5 rounded-xl cursor-pointer hover:shadow-[0_6px_20px_rgba(59,130,246,0.08)] hover:-translate-y-0.5 transition-all duration-300 flex items-start justify-between gap-3"
          >
            <div className="flex-1 min-w-0">
              {/* 顶部状态与高考题型标签 */}
              <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold border ${imp.className}`}
                >
                  {imp.label}
                </span>
                {qCategory && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold border ${qCategory.className}`}
                  >
                    {qCategory.label}
                  </span>
                )}
                {node.examWeight && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                    考频 {"★".repeat(node.examWeight)}
                  </span>
                )}
                {node.syllabus && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold bg-neutral-50 text-neutral-600 border border-neutral-200">
                    {node.syllabus.book}
                  </span>
                )}
                {node.syllabus && node.syllabus.status !== "正文" && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-bold bg-purple-50 text-purple-700 border border-purple-200">
                    {node.syllabus.status}
                  </span>
                )}
                {secondaryCoding && (
                  <span
                    title={secondaryCoding.detail}
                    className={`text-xs px-1.5 py-0.5 rounded font-semibold border ${CODING_BADGE_STYLES[secondaryCoding.kind].soft}`}
                  >
                    {secondaryCoding.badge}
                  </span>
                )}
                <span className="text-[10px] px-1.5 py-0.5 rounded font-bold border border-success-200 bg-success-50 text-success-700">
                  实验室已开放
                </span>
              </div>

              {/* 标题 */}
              <h4 className="text-xs font-bold text-neutral-800 group-hover:text-primary-600 transition-colors leading-tight">
                {node.title}
              </h4>

              {/* 高考核心通法大招提示 */}
              {node.examMethod && (
                <div className="mt-2 text-[10px] text-rose-700 bg-rose-50/70 border border-rose-100 rounded px-2 py-1 flex items-center gap-1">
                  <Sparkles size={11} className="shrink-0 text-rose-500" />
                  <span className="truncate">
                    <strong className="font-semibold">通法模型：</strong>
                    {renderMixedLatex(node.examMethod)}
                  </span>
                </div>
              )}

              {/* 先修依赖链与跨节交汇主题（强化知识网络系统记忆） */}
              {(prereqTitles.length > 0 ||
                (node.crossThemes && node.crossThemes.length > 0)) && (
                <div className="mt-1.5 flex flex-wrap items-center gap-1">
                  {prereqTitles.length > 0 && (
                    <span className="text-[10px] text-slate-600 bg-slate-100/80 border border-slate-200/80 rounded px-1.5 py-0.5 truncate max-w-full">
                      先修：{prereqTitles.join(" → ")}
                    </span>
                  )}
                  {node.crossThemes?.map((theme) => (
                    <span
                      key={theme}
                      className="text-[10px] text-indigo-700 bg-indigo-50/70 border border-indigo-100 rounded px-1.5 py-0.5"
                    >
                      交汇 · {theme}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between gap-2 mt-1.5 flex-wrap">
                <p className="text-[10px] text-neutral-400">
                  教材定位：{node.syllabus?.book ?? "—"} · {node.chapter} ·{" "}
                  {node.module}
                </p>
                {viewMode === "textbook" && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cycleStatus(node.id);
                    }}
                    className={`text-xs px-2 py-0.5 rounded border font-medium transition-colors print:hidden ${studyMeta.className}`}
                    title="点击切换学习进度：未标 → 本校已讲 → 已清零"
                  >
                    {studyMeta.label}
                  </button>
                )}
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors shrink-0 self-center">
              <ArrowRight size={12} />
            </div>
          </div>
        ) : (
          <div
            className="border border-dashed border-neutral-200 bg-neutral-50/50 p-3.5 rounded-xl opacity-75 hover:opacity-90 transition-opacity flex items-start justify-between gap-3"
            title="实验室正在加紧构建中，敬请期待！"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold border opacity-60 ${imp.className}`}
                >
                  {imp.label}
                </span>
                {qCategory && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-medium border opacity-70 ${qCategory.className}`}
                  >
                    {qCategory.label}
                  </span>
                )}
                {node.syllabus && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-medium border border-neutral-200 bg-neutral-100 text-neutral-500">
                    {node.syllabus.book}
                  </span>
                )}
                {secondaryCoding && (
                  <span
                    title={secondaryCoding.detail}
                    className={`text-xs px-1.5 py-0.5 rounded font-medium border ${CODING_BADGE_STYLES[secondaryCoding.kind].soft}`}
                  >
                    {secondaryCoding.badge}
                  </span>
                )}
                <span className="text-[10px] px-1.5 py-0.5 rounded font-medium border border-neutral-200 bg-neutral-100 text-neutral-500">
                  规划中
                </span>
              </div>
              <h4 className="text-xs font-bold text-neutral-500 leading-tight">
                {node.title}
              </h4>
              {node.examMethod && (
                <div className="mt-1.5 text-[10px] text-neutral-500 bg-neutral-100/60 rounded px-2 py-0.5 truncate">
                  待探究模型：{node.examMethod}
                </div>
              )}
              <div className="flex items-center justify-between gap-2 mt-1 flex-wrap">
                <p className="text-[10px] text-neutral-400">
                  教材定位：{node.syllabus?.book ?? "—"} · 模块：{node.module}
                </p>
                {viewMode === "textbook" && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cycleStatus(node.id);
                    }}
                    className={`text-xs px-2 py-0.5 rounded border font-medium transition-colors print:hidden ${studyMeta.className}`}
                    title="点击切换学习进度：未标 → 本校已讲 → 已清零"
                  >
                    {studyMeta.label}
                  </button>
                )}
              </div>
            </div>
            <div className="w-5 h-5 rounded-full border border-neutral-200 text-neutral-400 flex items-center justify-center shrink-0 self-center bg-white">
              <Lock size={10} />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full h-full overflow-y-auto print:overflow-visible bg-neutral-50 print:bg-white relative pb-16 print:pb-0">
      {/* 科技感大背景光晕 */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-200/20 rounded-full filter blur-3xl pointer-events-none print:hidden" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary-200/10 rounded-full filter blur-3xl pointer-events-none print:hidden" />

      {/* 头部与系统概览看板 */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-6 print:hidden">
        <div className="relative overflow-hidden bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50 text-primary-600">
                <GraduationCap size={18} className="animate-bounce" />
              </span>
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">
                高中数学新高考全真考向交互系统
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-neutral-800 tracking-tight sm:text-4xl mb-3">
              高中数学{" "}
              <span className="bg-gradient-to-r from-primary-600 via-indigo-600 to-rose-600 bg-clip-text text-transparent">
                知识地图实验室
              </span>
            </h1>
            <p className="text-neutral-500 max-w-2xl text-sm sm:text-base leading-relaxed">
              融合新高考命题导向与“数形结合”认知网络。以动态交互动画直击极值点偏移、非对称齐次化、外接球四大模型等高考核心通法，点击进入深度探究。
            </p>

            {/* 宏观 1+3+1 学科体系标签 */}
            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-medium text-neutral-500">
              <span>1+3+1 体系：</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                <Calculator size={13} />
                通用工具箱
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-100">
                <Activity size={13} />
                函数与分析
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Compass size={13} />
                几何与代数
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-100">
                <Target size={13} />
                概率与统计
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-violet-50 text-violet-700 border border-violet-100">
                <Sparkles size={13} />
                数系扩充
              </span>
            </div>
          </div>

          {/* 统计看板 */}
          <div className="flex flex-wrap gap-3 sm:gap-4 shrink-0">
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 sm:px-5 sm:py-4 min-w-[100px] text-center">
              <div className="text-2xl font-bold text-primary-600">
                {stats.active}
              </div>
              <div className="text-xs text-neutral-400 font-medium mt-1">
                已激活实验
              </div>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 sm:px-5 sm:py-4 min-w-[100px] text-center">
              <div className="text-2xl font-bold text-neutral-700">
                {stats.total}
              </div>
              <div className="text-xs text-neutral-400 font-medium mt-1">
                总规划节点
              </div>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 sm:px-5 sm:py-4 min-w-[100px] text-center">
              <div className="text-2xl font-bold text-rose-600">
                {stats.methods}
              </div>
              <div className="text-xs text-neutral-400 font-medium mt-1">
                通法秒杀模型
              </div>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 sm:px-5 sm:py-4 min-w-[100px] text-center">
              <div className="text-2xl font-bold text-neutral-700">
                {stats.chapters}
              </div>
              <div className="text-xs text-neutral-400 font-medium mt-1">
                数学核心章
              </div>
            </div>
          </div>
        </div>

        {/* 双轨视角切换控制栏 */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-neutral-200/80 p-2.5 rounded-xl shadow-xs">
          <div className="flex items-center gap-1.5 bg-neutral-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode("gaokao")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold transition-all ${
                viewMode === "gaokao"
                  ? "bg-white text-rose-600 shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <Flame
                size={14}
                className={
                  viewMode === "gaokao" ? "text-rose-500 animate-pulse" : ""
                }
              />
              新高考大专题通法地图（二轮与压轴导向）
            </button>
            <button
              type="button"
              onClick={() => setViewMode("textbook")}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold transition-all ${
                viewMode === "textbook"
                  ? "bg-white text-primary-600 shadow-xs"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              <BookOpen size={14} />
              教材同步章节一览（一轮基础打底）
            </button>
          </div>

          <div className="text-xs text-neutral-500 flex items-center gap-2 pr-2">
            <span className="w-2 h-2 rounded-full bg-success-500" />
            <span>当前视角：</span>
            <strong className="text-neutral-800 font-semibold">
              {viewMode === "gaokao"
                ? "聚焦新高考专题与代数基础工具"
                : textbookLayout === "matrix"
                  ? "五册 × 1+3+1 跨册泳道全景矩阵"
                  : "按人教A版五册同步递进"}
            </strong>
          </div>
        </div>

        {/* 二级筛选条：二轮按题型分层 / 教材同步按分册与布局切换 */}
        {viewMode === "gaokao" ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 bg-white/80 border border-neutral-200/70 px-3 py-2 rounded-xl text-xs">
            <span className="text-neutral-500 font-medium mr-1">
              题型分层筛选：
            </span>
            {(
              [
                { key: "all", label: "全部专题节点" },
                { key: "solution_final", label: "大题压轴" },
                { key: "multi_select_hard", label: "客观压轴" },
                { key: "solution_first", label: "解答必得" },
                { key: "foundation", label: "客观基础" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setCategoryFilter(opt.key)}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all border ${
                  categoryFilter === opt.key
                    ? "bg-rose-50 text-rose-700 border-rose-200 shadow-2xs"
                    : "bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 bg-white/80 border border-neutral-200/70 px-3 py-2 rounded-xl text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-neutral-500 font-medium mr-1">
                教材分册：
              </span>
              {(["all", ...SYLLABUS_BOOKS] as const).map((book) => (
                <button
                  key={book}
                  type="button"
                  onClick={() => setBookFilter(book)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-all border ${
                    bookFilter === book
                      ? "bg-primary-50 text-primary-700 border-primary-200 shadow-2xs"
                      : "bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100"
                  }`}
                >
                  {book === "all" ? "全五册" : book}
                </button>
              ))}
              <span className="text-neutral-300 mx-1">|</span>
              {(
                [
                  { key: "all", label: "全部" },
                  { key: "secondary", label: "二次编码重点" },
                  { key: "unmastered", label: "仅看未清零" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setCodingFilter(opt.key)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-all border ${
                    codingFilter === opt.key
                      ? "bg-amber-50 text-amber-800 border-amber-200 shadow-2xs"
                      : "bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setTextbookLayout("matrix")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                  textbookLayout === "matrix"
                    ? "bg-white text-primary-600 shadow-2xs"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                <LayoutGrid size={13} />
                全景矩阵
              </button>
              <button
                type="button"
                onClick={() => setTextbookLayout("book")}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                  textbookLayout === "book"
                    ? "bg-white text-primary-600 shadow-2xs"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                按五册递进
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 视图呈现区 */}
      <div className="max-w-7xl mx-auto px-6 print:max-w-none print:px-0">
        {viewMode === "gaokao" ? (
          /* 轨道 A：新高考专题攻坚视图 */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {GAOKAO_TOPIC_CONFIGS.map((topic) => {
              const allNodes = gaokaoGroupedData[topic.key] || [];
              const nodes =
                categoryFilter === "all"
                  ? allNodes
                  : allNodes.filter(
                      (n) => n.questionCategory === categoryFilter,
                    );
              if (nodes.length === 0) return null;
              const activeCount = nodes.filter((n) => getNodeRoute(n)).length;

              return (
                <div key={topic.key} className="flex flex-col gap-5">
                  {/* 专题头部卡片 */}
                  <div
                    className={`p-4 rounded-xl border ${topic.borderLight} ${topic.bgLight} shadow-sm`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${topic.gradient} text-white shadow-xs`}
                        >
                          <topic.icon size={17} />
                        </div>
                        <h2 className="text-base font-bold text-neutral-800">
                          {topic.title}
                        </h2>
                      </div>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white text-rose-600 border border-rose-200 shrink-0">
                        {topic.badge}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 font-medium pl-10 leading-snug">
                      {topic.description}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-black/5 flex items-center justify-between text-[11px] text-neutral-500">
                      <span>
                        已开放探索：{activeCount} / {nodes.length} 个节点
                      </span>
                      <span className="font-semibold text-neutral-700">
                        专题完备度{" "}
                        {Math.round((activeCount / (nodes.length || 1)) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* 节点垂直流 */}
                  <div className="bg-white border border-neutral-200 rounded-xl p-4 shadow-sm">
                    <div className="relative pl-4 flex flex-col gap-4 border-l border-neutral-100 ml-1">
                      {nodes.map(renderNodeCard)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* 轨道 B：教材同步视图（五册 × 1+3+1 全景矩阵 / 按五册递进列表） */
          <div className="flex flex-col gap-8">
            {textbookLayout === "matrix" && (
              <TextbookStructureMatrix
                nodes={knowledgeTree}
                getNodeRoute={getNodeRoute}
                getStatus={getStatus}
                bookFilter={bookFilter}
                strandFilter={strandFilter}
                codingFilter={codingFilter}
                onSelectBook={(book) => setBookFilter(book)}
                onSelectStrand={(strand) => setStrandFilter(strand)}
                onSelectCell={(
                  strand: CurriculumStrandKey,
                  book: SyllabusBook,
                ) => {
                  if (strandFilter === strand && bookFilter === book) {
                    setStrandFilter("all");
                    setBookFilter("all");
                  } else {
                    setStrandFilter(strand);
                    setBookFilter(book);
                  }
                }}
                onClearProgress={clearAll}
              />
            )}

            {/* 当前筛选提示栏 */}
            {(bookFilter !== "all" ||
              strandFilter !== "all" ||
              codingFilter !== "all") && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-primary-50/60 border border-primary-200 px-4 py-2.5 text-xs print:hidden">
                <div className="flex flex-wrap items-center gap-2 text-primary-800">
                  <span className="font-semibold">当前筛选：</span>
                  {bookFilter !== "all" && (
                    <span className="px-2 py-0.5 rounded bg-white border border-primary-200 font-medium">
                      {bookFilter}
                    </span>
                  )}
                  {strandFilter !== "all" && (
                    <span className="px-2 py-0.5 rounded bg-white border border-primary-200 font-medium">
                      {STRAND_META_MAP.get(strandFilter)?.title ?? strandFilter}
                    </span>
                  )}
                  {codingFilter !== "all" && (
                    <span className="px-2 py-0.5 rounded bg-white border border-primary-200 font-medium">
                      {codingFilter === "secondary"
                        ? "二次编码重点"
                        : "仅看未清零"}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setBookFilter("all");
                    setStrandFilter("all");
                    setCodingFilter("all");
                  }}
                  className="px-2.5 py-1 rounded-md bg-white border border-primary-200 text-primary-700 font-semibold hover:bg-primary-100 transition-colors"
                >
                  清除筛选
                </button>
              </div>
            )}

            {/* 分册与章节节点详情区（每张章节卡片挂所属 1+3+1 泳道色条；矩阵模式下打印隐藏以保证单页 A4 速查表） */}
            {(() => {
              const visibleBooks = SYLLABUS_BOOKS.filter(
                (b) => bookFilter === "all" || bookFilter === b,
              ).filter((b) => Object.keys(bookGroupedData[b] || {}).length > 0);

              if (visibleBooks.length === 0) {
                return (
                  <div className="rounded-2xl border border-dashed border-neutral-300 bg-white p-8 text-center space-y-3 print:hidden">
                    <p className="text-sm font-bold text-neutral-700">
                      当前筛选条件下暂无匹配的知识节点
                    </p>
                    <p className="text-xs text-neutral-500">
                      可调整分册、泳道或二次编码过滤条件，或一键恢复全五册视图。
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setBookFilter("all");
                        setStrandFilter("all");
                        setCodingFilter("all");
                      }}
                      className="inline-flex items-center px-4 py-1.5 rounded-lg bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 transition-colors"
                    >
                      重置全部筛选
                    </button>
                  </div>
                );
              }

              return (
                <div
                  className={`flex flex-col gap-8 ${textbookLayout === "matrix" ? "print:hidden" : ""}`}
                >
                  {visibleBooks.map((book) => {
                    const chapters = bookGroupedData[book] || {};
                    const chapterEntries = Object.entries(chapters);
                    const meta = BOOK_META[book];
                    const bookNodes = chapterEntries.flatMap(
                      ([, list]) => list,
                    );
                    const activeCount = bookNodes.filter((n) =>
                      getNodeRoute(n),
                    ).length;

                    return (
                      <div key={book} className="flex flex-col gap-4">
                        <div
                          className={`p-4 rounded-xl border ${meta.borderLight} ${meta.bgLight} shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${meta.gradient} text-white`}
                            >
                              <BookOpen size={17} />
                            </div>
                            <div>
                              <h2 className="text-lg font-bold text-neutral-800">
                                {book}
                              </h2>
                              <p className="text-xs text-neutral-500 font-medium">
                                {meta.subtitle}
                              </p>
                            </div>
                          </div>
                          <div className="text-xs text-neutral-600 font-semibold bg-white/80 border border-neutral-200/80 px-3 py-1 rounded-full self-start sm:self-center">
                            已开放 {activeCount} / {bookNodes.length} 个实验
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                          {chapterEntries.map(([chapterName, nodes]) => {
                            // 统计章节内全部节点的泳道分布，避免混合泳道章节被 nodes[0] 误贴标签
                            const strandCounts = new Map<
                              CurriculumStrandKey,
                              number
                            >();
                            for (const node of nodes) {
                              const sk = resolveCurriculumStrand(node);
                              strandCounts.set(
                                sk,
                                (strandCounts.get(sk) ?? 0) + 1,
                              );
                            }
                            const sortedStrands = [...strandCounts.entries()]
                              .sort((a, b) => b[1] - a[1])
                              .map(([sk]) => sk);
                            const primaryStrand = sortedStrands[0];

                            return (
                              <div
                                key={`${book}-${chapterName}`}
                                className="bg-white border border-neutral-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                              >
                                <h3 className="text-sm font-bold text-neutral-700 border-b border-neutral-100 pb-2 mb-4 flex items-center justify-between gap-2 flex-wrap">
                                  <span className="flex items-center gap-2">
                                    <span
                                      className={`w-1.5 h-3.5 rounded-full ${STRAND_STYLES[primaryStrand].accentBar}`}
                                    />
                                    {chapterName}
                                  </span>
                                  <span className="flex items-center gap-1.5 flex-wrap">
                                    {sortedStrands.map((sk) => {
                                      const sm = STRAND_META_MAP.get(sk);
                                      if (!sm) return null;
                                      return (
                                        <span
                                          key={sk}
                                          className={`text-xs px-1.5 py-0.5 rounded border font-medium ${STRAND_STYLES[sk].chip}`}
                                        >
                                          {sm.shortTitle}
                                        </span>
                                      );
                                    })}
                                    <span className="text-xs font-medium text-neutral-400">
                                      {nodes.length} 节
                                    </span>
                                  </span>
                                </h3>

                                <div className="relative pl-4 flex flex-col gap-4 border-l border-neutral-100 ml-1">
                                  {nodes.map(renderNodeCard)}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
