/**
 * @file src/features/gaokaoVisualLab/GaokaoVisualLabPage.tsx
 * @description 2026 全国一卷数形结合专属动态实验台（Q6 / Q11 / Q18 / Q19），支持与原题拆解双向直达。
 */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ThreePanel, AnimationSvgCanvas } from "@/components/Layout";
import {
  LeftPanel,
  LeftPanelSection,
  ParamControl,
  TabSwitcher,
  SelectGrid,
  TipCard,
  MathPanel,
  KatexFormula,
} from "@/components/UI";
import type { ParamConfig } from "@/components/UI";
import { SceneLegend, type SceneLegendItem } from "@/components/Math";
import {
  GAOKAO_VISUAL_LABS,
  isGaokaoVisualLabId,
  type GaokaoVisualLabId,
} from "@/data/gaokaoFinale/visualLabs";
import { buildMathQuantities } from "@/data/mathQuantities";
import {
  DEFAULT_VISUAL_PARAMS,
  GAOKAO_2026_VISUAL_SCENARIOS,
  VISUAL_PARAM_META,
  type Gaokao2026VisualParams,
} from "@/data/registries/gaokao2026Visuals";
import { useAnimationViewport, useScenario, useSceneScale } from "@/hooks";
import { CANVAS_PRESETS, MATH_COLORS } from "@/theme";
import { GaokaoVisualLabScene } from "./components/GaokaoVisualLabScene";

const LAB_VIEW_RANGES: Record<
  GaokaoVisualLabId,
  { xRange: [number, number]; yRange: [number, number] }
> = {
  "2026-qg1-math-06": { xRange: [-2.6, 2.6], yRange: [-0.8, 5.2] },
  "2026-qg1-math-11": { xRange: [-2.8, 2.8], yRange: [-1.6, 3.2] },
  "2026-qg1-math-18": { xRange: [-3.4, 2.6], yRange: [-2.4, 2.4] },
  "2026-qg1-math-19": { xRange: [-3.2, 3.2], yRange: [-1.6, 2.4] },
};

const LAB_FORMULAS: Record<GaokaoVisualLabId, string> = {
  "2026-qg1-math-06": "f(x)=\\frac{x+2}{e^x+a},\\quad e^x+1\\ge x+2",
  "2026-qg1-math-11": "s_i=2\\sqrt{1-d_i^2},\\quad S_{\\max}=\\frac{2\\sqrt{21}}{3}",
  "2026-qg1-math-18": "\\frac{x^2}{4}+\\frac{y^2}{3}=1,\\quad k\\cdot k_{QR}=-\\frac{3}{4}",
  "2026-qg1-math-19": "D(x_0)=\\{d\\in\\mathbb{R}\\mid f(x_0+d)>f(x_0)\\}",
};

const DEFAULT_SCENARIO_BY_LAB: Record<GaokaoVisualLabId, string> = {
  "2026-qg1-math-06": "tangent",
  "2026-qg1-math-11": "maxSum",
  "2026-qg1-math-18": "minTan",
  "2026-qg1-math-19": "part1",
};

