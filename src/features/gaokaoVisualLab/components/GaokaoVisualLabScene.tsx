/**
 * @file src/features/gaokaoVisualLab/components/GaokaoVisualLabScene.tsx
 * @description 高考真题专属数形结合 2D 动态 SVG 场景（覆盖 2026 一/二卷、2025 一/二卷、2024 一卷共 12 题）。
 */

import React, { useMemo } from "react";
import {
  CoordinateGrid,
  FunctionGraph,
  MathPoint,
  SceneLabelGroup,
} from "@/components/Math";
import type { GaokaoVisualLabId } from "@/data/gaokaoFinale/visualLabs";
import type { Gaokao2026VisualParams } from "@/data/registries/gaokao2026Visuals";
import type { SceneScale } from "@/hooks";
import {
  calcQ6F,
  calcQ6Metrics,
  calcQ11Metrics,
  calcQ18Metrics,
  calcQ19Metrics,
  evalQ19Fn,
  calc2026Qg2Q11Metrics,
  calc2026Qg2Q18Metrics,
  sample2026Qg2Q18Parabola,
  sample2026Qg2Q18HyperbolaBranch,
  calc2025Qg1Q08Metrics,
  calc2025Qg1Q10Metrics,
  calc2025Qg2Q11Metrics,
  calc2025Qg2Q16Metrics,
  calc2024Xkb1Q07Metrics,
  calc2024Xkb1Q11Metrics,
  evalXkb124Q11UpperY,
  QG1_2025_Q08_M_XY,
  QG1_2025_Q08_M_XZ,
  QG1_2025_Q08_M_YZ,
} from "@/math/gaokao2026Visuals";
import { MATH_COLORS, withAlpha } from "@/theme";
import { mathToDesign } from "@/utils/coordinate";
import type { LabelItem } from "@/utils/labelOverlap";

interface GaokaoVisualLabSceneProps {
  readonly activeLab: GaokaoVisualLabId;
  readonly params: Gaokao2026VisualParams;
  readonly scale: SceneScale;
  readonly fontScale: (base: number) => number;
}

