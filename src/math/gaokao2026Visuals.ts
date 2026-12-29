/**
 * @file src/math/gaokao2026Visuals.ts
 * @description 高考真题专属数形结合动态实验台纯数学计算层（覆盖 2026 一/二卷、2025 一/二卷、2024 新课标 I 卷）。
 * 严禁引入 React / DOM / window / 全局 Store。
 */

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

// ── Q6：f(x) = (x + 2) / (e^x + a) 最大值与切线放缩 ──

export interface Q6Metrics {
  readonly a: number;
  readonly x0: number;
  readonly fx0: number;
  readonly fPrimeX0: number;
  readonly expPlusA: number;
  readonly lineY: number;
  readonly verticalGap: number;
  readonly maxPointX: number;
  readonly maxVal: number;
  readonly isTangentCritical: boolean;
}

export function calcQ6F(x: number, a: number): number {
  const denom = Math.exp(x) + a;
  if (denom <= 1e-6) return NaN;
  return (x + 2) / denom;
}

export function calcQ6Metrics(a: number, x0: number): Q6Metrics {
  const safeA = Math.max(0.2, a);
  const expX0 = Math.exp(x0);
  const expPlusA = expX0 + safeA;
  const lineY = x0 + 2;
  const fx0 = lineY / expPlusA;
  const fPrimeX0 = (safeA - (x0 + 1) * expX0) / (expPlusA * expPlusA);
  const verticalGap = expPlusA - lineY;

  // 二分法求 g(x) = (x + 1) e^x = a (a > 0) 在 (-1, +∞) 上的唯一实根 x*
  let lo = -1;
  let hi = 4;
  while ((hi + 1) * Math.exp(hi) < safeA && hi < 20) {
    hi += 2;
  }
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) * 0.5;
    if ((mid + 1) * Math.exp(mid) < safeA) lo = mid;
    else hi = mid;
  }
  const maxPointX = (lo + hi) * 0.5;
  const maxVal = calcQ6F(maxPointX, safeA);

  return {
    a: safeA,
    x0,
    fx0,
    fPrimeX0,
    expPlusA,
    lineY,
    verticalGap,
    maxPointX,
    maxVal,
    isTangentCritical: Math.abs(safeA - 1) < 0.02,
  };
}

// ── Q11：两两外切三圆 C1(-1,0), C2(1,0), C3(0,√3) 共割线与弦长和最值 ──

export interface Q11CircleChord {
  readonly id: "C1" | "C2" | "C3";
  readonly cx: number;
  readonly cy: number;
  readonly dist: number;
  readonly chordLen: number;
  readonly intersects: boolean;
  readonly p1: Point2D | null;
  readonly p2: Point2D | null;
}

export interface Q11Metrics {
  readonly k: number;
  readonly b: number;
  readonly circles: readonly Q11CircleChord[];
  readonly allIntersect: boolean;
  readonly sumChord: number;
  readonly maxSumRef: number;
  readonly isEqualChords: boolean;
}

export const Q11_MAX_SUM_REF = (2 * Math.sqrt(21)) / 3;

export const Q11_CENTERS: readonly {
  id: "C1" | "C2" | "C3";
  cx: number;
  cy: number;
}[] = [
  { id: "C1", cx: -1, cy: 0 },
  { id: "C2", cx: 1, cy: 0 },
  { id: "C3", cx: 0, cy: Math.sqrt(3) },
];

