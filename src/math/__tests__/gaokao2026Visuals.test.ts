import { describe, expect, it } from "vitest";
import {
  Q11_MAX_SUM_REF,
  Q18_MIN_TAN_REF,
  QG1_2025_Q08_M_XY,
  QG1_2025_Q08_M_XZ,
  QG1_2025_Q08_M_YZ,
  QG2_2025_Q11_SLOPE_REF,
  QG2_2025_Q16_AREA_MAX,
  QG2_2025_Q16_CHORD_REF,
  QG2_2025_Q16_K_PEAK,
  QG2_2025_Q16_K_TANGENT,
  XKB1_2024_Q11_PEAK_X,
  XKB1_2024_Q11_PEAK_Y,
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
} from "@/math/gaokao2026Visuals";

describe("gaokao2026Visuals 纯数学计算核验", () => {
  it("Q6：a=1 时在 x=0 处恰好相切且全局最大值为 1", () => {
    const m = calcQ6Metrics(1, 0);
    expect(m.isTangentCritical).toBe(true);
    expect(m.verticalGap).toBeCloseTo(0, 6);
    expect(m.maxPointX).toBeCloseTo(0, 5);
    expect(m.maxVal).toBeCloseTo(1, 6);

    const lifted = calcQ6Metrics(1.6, 0);
    expect(lifted.maxVal).toBeLessThan(1);

    const lowered = calcQ6Metrics(0.5, 0);
    expect(lowered.maxVal).toBeGreaterThan(1);
  });

  it("Q11：内公切线反例不全相交；中位线三弦等长；b=0 最大弦长和逼近 2√21/3", () => {
    const counterA = calcQ11Metrics(-1 / Math.sqrt(3), 1 / Math.sqrt(3));
    expect(counterA.allIntersect).toBe(false);

    const mid = calcQ11Metrics(0, Math.sqrt(3) / 2);
    expect(mid.allIntersect).toBe(true);
    expect(mid.isEqualChords).toBe(true);
    expect(mid.circles[0].chordLen).toBeCloseTo(1, 5);
    expect(mid.circles[1].chordLen).toBeCloseTo(1, 5);
    expect(mid.circles[2].chordLen).toBeCloseTo(1, 5);

    const kMax = Math.sqrt(17) / 2;
    const maxState = calcQ11Metrics(kMax, 0);
    expect(maxState.allIntersect).toBe(true);
    expect(maxState.sumChord).toBeCloseTo(Q11_MAX_SUM_REF, 5);
  });

  it("Q18：斜率积恒为 -3/4；k=√5/2 时面积比为 3；k=√3/2 时 tan∠PQR 取最小值 4√3", () => {
    const areaState = calcQ18Metrics(Math.sqrt(5) / 2);
    expect(areaState.slopeProduct).toBeCloseTo(-0.75, 6);
    expect(areaState.areaRatio).toBeCloseTo(3, 5);

    const minState = calcQ18Metrics(Math.sqrt(3) / 2);
    expect(minState.slopeProduct).toBeCloseTo(-0.75, 6);
    expect(minState.tanPQR).toBeCloseTo(Q18_MIN_TAN_REF, 5);
  });

  it("Q19：第 (1) 问 D(-1)=(0,1.5)；第 (2) 问奇函数 x0>0 包含闭端点 0", () => {
    const part1 = calcQ19Metrics(-1, 0);
    expect(part1.fx0).toBeCloseTo(0.5, 6);
    expect(part1.dFormulaText).toBe("(0, 1.5)");
    expect(part1.includesZeroClosed).toBe(false);

    const oddPos = calcQ19Metrics(1, 1);
    expect(oddPos.fx0).toBeCloseTo(-0.5, 6);
    expect(oddPos.includesZeroClosed).toBe(true);
    expect(oddPos.dFormulaText).toContain("]");
  });

  it("2026 二卷 Q11：k=√2 相切且夹角正切 √2≠√3；k=2,y0=2 时最小面积 √3/15；容差收紧后 1.40/1.42 严格区分", () => {
    const tanState = calc2026Qg2Q11Metrics(Math.SQRT2, 2 * Math.SQRT2);
    expect(tanState.intersectCount).toBe(1);
    expect(tanState.tangentAngleTan).toBeCloseTo(Math.SQRT2, 5);

    expect(calc2026Qg2Q11Metrics(1.4, 2).intersectCount).toBe(2);
    expect(calc2026Qg2Q11Metrics(1.42, 2).intersectCount).toBe(0);
    expect(calc2026Qg2Q11Metrics(1.414, 2.83).intersectCount).toBe(1);

    const minState = calc2026Qg2Q11Metrics(2, 2);
    expect(minState.intersectCount).toBe(0);
    expect(minState.height).toBeCloseTo(1 / Math.sqrt(5), 6);
    expect(minState.area).toBeCloseTo(Math.sqrt(3) / 15, 6);
    expect(minState.minAreaTheory).toBeCloseTo(Math.sqrt(3) / 15, 6);
  });

  it("2026 二卷 Q18：t=2 为椭圆(-2,0)，t=√2 为抛物线，t=1 为双曲线(2,0)，容差收紧后 1.40/1.42 严格区分", () => {
    const ell = calc2026Qg2Q18Metrics(2, 1.0);
    expect(ell.locusKind).toBe("ellipse");
    expect(ell.centerX).toBeCloseTo(-2, 6);

    const par = calc2026Qg2Q18Metrics(Math.SQRT2, 1.0);
    expect(par.locusKind).toBe("parabola");
    expect(par.centerX).toBeNull();

    expect(calc2026Qg2Q18Metrics(1.42, 1.0).locusKind).toBe("ellipse");
    expect(calc2026Qg2Q18Metrics(1.4, 1.0).locusKind).toBe("hyperbola");
    expect(calc2026Qg2Q18Metrics(1.414, 1.0).locusKind).toBe("parabola");

    const hyp = calc2026Qg2Q18Metrics(1.0, 1.0);
    expect(hyp.locusKind).toBe("hyperbola");
    expect(hyp.centerX).toBeCloseTo(2, 6);

    // 接近 t + x0 = 0 渐近态时不产生 NaN
    const nearAsym = calc2026Qg2Q18Metrics(1.0, Math.PI * 0.75);
    expect(Number.isNaN(nearAsym.eqCoeffX2)).toBe(false);
    expect(nearAsym.pValid).toBe(false);
  });

  it("2025 一卷 Q8：交点顺序 m_xy < m_xz < m_yz 且特值 0/5/8/10 对应 A/C/D/超越态", () => {
    expect(QG1_2025_Q08_M_XY).toBeLessThan(QG1_2025_Q08_M_XZ);
    expect(QG1_2025_Q08_M_XZ).toBeLessThan(QG1_2025_Q08_M_YZ);

    expect(calc2025Qg1Q08Metrics(0).orderOption).toBe("A");
    expect(calc2025Qg1Q08Metrics(5).orderOption).toBe("C");
    expect(calc2025Qg1Q08Metrics(8).orderOption).toBe("D");
    expect(calc2025Qg1Q08Metrics(10).orderOption).toBe("BEYOND");
  });

  it("2025 一卷 Q10：|AD|=|AF|、∠AEB 恒直角，m=0 时 |AB|=6 且 |AE|·|BE|=18", () => {
    const latus = calc2025Qg1Q10Metrics(0);
    expect(latus.lenAD).toBeCloseTo(latus.lenAF, 6);
    expect(latus.lenAB).toBeCloseTo(6, 6);
    expect(latus.prodAEBE).toBeCloseTo(18, 6);
    expect(latus.lenAE).toBeCloseTo(3 * Math.SQRT2, 5);
    expect(latus.dotEAEB).toBeCloseTo(0, 6);

    const tilted = calc2025Qg1Q10Metrics(0.6);
    expect(tilted.lenAD).toBeCloseTo(tilted.lenAF, 6);
    expect(tilted.dotEAEB).toBeCloseTo(0, 6);
    expect(tilted.lenAB).toBeGreaterThan(6);
    expect(tilted.prodAEBE).toBeGreaterThan(18);
  });

  it("2025 二卷 Q11：a=√2, b/a=2√3 时 ∠A₁MA₂=30°、e=√13、|MA₁|/|MA₂|=2/√3≠2、S=8√3", () => {
    const m = calc2025Qg2Q11Metrics(Math.SQRT2, QG2_2025_Q11_SLOPE_REF);
    expect(m.angleA1MA2Deg).toBeCloseTo(30, 5);
    expect(m.angleNA1MDeg).toBeCloseTo(150, 5);
    expect(m.e).toBeCloseTo(Math.sqrt(13), 6);
    expect(m.ratioMA1ToMA2).toBeCloseTo(2 / Math.sqrt(3), 5);
    expect(m.area).toBeCloseTo(8 * Math.sqrt(3), 5);
    expect(m.isExamAngle).toBe(true);
    expect(m.isExamArea).toBe(true);
  });

  it("2025 二卷 Q16：k=√6/2 取最大面积 √2 且 |AB|=√5；容差收紧后 0.70/0.707/0.715 严格区分", () => {
    const peak = calc2025Qg2Q16Metrics(QG2_2025_Q16_K_PEAK);
    expect(peak.state).toBe("secant");
    expect(peak.intersectCount).toBe(2);
    expect(peak.area).toBeCloseTo(QG2_2025_Q16_AREA_MAX, 6);
    expect(peak.chordLen).toBeCloseTo(QG2_2025_Q16_CHORD_REF, 6);
    expect(peak.isPeakArea).toBe(true);

    const tan = calc2025Qg2Q16Metrics(QG2_2025_Q16_K_TANGENT);
    expect(tan.state).toBe("tangent");
    expect(tan.intersectCount).toBe(1);

    expect(calc2025Qg2Q16Metrics(0.7).state).toBe("disjoint");
    expect(calc2025Qg2Q16Metrics(0.715).state).toBe("secant");
  });

  it("2024 一卷 Q7：精确 6 个交点且均满足方程，全区间扫描计数为 6", () => {
    const full = calc2024Xkb1Q07Metrics(2 * Math.PI);
    expect(full.roots).toHaveLength(6);
    expect(full.crossedCount).toBe(6);
    for (const r of full.roots) {
      expect(
        Math.abs(2 * Math.sin(3 * r.x - Math.PI / 6) - Math.sin(r.x)),
      ).toBeLessThan(1e-6);
    }

    const start = calc2024Xkb1Q07Metrics(0);
    expect(start.crossedCount).toBe(0);
  });

  it("2024 一卷 Q11：距离积恒为 4，x=1.5 冲破 y=1，(2,1) 与 (2√2,0) 精确落曲线上", () => {
    const counter = calc2024Xkb1Q11Metrics(1.5);
    expect(counter.product).toBeCloseTo(4, 6);
    expect(counter.y0).toBeCloseTo(Math.sqrt(207) / 14, 6);
    expect(counter.exceedsOne).toBe(true);
    expect(counter.y0).toBeLessThanOrEqual(counter.envelopeY + 1e-9);

    expect(XKB1_2024_Q11_PEAK_X).toBeGreaterThan(1.5);
    expect(XKB1_2024_Q11_PEAK_X).toBeLessThan(2);
    expect(XKB1_2024_Q11_PEAK_Y).toBeGreaterThan(counter.y0);

    const at2 = calc2024Xkb1Q11Metrics(2.0);
    expect(at2.product).toBeCloseTo(4, 6);
    expect(at2.y0).toBeCloseTo(1, 6);
    expect(at2.isAt2One).toBe(true);

    const right = calc2024Xkb1Q11Metrics(2 * Math.SQRT2);
    expect(right.product).toBeCloseTo(4, 6);
    expect(right.y0).toBeCloseTo(0, 6);
    expect(right.isAtRightVertex).toBe(true);
  });
});
