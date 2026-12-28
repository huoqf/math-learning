import type { MathPanelData } from "./types";
import { buildQuadraticPanel } from "./builders/quadratic";
import { buildDerivativePanel } from "./builders/derivative";
import { buildDerivativeFormulasPanel } from "./builders/derivativeFormulas";
import { buildDerivativeOperationsPanel } from "./builders/derivativeOperations";
import { buildDerivativeChainPanel } from "./builders/derivativeChain";
import { buildDerivativeOptimizationPanel } from "./builders/derivativeOptimization";
import { buildConstantSinglePanel } from "./builders/constantSingle";
import { buildConstantDoublePanel } from "./builders/constantDouble";
import { buildSetPanel } from "./builders/set";
import { buildFuncPropertiesPanel } from "./builders/funcProperties";
import { buildFuncExpLogPanel } from "./builders/funcExpLog";
import { buildFuncZeroPanel } from "./builders/funcZero";
import { buildFuncTransformPanel } from "./builders/funcTransform";
import { buildFuncCompositePanel } from "./builders/funcComposite";
import { buildNikePanel } from "./builders/nike";
import { buildTranscendentalPanel } from "./builders/transcendental";
import { buildTangentScalingPanel } from "./builders/tangentScaling";
import { buildQuantifiersPanel } from "./builders/quantifiersBuilder";

import { buildDerivativeShiftPanel } from "./builders/derivativeShift";
import { buildSecondDerivativePanel } from "./builders/secondDerivative";
import { buildProbabilityEventsPanel } from "./builders/probabilityEvents";
import { buildClassicalProbabilityPanel } from "./builders/probabilityClassical";
import { buildProbabilityIndependencePanel } from "./builders/probabilityIndependence";
import { buildProbabilityCountingPanel } from "./builders/probabilityCounting";
import { buildCombinatoricsModelsPanel } from "./builders/combinatoricsModels";
import { buildStatSamplingFeaturesPanel } from "./builders/statSamplingFeatures";
import { buildExpLogComparePanel } from "./builders/expLogCompare";
import { buildFuncGrowthModelingPanel } from "./builders/funcGrowthModeling";
import { buildGaokaoNewDefinitionPanel } from "./builders/gaokaoNewDefinition";
import { buildNestedFuncZerosPanel } from "./builders/nestedFuncZeros";
import { buildIneqMultivarExtremaPanel } from "./builders/ineqMultivarExtrema";
import { buildConicAsymmetricVietaPanel } from "./builders/conicAsymmetricVieta";
import { buildProbabilityBayesPanel } from "./builders/probabilityBayes";
import { buildProbabilityMarkovPanel } from "./builders/probabilityMarkov";
import { buildProbabilityDistributionPanel } from "./builders/probabilityDistribution";
import { buildProbabilityNormalPanel } from "./builders/probabilityNormal";
import { buildPairedDataPanel } from "./builders/pairedData";
import { buildStatPercentilePanel } from "./builders/statPercentile";
import {
  buildSpatialAnglePanel,
  buildLinePlaneRelationPanel,
  buildSurfaceRelationPanel,
  buildCircumSpherePanel,
  buildRotationBodyPanel,
  buildSectionPanel,
  buildPolyhedronSpherePanel,
  buildSolidFoldingPanel,
  buildParametricPointPanel,
  buildAdvancedSpherePanel,
  buildSpatialDistancePanel,
  buildPyramidDerivationPanel,
  buildObliqueDrawingPanel,
  buildSolidAxiomsPanel,
  buildPolyhedronFeaturesPanel,
} from "./builders/solidGeometry";
import { buildSphereDerivationPanel } from "./builders/solidSphereDerivation";
import { buildSolidDynamicLocusPanel } from "./builders/solidDynamicLocus";
import { buildVector3DBasisPanel } from "./builders/vector3d";
import { buildSequencePanel } from "./builders/sequence";
import { buildConicDefinitionPanel } from "./builders/conicDefinition";
import { buildConicPropertiesPanel } from "./builders/conicProperties";
import { buildLineEquationPanel } from "./builders/lineEquation";
import { buildCircleEquationPanel } from "./builders/circleEquation";
import { buildTrigLinesPanel } from "./builders/trigLines";
import { buildRadianMeasurePanel } from "./builders/radianMeasure";
import { buildTrigModelPanel } from "./builders/trigModel";
import { buildTrigIdentityPanel } from "./builders/trigIdentity";
import { buildTrigFormulasPanel } from "./builders/trigFormulas";
import { buildTrigTangentPanel } from "./builders/trigTangent";
import { buildTriangleSolvePanel } from "./builders/triangleSolve";
import { buildTriangleExtremaPanel } from "./builders/triangleExtrema";
import { buildParabolaPanel } from "./builders/parabola";
import { buildParabolaArchimedesPanel } from "./builders/parabolaArchimedes";
import { buildConicLineMathQuantities } from "./builders/conicLine";
import { buildConicParamPanel } from "./builders/conicParam";
import { buildInequalityBasicPanel } from "./builders/inequalityBasic";
import { buildInequalityAbsolutePanel } from "./builders/inequalityAbsolute";
import { buildTrigTransformPanel } from "./builders/trigTransform";
import { buildLineCirclePanel } from "./builders/lineCircle";
import { buildCircleCirclePanel } from "./builders/circleCircle";
import { buildVectorLinearPanel } from "./builders/vectorLinear";
import { buildVectorDotProductPanel } from "./builders/vectorDotProduct";
import { buildVectorBasisPanel } from "./builders/vectorBasis";
import { buildComplexPanel } from "./builders/complex";
import { buildDerivativeEndpointTaylorPanel } from "./builders/derivativeEndpointTaylor";
import { buildDerivativeMonotonicityQuantities } from "./builders/derivativeMonotonicity";
import { buildLineParamTPanel } from "./builders/lineParamT";
import { buildVectorPolarizationApolloniusPanel } from "./builders/vectorPolarizationApollonius";
import { buildConicHomogenizationPanel } from "./builders/conicHomogenization";
import { buildConicLocusInvariantsPanel } from "./builders/conicLocusInvariants";
import { buildGaokao2026VisualsPanel } from "./builders/gaokao2026Visuals";