export function calcQ11Metrics(k: number, b: number): Q11Metrics {
  const denomSq = 1 + k * k;
  const denom = Math.sqrt(denomSq);

  const circles: Q11CircleChord[] = Q11_CENTERS.map(({ id, cx, cy }) => {
    const signedDist = (k * cx - cy + b) / denom;
    const dist = Math.abs(signedDist);
    const intersects = dist < 1 - 1e-6;
    if (!intersects) {
      return {
        id,
        cx,
        cy,
        dist,
        chordLen: 0,
        intersects: false,
        p1: null,
        p2: null,
      };
    }

    // 圆心到直线的垂足坐标
    const fx = cx - (k * (k * cx - cy + b)) / denomSq;
    const fy = cy + (k * cx - cy + b) / denomSq;
    const half = Math.sqrt(Math.max(0, 1 - dist * dist));
    const ux = 1 / denom;
    const uy = k / denom;

    return {
      id,
      cx,
      cy,
      dist,
      chordLen: 2 * half,
      intersects: true,
      p1: { x: fx - half * ux, y: fy - half * uy },
      p2: { x: fx + half * ux, y: fy + half * uy },
    };
  });

  const allIntersect = circles.every((c) => c.intersects);
  const sumChord = circles.reduce((acc, c) => acc + c.chordLen, 0);
  const maxDiff = Math.max(
    Math.abs(circles[0].chordLen - circles[1].chordLen),
    Math.abs(circles[1].chordLen - circles[2].chordLen),
    Math.abs(circles[0].chordLen - circles[2].chordLen),
  );

  return {
    k,
    b,
    circles,
    allIntersect,
    sumChord,
    maxSumRef: Q11_MAX_SUM_REF,
    isEqualChords: allIntersect && maxDiff < 0.05,
  };
}

// ── Q18：椭圆 x²/4 + y²/3 = 1，F(-1,0)，y = k(x+1) (k > 0) ──

export interface Q18Metrics {
  readonly k: number;
  readonly P: Point2D;
  readonly Q: Point2D;
  readonly R: Point2D;
  readonly F: Point2D;
  readonly B: Point2D;
  readonly kQR: number;
  readonly slopeProduct: number;
  readonly areaPFO: number;
  readonly areaPQR: number;
  readonly areaRatio: number;
  readonly tanPQR: number;
  readonly angleDeg: number;
  readonly minTanRef: number;
}

export const Q18_MIN_TAN_REF = 4 * Math.sqrt(3);

export function calcQ18Metrics(rawK: number): Q18Metrics {
  const k = Math.max(0.25, rawK);
  // (3 + 4k²)x² + 8k²x + 4k² - 12 = 0
  const A = 3 + 4 * k * k;
  const B = 8 * k * k;
  const C = 4 * k * k - 12;
  const disc = Math.max(0, B * B - 4 * A * C);
  const sqrtDisc = Math.sqrt(disc);

  const xP = (-B + sqrtDisc) / (2 * A);
  const yP = k * (xP + 1);
  const xQ = (-B - sqrtDisc) / (2 * A);
  const yQ = k * (xQ + 1);
  const R: Point2D = { x: -xP, y: -yP };

  const kQR = -3 / (4 * k);
  const slopeProduct = k * kQR;
  // 直线 QR 与 x 轴交点 B(xB, 0): 0 - yQ = kQR * (xB - xQ)
  const xB = xQ - yQ / kQR;

  const areaPFO = 0.5 * yP;
  const areaPQR = yP - yQ;
  const areaRatio = areaPQR / Math.max(1e-6, areaPFO);
  const tanPQR = 4 * k + 3 / k;
  const angleDeg = (Math.atan(tanPQR) * 180) / Math.PI;

  return {
    k,
    P: { x: xP, y: yP },
    Q: { x: xQ, y: yQ },
    R,
    F: { x: -1, y: 0 },
    B: { x: xB, y: 0 },
    kQR,
    slopeProduct,
    areaPFO,
    areaPQR,
    areaRatio,
    tanPQR,
    angleDeg,
    minTanRef: Q18_MIN_TAN_REF,
  };
}

// ── Q19：步长集合 D(x0) = { d | f(x0 + d) > f(x0) } ──

export interface IntervalSpec {
  readonly left: number | null; // null 表示 -∞
  readonly right: number | null; // null 表示 +∞
  readonly leftClosed: boolean;
  readonly rightClosed: boolean;
}

export interface Q19Metrics {
  readonly x0: number;
  readonly fnMode: 0 | 1; // 0: 第(1)问分段函数; 1: 第(2)问奇函数
  readonly fx0: number;
  readonly xIntervals: readonly IntervalSpec[];
  readonly dIntervals: readonly IntervalSpec[];
  readonly dFormulaText: string;
  readonly includesZeroClosed: boolean;
}

export function evalQ19Fn(x: number, fnMode: 0 | 1): number {
  if (x < 0) return Math.pow(2, x);
  if (fnMode === 0) return 1 - x;
  if (Math.abs(x) < 1e-9) return 0;
  return -Math.pow(2, -x);
}

