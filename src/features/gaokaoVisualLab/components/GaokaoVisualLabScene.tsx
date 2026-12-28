/**
 * @file src/features/gaokaoVisualLab/components/GaokaoVisualLabScene.tsx
 * @description 2026 全国一卷 Q6/Q11/Q18/Q19 专属数形结合 2D 动态 SVG 场景。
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
    const rx = Math.abs(mathToDesign(1, 0, scale).x - mathToDesign(0, 0, scale).x);
    const ry = Math.abs(mathToDesign(0, 1, scale).y - mathToDesign(0, 0, scale).y);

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
              fill={withAlpha(circleColors[idx], circle.intersects ? 0.08 : 0.03)}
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
      { key: "q18-P", text: "P", x: ptP.x, y: ptP.y, color: MATH_COLORS.paramPrimary },
      { key: "q18-Q", text: "Q", x: ptQ.x, y: ptQ.y, color: MATH_COLORS.paramPrimary },
      { key: "q18-R", text: "R", x: ptR.x, y: ptR.y, color: MATH_COLORS.paramTertiary },
      { key: "q18-F", text: "F", x: ptF.x, y: ptF.y, color: MATH_COLORS.focusPoint },
      { key: "q18-B", text: "B", x: ptB.x, y: ptB.y, color: MATH_COLORS.paramSecondary },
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
        <MathPoint cx={m.P.x} cy={m.P.y} scale={scale} color={MATH_COLORS.paramPrimary} variant="solid" />
        <MathPoint cx={m.Q.x} cy={m.Q.y} scale={scale} color={MATH_COLORS.paramPrimary} variant="solid" />
        <MathPoint cx={m.R.x} cy={m.R.y} scale={scale} color={MATH_COLORS.paramTertiary} variant="solid" />
        <MathPoint cx={m.F.x} cy={m.F.y} scale={scale} color={MATH_COLORS.focusPoint} variant="focus" />
        <MathPoint cx={m.B.x} cy={m.B.y} scale={scale} color={MATH_COLORS.paramSecondary} variant="solid" />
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
      { key: "q19-x0", text: "P(x₀,f(x₀))", x: ptRef.x, y: ptRef.y, color: MATH_COLORS.paramPrimary },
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
            color={m.includesZeroClosed ? MATH_COLORS.paramTertiary : MATH_COLORS.line}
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

  return (
    <g>
      <CoordinateGrid scale={scale} fontScale={fontScale} showGrid={false} />
      {q6Content}
      {q11Content}
      {q18Content}
      {q19Content}
    </g>
  );
};