export type { MathPanelData } from "./types";

const EMPTY: MathPanelData = {
  quantities: [],
  theorems: [],
  gaokaoPoints: [],
  warnings: [],
};

export function buildMathQuantities(
  animId: string,
  params: Record<string, number>,
  config?: Record<string, unknown>,
): MathPanelData {
  switch (animId) {
    case "anim-gaokao-2026-visuals":
      return buildGaokao2026VisualsPanel(params, config);
    case "anim-derivative-endpoint":
    case "anim-derivative-endpoint-taylor":
      return buildDerivativeEndpointTaylorPanel(params, config);
    case "anim-complex-geometry":
    case "anim-complex-geometric":
      return buildComplexPanel(params, config);
    case "anim-ineq-absolute":
      return buildInequalityAbsolutePanel(params, config);
    case "anim-triangle-extrema":
      return buildTriangleExtremaPanel(params, config);
    case "anim-trig-identity":
    case "anim-trig-unit-circle":
      return buildTrigIdentityPanel(params, config);
    case "anim-trig-tangent":
      return buildTrigTangentPanel(params, config);
    case "anim-trig-formulas":
      return buildTrigFormulasPanel(params, config);
    case "anim-stat-percentile":
      return buildStatPercentilePanel(params, config);

    case "anim-paired-data":
    case "anim-paired-data-regression":
    case "anim-paired-data-independence":
      return buildPairedDataPanel(params, config);
    case "anim-probability-events":
      return buildProbabilityEventsPanel(params, config);
    case "anim-probability-classical":
      return buildClassicalProbabilityPanel(params, config);
    case "anim-probability-independence":
      return buildProbabilityIndependencePanel(params, config);
    case "anim-probability-normal":
      return buildProbabilityNormalPanel(params, config);
    case "anim-probability-distribution":
      return buildProbabilityDistributionPanel(params, config);
    case "anim-probability-bayes":
      return buildProbabilityBayesPanel(params, config);
    case "anim-probability-markov":
      return buildProbabilityMarkovPanel(params, config);
    case "anim-probability-counting":
      return buildProbabilityCountingPanel(params, config);
    case "anim-combinatorics-models":
      return buildCombinatoricsModelsPanel(params, config);
    case "anim-stat-sampling-features":
      return buildStatSamplingFeaturesPanel(params, config);
    case "anim-exp-log-compare":
      return buildExpLogComparePanel(params, config);
    case "anim-func-growth-modeling":
      return buildFuncGrowthModelingPanel(params, config);
    case "anim-gaokao-new-definition":
      return buildGaokaoNewDefinitionPanel(params, config);
    case "anim-nested-func-zeros":
      return buildNestedFuncZerosPanel(params, config);
    case "anim-ineq-multivar-extrema":
      return buildIneqMultivarExtremaPanel(params, config);
    case "anim-conic-asymmetric-vieta":
      return buildConicAsymmetricVietaPanel(params, config);
    case "anim-derivative-shift":
      return buildDerivativeShiftPanel(params, config);
    case "anim-derivative-transcendental":
      return buildTranscendentalPanel(params, config);
    case "anim-derivative-tangent-scaling":
      return buildTangentScalingPanel(
        params as unknown as import("./registries/tangentScaling").TangentScalingParams,
        config as import("./builders/tangentScaling").TangentScalingOptions,
      );
    case "anim-nike":
    case "anim-nike-standard":
    case "anim-nike-amgm":
    case "anim-nike-shifted":
      return buildNikePanel(params, config);
    case "anim-quadratic":
      return buildQuadraticPanel(params, config);
    case "anim-derivative-formulas":
      return buildDerivativeFormulasPanel(params, config);
    case "anim-derivative-operations":
      return buildDerivativeOperationsPanel(params, config);
    case "anim-derivative-chain":
      return buildDerivativeChainPanel(params, config);
    case "anim-derivative-optimization":
      return buildDerivativeOptimizationPanel(params, config);
    case "anim-derivative-tangent":
      return buildDerivativePanel(params, config);
    case "anim-derivative-monotonicity":
    case "anim-derivative-compare":
      return buildDerivativeMonotonicityQuantities(
        params,
        config as Parameters<typeof buildDerivativeMonotonicityQuantities>[1],
      );
    case "anim-derivative-inflection":
      return buildSecondDerivativePanel(params, config);
    case "anim-constant-single":
      return buildConstantSinglePanel(params, config);
    case "anim-constant-double":
      return buildConstantDoublePanel(params, config);
    case "anim-set-venn":
    case "anim-set-subset":
    case "anim-logic-conditions":
      return buildSetPanel(params, { ...config, animId });
    case "anim-logic-quantifiers":
      return buildQuantifiersPanel(
        params,
        config as Parameters<typeof buildQuantifiersPanel>[1],
      );
    case "anim-func-properties":
    case "anim-func-domain":
    case "anim-func-parity":
    case "anim-func-symmetry":
      return buildFuncPropertiesPanel(params, config);
    case "anim-func-explog":
    case "anim-func-exponential":
      return buildFuncExpLogPanel(params, {
        funcType: "exponential",
        ...config,
      });
    case "anim-func-logarithmic":
      return buildFuncExpLogPanel(params, {
        funcType: "logarithmic",
        ...config,
      });
    case "anim-func-power":
      return buildFuncExpLogPanel(params, { funcType: "power", ...config });
    case "anim-func-zero":
      return buildFuncZeroPanel(params);
    case "anim-func-transform":
      return buildFuncTransformPanel(params, config);
    case "anim-func-composite":
      return buildFuncCompositePanel(params, config);
    case "anim-solid-angle":
      return buildSpatialAnglePanel(params, config);
    case "anim-solid-distance":
      return buildSpatialDistancePanel(params, config);
    case "anim-solid-position":
      return buildLinePlaneRelationPanel(params, config);
    case "anim-solid-surface-relation":
      return buildSurfaceRelationPanel(params, config);
    case "anim-solid-section":
      return buildSectionPanel(params, config);
    case "anim-solid-ball":
      return buildCircumSpherePanel(params, config);
    case "anim-solid-ball-models":
      return buildPolyhedronSpherePanel(params, config);
    case "anim-solid-advanced-sphere":
      return buildAdvancedSpherePanel(params, config);
    case "anim-solid-rotation-body":
      return buildRotationBodyPanel(params, config);
    case "anim-solid-oblique-drawing":
      return buildObliqueDrawingPanel(params, config);
    case "anim-solid-pyramid-derivation":
      return buildPyramidDerivationPanel(params, config);
    case "anim-solid-sphere-derivation":
      return buildSphereDerivationPanel(params, config);
    case "anim-solid-axioms":
      return buildSolidAxiomsPanel(params, config);
    case "anim-solid-polyhedron":
      return buildPolyhedronFeaturesPanel(params, config);
    case "anim-solid-dynamic-locus":
      return buildSolidDynamicLocusPanel(params, config);
    case "anim-solid-folding":
      return buildSolidFoldingPanel(params, config);
    case "anim-solid-parametric":
    case "anim-solid-parametric-point":
    case "anim-parametric-point":
      return buildParametricPointPanel(params, config);
    case "anim-vector3d-basis":
      return buildVector3DBasisPanel(
        params,
        config as Parameters<typeof buildVector3DBasisPanel>[1],
      );
    case "anim-sequence":
    case "anim-sequence-arithmetic":
    case "anim-sequence-geom":
    case "anim-sequence-geometric":
    case "anim-sequence-recurrence":
    case "anim-sequence-sum":
    case "anim-sequence-models":
      return buildSequencePanel(params, config);
    case "anim-conic-definition":
      return buildConicDefinitionPanel(params, config);
    case "anim-conic-properties":
      return buildConicPropertiesPanel(params, config);
    case "anim-conic-parabola":
      return buildParabolaPanel(params, config);
    case "anim-parabola-archimedes":
      return buildParabolaArchimedesPanel(params, config);
    case "anim-conic-line":
      return buildConicLineMathQuantities(
        params,
        config as Parameters<typeof buildConicLineMathQuantities>[1],
      );
    case "anim-conic-param":
      return buildConicParamPanel(params, config);
    case "anim-conic-param-t":
      return buildLineParamTPanel(params, config);
    case "anim-line-equation":
      return buildLineEquationPanel(params, config);
    case "anim-circle-equation":
      return buildCircleEquationPanel(params, config);
    case "anim-line-circle":
      return buildLineCirclePanel(params, config);
    case "anim-circle-circle":
      return buildCircleCirclePanel(params, config);
    case "anim-trig-lines":
      return buildTrigLinesPanel(params, config);
    case "anim-radian-measure":
      return buildRadianMeasurePanel(params, config);
    case "anim-trig-transform":
      return buildTrigTransformPanel(params, config);
    case "anim-trig-model":
      return buildTrigModelPanel(params, config);
    case "anim-triangle-solve":
      return buildTriangleSolvePanel(params, config);
    case "anim-vector-linear":
      return buildVectorLinearPanel(params, config);
    case "anim-vector-dot-product":
      return buildVectorDotProductPanel(params, config);
    case "anim-vector-basis":
      return buildVectorBasisPanel(params, config);
    case "anim-vector-polarization-apollonius":
      return buildVectorPolarizationApolloniusPanel(params, config);
    case "anim-conic-homogenization":
      return buildConicHomogenizationPanel(params, config);
    case "anim-conic-locus-invariants":
      return buildConicLocusInvariantsPanel(params, config);
    case "anim-ineq-basic":
    case "anim-inequality-basic":
      return buildInequalityBasicPanel(params, config);
    default:
      return EMPTY;
  }
}
