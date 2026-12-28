import { describe, expect, it } from "vitest";
import {
  Q11_MAX_SUM_REF,
  Q18_MIN_TAN_REF,
  calcQ6Metrics,
  calcQ11Metrics,
  calcQ18Metrics,
  calcQ19Metrics,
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
});