export const GaokaoVisualLabScene: React.FC<GaokaoVisualLabSceneProps> = ({
  activeLab,
  params,
  scale,
  fontScale,
}) => {
  const q6Content = useMemo(() => {
    if (activeLab !== "2026-qg1-math-06") return null;
    const m = calcQ6Metrics(params.paramA, params.paramX0);
    const ptCurve = mathToDesign(m.x0, m.expPlusA, scale);
    const ptLine = mathToDesign(m.x0, m.lineY, scale);
    const ptMax = mathToDesign(m.maxPointX, m.maxVal, scale);
    const ptTan = mathToDesign(0, 2, scale);

    const labels: LabelItem[] = [
      {
        key: "q6-curve",
        text: "y=eˣ+a",
        x: mathToDesign(1.2, Math.exp(1.2) + m.a, scale).x,
        y: mathToDesign(1.2, Math.exp(1.2) + m.a, scale).y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "q6-line",
        text: "y=x+2",
        x: mathToDesign(2.0, 4.0, scale).x,
        y: mathToDesign(2.0, 4.0, scale).y,
        color: MATH_COLORS.tangentLine,
      },
      {
        key: "q6-fmax",
        text: "fmax",
        x: ptMax.x,
        y: ptMax.y,
        color: MATH_COLORS.function,
      },
    ];
    if (m.isTangentCritical) {
      labels.push({
        key: "q6-tan",
        text: "(0,2)",
        x: ptTan.x,
        y: ptTan.y,
        color: MATH_COLORS.focusPoint,
      });
    }

    const lineStart = mathToDesign(-2.5, -0.5, scale);
    const lineEnd = mathToDesign(2.5, 4.5, scale);
    const oneLeft = mathToDesign(-2.5, 1, scale);
    const oneRight = mathToDesign(2.5, 1, scale);

    return (
      <g>
        <line
          x1={oneLeft.x}
          y1={oneLeft.y}
          x2={oneRight.x}
          y2={oneRight.y}
          stroke={withAlpha(MATH_COLORS.function, 0.5)}
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
        <line
          x1={lineStart.x}
          y1={lineStart.y}
          x2={lineEnd.x}
          y2={lineEnd.y}
          stroke={MATH_COLORS.tangentLine}
          strokeWidth={2}
        />
        <FunctionGraph
          fn={(x) => Math.exp(x) + m.a}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          strokeWidth={2.5}
        />
        <FunctionGraph
          fn={(x) => calcQ6F(x, m.a)}
          scale={scale}
          color={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        <line
          x1={ptLine.x}
          y1={ptLine.y}
          x2={ptCurve.x}
          y2={ptCurve.y}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={2.5}
        />
        <MathPoint
          cx={m.x0}
          cy={m.expPlusA}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.x0}
          cy={m.lineY}
          scale={scale}
          color={MATH_COLORS.tangentLine}
          variant="solid"
        />
        <MathPoint
          cx={m.maxPointX}
          cy={m.maxVal}
          scale={scale}
          color={MATH_COLORS.function}
          variant="focus"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramA, params.paramX0, scale, fontScale]);

  const q11Content = useMemo(() => {
    if (activeLab !== "2026-qg1-math-11") return null;
    const m = calcQ11Metrics(params.paramK, params.paramB);
    const rx = Math.abs(
      mathToDesign(1, 0, scale).x - mathToDesign(0, 0, scale).x,
    );
    const ry = Math.abs(
      mathToDesign(0, 1, scale).y - mathToDesign(0, 0, scale).y,
    );

    const pLeft = mathToDesign(-3.0, m.k * -3.0 + m.b, scale);
    const pRight = mathToDesign(3.0, m.k * 3.0 + m.b, scale);
    const c1 = mathToDesign(m.circles[0].cx, m.circles[0].cy, scale);
    const c2 = mathToDesign(m.circles[1].cx, m.circles[1].cy, scale);
    const c3 = mathToDesign(m.circles[2].cx, m.circles[2].cy, scale);

    const circleColors = [
      MATH_COLORS.paramPrimary,
      MATH_COLORS.paramSecondary,
      MATH_COLORS.paramTertiary,
    ];

    const labels: LabelItem[] = [
      { key: "q11-c1", text: "C₁", x: c1.x, y: c1.y, color: circleColors[0] },
      { key: "q11-c2", text: "C₂", x: c2.x, y: c2.y, color: circleColors[1] },
      { key: "q11-c3", text: "C₃", x: c3.x, y: c3.y, color: circleColors[2] },
    ];

    return (
      <g>
        {/* 等边圆心三角形辅助虚线 */}
        <polygon
          points={`${c1.x},${c1.y} ${c2.x},${c2.y} ${c3.x},${c3.y}`}
          fill={withAlpha(MATH_COLORS.line, 0.08)}
          stroke={withAlpha(MATH_COLORS.line, 0.6)}
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />
        {/* 三个单位圆 */}
        {m.circles.map((circle, idx) => {
          const center = mathToDesign(circle.cx, circle.cy, scale);
          return (
            <ellipse
              key={circle.id}
              cx={center.x}
              cy={center.y}
              rx={rx}
              ry={ry}
              fill={withAlpha(
                circleColors[idx],
                circle.intersects ? 0.08 : 0.03,
              )}
              stroke={circleColors[idx]}
              strokeWidth={2}
            />
          );
        })}
        {/* 动直线 l: y = kx + b */}
        <line
          x1={pLeft.x}
          y1={pLeft.y}
          x2={pRight.x}
          y2={pRight.y}
          stroke={m.allIntersect ? MATH_COLORS.function : MATH_COLORS.highlight}
          strokeWidth={2}
        />
        {/* 高亮三条弦段与交点 */}
        {m.circles.map((circle, idx) => {
          if (!circle.intersects || !circle.p1 || !circle.p2) return null;
          const a = mathToDesign(circle.p1.x, circle.p1.y, scale);
          const b = mathToDesign(circle.p2.x, circle.p2.y, scale);
          return (
            <g key={`chord-${circle.id}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={circleColors[idx]}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <MathPoint
                cx={circle.p1.x}
                cy={circle.p1.y}
                scale={scale}
                color={circleColors[idx]}
                variant="solid"
              />
              <MathPoint
                cx={circle.p2.x}
                cy={circle.p2.y}
                scale={scale}
                color={circleColors[idx]}
                variant="solid"
              />
            </g>
          );
        })}
        {/* 三个圆心 */}
        {m.circles.map((circle, idx) => (
          <MathPoint
            key={`center-${circle.id}`}
            cx={circle.cx}
            cy={circle.cy}
            scale={scale}
            color={circleColors[idx]}
            variant="focus"
          />
        ))}
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramK, params.paramB, scale, fontScale]);

  const q18Content = useMemo(() => {
    if (activeLab !== "2026-qg1-math-18") return null;
    const m = calcQ18Metrics(params.paramK);
    const origin = mathToDesign(0, 0, scale);
    const rx = Math.abs(mathToDesign(2, 0, scale).x - origin.x);
    const ry = Math.abs(mathToDesign(0, Math.sqrt(3), scale).y - origin.y);

    const ptP = mathToDesign(m.P.x, m.P.y, scale);
    const ptQ = mathToDesign(m.Q.x, m.Q.y, scale);
    const ptR = mathToDesign(m.R.x, m.R.y, scale);
    const ptF = mathToDesign(m.F.x, m.F.y, scale);
    const ptB = mathToDesign(m.B.x, m.B.y, scale);

    const labels: LabelItem[] = [
      {
        key: "q18-P",
        text: "P",
        x: ptP.x,
        y: ptP.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "q18-Q",
        text: "Q",
        x: ptQ.x,
        y: ptQ.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "q18-R",
        text: "R",
        x: ptR.x,
        y: ptR.y,
        color: MATH_COLORS.paramTertiary,
      },
      {
        key: "q18-F",
        text: "F",
        x: ptF.x,
        y: ptF.y,
        color: MATH_COLORS.focusPoint,
      },
      {
        key: "q18-B",
        text: "B",
        x: ptB.x,
        y: ptB.y,
        color: MATH_COLORS.paramSecondary,
      },
    ];

    return (
      <g>
        {/* 椭圆主体 */}
        <ellipse
          cx={origin.x}
          cy={origin.y}
          rx={rx}
          ry={ry}
          fill={withAlpha(MATH_COLORS.function, 0.04)}
          stroke={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        {/* △PQR 半透明面积填充 */}
        <polygon
          points={`${ptP.x},${ptP.y} ${ptQ.x},${ptQ.y} ${ptR.x},${ptR.y}`}
          fill={withAlpha(MATH_COLORS.paramTertiary, 0.14)}
          stroke={withAlpha(MATH_COLORS.paramTertiary, 0.7)}
          strokeWidth={1.5}
        />
        {/* △PFO 半透明面积填充 */}
        <polygon
          points={`${ptP.x},${ptP.y} ${ptF.x},${ptF.y} ${origin.x},${origin.y}`}
          fill={withAlpha(MATH_COLORS.paramSecondary, 0.25)}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={1.5}
        />
        {/* 焦弦 PQ */}
        <line
          x1={ptQ.x}
          y1={ptQ.y}
          x2={ptP.x}
          y2={ptP.y}
          stroke={MATH_COLORS.paramPrimary}
          strokeWidth={2.5}
        />
        {/* 中心对称弦 PR */}
        <line
          x1={ptP.x}
          y1={ptP.y}
          x2={ptR.x}
          y2={ptR.y}
          stroke={MATH_COLORS.paramTertiary}
          strokeWidth={2}
          strokeDasharray="6 4"
        />
        {/* 直线 QR 并延长至 x 轴交点 B */}
        <line
          x1={ptB.x}
          y1={ptB.y}
          x2={ptR.x}
          y2={ptR.y}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={2}
        />
        <MathPoint
          cx={m.P.x}
          cy={m.P.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.Q.x}
          cy={m.Q.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.R.x}
          cy={m.R.y}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="solid"
        />
        <MathPoint
          cx={m.F.x}
          cy={m.F.y}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="focus"
        />
        <MathPoint
          cx={m.B.x}
          cy={m.B.y}
          scale={scale}
          color={MATH_COLORS.paramSecondary}
          variant="solid"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramK, scale, fontScale]);

  const q19Content = useMemo(() => {
    if (activeLab !== "2026-qg1-math-19") return null;
    const m = calcQ19Metrics(params.paramX0, params.fnMode);
    const refLeft = mathToDesign(-3.2, m.fx0, scale);
    const refRight = mathToDesign(3.2, m.fx0, scale);
    const ptRef = mathToDesign(m.x0, m.fx0, scale);

    const labels: LabelItem[] = [
      {
        key: "q19-x0",
        text: "P(x₀,f(x₀))",
        x: ptRef.x,
        y: ptRef.y,
        color: MATH_COLORS.paramPrimary,
      },
    ];
    if (m.includesZeroClosed) {
      const origin = mathToDesign(0, 0, scale);
      labels.push({
        key: "q19-origin",
        text: "闭端点(0,0)",
        x: origin.x,
        y: origin.y,
        color: MATH_COLORS.paramTertiary,
      });
    }

    return (
      <g>
        {/* 水平参考虚线 y = f(x0) */}
        <line
          x1={refLeft.x}
          y1={refLeft.y}
          x2={refRight.x}
          y2={refRight.y}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
        {/* 负半轴与正半轴曲线 */}
        <FunctionGraph
          fn={(x) => (x < 0 ? evalQ19Fn(x, m.fnMode) : NaN)}
          scale={scale}
          color={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        <FunctionGraph
          fn={(x) => (x > 0 ? evalQ19Fn(x, m.fnMode) : NaN)}
          scale={scale}
          color={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        {/* 在 x 轴投影高亮满足 f(x) > f(x0) 的集合 */}
        {m.xIntervals.map((seg, idx) => {
          const xL = Math.max(-3.0, seg.left ?? -3.0);
          const xR = Math.min(3.0, seg.right ?? 3.0);
          const pL = mathToDesign(xL, 0, scale);
          const pR = mathToDesign(xR, 0, scale);
          return (
            <g key={`seg-${idx}`}>
              <line
                x1={pL.x}
                y1={pL.y}
                x2={pR.x}
                y2={pR.y}
                stroke={MATH_COLORS.paramTertiary}
                strokeWidth={6}
                strokeLinecap="round"
                opacity={0.75}
              />
            </g>
          );
        })}
        {/* 奇函数模式下原点点位 */}
        {m.fnMode === 1 && (
          <MathPoint
            cx={0}
            cy={0}
            scale={scale}
            color={
              m.includesZeroClosed
                ? MATH_COLORS.paramTertiary
                : MATH_COLORS.line
            }
            variant="solid"
          />
        )}
        {/* 第 (1) 问模式下 (0,1) 实心点 */}
        {m.fnMode === 0 && (
          <MathPoint
            cx={0}
            cy={1}
            scale={scale}
            color={MATH_COLORS.function}
            variant="solid"
          />
        )}
        {/* 参考点 */}
        <MathPoint
          cx={m.x0}
          cy={m.fx0}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="focus"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramX0, params.fnMode, scale, fontScale]);

  const qg2Q11Content = useMemo(() => {
    if (activeLab !== "2026-qg2-math-11") return null;
    const m = calc2026Qg2Q11Metrics(params.paramK, params.paramY0);
    const lLeft = mathToDesign(-2.4, m.k * (-2.4 + 1), scale);
    const lRight = mathToDesign(4.0, m.k * (4.0 + 1), scale);
    const dTop = mathToDesign(-2, 5.2, scale);
    const dBot = mathToDesign(-2, -3.6, scale);
    const ptA = mathToDesign(m.A.x, m.A.y, scale);
    const ptH = mathToDesign(m.H.x, m.H.y, scale);
    const ptF = mathToDesign(m.F.x, m.F.y, scale);

    const labels: LabelItem[] = [
      {
        key: "qg2-11-A",
        text: "A",
        x: ptA.x,
        y: ptA.y,
        color: MATH_COLORS.paramSecondary,
      },
      {
        key: "qg2-11-F",
        text: "F(2,0)",
        x: ptF.x,
        y: ptF.y,
        color: MATH_COLORS.focusPoint,
      },
      {
        key: "qg2-11-M",
        text: "(-1,0)",
        x: mathToDesign(-1, 0, scale).x,
        y: mathToDesign(-1, 0, scale).y,
        color: MATH_COLORS.paramPrimary,
      },
    ];
    if (m.B && m.C) {
      const ptB = mathToDesign(m.B.x, m.B.y, scale);
      const ptC = mathToDesign(m.C.x, m.C.y, scale);
      labels.push(
        {
          key: "qg2-11-B",
          text: "B",
          x: ptB.x,
          y: ptB.y,
          color: MATH_COLORS.paramTertiary,
        },
        {
          key: "qg2-11-C",
          text: "C",
          x: ptC.x,
          y: ptC.y,
          color: MATH_COLORS.paramTertiary,
        },
      );
    }

    const paraPts: string[] = [];
    for (let i = 0; i <= 90; i += 1) {
      const y = -4.8 + (9.6 * i) / 90;
      const x = (y * y) / 8;
      if (x <= 5.5) {
        const pt = mathToDesign(x, y, scale);
        paraPts.push(`${pt.x},${pt.y}`);
      }
    }

    return (
      <g>
        {/* 准线 x = -2 */}
        <line
          x1={dTop.x}
          y1={dTop.y}
          x2={dBot.x}
          y2={dBot.y}
          stroke={withAlpha(MATH_COLORS.line, 0.7)}
          strokeWidth={1.6}
          strokeDasharray="6 4"
        />
        {/* 抛物线 y² = 8x */}
        <polyline
          points={paraPts.join(" ")}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        {/* 动直线 l: y = k(x+1) */}
        <line
          x1={lLeft.x}
          y1={lLeft.y}
          x2={lRight.x}
          y2={lRight.y}
          stroke={MATH_COLORS.paramPrimary}
          strokeWidth={2}
        />
        {/* 等边三角形 ABC */}
        {m.B && m.C && (
          <polygon
            points={`${ptA.x},${ptA.y} ${mathToDesign(m.B.x, m.B.y, scale).x},${mathToDesign(m.B.x, m.B.y, scale).y} ${mathToDesign(m.C.x, m.C.y, scale).x},${mathToDesign(m.C.x, m.C.y, scale).y}`}
            fill={withAlpha(MATH_COLORS.paramTertiary, 0.18)}
            stroke={MATH_COLORS.paramTertiary}
            strokeWidth={2}
          />
        )}
        {/* 高 AH */}
        <line
          x1={ptA.x}
          y1={ptA.y}
          x2={ptH.x}
          y2={ptH.y}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
        {/* 相切时绘制 BF 验证线 */}
        {m.intersectCount === 1 && m.intersections[0] && (
          <line
            x1={
              mathToDesign(m.intersections[0].x, m.intersections[0].y, scale).x
            }
            y1={
              mathToDesign(m.intersections[0].x, m.intersections[0].y, scale).y
            }
            x2={ptF.x}
            y2={ptF.y}
            stroke={MATH_COLORS.highlight}
            strokeWidth={2}
            strokeDasharray="5 3"
          />
        )}
        {/* 交点与关键点 */}
        {m.intersections.map((p, idx) => (
          <MathPoint
            key={`qg2-11-i-${idx}`}
            cx={p.x}
            cy={p.y}
            scale={scale}
            color={MATH_COLORS.highlight}
            variant="hollow"
          />
        ))}
        <MathPoint
          cx={-1}
          cy={0}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={2}
          cy={0}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="focus"
        />
        <MathPoint
          cx={m.A.x}
          cy={m.A.y}
          scale={scale}
          color={MATH_COLORS.paramSecondary}
          variant="solid"
        />
        <MathPoint
          cx={m.H.x}
          cy={m.H.y}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="foot"
        />
        {m.B && (
          <MathPoint
            cx={m.B.x}
            cy={m.B.y}
            scale={scale}
            color={MATH_COLORS.paramTertiary}
            variant="solid"
          />
        )}
        {m.C && (
          <MathPoint
            cx={m.C.x}
            cy={m.C.y}
            scale={scale}
            color={MATH_COLORS.paramTertiary}
            variant="solid"
          />
        )}
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramK, params.paramY0, scale, fontScale]);

  const qg2Q18Content = useMemo(() => {
    if (activeLab !== "2026-qg2-math-18") return null;
    const m = calc2026Qg2Q18Metrics(params.paramT, params.paramTheta);
    const origin = mathToDesign(0, 0, scale);
    const rxE = Math.abs(mathToDesign(Math.SQRT2, 0, scale).x - origin.x);
    const ryE = Math.abs(mathToDesign(0, 1, scale).y - origin.y);

    const ptA = mathToDesign(m.A.x, m.A.y, scale);
    const ptB = mathToDesign(m.B.x, m.B.y, scale);
    const ptG = mathToDesign(m.G.x, m.G.y, scale);

    const labels: LabelItem[] = [
      {
        key: "qg2-18-A",
        text: "A",
        x: ptA.x,
        y: ptA.y,
        color: MATH_COLORS.paramSecondary,
      },
      {
        key: "qg2-18-B",
        text: "B",
        x: ptB.x,
        y: ptB.y,
        color: MATH_COLORS.line,
      },
      {
        key: "qg2-18-G",
        text: "G(t,0)",
        x: ptG.x,
        y: ptG.y,
        color: MATH_COLORS.paramPrimary,
      },
    ];
    if (m.P) {
      const ptP = mathToDesign(m.P.x, m.P.y, scale);
      labels.push({
        key: "qg2-18-P",
        text: "P",
        x: ptP.x,
        y: ptP.y,
        color: MATH_COLORS.paramTertiary,
      });
    }
    if (m.centerX !== null && Math.abs(m.centerX) <= 5.5) {
      const ptC = mathToDesign(m.centerX, 0, scale);
      labels.push({
        key: "qg2-18-C",
        text: "对称中心",
        x: ptC.x,
        y: ptC.y,
        color: MATH_COLORS.focusPoint,
      });
    }

    const toPoly = (pts: readonly { x: number; y: number }[]) =>
      pts
        .filter((p) => Math.abs(p.x) <= 7.5 && Math.abs(p.y) <= 5)
        .map((p) => {
          const d = mathToDesign(p.x, p.y, scale);
          return `${d.x},${d.y}`;
        })
        .join(" ");

    return (
      <g>
        {/* 原椭圆 E: x²/2 + y² = 1 */}
        <ellipse
          cx={origin.x}
          cy={origin.y}
          rx={rxE}
          ry={ryE}
          fill={withAlpha(MATH_COLORS.function, 0.05)}
          stroke={MATH_COLORS.function}
          strokeWidth={2}
        />
        {/* 轨迹曲线 M */}
        {m.locusKind === "ellipse" &&
          m.centerX !== null &&
          m.semiA !== null &&
          m.semiB !== null && (
            <ellipse
              cx={mathToDesign(m.centerX, 0, scale).x}
              cy={origin.y}
              rx={Math.abs(
                mathToDesign(m.centerX + m.semiA, 0, scale).x -
                  mathToDesign(m.centerX, 0, scale).x,
              )}
              ry={Math.abs(mathToDesign(0, m.semiB, scale).y - origin.y)}
              fill="none"
              stroke={MATH_COLORS.paramTertiary}
              strokeWidth={2.5}
            />
          )}
        {m.locusKind === "parabola" && (
          <polyline
            points={toPoly(sample2026Qg2Q18Parabola(m.t))}
            fill="none"
            stroke={MATH_COLORS.paramTertiary}
            strokeWidth={2.5}
          />
        )}
        {m.locusKind === "hyperbola" &&
          m.centerX !== null &&
          m.semiA !== null &&
          m.semiB !== null && (
            <g>
              <polyline
                points={toPoly(
                  sample2026Qg2Q18HyperbolaBranch(
                    m.centerX,
                    m.semiA,
                    m.semiB,
                    1,
                  ),
                )}
                fill="none"
                stroke={MATH_COLORS.paramTertiary}
                strokeWidth={2.5}
              />
              <polyline
                points={toPoly(
                  sample2026Qg2Q18HyperbolaBranch(
                    m.centerX,
                    m.semiA,
                    m.semiB,
                    -1,
                  ),
                )}
                fill="none"
                stroke={MATH_COLORS.paramTertiary}
                strokeWidth={2.5}
              />
            </g>
          )}
        {/* 垂线 AB */}
        <line
          x1={ptA.x}
          y1={ptA.y}
          x2={ptB.x}
          y2={ptB.y}
          stroke={withAlpha(MATH_COLORS.line, 0.7)}
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
        {/* 直线 AO 与 GB 交于 P */}
        <line
          x1={origin.x}
          y1={origin.y}
          x2={m.P ? mathToDesign(m.P.x, m.P.y, scale).x : ptA.x}
          y2={m.P ? mathToDesign(m.P.x, m.P.y, scale).y : ptA.y}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={1.8}
        />
        <line
          x1={ptG.x}
          y1={ptG.y}
          x2={m.P ? mathToDesign(m.P.x, m.P.y, scale).x : ptB.x}
          y2={m.P ? mathToDesign(m.P.x, m.P.y, scale).y : ptB.y}
          stroke={MATH_COLORS.paramPrimary}
          strokeWidth={1.8}
        />
        <MathPoint
          cx={m.A.x}
          cy={m.A.y}
          scale={scale}
          color={MATH_COLORS.paramSecondary}
          variant="solid"
        />
        <MathPoint
          cx={m.B.x}
          cy={m.B.y}
          scale={scale}
          color={MATH_COLORS.line}
          variant="foot"
        />
        <MathPoint
          cx={m.G.x}
          cy={m.G.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        {m.P && (
          <MathPoint
            cx={m.P.x}
            cy={m.P.y}
            scale={scale}
            color={MATH_COLORS.paramTertiary}
            variant="focus"
          />
        )}
        {m.centerX !== null && Math.abs(m.centerX) <= 5.5 && (
          <MathPoint
            cx={m.centerX}
            cy={0}
            scale={scale}
            color={MATH_COLORS.focusPoint}
            variant="hollow"
          />
        )}
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramT, params.paramTheta, scale, fontScale]);

  const qg125Q08Content = useMemo(() => {
    if (activeLab !== "2025-qg1-math-08") return null;
    const m = calc2025Qg1Q08Metrics(params.paramM);
    const topV = mathToDesign(m.m, 10.5, scale);
    const botV = mathToDesign(m.m, -10.5, scale);

    const drawLine = (fn: (x: number) => number, color: string) => {
      const p1 = mathToDesign(-1.0, fn(-1.0), scale);
      const p2 = mathToDesign(11.0, fn(11.0), scale);
      return (
        <line
          x1={p1.x}
          y1={p1.y}
          x2={p2.x}
          y2={p2.y}
          stroke={color}
          strokeWidth={2.4}
        />
      );
    };

    const labels: LabelItem[] = [
      {
        key: "q8-Lx",
        text: "Lₓ=(m-2)ln2",
        x: mathToDesign(9.2, (9.2 - 2) * Math.LN2, scale).x,
        y: mathToDesign(9.2, (9.2 - 2) * Math.LN2, scale).y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "q8-Ly",
        text: "Lᵧ=(m-3)ln3",
        x: mathToDesign(6.2, (6.2 - 3) * Math.log(3), scale).x,
        y: mathToDesign(6.2, (6.2 - 3) * Math.log(3), scale).y,
        color: MATH_COLORS.paramSecondary,
      },
      {
        key: "q8-Lz",
        text: "L_z=(m-5)ln5",
        x: mathToDesign(10.0, (10.0 - 5) * Math.log(5), scale).x,
        y: mathToDesign(10.0, (10.0 - 5) * Math.log(5), scale).y,
        color: MATH_COLORS.paramTertiary,
      },
    ];

    return (
      <g>
        {/* 竖直扫描线 m */}
        <line
          x1={topV.x}
          y1={topV.y}
          x2={botV.x}
          y2={botV.y}
          stroke={withAlpha(MATH_COLORS.line, 0.7)}
          strokeWidth={1.6}
          strokeDasharray="6 4"
        />
        {/* 交点竖直虚线 */}
        {[QG1_2025_Q08_M_XY, QG1_2025_Q08_M_XZ, QG1_2025_Q08_M_YZ].map(
          (mx, i) => {
            const pTop = mathToDesign(mx, 10.2, scale);
            const pBot = mathToDesign(mx, -2.5, scale);
            return (
              <line
                key={`cross-${i}`}
                x1={pTop.x}
                y1={pTop.y}
                x2={pBot.x}
                y2={pBot.y}
                stroke={withAlpha(MATH_COLORS.function, 0.35)}
                strokeWidth={1.2}
                strokeDasharray="3 3"
              />
            );
          },
        )}
        {drawLine((x) => (x - 2) * Math.LN2, MATH_COLORS.paramPrimary)}
        {drawLine((x) => (x - 3) * Math.log(3), MATH_COLORS.paramSecondary)}
        {drawLine((x) => (x - 5) * Math.log(5), MATH_COLORS.paramTertiary)}
        <MathPoint
          cx={m.m}
          cy={m.lnX}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.m}
          cy={m.lnY}
          scale={scale}
          color={MATH_COLORS.paramSecondary}
          variant="solid"
        />
        <MathPoint
          cx={m.m}
          cy={m.lnZ}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="solid"
        />
        <MathPoint
          cx={QG1_2025_Q08_M_XY}
          cy={(QG1_2025_Q08_M_XY - 2) * Math.LN2}
          scale={scale}
          color={MATH_COLORS.function}
          variant="hollow"
        />
        <MathPoint
          cx={QG1_2025_Q08_M_YZ}
          cy={(QG1_2025_Q08_M_YZ - 3) * Math.log(3)}
          scale={scale}
          color={MATH_COLORS.function}
          variant="hollow"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramM, scale, fontScale]);

  const qg125Q10Content = useMemo(() => {
    if (activeLab !== "2025-qg1-math-10") return null;
    const m = calc2025Qg1Q10Metrics(params.paramM);
    const dTop = mathToDesign(-1.5, 6.5, scale);
    const dBot = mathToDesign(-1.5, -6.5, scale);
    const ptA = mathToDesign(m.A.x, m.A.y, scale);
    const ptB = mathToDesign(m.B.x, m.B.y, scale);
    const ptD = mathToDesign(m.D.x, m.D.y, scale);
    const ptE = mathToDesign(m.E.x, m.E.y, scale);
    const ptF = mathToDesign(m.F.x, m.F.y, scale);

    const paraPts: string[] = [];
    for (let i = 0; i <= 90; i += 1) {
      const y = -6.2 + (12.4 * i) / 90;
      const x = (y * y) / 6;
      if (x <= 7.5) {
        const pt = mathToDesign(x, y, scale);
        paraPts.push(`${pt.x},${pt.y}`);
      }
    }

    const labels: LabelItem[] = [
      {
        key: "q10-A",
        text: "A",
        x: ptA.x,
        y: ptA.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "q10-B",
        text: "B",
        x: ptB.x,
        y: ptB.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "q10-D",
        text: "D",
        x: ptD.x,
        y: ptD.y,
        color: MATH_COLORS.paramSecondary,
      },
      {
        key: "q10-E",
        text: "E",
        x: ptE.x,
        y: ptE.y,
        color: MATH_COLORS.paramTertiary,
      },
      {
        key: "q10-F",
        text: "F",
        x: ptF.x,
        y: ptF.y,
        color: MATH_COLORS.focusPoint,
      },
    ];

    return (
      <g>
        {/* 准线 x = -3/2 */}
        <line
          x1={dTop.x}
          y1={dTop.y}
          x2={dBot.x}
          y2={dBot.y}
          stroke={withAlpha(MATH_COLORS.line, 0.75)}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
        {/* 抛物线 y² = 6x */}
        <polyline
          points={paraPts.join(" ")}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        {/* △AEB 直角填充 */}
        <polygon
          points={`${ptA.x},${ptA.y} ${ptE.x},${ptE.y} ${ptB.x},${ptB.y}`}
          fill={withAlpha(MATH_COLORS.paramTertiary, 0.14)}
          stroke={MATH_COLORS.paramTertiary}
          strokeWidth={1.8}
        />
        {/* 焦点弦 AB */}
        <line
          x1={ptA.x}
          y1={ptA.y}
          x2={ptB.x}
          y2={ptB.y}
          stroke={MATH_COLORS.paramPrimary}
          strokeWidth={2.5}
        />
        {/* 准线垂线段 AD */}
        <line
          x1={ptA.x}
          y1={ptA.y}
          x2={ptD.x}
          y2={ptD.y}
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={2}
          strokeDasharray="5 3"
        />
        {/* 垂线 EF */}
        <line
          x1={ptE.x}
          y1={ptE.y}
          x2={ptF.x}
          y2={ptF.y}
          stroke={MATH_COLORS.focusPoint}
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
        <MathPoint
          cx={m.A.x}
          cy={m.A.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.B.x}
          cy={m.B.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.D.x}
          cy={m.D.y}
          scale={scale}
          color={MATH_COLORS.paramSecondary}
          variant="foot"
        />
        <MathPoint
          cx={m.E.x}
          cy={m.E.y}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="solid"
        />
        <MathPoint
          cx={m.F.x}
          cy={m.F.y}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="focus"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramM, scale, fontScale]);

  const qg225Q11Content = useMemo(() => {
    if (activeLab !== "2025-qg2-math-11") return null;
    const m = calc2025Qg2Q11Metrics(params.paramA, params.paramK);

    const buildBranch = (sign: 1 | -1): string => {
      const pts: string[] = [];
      for (let i = -40; i <= 40; i += 1) {
        const t = i / 20;
        const x = sign * m.a * Math.cosh(t);
        const y = m.b * Math.sinh(t);
        if (Math.abs(x) <= 6.8 && Math.abs(y) <= 6.2) {
          const p = mathToDesign(x, y, scale);
          pts.push(`${p.x},${p.y}`);
        }
      }
      return pts.join(" ");
    };

    const asym1Start = mathToDesign(-6.5, -6.5 * m.slopeRatio, scale);
    const asym1End = mathToDesign(6.5, 6.5 * m.slopeRatio, scale);
    const asym2Start = mathToDesign(-6.5, 6.5 * m.slopeRatio, scale);
    const asym2End = mathToDesign(6.5, -6.5 * m.slopeRatio, scale);

    const ptA1 = mathToDesign(m.A1.x, m.A1.y, scale);
    const ptA2 = mathToDesign(m.A2.x, m.A2.y, scale);
    const ptM = mathToDesign(m.M.x, m.M.y, scale);
    const ptN = mathToDesign(m.N.x, m.N.y, scale);
    const ptF1 = mathToDesign(m.F1.x, m.F1.y, scale);
    const ptF2 = mathToDesign(m.F2.x, m.F2.y, scale);
    const ptOrigin = mathToDesign(0, 0, scale);
    const circleRadius = Math.abs(ptF2.x - ptOrigin.x);

    const labels: LabelItem[] = [
      {
        key: "qg25-11-M",
        text: "M",
        x: ptM.x,
        y: ptM.y,
        color: MATH_COLORS.paramTertiary,
      },
      {
        key: "qg25-11-N",
        text: "N",
        x: ptN.x,
        y: ptN.y,
        color: MATH_COLORS.paramTertiary,
      },
      {
        key: "qg25-11-A1",
        text: "A₁",
        x: ptA1.x,
        y: ptA1.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "qg25-11-A2",
        text: "A₂",
        x: ptA2.x,
        y: ptA2.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "qg25-11-F1",
        text: "F₁",
        x: ptF1.x,
        y: ptF1.y,
        color: MATH_COLORS.focusPoint,
      },
      {
        key: "qg25-11-F2",
        text: "F₂",
        x: ptF2.x,
        y: ptF2.y,
        color: MATH_COLORS.focusPoint,
      },
    ];

    return (
      <g>
        {/* 焦点圆 x²+y²=c² */}
        <circle
          cx={ptOrigin.x}
          cy={ptOrigin.y}
          r={circleRadius}
          fill="none"
          stroke={withAlpha(MATH_COLORS.paramSecondary, 0.72)}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
        {/* 两条渐近线 */}
        <line
          x1={asym1Start.x}
          y1={asym1Start.y}
          x2={asym1End.x}
          y2={asym1End.y}
          stroke={withAlpha(MATH_COLORS.function, 0.5)}
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />
        <line
          x1={asym2Start.x}
          y1={asym2Start.y}
          x2={asym2End.x}
          y2={asym2End.y}
          stroke={withAlpha(MATH_COLORS.function, 0.35)}
          strokeWidth={1.2}
          strokeDasharray="5 4"
        />
        {/* 双曲线两支 */}
        <polyline
          points={buildBranch(1)}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.4}
        />
        <polyline
          points={buildBranch(-1)}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.4}
        />
        {/* 平行四边形 NA₁MA₂ */}
        <polygon
          points={`${ptN.x},${ptN.y} ${ptA1.x},${ptA1.y} ${ptM.x},${ptM.y} ${ptA2.x},${ptA2.y}`}
          fill={withAlpha(MATH_COLORS.paramTertiary, 0.14)}
          stroke={MATH_COLORS.paramTertiary}
          strokeWidth={2}
        />
        {/* 垂直对齐垂线段 MA₂ 与 NA₁ */}
        <line
          x1={ptM.x}
          y1={ptM.y}
          x2={ptA2.x}
          y2={ptA2.y}
          stroke={MATH_COLORS.paramTertiary}
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
        <line
          x1={ptN.x}
          y1={ptN.y}
          x2={ptA1.x}
          y2={ptA1.y}
          stroke={MATH_COLORS.paramTertiary}
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
        <MathPoint
          cx={m.A1.x}
          cy={m.A1.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.A2.x}
          cy={m.A2.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <MathPoint
          cx={m.F1.x}
          cy={m.F1.y}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="focus"
        />
        <MathPoint
          cx={m.F2.x}
          cy={m.F2.y}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="focus"
        />
        <MathPoint
          cx={m.M.x}
          cy={m.M.y}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="solid"
        />
        <MathPoint
          cx={m.N.x}
          cy={m.N.y}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="solid"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramA, params.paramK, scale, fontScale]);

  const qg225Q16Content = useMemo(() => {
    if (activeLab !== "2025-qg2-math-16") return null;
    const m = calc2025Qg2Q16Metrics(params.paramK);

    const ellPts: string[] = [];
    for (let i = 0; i <= 120; i += 1) {
      const t = (2 * Math.PI * i) / 120;
      const pt = mathToDesign(2 * Math.cos(t), Math.SQRT2 * Math.sin(t), scale);
      ellPts.push(`${pt.x},${pt.y}`);
    }

    const lineStart = mathToDesign(-2.8, m.k * -2.8 - 2, scale);
    const lineEnd = mathToDesign(3.1, m.k * 3.1 - 2, scale);
    const ptO = mathToDesign(0, 0, scale);
    const ptP = mathToDesign(m.P.x, m.P.y, scale);
    const ptH = mathToDesign(m.H.x, m.H.y, scale);
    const ptA = m.A ? mathToDesign(m.A.x, m.A.y, scale) : null;
    const ptB = m.B ? mathToDesign(m.B.x, m.B.y, scale) : null;

    const labels: LabelItem[] = [
      {
        key: "qg25-16-O",
        text: "O",
        x: ptO.x,
        y: ptO.y,
        color: MATH_COLORS.focusPoint,
      },
      {
        key: "qg25-16-P",
        text: "P(0,-2)",
        x: ptP.x,
        y: ptP.y,
        color: MATH_COLORS.paramSecondary,
      },
    ];
    if (ptA) {
      labels.push({
        key: "qg25-16-A",
        text: "A",
        x: ptA.x,
        y: ptA.y,
        color: MATH_COLORS.paramPrimary,
      });
    }
    if (ptB) {
      labels.push({
        key: "qg25-16-B",
        text: "B",
        x: ptB.x,
        y: ptB.y,
        color: MATH_COLORS.paramPrimary,
      });
    }

    return (
      <g>
        {/* 椭圆 x²/4 + y²/2 = 1 */}
        <polygon
          points={ellPts.join(" ")}
          fill={withAlpha(MATH_COLORS.function, 0.05)}
          stroke={MATH_COLORS.function}
          strokeWidth={2.4}
        />
        {/* 动直线 y = kx - 2 */}
        <line
          x1={lineStart.x}
          y1={lineStart.y}
          x2={lineEnd.x}
          y2={lineEnd.y}
          stroke={withAlpha(MATH_COLORS.paramPrimary, 0.65)}
          strokeWidth={1.8}
        />
        {/* 相交时填充 △OAB 并描粗弦 AB */}
        {ptA && ptB && (
          <>
            <polygon
              points={`${ptO.x},${ptO.y} ${ptA.x},${ptA.y} ${ptB.x},${ptB.y}`}
              fill={withAlpha(MATH_COLORS.paramTertiary, 0.16)}
              stroke={MATH_COLORS.paramTertiary}
              strokeWidth={1.8}
            />
            <line
              x1={ptA.x}
              y1={ptA.y}
              x2={ptB.x}
              y2={ptB.y}
              stroke={MATH_COLORS.paramPrimary}
              strokeWidth={3}
            />
          </>
        )}
        {/* 原点到直线垂线段 OH */}
        <line
          x1={ptO.x}
          y1={ptO.y}
          x2={ptH.x}
          y2={ptH.y}
          stroke={withAlpha(MATH_COLORS.paramSecondary, 0.75)}
          strokeWidth={1.6}
          strokeDasharray="4 3"
        />
        <MathPoint
          cx={0}
          cy={0}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="solid"
        />
        <MathPoint
          cx={m.P.x}
          cy={m.P.y}
          scale={scale}
          color={MATH_COLORS.paramSecondary}
          variant="solid"
        />
        {m.A && (
          <MathPoint
            cx={m.A.x}
            cy={m.A.y}
            scale={scale}
            color={MATH_COLORS.paramPrimary}
            variant="solid"
          />
        )}
        {m.B && (
          <MathPoint
            cx={m.B.x}
            cy={m.B.y}
            scale={scale}
            color={MATH_COLORS.paramPrimary}
            variant="solid"
          />
        )}
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramK, scale, fontScale]);

  const xkb124Q07Content = useMemo(() => {
    if (activeLab !== "2024-xkb1-math-07") return null;
    const m = calc2024Xkb1Q07Metrics(params.paramX0);

    const bandTL = mathToDesign(0, 1, scale);
    const bandBR = mathToDesign(2 * Math.PI, -1, scale);
    const scanTop = mathToDesign(m.x0, 2.35, scale);
    const scanBot = mathToDesign(m.x0, -2.35, scale);

    const slowPts: string[] = [];
    const fastPts: string[] = [];
    for (let i = 0; i <= 240; i += 1) {
      const x = (2 * Math.PI * i) / 240;
      const p1 = mathToDesign(x, Math.sin(x), scale);
      const p2 = mathToDesign(x, 2 * Math.sin(3 * x - Math.PI / 6), scale);
      slowPts.push(`${p1.x},${p1.y}`);
      fastPts.push(`${p2.x},${p2.y}`);
    }

    const labels: LabelItem[] = m.roots.map((r, idx) => {
      const pt = mathToDesign(r.x, r.y, scale);
      return {
        key: `xkb24-07-r${idx}`,
        text: `${idx + 1}`,
        x: pt.x,
        y: pt.y,
        color: r.x <= m.x0 + 1e-3 ? MATH_COLORS.paramPrimary : MATH_COLORS.line,
      };
    });

    return (
      <g>
        {/* [-1, 1] 穿越带 */}
        <rect
          x={bandTL.x}
          y={bandTL.y}
          width={Math.max(0, bandBR.x - bandTL.x)}
          height={Math.max(0, bandBR.y - bandTL.y)}
          fill={withAlpha(MATH_COLORS.paramTertiary, 0.08)}
        />
        {/* 慢波与快波 */}
        <polyline
          points={slowPts.join(" ")}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.4}
        />
        <polyline
          points={fastPts.join(" ")}
          fill="none"
          stroke={MATH_COLORS.paramSecondary}
          strokeWidth={2.2}
        />
        {/* 扫描线 */}
        <line
          x1={scanTop.x}
          y1={scanTop.y}
          x2={scanBot.x}
          y2={scanBot.y}
          stroke={MATH_COLORS.paramPrimary}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
        {m.roots.map((r, idx) => (
          <MathPoint
            key={`q07-pt-${idx}`}
            cx={r.x}
            cy={r.y}
            scale={scale}
            color={
              r.x <= m.x0 + 1e-3 ? MATH_COLORS.paramPrimary : MATH_COLORS.line
            }
            variant="solid"
          />
        ))}
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramX0, scale, fontScale]);

  const xkb124Q11Content = useMemo(() => {
    if (activeLab !== "2024-xkb1-math-11") return null;
    const m = calc2024Xkb1Q11Metrics(params.paramX0);

    const upperPts: string[] = [];
    const lowerPts: string[] = [];
    for (let i = 0; i <= 180; i += 1) {
      const x = -1.25 + ((2 * Math.SQRT2 + 1.25) * i) / 180;
      const y = evalXkb124Q11UpperY(x);
      if (Number.isFinite(y) && Math.abs(y) <= 3.0) {
        const pU = mathToDesign(x, y, scale);
        const pL = mathToDesign(x, -y, scale);
        upperPts.push(`${pU.x},${pU.y}`);
        lowerPts.push(`${pL.x},${pL.y}`);
      }
    }

    const envPts: string[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const x = -0.5 + (3.8 * i) / 80;
      const y = 4 / (x + 2);
      if (y <= 3.0) {
        const pE = mathToDesign(x, y, scale);
        envPts.push(`${pE.x},${pE.y}`);
      }
    }

    const dirTop = mathToDesign(-2, 2.7, scale);
    const dirBot = mathToDesign(-2, -2.7, scale);
    const yOneL = mathToDesign(-2.4, 1, scale);
    const yOneR = mathToDesign(3.4, 1, scale);
    const ptP = mathToDesign(m.P.x, m.P.y, scale);
    const ptF = mathToDesign(m.F.x, m.F.y, scale);
    const ptD = mathToDesign(m.D.x, m.D.y, scale);

    const labels: LabelItem[] = [
      {
        key: "xkb24-11-P",
        text: "P",
        x: ptP.x,
        y: ptP.y,
        color: MATH_COLORS.paramPrimary,
      },
      {
        key: "xkb24-11-F",
        text: "F(2,0)",
        x: ptF.x,
        y: ptF.y,
        color: MATH_COLORS.focusPoint,
      },
      {
        key: "xkb24-11-D",
        text: "D",
        x: ptD.x,
        y: ptD.y,
        color: MATH_COLORS.paramTertiary,
      },
    ];

    return (
      <g>
        {/* 准线 x = -2 */}
        <line
          x1={dirTop.x}
          y1={dirTop.y}
          x2={dirBot.x}
          y2={dirBot.y}
          stroke={withAlpha(MATH_COLORS.line, 0.75)}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
        {/* 参考线 y = 1 */}
        <line
          x1={yOneL.x}
          y1={yOneL.y}
          x2={yOneR.x}
          y2={yOneR.y}
          stroke={withAlpha(MATH_COLORS.paramPrimary, 0.45)}
          strokeWidth={1.4}
          strokeDasharray="5 4"
        />
        {/* 上包络 y = 4/(x+2) */}
        <polyline
          points={envPts.join(" ")}
          fill="none"
          stroke={withAlpha(MATH_COLORS.paramSecondary, 0.85)}
          strokeWidth={1.8}
          strokeDasharray="6 3"
        />
        {/* 丝带上下支 */}
        <polyline
          points={upperPts.join(" ")}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        <polyline
          points={lowerPts.join(" ")}
          fill="none"
          stroke={MATH_COLORS.function}
          strokeWidth={2.5}
        />
        {/* 线段 PF 与 PD */}
        <line
          x1={ptP.x}
          y1={ptP.y}
          x2={ptF.x}
          y2={ptF.y}
          stroke={MATH_COLORS.paramPrimary}
          strokeWidth={2}
        />
        <line
          x1={ptP.x}
          y1={ptP.y}
          x2={ptD.x}
          y2={ptD.y}
          stroke={MATH_COLORS.paramTertiary}
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        <MathPoint
          cx={m.F.x}
          cy={m.F.y}
          scale={scale}
          color={MATH_COLORS.focusPoint}
          variant="focus"
        />
        <MathPoint
          cx={m.D.x}
          cy={m.D.y}
          scale={scale}
          color={MATH_COLORS.paramTertiary}
          variant="foot"
        />
        <MathPoint
          cx={m.P.x}
          cy={m.P.y}
          scale={scale}
          color={MATH_COLORS.paramPrimary}
          variant="solid"
        />
        <SceneLabelGroup items={labels} fontScale={fontScale} />
      </g>
    );
  }, [activeLab, params.paramX0, scale, fontScale]);

  return (
    <g>
      <CoordinateGrid scale={scale} fontScale={fontScale} showGrid={false} />
      {q6Content}
      {q11Content}
      {q18Content}
      {q19Content}
      {qg2Q11Content}
      {qg2Q18Content}
      {qg125Q08Content}
      {qg125Q10Content}
      {qg225Q11Content}
      {qg225Q16Content}
      {xkb124Q07Content}
      {xkb124Q11Content}
    </g>
  );
};