export const GaokaoVisualLabPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryId = searchParams.get("id");
  const initialLab: GaokaoVisualLabId = isGaokaoVisualLabId(queryId)
    ? queryId
    : "2026-qg1-math-06";

  const [activeLab, setActiveLab] = useState<GaokaoVisualLabId>(initialLab);
  const [activeScenario, setActiveScenario] = useState<string>(
    DEFAULT_SCENARIO_BY_LAB[initialLab],
  );
  const [params, setParams] = useState<Gaokao2026VisualParams>(() => ({
    ...DEFAULT_VISUAL_PARAMS[initialLab],
  }));

  useEffect(() => {
    if (isGaokaoVisualLabId(queryId) && queryId !== activeLab) {
      setActiveLab(queryId);
      setActiveScenario(DEFAULT_SCENARIO_BY_LAB[queryId]);
      setParams({ ...DEFAULT_VISUAL_PARAMS[queryId] });
    }
  }, [queryId, activeLab]);

  const scenariosForLab = GAOKAO_2026_VISUAL_SCENARIOS[activeLab];
  const { tipProps, selectScenario } = useScenario<
    string,
    Gaokao2026VisualParams
  >({
    scenarios: scenariosForLab,
    activeKey: activeScenario,
    params,
    onParamsChange: (next) => setParams((prev) => ({ ...prev, ...next })),
  });

  const { containerRef, canvasSize, vp } = useAnimationViewport({
    preset: CANVAS_PRESETS.full,
  });
  const viewRange = LAB_VIEW_RANGES[activeLab];
  const scale = useSceneScale({
    vp,
    xRange: viewRange.xRange,
    yRange: viewRange.yRange,
  });

  const handleLabChange = useCallback(
    (nextId: string) => {
      if (!isGaokaoVisualLabId(nextId)) return;
      setActiveLab(nextId);
      setActiveScenario(DEFAULT_SCENARIO_BY_LAB[nextId]);
      setParams({ ...DEFAULT_VISUAL_PARAMS[nextId] });
      setSearchParams({ id: nextId });
    },
    [setSearchParams],
  );

  const handleScenarioChange = useCallback(
    (key: string) => {
      setActiveScenario(key);
      selectScenario(key);
    },
    [selectScenario],
  );

  const handleParamChange = useCallback((key: string, value: number) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleReset = useCallback(() => {
    const defKey = DEFAULT_SCENARIO_BY_LAB[activeLab];
    setActiveScenario(defKey);
    setParams({ ...DEFAULT_VISUAL_PARAMS[activeLab] });
  }, [activeLab]);

  const paramConfigs: ParamConfig[] = useMemo(() => {
    const meta = VISUAL_PARAM_META[activeLab];
    return Object.entries(meta)
      .filter(([key]) => !(activeLab === "2026-qg1-math-19" && key === "fnMode"))
      .map(([key, item]) => ({
        key,
        label: item!.label,
        value: params[key] ?? 0,
        min: item!.min,
        max: item!.max,
        step: item!.step,
        color: item!.color,
        group: item!.group,
      }));
  }, [activeLab, params]);

  const scenarioOptions = useMemo(
    () =>
      Object.values(scenariosForLab).map((sc) => ({
        key: sc.id,
        label: sc.name,
      })),
    [scenariosForLab],
  );

  const legendItems: SceneLegendItem[] = useMemo(() => {
    if (activeLab === "2026-qg1-math-06") {
      return [
        { label: "y=eˣ+a", color: MATH_COLORS.paramPrimary },
        { label: "y=x+2", color: MATH_COLORS.tangentLine },
        { label: "f(x)=(x+2)/(eˣ+a)", color: MATH_COLORS.function },
      ];
    }
    if (activeLab === "2026-qg1-math-11") {
      return [
        { label: "圆 C₁ 与弦 s₁", color: MATH_COLORS.paramPrimary },
        { label: "圆 C₂ 与弦 s₂", color: MATH_COLORS.paramSecondary },
        { label: "圆 C₃ 与弦 s₃", color: MATH_COLORS.paramTertiary },
      ];
    }
    if (activeLab === "2026-qg1-math-18") {
      return [
        { label: "焦弦 PQ", color: MATH_COLORS.paramPrimary },
        { label: "对称弦 PR / △PQR", color: MATH_COLORS.paramTertiary },
        { label: "直线 QR / △PFO", color: MATH_COLORS.paramSecondary },
      ];
    }
    return [
      { label: "函数曲线 f(x)", color: MATH_COLORS.function },
      { label: "基准线 y=f(x₀)", color: MATH_COLORS.paramSecondary },
      { label: "满足 f(x)>f(x₀) 区间", color: MATH_COLORS.paramTertiary },
    ];
  }, [activeLab]);

  const rightData = useMemo(
    () =>
      buildMathQuantities("anim-gaokao-2026-visuals", params, {
        activeLab,
        activeScenario,
      }),
    [activeLab, activeScenario, params],
  );

  return (
    <ThreePanel
      left={
        <LeftPanel>
          <LeftPanelSection title="真题切换">
            <TabSwitcher
              tabs={GAOKAO_VISUAL_LABS.map((lab) => ({
                key: lab.id,
                label: lab.tabLabel,
              }))}
              value={activeLab}
              onChange={handleLabChange}
              layout="horizontal"
              size="compact"
            />
          </LeftPanelSection>

          <LeftPanelSection title="典型临界情景">
            <SelectGrid
              items={scenarioOptions}
              value={activeScenario}
              onChange={handleScenarioChange}
              columns={2}
            />
          </LeftPanelSection>

          <LeftPanelSection title="参数调节">
            <ParamControl
              params={paramConfigs}
              onParamChange={handleParamChange}
              onReset={handleReset}
            />
          </LeftPanelSection>

          <TipCard {...tipProps} />
        </LeftPanel>
      }
      center={
        <div className="relative flex h-full w-full flex-col bg-white">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-neutral-50/80 px-4 py-2">
            <Link
              to={`/gaokao-finale?id=${activeLab}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回原题完整拆解
            </Link>
            <div className="text-sm font-medium text-neutral-800">
              <KatexFormula formula={LAB_FORMULAS[activeLab]} />
            </div>
          </div>
          <div className="relative min-h-0 flex-1">
            <AnimationSvgCanvas
              containerRef={containerRef}
              transform={vp.transform}
            >
              <GaokaoVisualLabScene
                activeLab={activeLab}
                params={params}
                scale={scale}
                fontScale={canvasSize.font}
              />
            </AnimationSvgCanvas>
            <SceneLegend items={legendItems} position="top-right" />
          </div>
        </div>
      }
      right={
        <MathPanel
          title="实时数形量与核心结论"
          quantities={rightData.quantities}
          theorems={rightData.theorems}
          gaokaoPoints={rightData.gaokaoPoints}
          reasoningSteps={rightData.reasoningSteps}
          warnings={rightData.warnings}
        />
      }
    />
  );
};

export default GaokaoVisualLabPage;
