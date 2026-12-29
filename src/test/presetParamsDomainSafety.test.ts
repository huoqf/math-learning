import { describe, it, expect } from "vitest";
import { buildMathQuantities } from "@/data/mathQuantities";

interface TestCase {
  animId: string;
  params: Record<string, number>;
  config?: Record<string, unknown>;
  description?: string;
}

describe("全库预设参数与定义域数值安全性自动化巡检 (Domain & Numerical Safety)", () => {
  // ⚠️ 契约：`params` 的键必须是该 `animId` 对应 registry 声明过的键
  //    （paramMeta 条目 / defaultParams 顶层键 / Params 接口字段三者之一）。
  //    历史上本表混入了大量已废弃键名（如 magA/magB、A_deg、order、setA_left…），
  //    它们在全库既无声明也无 `params.x` 读取 ⇒ builder 永远读不到 ⇒ 用例实际跑的是默认值。
  //    处置后：无对应键的一律删除；删除后为空 `{}` 表示"使用该页声明域默认值"。
  //
  //    ⚠️ 本清单 + autoRegistryFuzz 的 fuzzTargets 必须覆盖 `mathQuantities.ts`
  //       分派表里的**每一个** animId —— 由 domainCoverage.test.ts 强制。
  //       新页面只要没进任何清单，就会在那里报错，不会再"静默脱离巡检"。
  const safetyCases: TestCase[] = [
    // 1. 函数与导数系列
    { animId: "anim-quadratic", params: { a: 1, b: -2, c: -3 } },
    { animId: "anim-derivative-tangent", params: { x0: 1 } },
    {
      animId: "anim-derivative-monotonicity",
      params: { a: 1 },
      config: { activeMode: "cubic" },
    },
    {
      animId: "anim-derivative-inflection",
      params: { a: 1, b: -3, c: 0, d: 2 },
    },
    {
      animId: "anim-derivative-shift",
      params: { a: 2 },
      config: { activeMode: "implicit_zero", subModel: "x_ln_x" },
    },
    {
      animId: "anim-derivative-transcendental",
      params: { a: 1, x0: 0 },
      config: { mode: "exp" },
    },
    {
      animId: "anim-derivative-tangent-scaling",
      params: { k: 1, x0: 0 },
      config: { mode: "tangent_exp" },
    },
    {
      animId: "anim-derivative-endpoint-taylor",
      params: { a: 1 },
    },

    // 1.1 导数「基础运算层」四页（公式表 / 四则运算 / 复合函数 / 优化建模）
    {
      animId: "anim-derivative-formulas",
      params: { x0: 1.5, deltaX: 0.8, paramA: 2 },
      config: { funcType: "power" },
    },
    {
      // P0 回归锁：底数 a = 1 时对数函数退化，面板必须给「无定义」而非 Infinity/NaN
      animId: "anim-derivative-formulas",
      params: { x0: 1.5, deltaX: 0.8, paramA: 1 },
      config: { funcType: "log" },
    },
    {
      // 幂指数 α = 3/2 时定义域由 ℝ 收紧为 [0, +∞)，面板不得再印 ℝ
      animId: "anim-derivative-formulas",
      params: { x0: 1.5, deltaX: 0.8, paramA: 1.5 },
      config: { funcType: "power" },
    },
    {
      animId: "anim-derivative-formulas",
      params: { x0: 1.5, deltaX: 0.8, paramA: 0.5 },
      config: { funcType: "power" },
    },
    {
      animId: "anim-derivative-formulas",
      params: { x0: 1.5, deltaX: 0.8, paramA: 2.5 },
      config: { funcType: "exp" },
    },
    {
      animId: "anim-derivative-formulas",
      params: { x0: 1.5, deltaX: 0.8, paramA: -3 },
      config: { funcType: "constant" },
    },
    {
      animId: "anim-derivative-operations",
      params: { x0: 1.2, deltaX: 0.3 },
      config: { opType: "multiply" },
    },
    {
      // 商法则退化边界：g(x₀) = 0 时商函数无定义，右屏不得泄漏 NaN
      animId: "anim-derivative-operations",
      params: { x0: 0, deltaX: 0.3 },
      config: { opType: "divide" },
    },
    {
      animId: "anim-derivative-operations",
      params: { x0: 1.2, deltaX: 0.3 },
      config: { opType: "add" },
    },
    {
      animId: "anim-derivative-chain",
      params: { a: 2, b: 1, x0: 0.5 },
      config: { outerType: "exp" },
    },
    {
      // 内层系数 a = 0 时 u ≡ b 退化为常数，面板必须给出提示而非静默
      animId: "anim-derivative-chain",
      params: { a: 0, b: 1, x0: 0.5 },
      config: { outerType: "ln" },
    },
    {
      // ln 外层要求 u > 0：u₀ = ax₀ + b ≤ 0 时中间变量越界
      animId: "anim-derivative-chain",
      params: { a: -1, b: -3, x0: 1 },
      config: { outerType: "ln" },
    },
    {
      animId: "anim-derivative-optimization",
      params: { box_x: 10 },
      config: { modelType: "box" },
    },
    {
      animId: "anim-derivative-optimization",
      params: { can_r: 4.5 },
      config: { modelType: "can" },
    },
    {
      animId: "anim-derivative-optimization",
      params: { profit_x: 30 },
      config: { modelType: "profit" },
    },
    {
      // 越出物理定义域：必须截断到数值安全边界并给出 warning，而非放任求值
      animId: "anim-derivative-optimization",
      params: { box_x: 1000 },
      config: { modelType: "box" },
    },

    { animId: "anim-constant-single", params: { a: 1, m: 1, n: 2 } },
    { animId: "anim-constant-double", params: { yf: 1, yg: -1 } },
    { animId: "anim-nike", params: { a: 1, b: 4 } },
    { animId: "anim-func-properties", params: {} },
    {
      animId: "anim-func-explog",
      params: { baseA: 2 },
      config: { funcType: "exp" },
    },
    {
      animId: "anim-func-zero",
      params: { intervalM: -2, intervalN: 2 },
      config: { modelKey: "cubic" },
    },
    { animId: "anim-func-transform", params: { A: 1, omega: 1, h: 0, k: 0 } },
    {
      animId: "anim-func-composite",
      params: {},
      config: { subMode: "composite", outerType: "exp" },
    },
    {
      // 采样点恰落内层对称轴（paramMeta.xSample 的 "1(轴)" 临界标记）：单调性兜底文案分支
      animId: "anim-func-composite",
      params: { xSample: 1, innerB: -2, innerC: 2 },
      config: { subMode: "composite", outerType: "exp" },
    },
    {
      // 采样点恰落二次外层顶点 u = 2：外层单调性兜底文案分支
      animId: "anim-func-composite",
      params: { xSample: 0, innerB: -2, innerC: 2 },
      config: { subMode: "composite", outerType: "quadratic" },
    },
    {
      // 对数外层真数越界（u = -1 ≤ 0）：必须给「无定义」而非 NaN 泄漏
      animId: "anim-func-composite",
      params: { xSample: 0, innerB: 0, innerC: -1 },
      config: { subMode: "composite", outerType: "log" },
    },

    // 2. 集合与逻辑
    { animId: "anim-set-venn", params: {} },
    {
      animId: "anim-set-subset",
      params: { xA: -3, yA: 0, rA: 3, xB: 2, yB: 1, rB: 1 },
    },
    {
      animId: "anim-logic-quantifiers",
      params: {},
      config: { statementType: "universal" },
    },

    // 3. 三角与向量
    { animId: "anim-trig-lines", params: { alphaDeg: 45 } },
    {
      animId: "anim-radian-measure",
      params: { alphaRad: Math.PI / 3, radius: 1.5 },
      config: { studyMode: "definition" },
    },
    {
      animId: "anim-radian-measure",
      params: { alphaRad: Math.PI / 3, radius: 1.5 },
      config: { studyMode: "conversion" },
    },
    {
      // α = 0 退化态：扇形退化为一条半径，面板必须给「弧长与面积为 0」的预警而非 NaN
      animId: "anim-radian-measure",
      params: { alphaRad: 0, radius: 1.5 },
      config: { studyMode: "arcSector" },
    },
    {
      animId: "anim-radian-measure",
      params: { alphaRad: 2 * Math.PI, radius: 3 },
      config: { studyMode: "arcSector" },
    },
    { animId: "anim-trig-identity", params: { alphaDeg: 30 } },
    { animId: "anim-trig-tangent", params: { omega: 1, phi: 0 } },
    { animId: "anim-trig-formulas", params: { alphaDeg: 30, betaDeg: 45 } },
    { animId: "anim-trig-transform", params: { A: 2, omega: 2, phi: 0, k: 1 } },
    {
      animId: "anim-trig-model",
      params: { A: 2, period: 2, phi: Math.PI / 2, k: 0, tRatio: 0.75 },
      config: { studyMode: "harmonic" },
    },
    {
      animId: "anim-trig-model",
      params: { A: 2, period: 2, phi: Math.PI / 2, k: 0, tRatio: 0.75 },
      config: { studyMode: "fromGraph" },
    },
    {
      animId: "anim-trig-model",
      params: { A: 2, period: 2, phi: Math.PI / 2, k: 0, tRatio: 0.5 },
      config: { studyMode: "modeling", scenarioKey: "spring" },
    },
    {
      // φ = 0 且 k = 0 的退化态：解析式简化为 h = A sin(ωt)，看板必须给纯正弦读数而非残留符号
      animId: "anim-trig-model",
      params: { A: 3, period: 13, phi: 0, k: 0, tRatio: 1 },
      config: { studyMode: "harmonic" },
    },
    {
      // 声明域四个端点同时取到的极值包络：A 最小、k 最小、T 最大、观测点落在 t = T
      animId: "anim-trig-model",
      params: { A: 0.5, period: 13, phi: -Math.PI, k: -1, tRatio: 1 },
      config: { studyMode: "fromGraph" },
    },
    { animId: "anim-triangle-solve", params: { a: 3, b: 4, c: 5 } },
    {
      animId: "anim-triangle-extrema",
      params: { angleA: 60, sideA: 4, sideB: 3 },
    },
    { animId: "anim-vector-linear", params: { lambda: 2, mu: 1 } },
    {
      animId: "anim-vector-dot-product",
      params: { normA: 3, normB: 4, thetaDeg: 60 },
    },
    { animId: "anim-vector-basis", params: { xCoeff: 1, yCoeff: 1 } },
    {
      animId: "anim-vector-polarization-apollonius",
      params: { bcLength: 6 },
    },
    {
      animId: "anim-vector3d-basis",
      params: { x: 1, y: 2, z: 3 },
      config: { mode: "decomp" },
    },

    // 4. 解析几何系列
    { animId: "anim-line-equation", params: { k: 1, b: 0 } },
    { animId: "anim-circle-equation", params: {} },
    { animId: "anim-line-circle", params: { r: 2 } },
    { animId: "anim-circle-circle", params: { r1: 3, r2: 2 } },
    {
      animId: "anim-conic-definition",
      params: { a: 4 },
      config: { conicType: "ellipse" },
    },
    {
      animId: "anim-conic-properties",
      params: { a: 4, b: 3 },
      config: { conicType: "ellipse" },
    },
    { animId: "anim-conic-parabola", params: { p: 2, tP: 1 } },
    { animId: "anim-parabola-archimedes", params: { p: 2 } },
    {
      animId: "anim-conic-line",
      params: { a: 3, b: 2, k: 0.5, m: 0 },
      config: { conicType: "ellipse" },
    },
    { animId: "anim-conic-param", params: { a: 3, b: 2, theta: 45 } },
    {
      animId: "anim-conic-param-t",
      params: { x0: 0, y0: 0, alpha: 45, t: 2 },
    },
    {
      animId: "anim-conic-homogenization",
      params: { a: 3, b: 2 },
      config: { curveType: "ellipse" },
    },

    // 5. 数列系列
    {
      animId: "anim-sequence",
      params: { a1: 1, d: 2, N: 5 },
      config: { activeMode: "arithmetic" },
    },
    {
      animId: "anim-sequence",
      params: { a1: 1, q: 2, N: 4 },
      config: { activeMode: "geometric" },
    },
    {
      animId: "anim-sequence",
      params: { a1: 1, d: 1, q: 2, N: 3 },
      config: { activeMode: "models", subModel: "arith-geo" },
    },
    // 三个兼容别名：与 anim-sequence 共用同一 builder，但分派表里各有独立分支
    {
      animId: "anim-sequence-arithmetic",
      params: { a1: 1, d: 2, N: 5 },
      config: { activeMode: "arithmetic" },
    },
    {
      animId: "anim-sequence-geometric",
      params: { a1: 1, q: 2, N: 4 },
      config: { activeMode: "geometric" },
    },
    {
      animId: "anim-sequence-models",
      params: { a1: 1, d: 1, q: 2, N: 3 },
      config: { activeMode: "models", subModel: "arith-geo" },
    },
    {
      animId: "anim-sequence-recurrence",
      params: { a1: 5, p_rec: 0.5, q_rec: 1, N: 6 },
      config: { activeMode: "recurrence", subModel: "linear-pan" },
    },
    {
      animId: "anim-sequence-recurrence",
      params: { a1: 2, p_rec: 3, q_rec: -2, N: 6 },
      config: {
        activeMode: "recurrence",
        subModel: "new-definition",
        newDefType: "diff_ratio",
      },
    },
    {
      animId: "anim-sequence-recurrence",
      params: { a1: 1, mixedP: 2, mixedC: 2, N: 6 },
      config: {
        activeMode: "recurrence",
        subModel: "sn-mixed",
        snMixedMode: "an1_linear_sn",
      },
    },

    // 6. 立体几何系列
    {
      animId: "anim-solid-angle",
      params: { thetaDeg: 45 },
      config: { mode: "linePlane" },
    },
    {
      animId: "anim-solid-distance",
      params: { a: 3, b: 3, c: 3, lambda: 0.5, mu: 0.5 },
      config: { mode: "skewDistance", preset: "cube" },
    },
    { animId: "anim-solid-position", params: { step: 0.5 } },
    { animId: "anim-solid-surface-relation", params: { alphaDeg: 60 } },
    {
      animId: "anim-solid-section",
      params: { posP: 0.5, posQ: 0.5, posR: 0.5 },
      config: { solidType: "cube" },
    },
    { animId: "anim-solid-ball", params: { a: 2, b: 2, c: 2 } },
    {
      animId: "anim-solid-ball-models",
      params: { a: 3, b: 4, c: 5 },
      config: { modelType: "corner" },
    },
    {
      animId: "anim-solid-advanced-sphere",
      params: { r1: 3, h: 2 },
      config: { modelType: "cylinder_in_sphere" },
    },
    { animId: "anim-solid-rotation-body", params: { r1: 2, height: 3 } },
    { animId: "anim-solid-folding", params: { alphaDeg: 60 } },
    { animId: "anim-solid-parametric", params: { lambda: 0.5 } },
    { animId: "anim-solid-oblique-drawing", params: {} },
    { animId: "anim-solid-pyramid-derivation", params: {} },
    { animId: "anim-solid-sphere-derivation", params: {} },

    // 6.1 空间公理与基本事实（三种模式 × 等角定理两个分支）
    {
      animId: "anim-solid-axioms",
      params: { tParam: 0 },
      config: { mode: "determination", subType: "threePoints" },
    },
    {
      // 动点取到离面偏移的两个端点：垂线虚线分支必须仍然有限
      animId: "anim-solid-axioms",
      params: { tParam: 2 },
      config: { mode: "determination", subType: "lineAndPoint" },
    },
    {
      animId: "anim-solid-axioms",
      params: { tParam: -2 },
      config: { mode: "determination", subType: "intersectingLines" },
    },
    {
      animId: "anim-solid-axioms",
      params: { tParam: 0 },
      config: { mode: "determination", subType: "parallelLines" },
    },
    {
      // 倾角取到声明域两端：β 面片与交线仍须落在示意面片内
      animId: "anim-solid-axioms",
      params: { tiltDeg: 85 },
      config: { mode: "intersection", subType: "threePoints" },
    },
    {
      animId: "anim-solid-axioms",
      params: { tiltDeg: 15 },
      config: { mode: "intersection", subType: "threePoints" },
    },
    {
      // 等角定理「相等」分支
      animId: "anim-solid-axioms",
      params: { angleParamDeg: 60 },
      config: { mode: "spatialLines", flipSecondRay: false },
    },
    {
      // 等角定理「互补」分支（对应边反向）
      animId: "anim-solid-axioms",
      params: { angleParamDeg: 120 },
      config: { mode: "spatialLines", flipSecondRay: true },
    },

    // 6.2 多面体特征与台体体积推导（含 a₁ → a₂ 的相似比退化边界）
    {
      animId: "anim-solid-polyhedron",
      params: { a: 3, h: 3 },
      config: { mode: "prism" },
    },
    {
      animId: "anim-solid-polyhedron",
      params: { a: 3, h: 3 },
      config: { mode: "pyramid" },
    },
    {
      animId: "anim-solid-polyhedron",
      params: { a2: 4, a1: 2, h: 3 },
      config: { mode: "frustum" },
    },
    {
      // 相似比 k → 1 的临界：补全大锥高 H = h/(1-k) 迅速发散，面板不得泄漏 Infinity
      animId: "anim-solid-polyhedron",
      params: { a2: 5, a1: 4.5, h: 6 },
      config: { mode: "frustum" },
    },
    {
      animId: "anim-solid-polyhedron",
      params: { a: 3, b: 4, h: 3 },
      config: { mode: "equalVolume" },
    },

    // 7. 概率与统计
    { animId: "anim-probability-counting", params: { n: 5, k: 3 } },
    { animId: "anim-probability-events", params: {} },
    {
      animId: "anim-probability-bayes",
      params: { pPriorD: 0.02, pSensitivity: 0.95, pFalsePositive: 0.05 },
      config: { activeMode: "bayes" },
    },
    {
      animId: "anim-probability-distribution",
      params: { n: 10, p: 0.5 },
      config: { distType: "binomial" },
    },
    { animId: "anim-probability-normal", params: { mu: 0, sigma: 1 } },
    {
      animId: "anim-probability-independence",
      params: { pA: 0.5, pB: 0.4, overlapRatio: 0.2 },
    },
    { animId: "anim-paired-data", params: {} },
    { animId: "anim-stat-percentile", params: { percentileP: 75 } },

    // 8. 复数与不等式
    {
      animId: "anim-complex-geometry",
      params: { a1: 1, b1: 1, a2: 2, b2: -1 },
    },
    {
      animId: "anim-complex-geometric",
      params: { a1: 1, b1: 1, a2: 2, b2: -1 },
    },
    { animId: "anim-ineq-basic", params: { a: 2, b: 3 } },
    { animId: "anim-inequality-basic", params: { a: 2, b: 3 } },
    { animId: "anim-ineq-absolute", params: { a: 1, b: 2, c: 3 } },

    // 9. 扩展专题补全 (函数性质、数列衍生、概率马尔可夫、几何动点)
    { animId: "anim-func-domain", params: {} },
    { animId: "anim-func-parity", params: {} },
    { animId: "anim-func-symmetry", params: {} },
    {
      animId: "anim-func-exponential",
      params: { baseA: 2 },
      config: { funcType: "exp" },
    },
    {
      animId: "anim-func-logarithmic",
      params: { baseA: 2 },
      config: { funcType: "log" },
    },
    {
      animId: "anim-func-power",
      params: { baseA: 2, powerAlpha: 2 },
      config: { funcType: "power" },
    },
    {
      animId: "anim-derivative-compare",
      params: { a: 1 },
      config: { activeMode: "cubic" },
    },
    { animId: "anim-derivative-endpoint", params: { a: 1 } },
    { animId: "anim-logic-conditions", params: {} },
    { animId: "anim-nike-standard", params: { a: 1, b: 4 } },
    { animId: "anim-nike-amgm", params: { a: 1, b: 4 } },
    { animId: "anim-nike-shifted", params: { a: 1, b: 4, h: 1, c: 0 } },
    { animId: "anim-paired-data-independence", params: {} },
    { animId: "anim-paired-data-regression", params: {} },
    { animId: "anim-parametric-point", params: { lambda: 0.5 } },
    { animId: "anim-solid-parametric-point", params: { lambda: 0.5, mu: 0.5 } },
    {
      animId: "anim-probability-markov",
      params: { p1: 1.0, p11: 0.0, p21: 0.5 },
    },
    { animId: "anim-sequence-geom", params: { a1: 2, q: 2, N: 4 } },
    {
      animId: "anim-sequence-recurrence",
      params: { a1: 1, p_rec: 2, q_rec: 1, N: 4 },
    },
    { animId: "anim-sequence-sum", params: { a1: 1, d: 2, N: 4 } },
    { animId: "anim-trig-unit-circle", params: { thetaDeg: 45 } },
    {
      animId: "anim-probability-classical",
      params: { targetSum: 7 },
    },

    // 10. 2026 全国一卷数形结合专属实验台（覆盖全部 4 个 activeLab 分支）
    {
      animId: "anim-gaokao-2026-visuals",
      params: { paramA: 1.0, paramX0: 0.0 },
      config: { activeLab: "2026-qg1-math-06" },
    },
    {
      animId: "anim-gaokao-2026-visuals",
      params: { paramK: 2.06, paramB: 0.0 },
      config: { activeLab: "2026-qg1-math-11" },
    },
    {
      animId: "anim-gaokao-2026-visuals",
      params: { paramK: 0.87 },
      config: { activeLab: "2026-qg1-math-18" },
    },
    {
      animId: "anim-gaokao-2026-visuals",
      params: { paramX0: -1.0, fnMode: 0 },
      config: { activeLab: "2026-qg1-math-19" },
    },
  ];

  safetyCases.forEach(({ animId, params, config }) => {
    it(`[${animId}] 面板数据与推导公式无 NaN/Infinity，满足定义域安全`, () => {
      const data = buildMathQuantities(animId, params, config);

      expect(
        data,
        `[${animId}] buildMathQuantities 应当返回有效数据结构`,
      ).toBeDefined();

      // 1. 验证特征量 quantities
      data.quantities.forEach((q) => {
        if (typeof q.value === "number") {
          expect(
            Number.isNaN(q.value),
            `[${animId}] 特征量 [${q.label}] 产生了 NaN 异常值`,
          ).toBe(false);
          expect(
            Number.isFinite(q.value),
            `[${animId}] 特征量 [${q.label}] 产生了 Infinity 溢出`,
          ).toBe(true);

          // 高中数学学科值域与定义域守卫断言 (Domain Guardians)
          assertHighSchoolMathDomain(animId, q.label, q.value);
        } else if (typeof q.value === "string") {
          expect(
            q.value.includes("NaN") || q.value.includes("undefined"),
            `[${animId}] 特征量 [${q.label}] 字符串包含未解析的 NaN/undefined: "${q.value}"`,
          ).toBe(false);

          const parsedNum = parseFloat(q.value);
          if (!Number.isNaN(parsedNum)) {
            assertHighSchoolMathDomain(animId, q.label, parsedNum);
          }
        }
      });

      // 2. 验证核心定理 theorems
      data.theorems.forEach((t) => {
        if (t.latex) {
          expect(
            t.latex.includes("NaN") || t.latex.includes("undefined"),
            `[${animId}] 定理 [${t.name}] latex 包含异常字符串: "${t.latex}"`,
          ).toBe(false);
        }
      });

      // 3. 验证破题推演链 reasoningSteps
      if (data.reasoningSteps) {
        data.reasoningSteps.forEach((step, idx) => {
          if (step.latex) {
            expect(
              step.latex.includes("NaN") || step.latex.includes("undefined"),
              `[${animId}] 推导链第 ${idx + 1} 步 latex 包含异常字符串: "${step.latex}"`,
            ).toBe(false);
          }
          if (step.detail) {
            expect(
              step.detail.includes("NaN") || step.detail.includes("undefined"),
              `[${animId}] 推导链第 ${idx + 1} 步 detail 包含异常字符串: "${step.detail}"`,
            ).toBe(false);
          }
        });
      }
    });
  });

  describe("核心专题数学临界退化点与极端边界参数安全性巡检 (Critical & Degenerate Boundary Safety)", () => {
    const criticalCases: TestCase[] = [
      // 1. 二次函数：二次项接近退化 a=0.01、判别式等于零 Delta=0
      {
        animId: "anim-quadratic",
        params: { a: 0.01, b: 2, c: 1 },
        description: "二次项近退化微小系数",
      },
      {
        animId: "anim-quadratic",
        params: { a: 1, b: 2, c: 1 },
        description: "重根判别式零临界 Delta=0",
      },
      // 2. 解析几何：大斜率近铅垂直线与切线临界
      {
        animId: "anim-conic-line",
        params: { a: 3, b: 2, k: 10, m: 0.5 },
        description: "解析几何大斜率近铅垂线",
      },
      // 3. 数列：公差为零常数列退化 d=0、等比公比 q=1
      {
        animId: "anim-sequence",
        params: { a1: 5, d: 0, N: 10 },
        config: { activeMode: "arithmetic" },
        description: "等差数列常数列退化 d=0",
      },
      {
        animId: "anim-sequence",
        params: { a1: 2, q: 1, N: 10 },
        config: { activeMode: "geometric" },
        description: "等比数列公比为1退化 q=1",
      },
      // 4. 导数：原点切点与极值临界
      {
        animId: "anim-derivative-tangent",
        params: { x0: 0 },
        description: "导数切点位于原点 x0=0",
      },
      // 5. 立体几何：三边相等正方体外接球退化
      {
        animId: "anim-solid-ball-models",
        params: { a: 2, b: 2, c: 2 },
        config: { modelType: "corner" },
        description: "外接球正方体墙角退化 a=b=c",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramK: -0.58, paramB: 0.58 },
        config: { activeLab: "2026-qg1-math-11" },
        description: "2026 一卷 Q11 内公切线未全相交反例",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 0, fnMode: 1 },
        config: { activeLab: "2026-qg1-math-19" },
        description: "2026 一卷 Q19 奇函数原点间断 x0=0",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 1.0, fnMode: 1 },
        config: { activeLab: "2026-qg1-math-19" },
        description: "2026 一卷 Q19 奇函数正半轴闭端点",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramK: 1.414, paramY0: 2.83 },
        config: { activeLab: "2026-qg2-math-11" },
        description: "2026 二卷 Q11 相切临界 k=√2",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramK: 2.0, paramY0: 2.0 },
        config: { activeLab: "2026-qg2-math-11" },
        description: "2026 二卷 Q11 最小等边面积 k=2",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramT: 1.414, paramTheta: 1.05 },
        config: { activeLab: "2026-qg2-math-18" },
        description: "2026 二卷 Q18 t=√2 抛物线退化",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramT: 1.0, paramTheta: 2.356 },
        config: { activeLab: "2026-qg2-math-18" },
        description: "2026 二卷 Q18 t+x0 接近 0 渐近态",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramM: 5.0 },
        config: { activeLab: "2025-qg1-math-08" },
        description: "2025 一卷 Q8 三直线特值 m=5",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramM: 0.0 },
        config: { activeLab: "2025-qg1-math-10" },
        description: "2025 一卷 Q10 通径垂直临界 m=0",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramA: 1.414, paramK: 3.464 },
        config: { activeLab: "2025-qg2-math-11" },
        description: "2025 二卷 Q11 双曲线焦点圆题设临界态",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramK: 1.225 },
        config: { activeLab: "2025-qg2-math-16" },
        description: "2025 二卷 Q16 椭圆面积最大临界 k=√6/2",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramK: 0.707 },
        config: { activeLab: "2025-qg2-math-16" },
        description: "2025 二卷 Q16 椭圆相切临界 k=√2/2",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramK: 0.55 },
        config: { activeLab: "2025-qg2-math-16" },
        description: "2025 二卷 Q16 椭圆相离态 k=0.55",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 6.28 },
        config: { activeLab: "2024-xkb1-math-07" },
        description: "2024 一卷 Q7 全区间六交点扫描",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 0.0 },
        config: { activeLab: "2024-xkb1-math-07" },
        description: "2024 一卷 Q7 扫描起点 x0=0",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 1.5 },
        config: { activeLab: "2024-xkb1-math-11" },
        description: "2024 一卷 Q11 丝带曲线反例 x0=1.5",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 1.68 },
        config: { activeLab: "2024-xkb1-math-11" },
        description: "2024 一卷 Q11 第一象限峰值 x0=1.68",
      },
      {
        animId: "anim-gaokao-2026-visuals",
        params: { paramX0: 2.828 },
        config: { activeLab: "2024-xkb1-math-11" },
        description: "2024 一卷 Q11 右端点 x0=2√2",
      },
    ];

    criticalCases.forEach(({ animId, params, config, description }) => {
      it(`[${animId}] 临界退化参数巡检 (${description})：面板数据稳健且无 NaN 崩溃`, () => {
        const data = buildMathQuantities(animId, params, config);
        expect(data, `[${animId}] 临界参数应当能正常返回数据`).toBeDefined();

        data.quantities.forEach((q) => {
          if (typeof q.value === "number") {
            expect(
              Number.isNaN(q.value),
              `[${animId}] (${description}) 特征量 [${q.label}] 产生 NaN`,
            ).toBe(false);
          } else if (typeof q.value === "string") {
            expect(
              q.value.includes("NaN"),
              `[${animId}] (${description}) 特征量 [${q.label}] 包含 NaN: "${q.value}"`,
            ).toBe(false);
          }
        });
      });
    });
  });
});

