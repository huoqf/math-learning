/**
 * @file src/types/gaokaoFinale.ts
 * @description 跨学科（数学/物理/化学）可复用的高考压轴题双向拆解与苏格拉底教练类型定义。
 */

export type Subject = "math" | "physics" | "chemistry";

export type MathTopic =
  | "function-derivative"
  | "conic-section"
  | "sequence"
  | "solid-geometry"
  | "probability-statistics"
  | "trigonometry-vector"
  | "new-definition";

export type FinaleQuestionCategory = "free-response" | "objective-finale";

export type PaperSeries = "paper-1" | "paper-2";

export type FinaleMaterialRole = "core" | "extended-reference";

export type FinaleQuestionFormat =
  | "free-response"
  | "single-choice"
  | "multi-choice"
  | "fill-blank";

/**
 * 参考答案核对锚定状态：
 * 注意此处的锚定指对照本地 `高考真题/` PDF 卷原页并完成独立数学验算，并非教育部考试院官方原件。
 */
export type AnswerAnchorStatus =
  | "pdf_verified"
  | "pdf_typo_fixed"
  | "self_verified_unanchored";

export type ErrorCategory =
  | "missed_condition"
  | "wrong_model"
  | "tool_conversion_stuck"
  | "calculation_slip";

export type CoachMode = "deconstruct" | "coach";

export type CoachProviderMode = "local" | "openai-compatible";

export type LlmConnectionStatus =
  | "unconfigured"
  | "checking"
  | "connected"
  | "error";

export interface LlmConnectionInfo {
  readonly status: LlmConnectionStatus;
  readonly latencyMs?: number;
  readonly error?: string;
  readonly availableModels?: readonly string[];
  readonly checkedAt?: number;
}

export interface LlmConfig {
  readonly baseUrl: string;
  readonly apiKey: string;
  readonly model: string;
}

export interface CoachMessage {
  readonly id: string;
  readonly role: "coach" | "student" | "system";
  readonly content: string;
  readonly timestamp: number;
  readonly errorCategory?: ErrorCategory;
  readonly checkpointIndex?: number;
  readonly charCount?: number;
}

export interface ProblemCoachSession {
  readonly problemId: string;
  readonly currentStepIndex: number;
  readonly completed: boolean;
  readonly messages: readonly CoachMessage[];
  readonly diagnosticHistory: readonly ErrorCategory[];
}

export interface BaseModelItem {
  readonly name: string;
  readonly textbookModule: string;
  readonly coreIdea: string;
  /** 可选：关联站内动态可视化实验室路由（必须存在于 routeEntries.ts） */
  readonly relatedRoute?: string;
  readonly relatedRouteLabel?: string;
}

export interface OnionDeconstruction {
  readonly baseModels: readonly BaseModelItem[];
  readonly stitchingPoints: readonly string[];
  readonly disguises: readonly string[];
}

export interface ConditionTranslationRow {
  readonly signal: string;
  readonly triggeredModel: string;
  readonly hiddenTrap: string;
  readonly firstAction: string;
}

export interface LogicSkeletonStep {
  readonly id: string;
  readonly title: string;
  readonly scorePoint?: string;
  readonly derivation: string;
  readonly isDecisiveMove?: boolean;
  /** 胜负手或关键转化的动机说明（严禁上帝视角跳跃） */
  readonly motivation?: string;
  /** 拓展/验证思路（显式隔离，不可直接写入大题步骤） */
  readonly extensionNote?: string;
}

export interface SocraticHintCard {
  readonly level: 1 | 2 | 3 | 4;
  readonly stage: string;
  readonly prompt: string;
}

export interface MicroVariantItem {
  readonly title: string;
  readonly statement: string;
  readonly oralRequirement: string;
  readonly referenceApproach: string;
}

export interface CoachCheckpoint {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly expectedKeywords: readonly string[];
  readonly successFeedback: string;
  readonly diagnostics: Readonly<Record<ErrorCategory, string>>;
}

export interface CoachScript {
  readonly openingMessage: string;
  readonly checkpoints: readonly CoachCheckpoint[];
  /** 严格 3 句话总结最值钱的破题直觉 */
  readonly closingSummary: readonly [string, string, string];
  readonly variantQuestion: string;
}

export interface FinaleDeconstruction {
  readonly onion: OnionDeconstruction;
  readonly conditionTable: readonly ConditionTranslationRow[];
  readonly logicSteps: readonly LogicSkeletonStep[];
  readonly hintCards: readonly SocraticHintCard[];
  readonly microVariant: MicroVariantItem;
}

export interface FinaleProblem {
  readonly id: string;
  readonly subject: Subject;
  readonly year: number;
  readonly paper: string;
  readonly questionNumber: number;
  readonly totalScore: number;
  readonly category: FinaleQuestionCategory;
  readonly questionFormat: FinaleQuestionFormat;
  readonly paperSeries?: PaperSeries;
  readonly materialRole?: FinaleMaterialRole;
  readonly title: string;
  readonly topic: MathTopic;
  readonly topicLabel: string;
  readonly difficulty: 1 | 2 | 3 | 4 | 5;
  readonly textbookVersion: string;
  readonly sourcePdf: string;
  readonly sourcePages: string;
  readonly stem: string;
  /** 核对锚定的参考答案（字段名沿用 officialAnswer 以保持兼容） */
  readonly officialAnswer: string;
  readonly answerAnchorStatus: AnswerAnchorStatus;
  readonly answerAnchorNote?: string;
  readonly deconstruction: FinaleDeconstruction;
  readonly coachScript: CoachScript;
}

export interface PdfArchiveItem {
  readonly filename: string;
  readonly year: number;
  readonly paper: string;
  readonly paperSeries: PaperSeries;
  readonly materialRole: FinaleMaterialRole;
  readonly status: "partial" | "pending" | "complete";
  readonly ingestedProblemIds: readonly string[];
  readonly note: string;
}
