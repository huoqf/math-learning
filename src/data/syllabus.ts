/**
 * src/data/syllabus.ts
 * 课标分册定位 SSOT（单一事实来源）
 *
 * 背景（对应审查报告 C34）：
 *   此前"必修一 / 必修二 / 选择性必修一…"的册次信息以手写 badge 的形式零散分布在
 *   各个 builder 中，仅覆盖约 20/72 个节点，其余节点无册次信息，且一旦教材调整
 *   口径便无从统一维护。
 *
 * 方案（根本性修复）：
 *   以「章节 → 分册」为默认映射，对章节内部跨分册的模块（如"立体几何与空间向量"
 *   同时含必修二"立体几何初步"与选择性必修一"空间向量"）以及个别例外节点做
 *   module / id 级覆盖；`resolveSyllabus()` 为每个 KnowledgeNode 推导出唯一的
 *   { book, status }，再由知识树构建入口统一回填，页面集中渲染徽标。
 *
 * 依据：人教 A 版（2019）普通高中数学教科书分册结构
 *   必修第一册：集合与常用逻辑用语 / 一元二次函数、方程和不等式 / 函数概念与性质 /
 *               指数函数与对数函数 / 三角函数
 *   必修第二册：平面向量及其应用 / 复数 / 立体几何初步 / 统计 / 概率
 *   选择性必修第一册：空间向量与立体几何 / 直线和圆的方程 / 圆锥曲线的方程
 *   选择性必修第二册：数列 / 一元函数的导数及其应用
 *   选择性必修第三册：计数原理 / 随机变量及其分布 / 成对数据的统计分析
 */
import type {
  CurriculumStrandKey,
  KnowledgeNode,
  SecondaryCodingTag,
} from "./types";

export type SyllabusStatus = "正文" | "选学" | "拓展" | "竞赛";

/** 人教 A 版（2019）普通高中数学五册顺序 SSOT */
export const SYLLABUS_BOOKS = [
  "必修一",
  "必修二",
  "选择性必修一",
  "选择性必修二",
  "选择性必修三",
] as const;

export type SyllabusBook = (typeof SYLLABUS_BOOKS)[number];

export type MatrixCellKey = `${CurriculumStrandKey}:${SyllabusBook}`;

export interface CurriculumStrandMeta {
  key: CurriculumStrandKey;
  title: string;
  shortTitle: string;
  roleBadge: string;
  coreIdea: string;
  boundaryHint?: string;
}

/** 1 工具箱 + 3 主干 + 1 独立专题（2019 人教 A 版跨册体系结构 SSOT） */
export const CURRICULUM_STRANDS: readonly CurriculumStrandMeta[] = [
  {
    key: "toolbox",
    title: "通用工具箱",
    shortTitle: "通用工具箱",
    roleBadge: "底座语言",
    coreIdea: "把话说清楚、把关系写成可算的形式（集合逻辑 / 不等式 / 向量）",
  },
  {
    key: "function_analysis",
    title: "主干一 · 函数与分析",
    shortTitle: "函数与分析",
    roleBadge: "首尾跨 2 册",
    coreIdea:
      "研究一个量随另一个量怎么变、最值在哪（初等 / 三角 / 数列 / 导数）",
    boundaryHint:
      "导数仅适用于有解析式的函数；抽象函数退回定义、不等式、平移与逆否",
  },
  {
    key: "geometry_algebra",
    title: "主干二 · 几何与代数",
    shortTitle: "几何与代数",
    roleBadge: "四步演进",
    coreIdea: "① 纯度量（解三角形）→ ② 空间公理 → ③ 向量算术化 → ④ 方程解析化",
  },
  {
    key: "probability_statistics",
    title: "主干三 · 概率与统计",
    shortTitle: "概率与统计",
    roleBadge: "两段跨 1 册",
    coreIdea:
      "不确定里算概率，数据里找规律（基础概统 → 计数 / 分布 / 成对数据）",
  },
  {
    key: "complex_extension",
    title: "独立专题 · 数系扩充",
    shortTitle: "数系扩充",
    roleBadge: "单独清零",
    coreIdea: "实数不够用时怎么办（自成一体，不硬塞进工具箱）",
  },
] as const;