function fmtBound(v: number): string {
  const rounded = Math.round(v * 100) / 100;
  if (Number.isInteger(rounded)) return `${rounded}`;
  return rounded.toFixed(2).replace(/\.?0+$/, "");
}

export function calcQ19Metrics(rawX0: number, rawMode: number): Q19Metrics {
  const fnMode: 0 | 1 = rawMode >= 0.5 ? 1 : 0;
  const x0 = rawX0;
  const fx0 = evalQ19Fn(x0, fnMode);

  if (fnMode === 0) {
    if (x0 < 0) {
      // f(x0) = 2^x0 ∈ (0, 1)
      const rightX = 1 - fx0;
      return {
        x0,
        fnMode,
        fx0,
        xIntervals: [
          { left: x0, right: rightX, leftClosed: false, rightClosed: false },
        ],
        dIntervals: [
          {
            left: 0,
            right: rightX - x0,
            leftClosed: false,
            rightClosed: false,
          },
        ],
        dFormulaText: `(0, ${fmtBound(rightX - x0)})`,
        includesZeroClosed: false,
      };
    }
    if (fx0 > 0 && fx0 < 1) {
      const leftX = Math.log2(fx0);
      return {
        x0,
        fnMode,
        fx0,
        xIntervals: [
          { left: leftX, right: x0, leftClosed: false, rightClosed: false },
        ],
        dIntervals: [
          { left: leftX - x0, right: 0, leftClosed: false, rightClosed: false },
        ],
        dFormulaText: `(${fmtBound(leftX - x0)}, 0)`,
        includesZeroClosed: false,
      };
    }
    // fx0 >= 1 (x0 = 0) 或 fx0 <= 0 (x0 >= 1)
    if (Math.abs(x0) < 1e-9) {
      return {
        x0: 0,
        fnMode,
        fx0: 1,
        xIntervals: [],
        dIntervals: [],
        dFormulaText: "\\varnothing",
        includesZeroClosed: false,
      };
    }
    return {
      x0,
      fnMode,
      fx0,
      xIntervals: [
        { left: null, right: x0, leftClosed: false, rightClosed: false },
      ],
      dIntervals: [
        { left: null, right: 0, leftClosed: false, rightClosed: false },
      ],
      dFormulaText: "(-\\infty, 0)",
      includesZeroClosed: false,
    };
  }

  // fnMode === 1: 奇函数
  if (x0 < -1e-6) {
    return {
      x0,
      fnMode,
      fx0,
      xIntervals: [
        { left: x0, right: 0, leftClosed: false, rightClosed: false },
      ],
      dIntervals: [
        { left: 0, right: -x0, leftClosed: false, rightClosed: false },
      ],
      dFormulaText: `(0, ${fmtBound(-x0)})`,
      includesZeroClosed: false,
    };
  }
  if (x0 > 1e-6) {
    return {
      x0,
      fnMode,
      fx0,
      xIntervals: [
        { left: null, right: 0, leftClosed: false, rightClosed: true },
        { left: x0, right: null, leftClosed: false, rightClosed: false },
      ],
      dIntervals: [
        { left: null, right: -x0, leftClosed: false, rightClosed: true },
        { left: 0, right: null, leftClosed: false, rightClosed: false },
      ],
      dFormulaText: `(-\\infty, ${fmtBound(-x0)}]\\cup(0, +\\infty)`,
      includesZeroClosed: true,
    };
  }
  // x0 = 0
  return {
    x0: 0,
    fnMode,
    fx0: 0,
    xIntervals: [
      { left: null, right: 0, leftClosed: false, rightClosed: false },
    ],
    dIntervals: [
      { left: null, right: 0, leftClosed: false, rightClosed: false },
    ],
    dFormulaText: "(-\\infty, 0)",
    includesZeroClosed: false,
  };
}

// ── 2026 全国二卷 Q11：抛物线 y² = 8x、过 (-1,0) 动直线 y = k(x+1) 与等边三角形 ──

export interface Qg2Q11Metrics {
  readonly k: number;
  readonly y0: number;
  readonly discriminant: number;
  readonly intersectCount: 0 | 1 | 2;
  readonly intersections: readonly Point2D[];
  readonly tangentAngleTan: number | null;
  readonly A: Point2D;
  readonly H: Point2D;
  readonly B: Point2D | null;
  readonly C: Point2D | null;
  readonly F: Point2D;
  readonly height: number;
  readonly area: number;
  readonly minHeightTheory: number | null;
  readonly minAreaTheory: number | null;
  readonly minPointA: Point2D | null;
}

