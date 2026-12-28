/**
 * @file src/data/registries/gaokao2026Visuals.ts
 * @description 2026 全国一卷专属数形结合实验台参数、元数据与预设情景（SSOT）。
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
  },
  "2026-qg1-math-11": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 2.06,
    paramB: 0.0,
    fnMode: 0,
  },
  "2026-qg1-math-18": {
    paramA: 1.0,
    paramX0: 0.0,
    paramK: 0.87,
    paramB: 0.0,
    fnMode: 0,
  },
  "2026-qg1-math-19": {
    paramA: 1.0,
    paramX0: -1.0,
    paramK: 1.0,
    paramB: 0.0,
    fnMode: 0,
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
      background: "减小参数 $a$ 使直线穿过指数曲线上方，观察分式最大值超越 $1$。",
      condition: "当前设定参数 $a=0.5$，采样点 $x_0=-0.5$。",
      question:
        "此时在哪些区间内 $x+2>e^x+0.5$？为什么 $f_{\\max}>1$？",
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
      background: "利用等边三角形对称性观察满足 $s_1=s_2=s_3$ 的三条中位线之一。",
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
      background: "在 $b=0$ 子族中直观验证存在 $4$ 条满足 $s_1+s_2+s_3=3$ 的直线。",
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
      background: "将直线旋转至垂直于连心线 $C_1C_3$ 的方向，验证并非任意斜率都有解。",
      condition: "当前设定 $k=-0.58$（近似 $-\\frac{1}{\\sqrt{3}}$），$b=0.58$。",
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
      background: "利用原点 $O$ 为 $PR$ 中点将面积比转化为 $|PF|=2|FQ|$ 与 $y_P=-2y_Q$。",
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
      background: "拖动斜率 $k$ 至更大数值，观察 $B$ 点位置与 $\\angle PQR$ 的变化。",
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
      condition: "当前为第 (1) 问分段函数（$x<0$ 为 $2^x$，$x\\ge 0$ 为 $1-x$），$x_0=-1$。",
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
      background: "重点观察 $x_0>0$ 时原点 $(0,0)$ 是否严格高于水平虚线 $y=f(x_0)$。",
      condition: "当前为第 (2) 问奇函数，$x_0=1$。",
      question:
        "因为 $f(0)=0>-\\frac{1}{2}=f(1)$，步长集合 $D(1)$ 的端点 $-1$ 应该开区间还是闭区间？",
      presetParams: { paramX0: 1.0, fnMode: 1 },
      variant: "warning",
    },
  },
};