/** 矩阵关键单元格的教材章节速览说明（编译期约束键为 `${strandKey}:${book}`） */
export const MATRIX_CELL_NOTES: Readonly<
  Partial<Record<MatrixCellKey, string>>
> = {
  "toolbox:必修一": "集合与常用逻辑 · 一元二次与基本不等式",
  "toolbox:必修二": "平面向量（不含解三角形与复数）",
  "toolbox:选择性必修一": "空间向量基底（工具升维）",
  "function_analysis:必修一": "函数概念与性质 · 指对幂增长 · 三角周期模型",
  "function_analysis:选择性必修二": "数列（含 4.4* 归纳法）· 导数及其应用",
  "geometry_algebra:必修二": "① 解三角形（原 6.4.3 独立）· ② 立体几何初步",
  "geometry_algebra:选择性必修一": "③ 空间向量解立几 · ④ 直线圆与圆锥曲线",
  "probability_statistics:必修二":
    "统计基础（抽样/直方图）· 概率基础（古典/独立）",
  "probability_statistics:选择性必修三":
    "计数原理 · 随机变量与分布 · 成对数据（8.1 相关系数 / 8.2 回归 / 8.3 列联表）",
  "complex_extension:必修二": "第 7 章复数（含 7.3* 三角表示选学）",
};

/** 章节 → 默认分册 */
const CHAPTER_BOOK: Record<string, string> = {
  集合与常用逻辑: "必修一",
  不等式: "必修一",
  函数概念与性质: "必修一",
  三角函数: "必修一",
  解三角形: "必修二",
  平面向量: "必修二",
  复数: "必修二",
  平面向量与复数: "必修二",
  数列: "选择性必修二",
  导数及其应用: "选择性必修二",
  解析几何: "选择性必修一",
  立体几何与空间向量: "必修二",
  概率与统计: "必修二",
};

/**
 * 章节内跨分册的模块 → 目标分册覆盖。
 * 优先于 CHAPTER_BOOK，晚于 NODE_BOOK。
 */
const MODULE_BOOK: Record<string, string> = {
  // 立体几何与空间向量：空间向量部分属选择性必修一
  空间向量: "选择性必修一",
  空间向量应用: "选择性必修一",
  空间向量压轴: "选择性必修一",
  // 概率与统计：计数原理、随机变量、条件概率、成对数据分析属选择性必修三
  排列组合: "选择性必修三",
  随机变量及其分布: "选择性必修三",
  条件概率与贝叶斯: "选择性必修三",
  概率压轴: "选择性必修三",
  统计分析: "选择性必修三",
  // 必修二第十章（随机事件与概率 / 古典概型 / 事件的相互独立性）为课标正文基础层，
  // 独立成模块以免与选择性必修三的"条件概率"混在同一册次徽标下
  概率基础: "必修二",
  统计基础: "必修二",
};

/**
 * 个别节点级覆盖（粒度最细，优先级最高）。
 * 用于同一模块下仍跨分册的例外：如"统计分析"模块中，
 * 分层抽样 / 频率直方图 / 百分位数属必修二第九章，
 * 而一元线性回归、2×2 独立性检验属选择性必修三第八章。
 */
const NODE_BOOK: Record<string, string> = {
  "know-stat-percentile": "必修二",
  // 跨册交汇节点：极化恒等式（必修二 平面向量数量积）与阿波罗尼斯圆（选必一 直线和圆的方程）
  // 合体建模。其先修落在选择性必修一，故定位取"较晚册次"以保证先修册次不倒置
  // （knowledgeTree.test.ts 的先修拓扑册次门禁会拦截反向声明）。
  "know-conic-polarization": "选择性必修一",
};

/**
 * 由节点属性推导课标分册与学段状态。
 * status 判定：importance === "extend" 或标题显式标注拓展/选学/竞赛 → 相应状态，否则"正文"。
 */