export function calc2026Qg2Q11Metrics(
  rawK: number,
  rawY0: number,
): Qg2Q11Metrics {
  const k = Math.max(0.4, rawK);
  const y0 = rawY0;
  const discriminant = 64 - 32 * k * k;
  const kSq = k * k;
  const denom = Math.sqrt(kSq + 1);
  const F: Point2D = { x: 2, y: 0 };

  let intersectCount: 0 | 1 | 2 = 0;
  const intersections: Point2D[] = [];
  let tangentAngleTan: number | null = null;

  if (Math.abs(k - Math.SQRT2) <= 0.005) {
    intersectCount = 1;
    const tx = 1;
    const ty = 2 * Math.SQRT2;
    intersections.push({ x: tx, y: ty });
    const kBF = (0 - ty) / (2 - tx);
    tangentAngleTan = Math.abs((k - kBF) / (1 + k * kBF));
  } else if (discriminant > 0) {
    intersectCount = 2;
    const sqrtD = Math.sqrt(discriminant);
    const x1 = (8 - 2 * kSq - sqrtD) / (2 * kSq);
    const x2 = (8 - 2 * kSq + sqrtD) / (2 * kSq);
    intersections.push({ x: x1, y: k * (x1 + 1) }, { x: x2, y: k * (x2 + 1) });
  }

  const xA = (y0 * y0) / 8;
  const A: Point2D = { x: xA, y: y0 };
  // 直线 l: k*x - y + k = 0
  const signedVal = k * xA - y0 + k;
  const height = Math.abs(signedVal) / denom;
  const xH = xA - (k * signedVal) / (kSq + 1);
  const yH = y0 + signedVal / (kSq + 1);
  const H: Point2D = { x: xH, y: yH };

  let B: Point2D | null = null;
  let C: Point2D | null = null;
  if (height > 1e-4) {
    const halfSide = height / Math.sqrt(3);
    const ux = 1 / denom;
    const uy = k / denom;
    B = { x: xH - halfSide * ux, y: yH - halfSide * uy };
    C = { x: xH + halfSide * ux, y: yH + halfSide * uy };
  }

  const area = (Math.sqrt(3) / 3) * height * height;

  let minHeightTheory: number | null = null;
  let minAreaTheory: number | null = null;
  let minPointA: Point2D | null = null;
  if (k > Math.SQRT2) {
    const yStar = 4 / k;
    const xStar = 2 / kSq;
    minPointA = { x: xStar, y: yStar };
    minHeightTheory = (kSq - 2) / (k * denom);
    minAreaTheory = (Math.sqrt(3) / 3) * minHeightTheory * minHeightTheory;
  }

  return {
    k,
    y0,
    discriminant,
    intersectCount,
    intersections,
    tangentAngleTan,
    A,
    H,
    B,
    C,
    F,
    height,
    area,
    minHeightTheory,
    minAreaTheory,
    minPointA,
  };
}

// ── 2026 全国二卷 Q18：椭圆 x²/2 + y² = 1 与交轨点 P = AO ∩ GB ──

export type Qg2Q18LocusKind = "ellipse" | "parabola" | "hyperbola";

export interface Qg2Q18Metrics {
  readonly t: number;
  readonly theta: number;
  readonly A: Point2D;
  readonly B: Point2D;
  readonly G: Point2D;
  readonly P: Point2D | null;
  readonly pValid: boolean;
  readonly locusKind: Qg2Q18LocusKind;
  readonly centerX: number | null;
  readonly semiA: number | null;
  readonly semiB: number | null;
  readonly eqCoeffX2: number;
  readonly eqCoeffX: number;
  readonly eqCoeffY2: number;
  readonly eqConst: number;
}

