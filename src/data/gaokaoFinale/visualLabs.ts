/**
 * @file src/data/gaokaoFinale/visualLabs.ts
 * @description 2026 全国一卷专属「数形结合」动态实验台注册表与路由校验纯函数（SSOT）。
 */

export type GaokaoVisualLabId =
  | "2026-qg1-math-06"
  | "2026-qg1-math-11"
  | "2026-qg1-math-18"
  | "2026-qg1-math-19";

export interface GaokaoVisualLabEntry {
  readonly id: GaokaoVisualLabId;
  readonly problemId: GaokaoVisualLabId;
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
    tabLabel: "Q6 切线放缩",
    title: "指数分式最值与切线放缩临界",
    route: "/gaokao-finale-visual?id=2026-qg1-math-06",
    summary:
      "联动观察 $y=e^x+a$ 与直线 $y=x+2$ 的相切临界，以及分式 $f(x)=\\frac{x+2}{e^x+a}$ 的峰值高度。",
  },
  {
    id: "2026-qg1-math-11",
    problemId: "2026-qg1-math-11",
    tabLabel: "Q11 三圆弦长",
    title: "两两外切三圆共割线与弦长和最值",
    route: "/gaokao-finale-visual?id=2026-qg1-math-11",
    summary:
      "拖动斜率 $k$ 与截距 $b$，直观检验内公切线反例（A）、三条中位线（B）、$S=3$ 多解（C）与最大值 $\\frac{2\\sqrt{21}}{3}$（D）。",
  },
  {
    id: "2026-qg1-math-18",
    problemId: "2026-qg1-math-18",
    tabLabel: "Q18 椭圆焦弦",
    title: "椭圆焦弦面积比、对称斜率积与夹角正切最值",
    route: "/gaokao-finale-visual?id=2026-qg1-math-18",
    summary:
      "转动过左焦点 $F(-1,0)$ 的动直线 $l$，实时锁定面积比 $3$ 倍临界、定值 $k\\cdot k_{QR}=-\\frac{3}{4}$ 与 $\\tan\\angle PQR$ 最小值。",
  },
  {
    id: "2026-qg1-math-19",
    problemId: "2026-qg1-math-19",
    tabLabel: "Q19 步长集合",
    title: "上升步长集合 D(x0) 水平截线与闭端点直观",
    route: "/gaokao-finale-visual?id=2026-qg1-math-19",
    summary:
      "滑动参考点 $x_0$，通过水平虚线 $y=f(x_0)$ 实时读出 $f(x)>f(x_0)$ 的高亮区间段及奇函数闭端点 $(0,0)$。",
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
