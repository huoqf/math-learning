/**
 * @file src/data/builders/gaokao2026Visuals.ts
 * @description 高考真题专属数形结合动态实验台右屏 MathPanel 数据构建器（覆盖 2026 一/二卷、2025 一/二卷、2024 一卷）。
 */

import type { GaokaoVisualLabId } from "@/data/gaokaoFinale/visualLabs";
import type { MathPanelData } from "@/data/types";
import {
  calcQ6Metrics,
  calcQ11Metrics,
  calcQ18Metrics,
  calcQ19Metrics,
  calc2026Qg2Q11Metrics,
  calc2026Qg2Q18Metrics,
  calc2025Qg1Q08Metrics,
  calc2025Qg1Q10Metrics,
  calc2025Qg2Q11Metrics,
  calc2025Qg2Q16Metrics,
  calc2024Xkb1Q07Metrics,
  calc2024Xkb1Q11Metrics,
  QG1_2025_Q08_M_XY,
  QG1_2025_Q08_M_YZ,
  QG2_2025_Q11_SLOPE_REF,
  QG2_2025_Q16_K_PEAK,
  QG2_2025_Q16_K_TANGENT,
  XKB1_2024_Q11_PEAK_X,
  XKB1_2024_Q11_PEAK_Y,
} from "@/math/gaokao2026Visuals";
import { MATH_COLORS } from "@/theme";
import { formatMathNumber } from "@/utils/mathFormat";

