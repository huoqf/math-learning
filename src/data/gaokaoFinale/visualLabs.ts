/**
 * @file src/data/gaokaoFinale/visualLabs.ts
 * @description 高考真题专属「数形结合」动态实验台注册表与路由校验纯函数（SSOT）。
 * 覆盖 2026 全国一/二卷、2025 全国一/二卷、2024 新课标 I 卷（共 12 题）。
 */

export type GaokaoVisualPaperGroup =
  "2026-qg1" | "2026-qg2" | "2025-qg1" | "2025-qg2" | "2024-xkb1";

export type GaokaoVisualLabId =
  | "2026-qg1-math-06"
  | "2026-qg1-math-11"
  | "2026-qg1-math-18"
  | "2026-qg1-math-19"
  | "2026-qg2-math-11"
  | "2026-qg2-math-18"
  | "2025-qg1-math-08"
  | "2025-qg1-math-10"
  | "2025-qg2-math-11"
  | "2025-qg2-math-16"
  | "2024-xkb1-math-07"
  | "2024-xkb1-math-11";

export interface GaokaoVisualPaperGroupEntry {
  readonly key: GaokaoVisualPaperGroup;
  readonly label: string;
}

export const GAOKAO_VISUAL_PAPER_GROUPS: readonly GaokaoVisualPaperGroupEntry[] =
  [
    { key: "2026-qg1", label: "2026 一卷" },
    { key: "2026-qg2", label: "2026 二卷" },
    { key: "2025-qg1", label: "2025 一卷" },
    { key: "2025-qg2", label: "2025 二卷" },
    { key: "2024-xkb1", label: "2024 一卷" },
  ];

export interface GaokaoVisualLabEntry {
  readonly id: GaokaoVisualLabId;
  readonly problemId: GaokaoVisualLabId;
  readonly paperGroup: GaokaoVisualPaperGroup;
  readonly paperLabel: string;
  readonly tabLabel: string;
  readonly title: string;
  readonly route: string;
  readonly summary: string;
}

export const GAOKAO_VISUAL_LAB_BASE_ROUTE = "/gaokao-finale-visual";