/**
 * 高中数学学科值域与定义域守卫断言
 */
function assertHighSchoolMathDomain(
  animId: string,
  label: string,
  val: number,
) {
  // 1. 概率值域守卫：0 <= P <= 1 (或百分比 0 <= P% <= 100)
  if (
    label.includes("概率") ||
    label.includes("后验") ||
    label.startsWith("P(")
  ) {
    if (label.includes("%") || val > 1) {
      expect(
        val >= -1e-6 && val <= 100.0001,
        `[${animId}] 概率百分比特征量 [${label}] 数值 ${val} 超出高中数学 [0, 100]% 合法区间！`,
      ).toBe(true);
    } else {
      expect(
        val >= -1e-6 && val <= 1.0001,
        `[${animId}] 概率特征量 [${label}] 数值 ${val} 超出高中数学 [0, 1] 合法概率值域！`,
      ).toBe(true);
    }
  }

  // 2. 几何半径与线段距离非负守卫
  if (
    label.includes("外接球半径") ||
    label.includes("内切球半径") ||
    label.includes("底面半径") ||
    label.includes("圆半径") ||
    label.includes("距离") ||
    label.includes("全长") ||
    label.includes("长 |")
  ) {
    expect(
      val >= -1e-5,
      `[${animId}] 几何长度/半径特征量 [${label}] 出现负数 ${val}，严重违反几何公理！`,
    ).toBe(true);
  }

  // 3. 圆锥曲线离心率定义域守卫
  if (label.includes("离心率")) {
    if (label.includes("椭圆") || animId.includes("ellipse")) {
      expect(
        val > 0 && val < 1.0001,
        `[${animId}] 椭圆离心率 [${label}] 数值 ${val} 违反高中数学椭圆定义 (0 < e < 1)！`,
      ).toBe(true);
    } else if (label.includes("双曲线") || animId.includes("hyperbola")) {
      expect(
        val >= 0.9999,
        `[${animId}] 双曲线离心率 [${label}] 数值 ${val} 违反高中数学双曲线定义 (e > 1)！`,
      ).toBe(true);
    }
  }
}