export function buildGaokao2026VisualsPanel(
  params: Record<string, number>,
  config?: Record<string, unknown>,
): MathPanelData {
  const activeLab =
    (config?.activeLab as GaokaoVisualLabId) ?? "2026-qg1-math-06";

  if (activeLab === "2025-qg2-math-11") {
    const a = params.paramA ?? Math.SQRT2;
    const slopeRatio = params.paramK ?? QG2_2025_Q11_SLOPE_REF;
    const m = calc2025Qg2Q11Metrics(a, slopeRatio);

    return {
      quantities: [
        {
          label: "离心率 e",
          symbol: "e",
          value: formatMathNumber(m.e, 3),
          color: MATH_COLORS.paramPrimary,
          highlight: m.isExamAngle ? "extreme" : undefined,
        },
        {
          label: "夹角 ∠A₁MA₂",
          symbol: "\\angle A_1MA_2",
          value: `${formatMathNumber(m.angleA1MA2Deg, 1)}°`,
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "边长比 |MA₁|/|MA₂|",
          symbol: "\\frac{|MA_1|}{|MA_2|}",
          value: formatMathNumber(m.ratioMA1ToMA2, 3),
          color: MATH_COLORS.function,
        },
        {
          label: "平行四边形面积",
          symbol: "S",
          value: formatMathNumber(m.area, 3),
          color: MATH_COLORS.paramTertiary,
          highlight: m.isExamArea ? "extreme" : undefined,
        },
      ],
      theorems: [
        {
          name: "焦点圆与渐近线黄金交点",
          latex: "M(a,b),\\quad N(-a,-b)",
          condition: "双曲线渐近线 $y=\\frac{b}{a}x$ 与圆 $x^2+y^2=c^2$ 相交",
          note: "交点 $M$ 恰好落在右顶点 $A_2(a,0)$ 正上方，故 $MA_2\\perp x$ 轴，$NA_1MA_2$ 为平行四边形。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "在 $\\mathrm{Rt}\\triangle A_1A_2M$ 中，$30^\\circ$ 的对边是 $|A_1A_2|=2a$，邻边是 $|MA_2|=b$，故 $|MA_1|=\\frac{2}{\\sqrt{3}}|MA_2|\\neq 2|MA_2|$。",
          importance: "gaokao",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "计算正切与离心率",
          latex: `\\tan\\angle A_1MA_2 = \\frac{2a}{b} = \\frac{2}{${formatMathNumber(m.slopeRatio, 3)}},\\quad e = \\sqrt{1+${formatMathNumber(m.slopeRatio * m.slopeRatio, 3)}} = ${formatMathNumber(m.e, 3)}`,
          detail: m.isExamAngle
            ? "已锁定题设 $\\angle A_1MA_2=30^\\circ$（$\\angle NA_1M=150^\\circ$），此时离心率 $e=\\sqrt{13}$！"
            : "拖动 $\\frac{b}{a}$ 至 $2\\sqrt{3}\\approx 3.464$，观察 $\\angle A_1MA_2$ 收敛到 $30^\\circ$。",
        },
        {
          step: 2,
          title: "计算平行四边形面积",
          latex: `S = |A_1A_2|\\cdot|MA_2| = 2ab = 2\\cdot ${formatMathNumber(m.a, 3)}\\cdot ${formatMathNumber(m.b, 3)} = ${formatMathNumber(m.area, 3)}`,
          detail: m.isExamArea
            ? "当 $a=\\sqrt{2}$ 时面积恰好为 $8\\sqrt{3}\\approx 13.856$，印证选项 D！"
            : "底 $|A_1A_2|=2a$ 乘高 $|MA_2|=b$ 即得平行四边形面积。",
        },
      ],
      warnings: m.isExamAngle
        ? [
            {
              level: "info",
              text: `当前 $|MA_1|/|MA_2|=${formatMathNumber(m.ratioMA1ToMA2, 3)}\\approx\\frac{2}{\\sqrt{3}}\\neq 2$，直观证伪选项 B。`,
            },
          ]
        : [],
    };
  }

  if (activeLab === "2025-qg2-math-16") {
    const k = params.paramK ?? QG2_2025_Q16_K_PEAK;
    const m = calc2025Qg2Q16Metrics(k);

    return {
      quantities: [
        {
          label: "直线斜率 k",
          symbol: "k",
          value: formatMathNumber(m.k, 3),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "交点个数",
          symbol: "N",
          value: m.intersectCount,
          color: MATH_COLORS.function,
        },
        {
          label: "△OAB 面积",
          symbol: "S",
          value: formatMathNumber(m.area, 3),
          color: MATH_COLORS.paramTertiary,
          highlight: m.isPeakArea ? "extreme" : undefined,
        },
        {
          label: "弦长 |AB|",
          symbol: "|AB|",
          value: formatMathNumber(m.chordLen, 3),
          color: MATH_COLORS.paramSecondary,
        },
      ],
      theorems: [
        {
          name: "过 y 轴定点三角形面积公式",
          latex:
            "S_{\\triangle OAB} = \\frac{1}{2}|OP|\\cdot|x_1-x_2| = |x_1-x_2|",
          condition:
            "直线 $y=kx-2$ 与椭圆 $\\frac{x^2}{4}+\\frac{y^2}{2}=1$ 相交（$k^2>\\frac{1}{2}$）",
          note: "以 $|OP|=2$ 作公共底，免去点到直线距离公式；$k=\\frac{\\sqrt{6}}{2}$ 时取最大值 $\\sqrt{2}$。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "面积方程 $S=\\frac{4\\sqrt{2k^2-1}}{1+2k^2}=\\sqrt{2}$ 化为完全平方 $(2k^2-3)^2=0$，说明 $\\sqrt{2}$ 正是最大面积临界值。",
          importance: "gaokao",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "判别式判定位置关系",
          latex: `\\Delta = 16(2k^2-1) = 16(2\\cdot ${formatMathNumber(m.k, 3)}^2 - 1) = ${formatMathNumber(m.discriminant, 2)}`,
          detail:
            m.state === "secant"
              ? "当前 $\\Delta>0$（$k>\\frac{\\sqrt{2}}{2}$），直线与椭圆有两个不同交点。"
              : m.state === "tangent"
                ? `当前处于相切临界 $k\\approx ${formatMathNumber(QG2_2025_Q16_K_TANGENT, 3)}$，直线与椭圆仅一个公共点。`
                : "当前 $\\Delta<0$，直线与椭圆相离，无法构成三角形。",
        },
        {
          step: 2,
          title: "计算面积与弦长",
          latex:
            m.state === "secant"
              ? `S = |x_1-x_2| = ${formatMathNumber(m.area, 3)},\\quad |AB| = \\sqrt{1+${formatMathNumber(m.k * m.k, 3)}}\\cdot ${formatMathNumber(m.dx, 3)} = ${formatMathNumber(m.chordLen, 3)}`
              : "S = 0,\\quad |AB| = 0",
          detail: m.isPeakArea
            ? "已抵达面积峰值临界 $k=\\frac{\\sqrt{6}}{2}$：$S_{\\max}=\\sqrt{2}\\approx 1.414$，弦长 $|AB|=\\sqrt{5}\\approx 2.236$！"
            : `向右/向左拖动 $k$ 至 $\\frac{\\sqrt{6}}{2}\\approx ${formatMathNumber(QG2_2025_Q16_K_PEAK, 3)}$ 寻找最大面积。`,
        },
      ],
      warnings:
        m.state === "disjoint"
          ? [
              {
                level: "warning",
                text: `当前 $k=${formatMathNumber(m.k, 3)} < \\frac{\\sqrt{2}}{2}$，直线与椭圆无交点。`,
              },
            ]
          : m.state === "tangent"
            ? [
                {
                  level: "info",
                  text: "相切临界态：$A,B$ 重合为一点，$\\triangle OAB$ 退化，面积为 $0$。",
                },
              ]
            : [],
    };
  }

  if (activeLab === "2024-xkb1-math-07") {
    const x0 = params.paramX0 ?? 6.28;
    const m = calc2024Xkb1Q07Metrics(x0);

    return {
      quantities: [
        {
          label: "扫描位置 x₀",
          symbol: "x_0",
          value: formatMathNumber(m.x0, 2),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "已扫描交点数",
          symbol: "N",
          value: `${m.crossedCount} / ${m.totalCount}`,
          color: MATH_COLORS.paramTertiary,
          highlight: m.crossedCount === 6 ? "extreme" : undefined,
        },
        {
          label: "慢波 y₁ = sin x₀",
          symbol: "y_1",
          value: formatMathNumber(m.y1, 3),
          color: MATH_COLORS.function,
        },
        {
          label: "快波 y₂",
          symbol: "y_2",
          value: formatMathNumber(m.y2, 3),
          color: MATH_COLORS.paramSecondary,
        },
      ],
      theorems: [
        {
          name: "穿越带斜率支配与唯一交点",
          latex:
            "|6\\cos(3x-\\frac{\\pi}{6})| \\ge 3\\sqrt{3} > 1 \\ge |\\cos x|",
          condition: "当快波位于 $|2\\sin(3x-\\frac{\\pi}{6})|\\le 1$ 穿越带内",
          note: "每次穿越 $[-1,1]$ 带时差函数导数恒同号，确保不会回头产生多余交点。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "在 $[0,2\\pi]$ 内快波周期为 $\\frac{2\\pi}{3}$ 恰含 $3$ 个完整周期，且左右端点均为 $-1<0$，故严格共 $6$ 个交点（修正网传错答 B）。",
          importance: "gaokao",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "计算当前高度差",
          latex: `y_2 - y_1 = ${formatMathNumber(m.y2, 3)} - ${formatMathNumber(m.y1, 3)} = ${formatMathNumber(m.diff, 3)}`,
          detail: m.nearRoot
            ? "当前扫描线恰好经过两曲线的一个交点！"
            : "拖动 $x_0$ 从 $0$ 扫向 $2\\pi$，观察每次高度差变号对应一个交点。",
        },
        {
          step: 2,
          title: "累计穿越计数",
          latex: `N(x_0\\le ${formatMathNumber(m.x0, 2)}) = ${m.crossedCount}`,
          detail:
            m.crossedCount === 6
              ? "全部 $6$ 个交点已锁定，且末段 $[\\frac{17\\pi}{9},2\\pi]$ 无第 $7$ 个交点，选 C！"
              : "继续向右拖动扫描线直到 $2\\pi$，完成全部 $6$ 个交点核验。",
        },
      ],
      warnings: m.nearRoot
        ? [
            {
              level: "info",
              text: `命中交点附近（$x_0\\approx ${formatMathNumber(m.x0, 2)}$），两曲线在此处完成穿越。`,
            },
          ]
        : [],
    };
  }

  if (activeLab === "2024-xkb1-math-11") {
    const x0 = params.paramX0 ?? 1.5;
    const m = calc2024Xkb1Q11Metrics(x0);

    return {
      quantities: [
        {
          label: "横坐标 x₀",
          symbol: "x_0",
          value: formatMathNumber(m.x0, 3),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "纵坐标 y₀",
          symbol: "y_0",
          value: formatMathNumber(m.y0, 3),
          color: MATH_COLORS.function,
          highlight: m.exceedsOne ? "extreme" : undefined,
        },
        {
          label: "距离乘积 |PF|·|PD|",
          symbol: "|PF|\\cdot|PD|",
          value: formatMathNumber(m.product, 3),
          color: MATH_COLORS.paramTertiary,
        },
        {
          label: "上包络 4/(x₀+2)",
          symbol: "\\frac{4}{x_0+2}",
          value: formatMathNumber(m.envelopeY, 3),
          color: MATH_COLORS.paramSecondary,
        },
      ],
      theorems: [
        {
          name: "丝带曲线显式方程与包络不等式",
          latex: "y^2 = \\frac{16}{(x+2)^2} - (x-2)^2 \\le \\frac{16}{(x+2)^2}",
          condition:
            "$x>-2$，当且仅当 $x=2$ 时与上包络 $y=\\frac{4}{x+2}$ 相切",
          note: "直接证明 $y_0\\le\\frac{4}{x_0+2}$（选项 D 正确）。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: `虽然点 $(2,1)$ 在曲线上，但在 $x=2$ 左侧（如 $x=\\frac{3}{2}$ 处 $y=\\frac{\\sqrt{207}}{14}\\approx 1.028$，最高点 $x\\approx ${formatMathNumber(XKB1_2024_Q11_PEAK_X, 3)}$ 时 $y\\approx ${formatMathNumber(XKB1_2024_Q11_PEAK_Y, 3)}$）严格冲破 $y=1$，直接证伪 C。`,
          importance: "gaokao",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "实时验证距离积定值",
          latex: `|PF|\\cdot|PD| = ${formatMathNumber(m.distPF, 3)}\\times ${formatMathNumber(m.distPD, 3)} = ${formatMathNumber(m.product, 3)}`,
          detail:
            "无论如何拖动动点 $P$，到焦点 $F(2,0)$ 与准线 $x=-2$ 的距离之积恒为 $4$！",
        },
        {
          step: 2,
          title: "检验高度与水平线 y=1 的关系",
          latex: `y_0 = ${formatMathNumber(m.y0, 3)},\\quad \\frac{4}{x_0+2} = ${formatMathNumber(m.envelopeY, 3)}`,
          detail: m.exceedsOne
            ? "当前纵坐标严格大于 $1$，直观证伪选项 C（最大值为 $1$）！"
            : m.isAt2One
              ? "当前恰好处于切点 $(2,1)$，向左移一点即可看到曲线高于 $y=1$。"
              : m.isAtRightVertex
                ? "当前位于右端点 $(2\\sqrt{2},0)$，印证选项 B！"
                : "始终满足 $y_0\\le\\frac{4}{x_0+2}$，印证选项 D。",
        },
      ],
      warnings: m.exceedsOne
        ? [
            {
              level: "warning",
              text: `反例生效：当前 $y_0=${formatMathNumber(m.y0, 3)}>1$，曲线已在第一象限冲破水平线 $y=1$！`,
            },
          ]
        : [],
    };
  }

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
          condition:
            "$P, R$ 关于原点 $O$ 对称且 $Q$ 在椭圆上（$Q\\neq\\pm P$）",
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

  if (activeLab === "2026-qg2-math-11") {
    const k = params.paramK ?? 2.0;
    const y0 = params.paramY0 ?? 2.0;
    const m = calc2026Qg2Q11Metrics(k, y0);

    return {
      quantities: [
        {
          label: "判别式 Δ",
          symbol: "\\Delta",
          value: formatMathNumber(m.discriminant, 2),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "公共点个数",
          symbol: "N",
          value: `${m.intersectCount} 个`,
          color: MATH_COLORS.function,
        },
        {
          label: "当前高 h",
          symbol: "h",
          value: formatMathNumber(m.height, 3),
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "等边面积 S",
          symbol: "S",
          value: formatMathNumber(m.area, 4),
          color: MATH_COLORS.paramTertiary,
          highlight:
            m.minAreaTheory !== null &&
            Math.abs(m.area - m.minAreaTheory) < 0.005
              ? "extreme"
              : undefined,
        },
      ],
      theorems: [
        {
          name: "等边三角形面积与高",
          latex: "S = \\frac{\\sqrt{3}}{3} h^2",
          condition:
            "点 $B,C$ 在直线 $l$ 上自由取值，$h$ 为点 $A$ 到 $l$ 的距离",
          note: "在 $k=2$ 时，设 $A(\\frac{y_0^2}{8},y_0)$，$h=\\frac{|\\frac{1}{4}(y_0-2)^2+1|}{\\sqrt{5}}\\ge\\frac{1}{\\sqrt{5}}$，故 $S_{\\min}=\\frac{\\sqrt{3}}{15}$。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "切点夹角证伪：当 $k=\\sqrt{2}$ 时唯一公共点为 $B(1,2\\sqrt{2})$，直线 $BF$ 与切线 $l$ 夹角正切值为 $\\sqrt{2}\\neq\\sqrt{3}$，故焦点不在 $AB$ 上。",
          importance: "hard",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "联立判定公共点",
          latex: `\\Delta = 64 - 32k^2 = 64 - 32(${formatMathNumber(m.k, 2)})^2 = ${formatMathNumber(m.discriminant, 2)}`,
          detail:
            m.intersectCount === 0
              ? "判别式小于 $0$，直线 $l$ 与抛物线无公共点（对应选项 B）。"
              : m.intersectCount === 1
                ? "判别式逼近 $0$，切点 $B(1,2\\sqrt{2})$，夹角正切 $\\tan\\theta=\\sqrt{2}\\neq\\sqrt{3}$（验证选项 C 错误）。"
                : "判别式大于 $0$，直线 $l$ 与抛物线有两个公共点。",
        },
        {
          step: 2,
          title: "计算当前等边面积",
          latex: `S = \\frac{\\sqrt{3}}{3} h^2 = \\frac{\\sqrt{3}}{3}(${formatMathNumber(m.height, 3)})^2 = ${formatMathNumber(m.area, 4)}`,
          detail:
            m.minAreaTheory !== null
              ? `当前斜率下理论最小面积为 $S_{\\min}=${formatMathNumber(m.minAreaTheory, 4)}$（在 $y_0=${formatMathNumber(m.minPointA?.y ?? 0, 2)}$ 处取到）。`
              : "直线与抛物线相交，动点 $A$ 落在直线上时高与面积可降至 $0$。",
        },
      ],
      warnings:
        m.intersectCount === 1
          ? [
              {
                level: "warning",
                text: "当前处于相切临界 $k\\approx\\sqrt{2}$：切线与 $BF$ 夹角正切为 $\\sqrt{2}\\neq\\sqrt{3}$，选项 C 不成立！",
              },
            ]
          : [],
    };
  }

  if (activeLab === "2026-qg2-math-18") {
    const t = params.paramT ?? 2.0;
    const theta = params.paramTheta ?? 1.05;
    const m = calc2026Qg2Q18Metrics(t, theta);
    const kindLabel =
      m.locusKind === "ellipse"
        ? "椭圆（挖顶点）"
        : m.locusKind === "parabola"
          ? "抛物线（无中心）"
          : "双曲线（挖顶点）";

    return {
      quantities: [
        {
          label: "当前轨迹类型",
          symbol: "M",
          value: kindLabel,
          color: MATH_COLORS.function,
          highlight: m.locusKind === "parabola" ? "extreme" : undefined,
        },
        {
          label: "二次项系数 t²-2",
          symbol: "t^2 - 2",
          value: formatMathNumber(m.eqCoeffX2, 3),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "对称中心横坐标",
          symbol: "x_c",
          value: m.centerX !== null ? formatMathNumber(m.centerX, 3) : "不存在",
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "当前交轨点 P",
          symbol: "P",
          value:
            m.pValid && m.P
              ? `(${formatMathNumber(m.P.x, 2)}, ${formatMathNumber(m.P.y, 2)})`
              : "趋向无穷",
          color: MATH_COLORS.paramTertiary,
        },
      ],
      theorems: [
        {
          name: "相关点法轨迹方程",
          latex: "(t^2 - 2)x^2 + 4tx + 2t^2 y^2 - 2t^2 = 0\\quad(y \\neq 0)",
          condition:
            "定点 $G(t,0)\\,(t\\neq 0)$，动点 $A$ 在椭圆 $x^2+2y^2=2$ 上且 $y_0\\neq 0$",
          note: "按 $t^2-2$ 的正负零分类：$>0$ 为椭圆，$=0$ 为抛物线（无对称中心），$<0$ 为双曲线。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "反解代入技巧：由 $G,B,P$ 共线得 $y_0=\\frac{ty}{t-x}$，由 $A,O,P$ 共线得 $x_0=\\frac{tx}{t-x}$，一步代入椭圆方程即可避免繁琐消元。",
          importance: "gaokao",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "判定二次项系数符号",
          latex: `t^2 - 2 = (${formatMathNumber(m.t, 2)})^2 - 2 = ${formatMathNumber(m.eqCoeffX2, 3)}`,
          detail:
            m.locusKind === "parabola"
              ? "二次项 $x^2$ 消失，轨迹退化为抛物线，无对称中心。"
              : m.locusKind === "ellipse"
                ? "与 $y^2$ 系数 $2t^2$ 同为正号，配方后为焦点在 $x$ 轴上的椭圆（不含左、右顶点）。"
                : "与 $y^2$ 系数 $2t^2$ 异号，配方后为焦点在 $x$ 轴上的双曲线（不含左、右顶点）。",
        },
        {
          step: 2,
          title: "定位对称中心",
          latex:
            m.centerX !== null
              ? `x_c = -\\frac{2t}{t^2-2} = ${formatMathNumber(m.centerX, 3)}`
              : `y^2 = \\mp\\sqrt{2}x + 1\\;(y\\neq 0)`,
          detail:
            m.centerX !== null
              ? `将曲线平移使 $(${formatMathNumber(m.centerX, 3)},0)$ 移至原点 $O$，即得标准型 $M'$。`
              : "抛物线无对称中心。",
        },
      ],
      warnings: !m.pValid
        ? [
            {
              level: "warning",
              text: "当前动点 $A$ 与 $G$ 满足 $t+x_0\\approx 0$，直线 $AO$ 与 $GB$ 近乎平行。",
            },
          ]
        : [],
    };
  }

  if (activeLab === "2025-qg1-math-08") {
    const mVal = params.paramM ?? 5.0;
    const m = calc2025Qg1Q08Metrics(mVal);

    return {
      quantities: [
        {
          label: "当前排序",
          symbol: "\\text{序}",
          value: m.orderText,
          color: MATH_COLORS.function,
          highlight: "extreme",
        },
        {
          label: "直线高度 ln x",
          symbol: "L_x",
          value: formatMathNumber(m.lnX, 3),
          color: MATH_COLORS.paramPrimary,
        },
        {
          label: "直线高度 ln y",
          symbol: "L_y",
          value: formatMathNumber(m.lnY, 3),
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "直线高度 ln z",
          symbol: "L_z",
          value: formatMathNumber(m.lnZ, 3),
          color: MATH_COLORS.paramTertiary,
        },
      ],
      theorems: [
        {
          name: "连等式取自然对数化三直线",
          latex: "L_x=(m-2)\\ln 2,\\; L_y=(m-3)\\ln 3,\\; L_z=(m-5)\\ln 5",
          condition:
            "由 $2+\\log_2 x=3+\\log_3 y=5+\\log_5 z=m$ 且 $\\ln$ 单调递增",
          note: "因 $x,y,z$ 的大小顺序等价于 $\\ln x,\\ln y,\\ln z$ 的高低顺序，三直线的交点顺序直接封死 $x>z>y$。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "交点临界序：$m_{xy}\\approx 4.71 < m_{xz}\\approx 7.27 < m_{yz}\\approx 9.30$。若 $z>y$ 则 $m>9.30>4.71$，必有 $y>x$，故选项 B（$x>z>y$）不可能！",
          importance: "hard",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "计算三直线在当前 m 处取值",
          latex: `L_x=${formatMathNumber(m.lnX, 2)},\\; L_y=${formatMathNumber(m.lnY, 2)},\\; L_z=${formatMathNumber(m.lnZ, 2)}`,
          detail: `当前排序结果为 **${m.orderText}**。`,
        },
        {
          step: 2,
          title: "核对交点超越顺序",
          latex: `m_{xy}\\approx ${formatMathNumber(QG1_2025_Q08_M_XY, 2)} < m_{yz}\\approx ${formatMathNumber(QG1_2025_Q08_M_YZ, 2)}`,
          detail:
            "因为 $L_y$ 超过 $L_x$ 早于 $L_z$ 超过 $L_y$，中屏永不会出现红色直线 $L_x$ 位于最上且绿色 $L_z$ 高于黄色 $L_y$ 的区段。",
        },
      ],
      warnings: [],
    };
  }

  if (activeLab === "2025-qg1-math-10") {
    const mVal = params.paramM ?? 0.0;
    const m = calc2025Qg1Q10Metrics(mVal);

    return {
      quantities: [
        {
          label: "焦点弦长 |AB|",
          symbol: "|AB|",
          value: formatMathNumber(m.lenAB, 3),
          color: MATH_COLORS.paramPrimary,
          highlight: Math.abs(m.m) < 0.05 ? "extreme" : undefined,
        },
        {
          label: "等距验证 |AD| = |AF|",
          symbol: "|AD|",
          value: formatMathNumber(m.lenAD, 3),
          color: MATH_COLORS.paramSecondary,
        },
        {
          label: "乘积 |AE|·|BE|",
          symbol: "|AE|\\cdot|BE|",
          value: formatMathNumber(m.prodAEBE, 3),
          color: MATH_COLORS.paramTertiary,
        },
        {
          label: "点积 EA·EB (恒垂直)",
          symbol: "\\overrightarrow{EA}\\cdot\\overrightarrow{EB}",
          value: formatMathNumber(m.dotEAEB, 4),
          color: MATH_COLORS.function,
          isInvariant: true,
          invariantNote: "∠AEB = 90° 恒成立",
        },
      ],
      theorems: [
        {
          name: "抛物线焦点弦与准线直角性质",
          latex: "|AB| = 2p(1+m^2) = 6(1+m^2) \\ge 6",
          condition:
            "焦点 $F(\\frac{3}{2},0)$，准线 $l: x=-\\frac{3}{2}$，$EF\\perp AB$ 交准线于 $E$",
          note: "在 $y^2=6x$ 中，$|AE|\\cdot|BE|=|AB|\\cdot|EF|=18(1+m^2)^{3/2}\\ge 18$。",
          level: "core",
        },
      ],
      gaokaoPoints: [
        {
          text: "面积法证 D 选项：由 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=0$ 知 $\\angle AEB=90^\\circ$，故 $|AE|\\cdot|BE|=2S_{\\triangle AEB}=|AB|\\cdot|EF|\\ge 6\\times 3=18$。",
          importance: "hard",
        },
      ],
      reasoningSteps: [
        {
          step: 1,
          title: "定义核验与焦点弦长",
          latex: `|AB| = 6(1+${formatMathNumber(m.m, 2)}^2) = ${formatMathNumber(m.lenAB, 3)} \\ge 6`,
          detail: `当前 $|AD|=${formatMathNumber(m.lenAD, 3)}$，$|AF|=${formatMathNumber(m.lenAF, 3)}$，严格相等（选项 A、C 正确）。`,
        },
        {
          step: 2,
          title: "直角面积法计算 |AE|·|BE|",
          latex: `|AE|\\cdot|BE| = |AB|\\cdot|EF| = ${formatMathNumber(m.lenAB, 2)}\\times ${formatMathNumber(m.lenEF, 2)} = ${formatMathNumber(m.prodAEBE, 3)}`,
          detail: `当 $m=0$ 时 $|AE|=|BE|=3\\sqrt{2}\\approx 4.24\\neq 6$（选项 B 错误），但乘积恰好等于最小值 $18$（选项 D 正确）。`,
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
          : m.dFormulaText
              .replace(/\\infty/g, "∞")
              .replace(/\\cup/g, "∪")
              .replace(/\\/g, ""),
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