export function calc2026Qg2Q18Metrics(
  rawT: number,
  rawTheta: number,
): Qg2Q18Metrics {
  const t = Math.max(0.5, rawT);
  const theta = Math.min(2.95, Math.max(0.2, rawTheta));
  const x0 = Math.SQRT2 * Math.cos(theta);
  const y0 = Math.sin(theta);

  const A: Point2D = { x: x0, y: y0 };
  const B: Point2D = { x: 0, y: y0 };
  const G: Point2D = { x: t, y: 0 };

  // 直线 AO: y = (y0/x0)x; 直线 GB: x/t + y/y0 = 1 => P = (t*x0/(t+x0), t*y0/(t+x0))
  const denom = t + x0;
  const pValid = Math.abs(denom) > 0.04;
  const P: Point2D | null = pValid
    ? { x: (t * x0) / denom, y: (t * y0) / denom }
    : null;

  const tSq = t * t;
  const diff = tSq - 2;
  let locusKind: Qg2Q18LocusKind = "ellipse";
  let centerX: number | null = null;
  let semiA: number | null = null;
  let semiB: number | null = null;

  if (Math.abs(diff) < 0.005) {
    locusKind = "parabola";
  } else if (diff > 0) {
    locusKind = "ellipse";
    centerX = (-2 * t) / diff;
    semiA = (Math.SQRT2 * tSq) / diff;
    semiB = t / Math.sqrt(diff);
  } else {
    locusKind = "hyperbola";
    const absDiff = -diff;
    centerX = (2 * t) / absDiff;
    semiA = (Math.SQRT2 * tSq) / absDiff;
    semiB = t / Math.sqrt(absDiff);
  }

  return {
    t,
    theta,
    A,
    B,
    G,
    P,
    pValid,
    locusKind,
    centerX,
    semiA,
    semiB,
    eqCoeffX2: diff,
    eqCoeffX: 4 * t,
    eqCoeffY2: 2 * tSq,
    eqConst: -2 * tSq,
  };
}

export function sample2026Qg2Q18Parabola(
  t: number,
  yMax = 2.6,
  steps = 80,
): readonly Point2D[] {
  const safeT = Math.max(0.5, t);
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const y = -yMax + (2 * yMax * i) / steps;
    const x = (safeT * (1 - y * y)) / 2;
    pts.push({ x, y });
  }
  return pts;
}

export function sample2026Qg2Q18HyperbolaBranch(
  centerX: number,
  semiA: number,
  semiB: number,
  sign: 1 | -1,
  uMax = 1.6,
  steps = 60,
): readonly Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const u = -uMax + (2 * uMax * i) / steps;
    pts.push({
      x: centerX + sign * semiA * Math.cosh(u),
      y: semiB * Math.sinh(u),
    });
  }
  return pts;
}

// ── 2025 全国一卷 Q8：指对连等 2+log2 x = 3+log3 y = 5+log5 z = m ──

export const QG1_2025_Q08_M_XY =
  (3 * Math.log(3) - 2 * Math.log(2)) / (Math.log(3) - Math.log(2));
export const QG1_2025_Q08_M_XZ =
  (5 * Math.log(5) - 2 * Math.log(2)) / (Math.log(5) - Math.log(2));
export const QG1_2025_Q08_M_YZ =
  (5 * Math.log(5) - 3 * Math.log(3)) / (Math.log(5) - Math.log(3));

export interface Qg125Q08Metrics {
  readonly m: number;
  readonly lnX: number;
  readonly lnY: number;
  readonly lnZ: number;
  readonly orderText: string;
  readonly orderOption: "A" | "C" | "D" | "BEYOND";
  readonly yOverX: number;
  readonly zOverY: number;
}

export function calc2025Qg1Q08Metrics(rawM: number): Qg125Q08Metrics {
  const m = rawM;
  const lnX = (m - 2) * Math.LN2;
  const lnY = (m - 3) * Math.log(3);
  const lnZ = (m - 5) * Math.log(5);

  let orderText = "z > y > x (超越态)";
  let orderOption: "A" | "C" | "D" | "BEYOND" = "BEYOND";
  if (lnX >= lnY && lnY >= lnZ) {
    orderText = "x > y > z (选项 A)";
    orderOption = "A";
  } else if (lnY >= lnX && lnX >= lnZ) {
    orderText = "y > x > z (选项 C)";
    orderOption = "C";
  } else if (lnY >= lnZ && lnZ >= lnX) {
    orderText = "y > z > x (选项 D)";
    orderOption = "D";
  }

  const clampExp = (d: number) => Math.exp(Math.max(-20, Math.min(20, d)));
  return {
    m,
    lnX,
    lnY,
    lnZ,
    orderText,
    orderOption,
    yOverX: clampExp(lnY - lnX),
    zOverY: clampExp(lnZ - lnY),
  };
}

