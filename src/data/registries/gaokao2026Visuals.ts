/**
 * @file src/data/registries/gaokao2026Visuals.ts
 * @description 高考真题专属数形结合实验台参数、元数据与预设情景（SSOT，覆盖 2026 一/二卷、2025 一/二卷、2024 一卷）。
 */

import type { GaokaoVisualLabId } from "@/data/gaokaoFinale/visualLabs";
import { MATH_COLORS } from "@/theme";
import type { ScenarioSpec } from "@/types/scenario";

export interface Gaokao2026VisualParams {
  [key: string]: number;
  paramA: number;
  paramX0: number;
  paramK: number;
  paramB: number;
  fnMode: number;
  paramY0: number;
  paramT: number;
  paramTheta: number;
  paramM: number;
}

export const DEFAULT_VISUAL_PARAMS: Record<
  GaokaoVisualLabId,
  Gaokao2026VisualParams
> = {
  "2026-qg1-math-06": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2026-qg1-math-11": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 2.06,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2026-qg1-math-18": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 0.87,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2026-qg1-math-19": {
    paramA: 1.0,
    paramX0: -1.0,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2026-qg2-math-11": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 2.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2026-qg2-math-18": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.05,
    paramM: 5.0,
  },
  "2025-qg1-math-08": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2025-qg1-math-10": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 0.0,
  },
  "2025-qg2-math-11": {
    paramA: 1.414,
    paramX0: 0.0,
    paramK: 3.464,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2025-qg2-math-16": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 1.225,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2024-xkb1-math-07": {
    paramA: 1.0,
    paramX0: 6.28,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
  "2024-xkb1-math-11": {
    paramA: 1.0,
    paramX0: 1.5,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
    paramY0: 2.0,
    paramT: 2.0,
    paramTheta: 1.0,
    paramM: 5.0,
  },
};

export interface VisualParamMetaItem {
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly label: string;
  readonly color: string;
  readonly group: string;
}

export const VISUAL_PARAM_META: Record<
  GaokaoVisualLabId,
  Partial<Record<keyof Gaokao2026VisualParams, VisualParamMetaItem>>
> = {
  "2026-qg1-math-06": {
    paramA: {
      min: 0.4,
      max: 2.4,
      step: 0.05,
      label: "参数 a",
      color: MATH_COLORS.paramPrimary,
      group: "核心参数",
    },
    paramX0: {
      min: -2.0,
      max: 2.0,
      step: 0.05,
      label: "采样点 x₀",
      color: MATH_COLORS.paramSecondary,
      group: "核心参数",
    },
  },
  "2026-qg1-math-11": {
    paramK: {
      min: -2.6,
      max: 2.6,
      step: 0.02,
      label: "斜率 k",
      color: MATH_COLORS.paramPrimary,
      group: "直线参数",
    },
    paramB: {
      min: -1.5,
      max: 2.2,
      step: 0.02,
      label: "截距 b",
      color: MATH_COLORS.paramSecondary,
      group: "直线参数",
    },
  },
  "2026-qg1-math-18": {
    paramK: {
      min: 0.3,
      max: 2.4,
      step: 0.01,
      label: "焦弦斜率 k",
      color: MATH_COLORS.paramPrimary,
      group: "直线参数",
    },
  },
  "2026-qg1-math-19": {
    paramX0: {
      min: -2.2,
      max: 2.2,
      step: 0.05,
      label: "参考点 x₀",
      color: MATH_COLORS.paramPrimary,
      group: "观察点",
    },
    fnMode: {
      min: 0,
      max: 1,
      step: 1,
      label: "函数构型",
      color: MATH_COLORS.paramTertiary,
      group: "观察点",
    },
  },
  "2026-qg2-math-11": {
    paramK: {
      min: 0.6,
      max: 2.6,
      step: 0.01,
      label: "直线斜率 k",
      color: MATH_COLORS.paramPrimary,
      group: "核心参数",
    },
    paramY0: {
      min: -2.0,
      max: 4.5,
      step: 0.05,
      label: "动点纵坐标 y₀",
      color: MATH_COLORS.paramSecondary,
      group: "核心参数",
    },
  },
  "2026-qg2-math-18": {
    paramT: {
      min: 0.8,
      max: 2.8,
      step: 0.02,
      label: "定点横坐标 t",
      color: MATH_COLORS.paramPrimary,
      group: "曲线形变",
    },
    paramTheta: {
      min: 0.25,
      max: 2.85,
      step: 0.02,
      label: "动点角 θ",
      color: MATH_COLORS.paramSecondary,
      group: "曲线形变",
    },
  },
  "2025-qg1-math-08": {
    paramM: {
      min: -1.0,
      max: 11.0,
      step: 0.1,
      label: "公值 m",
      color: MATH_COLORS.paramPrimary,
      group: "核心参数",
    },
  },
  "2025-qg1-math-10": {
    paramM: {
      min: -1.2,
      max: 1.2,
      step: 0.05,
      label: "倾斜系数 m",
      color: MATH_COLORS.paramPrimary,
      group: "焦弦参数",
    },
  },
  "2025-qg2-math-11": {
    paramA: {
      min: 0.8,
      max: 2.0,
      step: 0.01,
      label: "实半轴 a",
      color: MATH_COLORS.paramPrimary,
      group: "双曲线参数",
    },
    paramK: {
      min: 0.6,
      max: 4.2,
      step: 0.02,
      label: "渐近线斜率 b/a",
      color: MATH_COLORS.paramSecondary,
      group: "双曲线参数",
    },
  },
  "2025-qg2-math-16": {
    paramK: {
      min: 0.5,
      max: 2.5,
      step: 0.005,
      label: "直线斜率 k",
      color: MATH_COLORS.paramPrimary,
      group: "动直线参数",
    },
  },
  "2024-xkb1-math-07": {
    paramX0: {
      min: 0.0,
      max: 6.28,
      step: 0.02,
      label: "扫描位置 x₀",
      color: MATH_COLORS.paramPrimary,
      group: "扫描参数",
    },
  },
  "2024-xkb1-math-11": {
    paramX0: {
      min: -1.1,
      max: 2.828,
      step: 0.01,
      label: "动点横坐标 x₀",
      color: MATH_COLORS.paramPrimary,
      group: "曲线参数",
    },
  },
};

export const GAOKAO_2026_VISUAL_SCENARIOS: Record<
  GaokaoVisualLabId,
  Record<string, ScenarioSpec<Gaokao2026VisualParams>>
> = {
  "2026-qg1-math-06": {
    tangent: {
      id: "tangent",
      name: "切线相切临界",
      badge: "真题临界 · 最大值恰好为 1",
      background:
        "2026 全国一卷第 6 题：通过比较指数曲线 $y=e^x+a$ 与直线 $y=x+2$ 的位置关系反求参数 $a$。",
      condition: "当前设定参数 $a=1$，采样点 $x_0=0$。",
      question:
        "观察曲线 $y=e^x+1$ 与直线 $y=x+2$ 是否恰好在 $(0,2)$ 处相切？此时 $f(x)=\\frac{x+2}{e^x+1}$ 的最大值是多少？",
      presetParams: { paramA: 1.0, paramX0: 0.0 },
      variant: "primary",
    },
    lifted: {
      id: "lifted",
      name: "抬高分母观察",
      badge: "对照实验 · 严格小于 1",
      background: "增大参数 $a$ 使指数曲线整体上移，观察分式最大值的下降趋势。",
      condition: "当前设定参数 $a=1.6$，采样点 $x_0=0$。",
      question:
        "此时直线 $y=x+2$ 与 $y=e^x+1.6$ 是否还有交点？最大值为何严格小于 $1$？",
      presetParams: { paramA: 1.6, paramX0: 0.0 },
      variant: "info",
    },
    lowered: {
      id: "lowered",
      name: "压低分母观察",
      badge: "对照实验 · 突破 1",
      background:
        "减小参数 $a$ 使直线穿过指数曲线上方，观察分式最大值超越 $1$。",
      condition: "当前设定参数 $a=0.5$，采样点 $x_0=-0.5$。",
      question: "此时在哪些区间内 $x+2>e^x+0.5$？为什么 $f_{\\max}>1$？",
      presetParams: { paramA: 0.5, paramX0: -0.5 },
      variant: "warning",
    },
  },
  "2026-qg1-math-11": {
    maxSum: {
      id: "maxSum",
      name: "弦长和最大值",
      badge: "选项 D · 辅助角公式取等",
      background:
        "2026 全国一卷第 11 题：三单位圆两两外切，探究过原点直线的弦长和上限。",
      condition:
        "当前设定 $b=0$，$k=2.06$（近似 $\\frac{\\sqrt{17}}{2}$ 处取到 $\\tan\\theta=\\frac{2}{\\sqrt{3}}$）。",
      question:
        "三条弦长之和 $s_1+s_2+s_3$ 是否逼近最大值 $\\frac{2\\sqrt{21}}{3}\\approx 3.055$？",
      presetParams: { paramK: 2.06, paramB: 0.0 },
      variant: "primary",
    },
    equalChords: {
      id: "equalChords",
      name: "等边中位线",
      badge: "选项 B · 三弦等长",
      background:
        "利用等边三角形对称性观察满足 $s_1=s_2=s_3$ 的三条中位线之一。",
      condition: "当前设定 $k=0$，$b=0.87$（近似 $\\frac{\\sqrt{3}}{2}$）。",
      question:
        "此时直线到三个圆心的距离是否均为 $\\frac{\\sqrt{3}}{2}<1$？三弦长是否完全相等？",
      presetParams: { paramK: 0.0, paramB: 0.87 },
      variant: "info",
    },
    sumThree: {
      id: "sumThree",
      name: "弦长和等于三",
      badge: "选项 C · 多于 3 条",
      background:
        "在 $b=0$ 子族中直观验证存在 $4$ 条满足 $s_1+s_2+s_3=3$ 的直线。",
      condition: "当前设定 $b=0$，$k=1.73$（近似 $\\sqrt{3}$）。",
      question:
        "观察此时三条弦长之和是否等于 $3$？若把 $k$ 换成 $-\\sqrt{3}$ 或 $\\pm\\frac{\\sqrt{171}}{5}$ 会有几条？",
      presetParams: { paramK: 1.73, paramB: 0.0 },
      variant: "accent",
    },
    counterA: {
      id: "counterA",
      name: "内公切线反例",
      badge: "选项 A · 无共割线",
      background:
        "将直线旋转至垂直于连心线 $C_1C_3$ 的方向，验证并非任意斜率都有解。",
      condition:
        "当前设定 $k=-0.58$（近似 $-\\frac{1}{\\sqrt{3}}$），$b=0.58$。",
      question:
        "为什么无论怎么上下平移直线，都无法同时与圆 $C_1$ 和圆 $C_3$ 各有两个交点？",
      presetParams: { paramK: -0.58, paramB: 0.58 },
      variant: "danger",
    },
  },
  "2026-qg1-math-18": {
    minTan: {
      id: "minTan",
      name: "正切角最小值",
      badge: "第 (2)(ii) 问 · 基本不等式取等",
      background:
        "2026 全国一卷第 18 题：椭圆 $\\frac{x^2}{4}+\\frac{y^2}{3}=1$ 中观察 $\\tan\\angle PQR=4k+\\frac{3}{k}$。",
      condition: "当前设定焦弦斜率 $k=0.87$（近似 $\\frac{\\sqrt{3}}{2}$）。",
      question:
        "观察斜率积 $k\\cdot k_{QR}$ 是否恒为 $-\\frac{3}{4}$？此时 $\\tan\\angle PQR$ 是否达到最小值 $4\\sqrt{3}\\approx 6.93$？",
      presetParams: { paramK: 0.87 },
      variant: "primary",
    },
    areaTriple: {
      id: "areaTriple",
      name: "面积三倍临界",
      badge: "第 (2)(i) 问 · 中心对称",
      background:
        "利用原点 $O$ 为 $PR$ 中点将面积比转化为 $|PF|=2|FQ|$ 与 $y_P=-2y_Q$。",
      condition: "当前设定焦弦斜率 $k=1.12$（近似 $\\frac{\\sqrt{5}}{2}$）。",
      question:
        "此时 $\\triangle PQR$ 的面积与 $\\triangle PFO$ 的面积之比是否恰好等于 $3$？",
      presetParams: { paramK: 1.12 },
      variant: "accent",
    },
    steep: {
      id: "steep",
      name: "陡峭焦弦观察",
      badge: "自由探索 · 斜率积不变",
      background:
        "拖动斜率 $k$ 至更大数值，观察 $B$ 点位置与 $\\angle PQR$ 的变化。",
      condition: "当前设定焦弦斜率 $k=1.80$。",
      question:
        "虽然 $P,Q,R$ 位置都变了，为什么 $k\\cdot k_{QR}$ 仍然死死锁在 $-0.75$？",
      presetParams: { paramK: 1.8 },
      variant: "info",
    },
  },
  "2026-qg1-math-19": {
    part1: {
      id: "part1",
      name: "分段函数验证",
      badge: "第 (1) 问 · D(-1) 区间读解",
      background:
        "2026 全国一卷第 19 题：通过水平参考线 $y=f(x_0)$ 直观读出高于该线的点集。",
      condition:
        "当前为第 (1) 问分段函数（$x<0$ 为 $2^x$，$x\\ge 0$ 为 $1-x$），$x_0=-1$。",
      question:
        "从 $x_0=-1$ 出发往右走多远曲线仍在 $y=\\frac{1}{2}$ 上方？步长集合 $D(-1)$ 是什么？",
      presetParams: { paramX0: -1.0, fnMode: 0 },
      variant: "primary",
    },
    oddNeg: {
      id: "oddNeg",
      name: "奇函数负半轴",
      badge: "第 (2) 问 · x0 < 0",
      background: "切换为奇函数延拓构型，观察负半轴上任意参考点的步长集合。",
      condition: "当前为第 (2) 问奇函数，$x_0=-1$。",
      question:
        "曲线落在水平线 $y=f(-1)=\\frac{1}{2}$ 上方的部分对应哪段 $x$ 区间？步长集合是什么？",
      presetParams: { paramX0: -1.0, fnMode: 1 },
      variant: "info",
    },
    oddPos: {
      id: "oddPos",
      name: "奇函数闭端点",
      badge: "第 (2) 问 · 关键防坑点",
      background:
        "重点观察 $x_0>0$ 时原点 $(0,0)$ 是否严格高于水平虚线 $y=f(x_0)$。",
      condition: "当前为第 (2) 问奇函数，$x_0=1$。",
      question:
        "因为 $f(0)=0>-\\frac{1}{2}=f(1)$，步长集合 $D(1)$ 的端点 $-1$ 应该开区间还是闭区间？",
      presetParams: { paramX0: 1.0, fnMode: 1 },
      variant: "warning",
    },
  },
  "2026-qg2-math-11": {
    minArea: {
      id: "minArea",
      name: "最小等边面积",
      badge: "选项 D · k=2 临界",
      background:
        "2026 全国二卷第 11 题：抛物线 $y^2=8x$ 上点 $A$ 到过 $(-1,0)$ 直线 $l$ 的距离即为等边三角形的高。",
      condition:
        "当前设定斜率 $k=2$，动点纵坐标 $y_0=2$（即 $A(\\frac{1}{2},2)$）。",
      question:
        "此时高 $h$ 是否达到最小值 $\\frac{1}{\\sqrt{5}}$？面积 $S=\\frac{\\sqrt{3}}{3}h^2$ 的最小值是多少？",
      presetParams: { paramK: 2.0, paramY0: 2.0 },
      variant: "primary",
    },
    tangent: {
      id: "tangent",
      name: "相切夹角检验",
      badge: "选项 C · 反证 60°",
      background:
        "调节斜率至 $k=\\sqrt{2}\\approx 1.41$，使直线与抛物线恰好相切于 $B(1,2\\sqrt{2})$。",
      condition: "当前设定斜率 $k=1.41$，观察切线与直线 $BF$ 的夹角。",
      question:
        "验证直线 $BF$ 与切线 $l$ 的夹角正切值是否等于 $\\sqrt{2}\\neq\\sqrt{3}$？由此判断焦点 $F$ 是否在 $AB$ 上？",
      presetParams: { paramK: 1.414, paramY0: 2.83 },
      variant: "warning",
    },
    twoCross: {
      id: "twoCross",
      name: "两交点对比",
      badge: "选项 B · 判别式为正",
      background: "将斜率调小至 $k<\\sqrt{2}$，此时直线 $l$ 穿过抛物线内部。",
      condition: "当前设定斜率 $k=1.0$，动点纵坐标 $y_0=3.5$。",
      question:
        "判断此时判别式 $\\Delta=64-32k^2$ 的符号，为什么 $k>\\sqrt{2}$ 是无公共点的充要条件？",
      presetParams: { paramK: 1.0, paramY0: 3.5 },
      variant: "info",
    },
  },
  "2026-qg2-math-18": {
    ellipse: {
      id: "ellipse",
      name: "椭圆轨迹构型",
      badge: "t > √2 · 焦点在 x 轴",
      background:
        "2026 全国二卷第 18 题：当 $t>\\sqrt{2}$ 时，交轨点 $P=AO\\cap GB$ 的轨迹为椭圆（挖去左、右顶点）。",
      condition: "当前设定 $t=2.0$，动点角 $\\theta=1.05$。",
      question:
        "验证此时对称中心是否位于 $(-2,0)$？为什么平移到原点后的曲线 $M'$ 是焦点在 $x$ 轴上的椭圆？",
      presetParams: { paramT: 2.0, paramTheta: 1.05 },
      variant: "primary",
    },
    parabola: {
      id: "parabola",
      name: "抛物线临界态",
      badge: "t = √2 · 无对称中心",
      background:
        "将定点 $G(t,0)$ 移动到 $t=\\sqrt{2}\\approx 1.414$，$x^2$ 项系数 $t^2-2$ 恰好归零。",
      condition: "当前设定 $t=1.414$，动点角 $\\theta=1.05$。",
      question: "此时轨迹方程退化为什么曲线？为什么它没有对称中心？",
      presetParams: { paramT: 1.414, paramTheta: 1.05 },
      variant: "warning",
    },
    hyperbola: {
      id: "hyperbola",
      name: "双曲线轨迹构型",
      badge: "0 < t < √2 · 一正一负",
      background:
        "当 $0<t<\\sqrt{2}$ 时，方程配方后 $X^2$ 与 $Y^2$ 系数异号，曲线切换为双曲线。",
      condition: "当前设定 $t=1.0$，动点角 $\\theta=0.95$。",
      question: "求此时双曲线的对称中心坐标，并判断焦点落在哪条坐标轴上？",
      presetParams: { paramT: 1.0, paramTheta: 0.95 },
      variant: "accent",
    },
  },
  "2025-qg1-math-08": {
    stateC: {
      id: "stateC",
      name: "特值五排序",
      badge: "m = 5 · 排除选项 C",
      background:
        "2025 全国一卷第 8 题：对 $2+\\log_2 x=3+\\log_3 y=5+\\log_5 z=m$ 两边取自然对数，化为三条直线比较高低。",
      condition: "当前设定公值 $m=5$，对应 $x=8,\\,y=9,\\,z=1$。",
      question: "三条直线从高到低依次是哪条？为什么此时可立刻排除选项 C？",
      presetParams: { paramM: 5.0 },
      variant: "primary",
    },
    stateA: {
      id: "stateA",
      name: "特值零排序",
      badge: "m = 0 · 排除选项 A",
      background:
        "向左拖动公值至 $m=0$，检验直线斜率最小者 $L_x$ 是否位于最上方。",
      condition:
        "当前设定公值 $m=0$，对应 $x=\\frac{1}{4},\\,y=\\frac{1}{27},\\,z=\\frac{1}{3125}$。",
      question: "验证此时 $x,y,z$ 的大小顺序为何是 $x>y>z$（选项 A）？",
      presetParams: { paramM: 0.0 },
      variant: "info",
    },
    stateD: {
      id: "stateD",
      name: "特值八排序",
      badge: "m = 8 · 排除选项 D",
      background:
        "向右拖动至 $m=8$，斜率最大的直线 $L_z$ 已超过 $L_x$，但仍低于 $L_y$。",
      condition: "当前设定公值 $m=8$，对应 $x=64,\\,y=243,\\,z=125$。",
      question:
        "判断 $L_z$ 超越 $L_y$ 的临界点是否晚于 $L_y$ 超越 $L_x$ 的临界点？为什么 $x>z>y$ 绝不可能？",
      presetParams: { paramM: 8.0 },
      variant: "warning",
    },
  },
  "2025-qg1-math-10": {
    latus: {
      id: "latus",
      name: "通径垂直临界",
      badge: "m = 0 · 最短焦弦",
      background:
        "2025 全国一卷第 10 题：抛物线 $y^2=6x$ 的焦点弦垂直于 $x$ 轴时取到最短通径。",
      condition: "当前设定倾斜系数 $m=0$，即焦弦 $x=\\frac{3}{2}$。",
      question:
        "验证此时 $|AD|=|AF|$、$|AB|=6$ 且 $|AE|=|BE|=3\\sqrt{2}\\neq 6$，为什么 $|AE|\\cdot|BE|$ 恰好等于最小值 $18$？",
      presetParams: { paramM: 0.0 },
      variant: "primary",
    },
    tilted: {
      id: "tilted",
      name: "倾斜焦弦验证",
      badge: "m = 0.6 · ∠AEB 恒直角",
      background: "转动焦弦至倾斜态，保持 $EF\\perp AB$ 交准线于点 $E$。",
      condition: "当前设定倾斜系数 $m=0.6$，焦弦 $x=0.6y+\\frac{3}{2}$。",
      question:
        "验证不论 $m$ 如何变化，向量点积 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}$ 是否恒为 $0$？此时 $|AB|$ 和 $|AE|\\cdot|BE|$ 如何增大？",
      presetParams: { paramM: 0.6 },
      variant: "accent",
    },
    steep: {
      id: "steep",
      name: "负斜率对称态",
      badge: "m = -0.8 · 对称检验",
      background:
        "切换至负倾斜系数，验证抛物线关于 $x$ 轴对称时的等距与垂直性质。",
      condition: "当前设定倾斜系数 $m=-0.8$。",
      question:
        "判断 $|AD|=|AF|$ 与 $\\angle AEB=90^\\circ$ 是否依然严格成立？",
      presetParams: { paramM: -0.8 },
      variant: "info",
    },
  },
  "2025-qg2-math-11": {
    examCrit: {
      id: "examCrit",
      name: "题设临界态",
      badge: "a=√2, b/a=2√3 · e=√13",
      background:
        "2025 全国二卷第 11 题：以 $F_1F_2$ 为直径的圆与双曲线渐近线交于 $M(a,b),\\,N(-a,-b)$，构成平行四边形 $NA_1MA_2$。",
      condition:
        "当前设定 $a=\\sqrt{2}$，$\\frac{b}{a}=2\\sqrt{3}$，即 $\\angle NA_1M=150^\\circ$。",
      question:
        "验证此时 $\\angle A_1MA_2=30^\\circ$、离心率 $e=\\sqrt{13}$ 与面积 $S=8\\sqrt{3}$，并求 $|MA_1|:|MA_2|$ 的值以排除选项 B。",
      presetParams: { paramA: 1.414, paramK: 3.464 },
      variant: "primary",
    },
    equilateral: {
      id: "equilateral",
      name: "等轴双曲线",
      badge: "b/a=1 · e=√2",
      background:
        "当渐近线斜率 $\\frac{b}{a}=1$ 时，两条渐近线互相垂直，双曲线为等轴双曲线。",
      condition: "当前设定 $a=1.5$，$b=1.5$。",
      question:
        "求此时 $\\angle A_1MA_2$ 的大小及平行四边形 $NA_1MA_2$ 的面积。",
      presetParams: { paramA: 1.5, paramK: 1.0 },
      variant: "info",
    },
    variant60: {
      id: "variant60",
      name: "变式六十度",
      badge: "∠NA₁M=120° · ∠A₁MA₂=60°",
      background:
        "将原题条件 $\\angle NA_1M=\\frac{5\\pi}{6}$ 改为 $\\frac{2\\pi}{3}$，对应 $\\tan 60^\\circ=\\frac{2a}{b}=\\sqrt{3}$。",
      condition:
        "当前设定 $a=\\sqrt{2}$，$\\frac{b}{a}=\\frac{2\\sqrt{3}}{3}\\approx 1.155$。",
      question: "求该变式下的离心率 $e$ 与平行四边形面积。",
      presetParams: { paramA: 1.414, paramK: 1.155 },
      variant: "accent",
    },
    unitCheck: {
      id: "unitCheck",
      name: "单位实轴态",
      badge: "a=1, b=2 · e=√5",
      background:
        "取最简整数 $a=1,\\,b=2$，此时 $\\tan\\angle A_1MA_2=\\frac{2a}{b}=1$。",
      condition: "当前设定 $a=1$，$\\frac{b}{a}=2$。",
      question: "验证此时 $\\angle A_1MA_2=45^\\circ$ 且 $S=2ab=4$。",
      presetParams: { paramA: 1.0, paramK: 2.0 },
      variant: "warning",
    },
  },
  "2025-qg2-math-16": {
    peakArea: {
      id: "peakArea",
      name: "面积最大态",
      badge: "k=√6/2 · S=√2, |AB|=√5",
      background:
        "2025 全国二卷第 16 题：过定点 $P(0,-2)$ 的动直线 $y=kx-2$ 与椭圆 $\\frac{x^2}{4}+\\frac{y^2}{2}=1$ 相交。",
      condition:
        "当前设定斜率 $k=\\frac{\\sqrt{6}}{2}\\approx 1.225$，恰为面积峰值临界。",
      question:
        "验证此时 $\\triangle OAB$ 的面积是否取到最大值 $\\sqrt{2}$？求弦长 $|AB|$ 的值。",
      presetParams: { paramK: 1.225 },
      variant: "primary",
    },
    tangent: {
      id: "tangent",
      name: "相切临界态",
      badge: "k=√2/2 · Δ=0",
      background:
        "当 $k=\\frac{\\sqrt{2}}{2}\\approx 0.707$ 时，动直线与椭圆右侧相切。",
      condition: "当前设定斜率 $k=0.707$。",
      question: "判定直线与椭圆的交点个数及此时 $\\triangle OAB$ 的面积值。",
      presetParams: { paramK: 0.707 },
      variant: "warning",
    },
    steepChord: {
      id: "steepChord",
      name: "陡斜相交态",
      badge: "k=2 · S<√2",
      background: "继续增大斜率至 $k=2$，弦向 $y$ 轴靠拢，原点到直线距离减小。",
      condition: "当前设定斜率 $k=2.0$。",
      question:
        "判断此时 $|x_1-x_2|$ 相比峰值态如何变化？面积是否仍小于 $\\sqrt{2}$？",
      presetParams: { paramK: 2.0 },
      variant: "accent",
    },
    disjoint: {
      id: "disjoint",
      name: "相离无交态",
      badge: "k=0.55 · Δ<0",
      background:
        "当 $0<k<\\frac{\\sqrt{2}}{2}$ 时，直线整体位于椭圆下方，无公共点。",
      condition: "当前设定斜率 $k=0.55$。",
      question: "求直线与椭圆相交时斜率 $k>0$ 的取值范围。",
      presetParams: { paramK: 0.55 },
      variant: "info",
    },
  },
  "2024-xkb1-math-07": {
    fullScan: {
      id: "fullScan",
      name: "全区间六交点",
      badge: "x₀ = 2π · 共 6 次穿越",
      background:
        "2024 新课标 I 卷第 7 题：对比慢波 $y=\\sin x$ 与快波 $y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$ 在 $[0,2\\pi]$ 上的交点个数。",
      condition: "当前扫描线到达终点 $x_0=2\\pi$。",
      question:
        "验证快波在 $3$ 个完整周期内为何恰好穿越 $[-1,1]$ 淡色带 $6$ 次？",
      presetParams: { paramX0: 6.28 },
      variant: "primary",
    },
    firstPeriod: {
      id: "firstPeriod",
      name: "首周期双穿越",
      badge: "x₀ = 2π/3 · 2 个交点",
      background:
        "快波周期为 $\\frac{2\\pi}{3}$，观察第一个周期内波峰高于 $1$、波谷低于 $-1$。",
      condition: "当前扫描线位于 $x_0=\\frac{2\\pi}{3}\\approx 2.09$。",
      question: "判断首周期内出现了几个交点？左右端点是否为交点？",
      presetParams: { paramX0: 2.09 },
      variant: "info",
    },
    midInterval: {
      id: "midInterval",
      name: "半程三交点",
      badge: "x₀ = π · 3 个交点",
      background: "扫描至区间中点 $x_0=\\pi$，核验前一半区间内的交点分布。",
      condition: "当前扫描线位于 $x_0=\\pi\\approx 3.14$。",
      question:
        "数清 $[0,\\pi]$ 内共有几个交点？验证是否满足前后各 $3$ 个对称分布。",
      presetParams: { paramX0: 3.14 },
      variant: "accent",
    },
    tailCheck: {
      id: "tailCheck",
      name: "末端无交检验",
      badge: "x₀ = 6.00 · 确认无第 7 点",
      background:
        "快波在末段 $\\left[\\frac{17\\pi}{9},2\\pi\\right]$ 上从 $-2$ 升至 $-1$。",
      condition: "当前扫描线位于 $x_0=6.00$。",
      question: "判断快波在末端是否再次追上 $y=\\sin x$，并给出交点总数。",
      presetParams: { paramX0: 6.0 },
      variant: "warning",
    },
  },
  "2024-xkb1-math-11": {
    counterC: {
      id: "counterC",
      name: "反例冲破一",
      badge: "x₀ = 1.50 · y > 1 证伪 C",
      background:
        "2024 新课标 I 卷第 11 题：丝带曲线满足 $(x+2)\\sqrt{(x-2)^2+y^2}=4\\,(x>-2)$。",
      condition: "当前取第一象限反例点 $x_0=\\frac{3}{2}$。",
      question:
        "验证此时 $|PF|\\cdot|PD|=4$ 且 $y_0=\\frac{\\sqrt{207}}{14}>1$，说明选项 C 为何错误？",
      presetParams: { paramX0: 1.5 },
      variant: "primary",
    },
    peakQ1: {
      id: "peakQ1",
      name: "第一象限峰值",
      badge: "x₀ ≈ 1.68 · 最大值 ≈ 1.038",
      background: "将动点拖动至最高点附近，观察它严格位于 $x=2$ 的左侧。",
      condition: "当前设定横坐标 $x_0=1.68$。",
      question:
        "求曲线第一象限纵坐标相对于包络线 $y=\\frac{4}{x+2}$ 的大小关系，验证选项 D。",
      presetParams: { paramX0: 1.68 },
      variant: "warning",
    },
    pointAt2: {
      id: "pointAt2",
      name: "临界点二一",
      badge: "x₀ = 2.00 · 恰好触及 y=1",
      background:
        "点 $(2,1)$ 位于曲线上且恰好落在上包络 $y=\\frac{4}{x+2}$ 上。",
      condition: "当前设定横坐标 $x_0=2.00$。",
      question: "观察 $(2,1)$ 处切线是水平还是向下倾斜？说明为何它不是最高点。",
      presetParams: { paramX0: 2.0 },
      variant: "accent",
    },
    rightVertex: {
      id: "rightVertex",
      name: "右端点验证",
      badge: "x₀ = 2√2 · 印证选项 B",
      background: "当 $y=0$ 且 $x>0$ 时，$(x+2)(x-2)=4$ 解得 $x=2\\sqrt{2}$。",
      condition: "当前设定横坐标 $x_0=2\\sqrt{2}\\approx 2.828$。",
      question: "验证点 $(2\\sqrt{2},0)$ 满足 $|PF|\\cdot|PD|=4$，印证选项 B。",
      presetParams: { paramX0: 2.828 },
      variant: "info",
    },
  },
};
