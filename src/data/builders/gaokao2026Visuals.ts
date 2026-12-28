/**
 * @file src/data/builders/gaokao2026Visuals.ts
 * @description 2026 全国一卷专属数形结合动态实验台右屏 MathPanel 数据构建器。
 */

import type { GaokaoVisualLabId } from "@/data/gaokaoFinale/visualLabs";
import type { MathPanelData } from "@/data/types";
import {
  calcQ6Metrics,
  calcQ11Metrics,
  calcQ18Metrics,
  calcQ19Metrics,
} from "@/math/gaokao2026Visuals";
import { MATH_COLORS } from "@/theme";
import { formatMathNumber } from "@/utils/mathFormat";

export function buildGaokao2026VisualsPanel(
  params: Record<string, number>,
  config?: Record<string, unknown>,
): MathPanelData {
  const activeLab =
    (config?.activeLab as GaokaoVisualLabId) ?? "2026-qg1-math-06";

  if (activeLab === "2026-qg1-math-06") {
    const a = params.paramA ?? 1.0;
    const x0 = params.paramX0 ?? 0.0;
    const m = calcQ6Metrics(a, x0);

    return {
      quantities: [
        {
          label: "当前参数",
          symbol: "a",
          value: formatMathNumber(m.a, 2),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "采样点竖直间隙",
          symbol: "\\Delta y",
          value: formatMathNumber(m.verticalGap, 3),
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "全局最大值",
          symbol: "f_{\\max}",
          value: formatMathNumber(m.maxVal, 3),
          color: MATH_COLORS.function,
          highlight: m.isTangentCritical ? "extreme" : undefined,
        },
        {
          label: "当前导数值",
          symbol: "f'(x_0)",
          value: formatMathNumber(m.fPrimeX0, 3),
          color: MATH_COLORS.paramTertiary,
        },
      ],
      theorems: [
        {
          name: "经典切线放缩不等式",
          latex: "e^x \\ge x + 1",
          condition: "$x \\in \\mathbb{R}$，当且仅当 $x = 0$ 时取等号",
          note: "两边加 $1$ 得 $e^x + 1 \\ge x + 2$，故 $a=1$ 时 $f(x)=\\frac{x+2}{e^x+1}\\le 1$ 且 $f(0)=1$。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "参变分离等价转化：因 $a>0$ 分母恒正，$f(x)_{\\max}=1$ 等价于 $a\\ge x+2-e^x$ 恒成立且可取等，故 $a=(x+2-e^x)_{\\max}=1$。",
          importance: "gaokao",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "判断分母符号",
          latex: `e^{x_0} + a = ${formatMathNumber(m.expPlusA, 3)} > 0`,
          detail:
            "分母恒正，不等式 $\\frac{x+2}{e^x+a}\\le 1$ 可等价去分母为 $x+2\\le e^x+a$。",
        },
        {
          step: 2,
          title: "计算当前切线放缩间隙",
          latex: `(e^{x_0}+a)-(x_0+2) = ${formatMathNumber(m.expPlusA, 3)} - ${formatMathNumber(m.lineY, 3)} = ${formatMathNumber(m.verticalGap, 3)}`,
          detail: m.isTangentCritical
            ? "曲线 $y=e^x+1$ 与直线 $y=x+2$ 恰好在 $(0,2)$ 处相切，达到题设临界！"
            : "拖动参数 $a$ 向 $1$ 靠拢，观察指数曲线与直线相切的临界点。",
        },
      ],
      warnings:
        m.a < 0.95
          ? [
              {
                level: "warning",
                text: `当前 $f_{\\max}=${formatMathNumber(m.maxVal, 3)} > 1$，直线 $y=x+2$ 局部位于曲线 $y=e^x+a$ 上方。`,
              },
            ]
          : [],
    };
  }

  if (activeLab === "2026-qg1-math-11") {
    const k = params.paramK ?? 2.06;
    const b = params.paramB ?? 0.0;
    const m = calcQ11Metrics(k, b);

    return {
      quantities: [
        {
          label: "弦长 s₁ (圆 C₁)",
          symbol: "s_1",
          value: formatMathNumber(m.circles[0].chordLen, 3),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "弦长 s₂ (圆 C₂)",
          symbol: "s_2",
          value: formatMathNumber(m.circles[1].chordLen, 3),
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "弦长 s₃ (圆 C₃)",
          symbol: "s_3",
          value: formatMathNumber(m.circles[2].chordLen, 3),
          color: MATH_COLORS.paramTertiary,
        },
        {
          label: "弦长总和 S",
          symbol: "S",
          value: m.allIntersect ? formatMathNumber(m.sumChord, 3) : "未全相交",
          color: MATH_COLORS.function,
          highlight: m.allIntersect ? "extreme" : undefined,
        },
      ],
      theorems: [
        {
          name: "等半径圆的弦长与圆心距",
          latex: "s_i = 2\\sqrt{1 - d_i^2}",
          condition: "直线与单位圆均有两个交点即 $d_i < 1$",
          note: "三圆两两外切，故 $s_1=s_2=s_3$ 等价于直线到三圆心等距（即等边三角形的三条中位线）。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "$b=0$ 时三角换元求上限：令 $u=\\frac{1}{\\sqrt{1+k^2}}=\\frac{1}{\\sqrt{3}}\\sin\\theta$，得 $S=\\frac{4}{\\sqrt{3}}\\sin\\theta+2\\cos\\theta\\le\\frac{2\\sqrt{21}}{3}\\approx 3.055$。",
          importance: "hard",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "核验三圆心到直线距离",
          latex: `d_1=${formatMathNumber(m.circles[0].dist, 3)},\\; d_2=${formatMathNumber(m.circles[1].dist, 3)},\\; d_3=${formatMathNumber(m.circles[2].dist, 3)}`,
          detail: m.allIntersect
            ? "三个距离均严格小于半径 $1$，直线 $l$ 同时与三圆相交。"
            : "至少一个距离不小于 $1$，当前直线不是三圆的共割线（验证选项 A 反例）。",
        },
        {
          step: 2,
          title: "对比弦长和理论最大值",
          latex: `S = s_1+s_2+s_3 = ${formatMathNumber(m.sumChord, 3)} \\le \\frac{2\\sqrt{21}}{3} \\approx ${formatMathNumber(m.maxSumRef, 3)}`,
          detail: m.isEqualChords
            ? "三条弦长相等，当前直线逼近等边三角形的一条中位线！"
            : "切换左侧情景可一键跳至内公切线反例、中位线与最大值临界。",
        },
      ],
      warnings: !m.allIntersect
        ? [
            {
              level: "warning",
              text: "当前直线未同时与三个圆各有两个交点，不满足题干共割线条件。",
            },
          ]
        : [],
    };
  }

  if (activeLab === "2026-qg1-math-18") {
    const k = params.paramK ?? 0.87;
    const m = calcQ18Metrics(k);

    return {
      quantities: [
        {
          label: "面积比 S△PQR / S△PFO",
          symbol: "S_1 / S_2",
          value: formatMathNumber(m.areaRatio, 3),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "斜率积定值",
          symbol: "k \\cdot k_{QR}",
          value: formatMathNumber(m.slopeProduct, 3),
          color: MATH_COLORS.paramTertiary,
          isInvariant: true,
          invariantNote: "椭圆第三定义斜率积定值 -3/4",
        },
        {
          label: "正切值 tan∠PQR",
          symbol: "\\tan\\angle PQR",
          value: formatMathNumber(m.tanPQR, 3),
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "夹角 ∠PQR",
          symbol: "\\angle PQR",
          value: `${formatMathNumber(m.angleDeg, 1)}°`,
          color: MATH_COLORS.function,
        },
      ],
      theorems: [
        {
          name: "椭圆中心对称弦斜率积定值",
          latex: "k_{QP} \\cdot k_{QR} = -\\frac{b^2}{a^2} = -\\frac{3}{4}",
          condition: "$P, R$ 关于原点 $O$ 对称且 $Q$ 在椭圆上（$Q\\neq\\pm P$）",
          note: "由 $k_{QR}=-\\frac{3}{4k}$ 得 $1+k\\cdot k_{QR}=\\frac{1}{4}>0$，从而 $\\tan\\angle PQR=4k+\\frac{3}{k}$。",
          level: "important",
        },
      ],
      gaokaoPoints: [
        {
          text: "基本不等式取最小正切：当 $k=\\frac{\\sqrt{3}}{2}\\approx 0.866$ 时，$4k+\\frac{3}{k}\\ge 2\\sqrt{4k\\cdot\\frac{3}{k}}=4\\sqrt{3}\\approx 6.928$。",
          importance: "hard",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "对称性转化面积比",
          latex: `\\frac{S_{\\triangle PQR}}{S_{\\triangle PFO}} = \\frac{y_P-y_Q}{\\frac{1}{2}y_P} = ${formatMathNumber(m.areaRatio, 3)}`,
          detail:
            "当 $k=\\frac{\\sqrt{5}}{2}\\approx 1.118$ 时，面积比恰好为 $3$（此时 $y_P=-2y_Q$）。",
        },
        {
          step: 2,
          title: "计算外角和正切最小值",
          latex: `\\tan\\angle PQR = 4(${formatMathNumber(m.k, 2)}) + \\frac{3}{${formatMathNumber(m.k, 2)}} = ${formatMathNumber(m.tanPQR, 3)}`,
          detail: `不管 $k$ 如何变化，斜率积恒为 $-0.75$；最小值参考线为 $4\\sqrt{3}\\approx ${formatMathNumber(m.minTanRef, 3)}$。`,
        },
      ],
      warnings: [],
    };
  }

  // Q19
  const x0 = params.paramX0 ?? -1.0;
  const fnMode = params.fnMode ?? 0;
  const m = calcQ19Metrics(x0, fnMode);

  return {
    quantities: [
      {
        label: "当前参考点",
        symbol: "x_0",
        value: formatMathNumber(m.x0, 2),
        color: MATH_COLORS.paramPrimary,
      },
      {
        label: "基准高度",
        symbol: "f(x_0)",
        value: formatMathNumber(m.fx0, 3),
        color: MATH_COLORS.paramSecondary,
      },
      {
        label: "上升步长集合",
        symbol: "D(x_0)",
        value: m.dFormulaText.includes("\\varnothing")
          ? "空集"
          : m.dFormulaText.replace(/\\infty/g, "∞").replace(/\\cup/g, "∪").replace(/\\/g, ""),
        color: MATH_COLORS.paramTertiary,
      },
    ],
    theorems: [
      {
        name: "上升步长集合水平截线翻译",
        latex: "d \\in D(x_0) \\iff f(x_0+d) > f(x_0)",
        condition: "严格大于基准高度 $f(x_0)$",
        note: "将高于水平虚线 $y=f(x_0)$ 的所有横坐标 $x$ 统一减去 $x_0$，即得到步长集合 $D(x_0)$。",
        level: "important",
      },
    ],
    gaokaoPoints: [
      {
        text: "奇函数第 (2) 问闭端点陷阱：当 $x_0>0$ 时 $f(x_0)<0=f(0)$，原点严格高于基准线，因此 $d=-x_0$ 必须取实心闭端点。",
        importance: "hard",
      },
    ],
    reasoningSteps: [
      {
        step: 1,
        title: "绘制水平基准线",
        latex: `y = f(${formatMathNumber(m.x0, 2)}) = ${formatMathNumber(m.fx0, 3)}`,
        detail: "观察中屏曲线严格位于虚线 $y=f(x_0)$ 上方的全部点段。",
      },
      {
        step: 2,
        title: "平移得到步长集合",
        latex: `D(${formatMathNumber(m.x0, 2)}) = ${m.dFormulaText}`,
        detail: m.includesZeroClosed
          ? "已高亮原点 $(0,0)$ 为实心闭端点，对应 $D(x_0)$ 左段右端点 $-x_0$ 可取到！"
          : "拖动参考点 $x_0$ 观察区间端点如何随函数单调性连续移动。",
      },
    ],
    warnings: m.includesZeroClosed
      ? [
          {
            level: "info",
            text: "注意闭端点：因为 $f(0)=0>f(x_0)$，所以 $d=-x_0$ 属于 $D(x_0)$！",
          },
        ]
      : [],
  };
}