// ── 2025 全国一卷 Q10：抛物线 y² = 6x 焦点弦 AB、准线垂足 D 与 EF ⊥ AB ──

export interface Qg125Q10Metrics {
  readonly m: number;
  readonly F: Point2D;
  readonly A: Point2D;
  readonly B: Point2D;
  readonly D: Point2D;
  readonly E: Point2D;
  readonly lenAD: number;
  readonly lenAF: number;
  readonly lenAB: number;
  readonly lenEF: number;
  readonly lenAE: number;
  readonly lenBE: number;
  readonly prodAEBE: number;
  readonly dotEAEB: number;
}

export function calc2025Qg1Q10Metrics(rawM: number): Qg125Q10Metrics {
  const m = rawM;
  const F: Point2D = { x: 1.5, y: 0 };
  const s = Math.sqrt(m * m + 1);
  const yA = 3 * (m + s);
  const yB = 3 * (m - s);
  const xA = (yA * yA) / 6;
  const xB = (yB * yB) / 6;

  const A: Point2D = { x: xA, y: yA };
  const B: Point2D = { x: xB, y: yB };
  const D: Point2D = { x: -1.5, y: yA };
  const E: Point2D = { x: -1.5, y: 3 * m };

  const dist = (p: Point2D, q: Point2D) => Math.hypot(p.x - q.x, p.y - q.y);
  const lenAD = dist(A, D);
  const lenAF = dist(A, F);
  const lenAB = 6 * (1 + m * m);
  const lenEF = 3 * s;
  const lenAE = dist(A, E);
  const lenBE = dist(B, E);
  const prodAEBE = lenAE * lenBE;
  const dotEAEB = (A.x - E.x) * (B.x - E.x) + (A.y - E.y) * (B.y - E.y);

  return {
    m,
    F,
    A,
    B,
    D,
    E,
    lenAD,
    lenAF,
    lenAB,
    lenEF,
    lenAE,
    lenBE,
    prodAEBE,
    dotEAEB,
  };
}

// ── 2025 全国二卷 Q11：双曲线渐近线交焦点圆与平行四边形 NA₁MA₂ ──

export const QG2_2025_Q11_SLOPE_REF = 2 * Math.sqrt(3);

export interface Qg225Q11Metrics {
  readonly a: number;
  readonly b: number;
  readonly c: number;
  readonly slopeRatio: number;
  readonly e: number;
  readonly A1: Point2D;
  readonly A2: Point2D;
  readonly F1: Point2D;
  readonly F2: Point2D;
  readonly M: Point2D;
  readonly N: Point2D;
  readonly angleA1MA2Rad: number;
  readonly angleA1MA2Deg: number;
  readonly angleNA1MDeg: number;
  readonly lenMA1: number;
  readonly lenMA2: number;
  readonly ratioMA1ToMA2: number;
  readonly area: number;
  readonly isExamAngle: boolean;
  readonly isExamArea: boolean;
}

export function calc2025Qg2Q11Metrics(
  rawA: number,
  rawSlopeRatio: number,
): Qg225Q11Metrics {
  const a = Math.max(0.5, rawA);
  const slopeRatio = Math.max(0.4, rawSlopeRatio);
  const b = a * slopeRatio;
  const c = Math.hypot(a, b);
  const e = c / a;

  const A1: Point2D = { x: -a, y: 0 };
  const A2: Point2D = { x: a, y: 0 };
  const F1: Point2D = { x: -c, y: 0 };
  const F2: Point2D = { x: c, y: 0 };
  const M: Point2D = { x: a, y: b };
  const N: Point2D = { x: -a, y: -b };

  const angleA1MA2Rad = Math.atan((2 * a) / b);
  const angleA1MA2Deg = (angleA1MA2Rad * 180) / Math.PI;
  const angleNA1MDeg = 180 - angleA1MA2Deg;
  const lenMA1 = Math.hypot(2 * a, b);
  const lenMA2 = b;
  const ratioMA1ToMA2 = lenMA1 / lenMA2;
  const area = 2 * a * b;

  const isExamAngle = Math.abs(angleA1MA2Deg - 30) < 0.5;
  const isExamArea = isExamAngle && Math.abs(a - Math.SQRT2) < 0.02;

  return {
    a,
    b,
    c,
    slopeRatio,
    e,
    A1,
    A2,
    F1,
    F2,
    M,
    N,
    angleA1MA2Rad,
    angleA1MA2Deg,
    angleNA1MDeg,
    lenMA1,
    lenMA2,
    ratioMA1ToMA2,
    area,
    isExamAngle,
    isExamArea,
  };
}