export function resolveSyllabus(node: KnowledgeNode): {
  book: string;
  status: SyllabusStatus;
} {
  const book =
    NODE_BOOK[node.id] ??
    MODULE_BOOK[node.module] ??
    CHAPTER_BOOK[node.chapter] ??
    "未标注";

  let status: SyllabusStatus = "正文";
  if (node.importance === "extend") {
    status = "拓展";
  } else if (/竞赛/.test(node.title)) {
    status = "竞赛";
  } else if (/选学/.test(node.title)) {
    status = "选学";
  } else if (/拓展|超出课标/.test(node.title)) {
    status = "拓展";
  }

  return { book, status };
}

/** 章节 → 1+3+1 泳道默认映射（SSOT，供无兜底门禁与运行时共用） */
export const CHAPTER_STRAND: Readonly<Record<string, CurriculumStrandKey>> = {
  集合与常用逻辑: "toolbox",
  不等式: "toolbox",
  平面向量: "toolbox",
  复数: "complex_extension",
  函数概念与性质: "function_analysis",
  三角函数: "function_analysis",
  数列: "function_analysis",
  导数及其应用: "function_analysis",
  解三角形: "geometry_algebra",
  立体几何与空间向量: "geometry_algebra",
  解析几何: "geometry_algebra",
  概率与统计: "probability_statistics",
  // 兼容旧数据/测试 mock 中未拆分的章节名
  平面向量与复数: "toolbox",
};

/** 章节内跨泳道的模块覆盖（优先级高于 CHAPTER_STRAND） */
const MODULE_STRAND: Readonly<Record<string, CurriculumStrandKey>> = {
  复数: "complex_extension",
};

/** 节点级泳道覆盖（优先级最高） */
const NODE_STRAND: Readonly<Record<string, CurriculumStrandKey>> = {
  "know-vector3d-basis": "toolbox",
};

/**
 * 无兜底泳道解析：若章节未在 CHAPTER_STRAND / MODULE_STRAND / NODE_STRAND 显式登记，
 * 返回 null（供测试门禁精准捕获新增未归类章节）。
 */
export function tryResolveCurriculumStrand(
  node: KnowledgeNode,
): CurriculumStrandKey | null {
  return (
    NODE_STRAND[node.id] ??
    MODULE_STRAND[node.module] ??
    CHAPTER_STRAND[node.chapter] ??
    null
  );
}

/**
 * 将知识节点映射到 1 工具箱 + 3 主干 + 1 独立专题（UI 容错消费版，未登记时回退 "toolbox"）。
 */
export function resolveCurriculumStrand(
  node: KnowledgeNode,
): CurriculumStrandKey {
  return tryResolveCurriculumStrand(node) ?? "toolbox";
}

/**
 * 二次编码防漏标记（不修改 syllabus.status，避免破坏 status !== "正文" => extend 契约）。
 */
export function resolveSecondaryCoding(
  node: KnowledgeNode,
): SecondaryCodingTag | null {
  if (node.chapter === "解三角形") {
    return {
      kind: "independent",
      badge: "独立单列 · 原 6.4.3",
      detail: "教材挂在必修二向量应用下，高考独立解答题，已单列防埋没",
    };
  }
  if (node.id === "know-probability-regression") {
    return {
      kind: "easy_miss_required",
      badge: "高频易漏 · 8.1-8.2",
      detail:
        "选必三第8章 8.1 相关性与样本相关系数（回归前置）、8.2 一元线性回归与残差（属课标必学正文，非选学）",
    };
  }
  if (node.id === "know-paired-independence") {
    return {
      kind: "easy_miss_required",
      badge: "高频易漏 · 8.3",
      detail:
        "选必三第8章 8.3 2×2 列联表与独立性检验（属课标必学正文，非选学）",
    };
  }
  if (node.id === "know-complex-geometry") {
    return {
      kind: "starred_elective",
      badge: "含★7.3 选学 · 不作考试要求",
      detail:
        "主体为必修二第7章必考正文；7.3* 复数三角表示为选学，不作考试要求",
    };
  }
  if (node.id === "know-sequence-recurrence") {
    return {
      kind: "starred_elective",
      badge: "含★4.4 选学 · 证明常用",
      detail:
        "主体为选必二必考正文；4.4* 数学归纳法为选学，数列证明常用，请核对本校进度",
    };
  }
  return null;
}