export const GAOKAO_VISUAL_LABS: readonly GaokaoVisualLabEntry[] = [
  {
    id: "2026-qg1-math-06",
    problemId: "2026-qg1-math-06",
    paperGroup: "2026-qg1",
    paperLabel: "2026 一卷",
    tabLabel: "Q6 切线放缩",
    title: "指数分式最值与切线放缩临界",
    route: "/gaokao-finale-visual?id=2026-qg1-math-06",
    summary:
      "联动观察 $y=e^x+a$ 与直线 $y=x+2$ 的相切临界，以及分式 $f(x)=\\frac{x+2}{e^x+a}$ 的峰值高度。",
  },
  {
    id: "2026-qg1-math-11",
    problemId: "2026-qg1-math-11",
    paperGroup: "2026-qg1",
    paperLabel: "2026 一卷",
    tabLabel: "Q11 三圆弦长",
    title: "两两外切三圆共割线与弦长和最值",
    route: "/gaokao-finale-visual?id=2026-qg1-math-11",
    summary:
      "拖动斜率 $k$ 与截距 $b$，直观检验内公切线反例（A）、三条中位线（B）、$S=3$ 多解（C）与最大值 $\\frac{2\\sqrt{21}}{3}$（D）。",
  },
  {
    id: "2026-qg1-math-18",
    problemId: "2026-qg1-math-18",
    paperGroup: "2026-qg1",
    paperLabel: "2026 一卷",
    tabLabel: "Q18 椭圆焦弦",
    title: "椭圆焦弦面积比、对称斜率积与夹角正切最值",
    route: "/gaokao-finale-visual?id=2026-qg1-math-18",
    summary:
      "转动过左焦点 $F(-1,0)$ 的动直线 $l$，实时锁定面积比 $3$ 倍临界、定值 $k\\cdot k_{QR}=-\\frac{3}{4}$ 与 $\\tan\\angle PQR$ 最小值。",
  },
  {
    id: "2026-qg1-math-19",
    problemId: "2026-qg1-math-19",
    paperGroup: "2026-qg1",
    paperLabel: "2026 一卷",
    tabLabel: "Q19 步长集合",
    title: "上升步长集合 D(x0) 水平截线与闭端点直观",
    route: "/gaokao-finale-visual?id=2026-qg1-math-19",
    summary:
      "滑动参考点 $x_0$，通过水平虚线 $y=f(x_0)$ 实时读出 $f(x)>f(x_0)$ 的高亮区间段及奇函数闭端点 $(0,0)$。",
  },
  {
    id: "2026-qg2-math-11",
    problemId: "2026-qg2-math-11",
    paperGroup: "2026-qg2",
    paperLabel: "2026 二卷",
    tabLabel: "Q11 抛物线等边",
    title: "抛物线过定点动直线与等边三角形面积最小值",
    route: "/gaokao-finale-visual?id=2026-qg2-math-11",
    summary:
      "观察 $y=k(x+1)$ 与 $y^2=8x$ 相切（$k=\\sqrt{2}$）时的夹角验证，以及 $k=2$ 时等边 $\\triangle ABC$ 最小面积 $\\frac{\\sqrt{3}}{15}$。",
  },
  {
    id: "2026-qg2-math-18",
    problemId: "2026-qg2-math-18",
    paperGroup: "2026-qg2",
    paperLabel: "2026 二卷",
    tabLabel: "Q18 椭圆交轨",
    title: "椭圆交轨点随参数 t 跨越 ±√2 的曲线形变",
    route: "/gaokao-finale-visual?id=2026-qg2-math-18",
    summary:
      "调节定点 $G(t,0)$ 与动点 $A$，实时观察轨迹 $M$ 在双曲线（$0<t<\\sqrt{2}$）、抛物线（$t=\\sqrt{2}$）与椭圆（$t>\\sqrt{2}$）间的切换。",
  },
  {
    id: "2025-qg1-math-08",
    problemId: "2025-qg1-math-08",
    paperGroup: "2025-qg1",
    paperLabel: "2025 一卷",
    tabLabel: "Q8 指对三直线",
    title: "指对连等取对数化三直线与大小顺序排除",
    route: "/gaokao-finale-visual?id=2025-qg1-math-08",
    summary:
      "滑动公值 $m$，沿三条直线 $L_x=(m-2)\\ln 2$、$L_y=(m-3)\\ln 3$、$L_z=(m-5)\\ln 5$ 直观验证 $x>z>y$ 为何不可能出现。",
  },
  {
    id: "2025-qg1-math-10",
    problemId: "2025-qg1-math-10",
    paperGroup: "2025-qg1",
    paperLabel: "2025 一卷",
    tabLabel: "Q10 焦点弦直角",
    title: "抛物线焦点弦、准线垂足与 ∠AEB 恒直角",
    route: "/gaokao-finale-visual?id=2025-qg1-math-10",
    summary:
      "转动过焦点 $F(\\frac{3}{2},0)$ 的弦 $AB$，动态验证 $|AD|=|AF|$、$|AB|\\ge 6$、$\\angle AEB=90^\\circ$ 与 $|AE|\\cdot|BE|\\ge 18$。",
  },
  {
    id: "2025-qg2-math-11",
    problemId: "2025-qg2-math-11",
    paperGroup: "2025-qg2",
    paperLabel: "2025 二卷",
    tabLabel: "Q11 双曲线圆",
    title: "双曲线渐近线交焦点圆与平行四边形面积",
    route: "/gaokao-finale-visual?id=2025-qg2-math-11",
    summary:
      "调节实半轴 $a$ 与渐近线斜率 $b/a$，直观验证交点 $M(a,b)$、平行四边形 $NA_1MA_2$、离心率 $\\sqrt{13}$ 与面积 $8\\sqrt{3}$。",
  },
  {
    id: "2025-qg2-math-16",
    problemId: "2025-qg2-math-16",
    paperGroup: "2025-qg2",
    paperLabel: "2025 二卷",
    tabLabel: "Q16 椭圆面积",
    title: "椭圆过定点动直线割弦与最大面积临界",
    route: "/gaokao-finale-visual?id=2025-qg2-math-16",
    summary:
      "滑动斜率 $k$ 跨过相切临界 $\\frac{\\sqrt{2}}{2}$ 与面积峰值 $\\frac{\\sqrt{6}}{2}$，动态验证 $S_{\\max}=\\sqrt{2}$ 与 $|AB|=\\sqrt{5}$。",
  },
  {
    id: "2024-xkb1-math-07",
    problemId: "2024-xkb1-math-07",
    paperGroup: "2024-xkb1",
    paperLabel: "2024 一卷",
    tabLabel: "Q7 双弦交点",
    title: "快慢正弦曲线穿越带与 [0,2π] 六交点扫描",
    route: "/gaokao-finale-visual?id=2024-xkb1-math-07",
    summary:
      "拖动扫描线 $x_0$ 实时统计 $y=\\sin x$ 与 $y=2\\sin(3x-\\frac{\\pi}{6})$ 在 $[-1,1]$ 穿越带内的 $6$ 个精确交点。",
  },
  {
    id: "2024-xkb1-math-11",
    problemId: "2024-xkb1-math-11",
    paperGroup: "2024-xkb1",
    paperLabel: "2024 一卷",
    tabLabel: "Q11 丝带曲线",
    title: "距离之积定值丝带曲线与冲破 y=1 反例",
    route: "/gaokao-finale-visual?id=2024-xkb1-math-11",
    summary:
      "拖动横坐标 $x_0$ 实时验证 $|PF|\\cdot|PD|=4$、上包络 $y=\\frac{4}{x+2}$ 与第一象限 $y>1$ 的反例峰值。",
  },
];

const VISUAL_LAB_ID_SET = new Set<string>(
  GAOKAO_VISUAL_LABS.map((lab) => lab.id),
);

export function isGaokaoVisualLabId(
  value: string | null | undefined,
): value is GaokaoVisualLabId {
  return Boolean(value && VISUAL_LAB_ID_SET.has(value));
}

/**
 * 校验 visualLinks 中的路由是否合法：
 * - 指向 /gaokao-finale-visual 时，要求 ?id= 必须存在于 GAOKAO_VISUAL_LABS；
 * - 否则剥离 ?query 后要求基础路径存在于 PATH_TO_LABEL。
 */
export function isValidVisualLabRoute(
  route: string,
  pathToLabel: Record<string, string>,
): boolean {
  if (!route || !route.startsWith("/")) return false;
  const [basePath, queryString = ""] = route.split("?");
  if (basePath === GAOKAO_VISUAL_LAB_BASE_ROUTE) {
    const params = new URLSearchParams(queryString);
    return isGaokaoVisualLabId(params.get("id"));
  }
  return Boolean(pathToLabel[basePath]);
}