// ── 2025 全国二卷 Q16：椭圆 x²/4 + y²/2 = 1 过定点 (0,-2) 动直线与最大面积临界 ──

export const QG2_2025_Q16_K_TANGENT = Math.SQRT1_2;
export const QG2_2025_Q16_K_PEAK = Math.sqrt(1.5);
export const QG2_2025_Q16_AREA_MAX = Math.SQRT2;
export const QG2_2025_Q16_CHORD_REF = Math.sqrt(5);

export type Qg225Q16State = "disjoint" | "tangent" | "secant";

export interface Qg225Q16Metrics {
  readonly k: number;
  readonly P: Point2D;
  readonly state: Qg225Q16State;
  readonly intersectCount: 0 | 1 | 2;
  readonly discriminant: number;
  readonly A: Point2D | null;
  readonly B: Point2D | null;
  readonly H: Point2D;
  readonly distOrigin: number;
  readonly dx: number;
  readonly area: number;
  readonly chordLen: number;
  readonly isPeakArea: boolean;
}

export function calc2025Qg2Q16Metrics(rawK: number): Qg225Q16Metrics {
  const k = rawK;
  const P: Point2D = { x: 0, y: -2 };
  const denom = 1 + 2 * k * k;
  const discriminant = 16 * (2 * k * k - 1);
  const distOrigin = 2 / Math.sqrt(1 + k * k);
  const H: Point2D = {
    x: (2 * k) / (1 + k * k),
    y: -2 / (1 + k * k),
  };

  if (Math.abs(k - QG2_2025_Q16_K_TANGENT) < 0.005) {
    const xT = (4 * k) / denom;
    const yT = k * xT - 2;
    return {
      k,
      P,
      state: "tangent",
      intersectCount: 1,
      discriminant: 0,
      A: { x: xT, y: yT },
      B: null,
      H,
      distOrigin,
      dx: 0,
      area: 0,
      chordLen: 0,
      isPeakArea: false,
    };
  }

  if (k < QG2_2025_Q16_K_TANGENT - 0.005) {
    return {
      k,
      P,
      state: "disjoint",
      intersectCount: 0,
      discriminant,
      A: null,
      B: null,
      H,
      distOrigin,
      dx: 0,
      area: 0,
      chordLen: 0,
      isPeakArea: false,
    };
  }

  const root = Math.sqrt(Math.max(0, 2 * k * k - 1));
  const x1 = (4 * k - 2 * root) / denom;
  const x2 = (4 * k + 2 * root) / denom;
  const A: Point2D = { x: x1, y: k * x1 - 2 };
  const B: Point2D = { x: x2, y: k * x2 - 2 };
  const dx = (4 * root) / denom;
  const area = dx;
  const chordLen = Math.sqrt(1 + k * k) * dx;
  const isPeakArea = Math.abs(k - QG2_2025_Q16_K_PEAK) < 0.008;

  return {
    k,
    P,
    state: "secant",
    intersectCount: 2,
    discriminant,
    A,
    B,
    H,
    distOrigin,
    dx,
    area,
    chordLen,
    isPeakArea,
  };
}

// ── 2024 新课标 I 卷 Q7：y = sin(x) 与 y = 2sin(3x - π/6) 在 [0, 2π] 的 6 个交点 ──

export interface Xkb124Q07Metrics {
  readonly x0: number;
  readonly y1: number;
  readonly y2: number;
  readonly diff: number;
  readonly roots: readonly Point2D[];
  readonly crossedCount: number;
  readonly totalCount: number;
  readonly nearRoot: boolean;
}

function evalXkb124Q07Diff(x: number): number {
  return 2 * Math.sin(3 * x - Math.PI / 6) - Math.sin(x);
}

const XKB1_2024_Q07_BRACKETS: readonly [number, number][] = [
  [0, (2 * Math.PI) / 9],
  [(2 * Math.PI) / 9, (5 * Math.PI) / 9],
  [(5 * Math.PI) / 9, (8 * Math.PI) / 9],
  [(8 * Math.PI) / 9, (11 * Math.PI) / 9],
  [(11 * Math.PI) / 9, (14 * Math.PI) / 9],
  [(14 * Math.PI) / 9, (17 * Math.PI) / 9],
];

export const XKB1_2024_Q07_ROOTS: readonly Point2D[] =
  XKB1_2024_Q07_BRACKETS.map(([a, b]) => {
    let lo = a;
    let hi = b;
    const fLo = evalXkb124Q07Diff(lo);
    for (let i = 0; i < 50; i += 1) {
      const mid = (lo + hi) * 0.5;
      const fMid = evalXkb124Q07Diff(mid);
      if (fLo * fMid <= 0) hi = mid;
      else lo = mid;
    }
    const rx = (lo + hi) * 0.5;
    return { x: rx, y: Math.sin(rx) };
  });

export function calc2024Xkb1Q07Metrics(rawX0: number): Xkb124Q07Metrics {
  const x0 = Math.min(2 * Math.PI, Math.max(0, rawX0));
  const y1 = Math.sin(x0);
  const y2 = 2 * Math.sin(3 * x0 - Math.PI / 6);
  const diff = y2 - y1;
  const crossedCount = XKB1_2024_Q07_ROOTS.filter(
    (r) => r.x <= x0 + 1e-3,
  ).length;
  const nearRoot = XKB1_2024_Q07_ROOTS.some((r) => Math.abs(r.x - x0) < 0.04);

  return {
    x0,
    y1,
    y2,
    diff,
    roots: XKB1_2024_Q07_ROOTS,
    crossedCount,
    totalCount: XKB1_2024_Q07_ROOTS.length,
    nearRoot,
  };
}

// ── 2024 新课标 I 卷 Q11：丝带曲线 (x+2)√((x-2)²+y²) = 4 ──

function solveXkb124Q11PeakX(): number {
  let lo = 1.0;
  let hi = 2.0;
  for (let i = 0; i < 50; i += 1) {
    const mid = (lo + hi) * 0.5;
    const val = mid * mid * mid + 4 * mid * mid - 16;
    if (val < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

export function evalXkb124Q11UpperY(x: number): number {
  if (x <= -2 || x * x > 8 + 1e-9) return NaN;
  return (Math.abs(x) * Math.sqrt(Math.max(0, 8 - x * x))) / (x + 2);
}

export const XKB1_2024_Q11_PEAK_X = solveXkb124Q11PeakX();
export const XKB1_2024_Q11_PEAK_Y = evalXkb124Q11UpperY(XKB1_2024_Q11_PEAK_X);

export interface Xkb124Q11Metrics {
  readonly x0: number;
  readonly y0: number;
  readonly P: Point2D;
  readonly D: Point2D;
  readonly F: Point2D;
  readonly distPF: number;
  readonly distPD: number;
  readonly product: number;
  readonly envelopeY: number;
  readonly exceedsOne: boolean;
  readonly isAt2One: boolean;
  readonly isAtRightVertex: boolean;
}

export function calc2024Xkb1Q11Metrics(rawX0: number): Xkb124Q11Metrics {
  const x0 = Math.min(2 * Math.SQRT2, Math.max(-1.2, rawX0));
  const y0 = evalXkb124Q11UpperY(x0);
  const P: Point2D = { x: x0, y: y0 };
  const D: Point2D = { x: -2, y: y0 };
  const F: Point2D = { x: 2, y: 0 };
  const distPF = Math.hypot(x0 - 2, y0);
  const distPD = x0 + 2;
  const product = distPF * distPD;
  const envelopeY = 4 / (x0 + 2);

  return {
    x0,
    y0,
    P,
    D,
    F,
    distPF,
    distPD,
    product,
    envelopeY,
    exceedsOne: x0 > 0 && y0 > 1 + 1e-4,
    isAt2One: Math.abs(x0 - 2) < 0.015,
    isAtRightVertex: Math.abs(x0 - 2 * Math.SQRT2) < 0.015,
  };
}
