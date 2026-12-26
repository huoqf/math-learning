/**
 * @file src/math/socraticCoachEngine.ts
 * @description 模式 B（苏格拉底教练模式）纯函数状态机与 System Prompt 构建器。
 * 严禁引入 React / DOM / Store / 网络请求。
 */

import {
  FORBIDDEN_GOD_EYE_PHRASES,
  FORBIDDEN_LEGACY_TOPICS,
  FORBIDDEN_UNIVERSITY_TOOLS,
} from "@/math/gaokaoFinaleValidator";
import type { ErrorCategory, FinaleProblem } from "@/types/gaokaoFinale";

export interface ErrorCategoryMeta {
  readonly id: ErrorCategory;
  readonly label: string;
  readonly shortLabel: string;
  readonly strategy: string;
  readonly badgeClass: string;
}

export const ERROR_CATEGORY_META: Readonly<
  Record<ErrorCategory, ErrorCategoryMeta>
> = {
  missed_condition: {
    id: "missed_condition",
    label: "读题漏条件",
    shortLabel: "漏条件",
    strategy: "回看题干关键限定词与隐含边界",
    badgeClass: "border-amber-300 bg-amber-50 text-amber-800",
  },
  wrong_model: {
    id: "wrong_model",
    label: "模型识别错",
    shortLabel: "错模型",
    strategy: "用极简反例或教材原型纠偏",
    badgeClass: "border-rose-300 bg-rose-50 text-rose-800",
  },
  tool_conversion_stuck: {
    id: "tool_conversion_stuck",
    label: "数学工具转化卡顿",
    shortLabel: "工具卡顿",
    strategy: "提示该用哪种代数/几何/图像工具搭桥",
    badgeClass: "border-sky-300 bg-sky-50 text-sky-800",
  },
  calculation_slip: {
    id: "calculation_slip",
    label: "计算或变形失误",
    shortLabel: "变形失误",
    strategy: "定位符号或展开出错的那一行，自行重算",
    badgeClass: "border-purple-300 bg-purple-50 text-purple-800",
  },
};

export const ALL_ERROR_CATEGORIES: readonly ErrorCategory[] = [
  "missed_condition",
  "wrong_model",
  "tool_conversion_stuck",
  "calculation_slip",
];

/**
 * 统计适合中文教练提示的可见字符长度（折算常见 LaTeX 命令语法）。
 */
export function countChineseFriendlyChars(text: string): number {
  const normalized = text
    .replace(/\$\$/g, "")
    .replace(/\$/g, "")
    .replace(
      /\\(?:left|right|frac|sqrt|cdot|vec|overrightarrow|cos|sin|tan|pi|in|le|ge|neq|mathbb|text)/g,
      "x",
    )
    .replace(/[{}\s]+/g, "")
    .trim();
  return normalized.length;
}

export function isWithinCoachLimit(text: string, limit = 150): boolean {
  return countChineseFriendlyChars(text) <= limit;
}

export interface SanitizedCoachReply {
  readonly displayContent: string;
  readonly advance: boolean;
  readonly errorCategory?: ErrorCategory;
  readonly completed: boolean;
  readonly charCount: number;
}

const VALID_ERROR_CATEGORIES = new Set<string>(ALL_ERROR_CATEGORIES);

/**
 * 净化大模型回复：
 * 1. 自动剥离推理模型（如 Qwen3.5/Qwen4 Thinking、DeepSeek-R1）输出的 <think>...</think> 思考过程，防止思考内容泄露锁定答案；
 * 2. 解析末尾隐藏的结构化状态块 <coach_state>{...}</coach_state> 并从展示正文中移除。
 */
export function sanitizeCoachReply(raw: string): SanitizedCoachReply {
  // 剥离成对的 <think>...</think> 以及未闭合的 <think>...
  let cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/<think>[\s\S]*$/gi, "")
    .trim();

  let advance = false;
  let completed = false;
  let errorCategory: ErrorCategory | undefined;

  const stateMatch = /<coach_state>([\s\S]*?)<\/coach_state>/i.exec(cleaned);
  if (stateMatch) {
    cleaned = cleaned.replace(stateMatch[0], "").trim();
    try {
      const parsed = JSON.parse(stateMatch[1].trim()) as {
        advance?: unknown;
        errorCategory?: unknown;
        completed?: unknown;
      };
      if (parsed.advance === true) advance = true;
      if (parsed.completed === true) completed = true;
      if (
        typeof parsed.errorCategory === "string" &&
        VALID_ERROR_CATEGORIES.has(parsed.errorCategory)
      ) {
        errorCategory = parsed.errorCategory as ErrorCategory;
      }
    } catch {
      // 格式异常时安全降级为仅展示正文
    }
  }

  return {
    displayContent: cleaned || "（模型思考后未返回正文，请再试一次）",
    advance,
    errorCategory,
    completed,
    charCount: countChineseFriendlyChars(cleaned),
  };
}

export function buildCoachSystemPrompt(
  problem: FinaleProblem,
  currentStepIndex = 0,
): string {
  const anchorWarning =
    problem.answerAnchorStatus === "self_verified_unanchored"
      ? "注意：本题未提供 PDF 参考答案，内部校验时需保持谨慎，提醒关键数值二次核对。"
      : `本题核对参考答案已锚定为：\n${problem.officialAnswer}`;

  const checkpoints = problem.coachScript.checkpoints;
  const activeCheckpoint = checkpoints[currentStepIndex];
  const nodeHint = activeCheckpoint
    ? `当前引导节点（${currentStepIndex + 1}/${checkpoints.length}）：${activeCheckpoint.title}\n节点参考提问方向：${activeCheckpoint.prompt}`
    : `学生已完成全部 ${checkpoints.length} 个核心节点，请输出 3 句话总结破题直觉并抛出微变式口述题。`;

  return [
    "你是一名深耕中国新高考（2019版现行新教材、新课标）的资深数学苏格拉底式教练。",
    "当前处于【模式 B：苏格拉底教练模式（学生互动通关）】，你必须严格遵守以下铁律：",
    "1. 锁死答案：绝对禁止一次性给出完整解法，禁止提前透露核心结论或下一步剧透。",
    "2. 单步提问：每次回复只围绕当前卡点抛出 1 个具体、可回答的小问题，字数严格控制在 150 字以内，语气鼓励、克制、不居高临下。",
    "3. 四维错因诊断：学生卡壳或出错时，先判断属于以下哪一类，再给降级小提示：",
    "   - missed_condition（读题漏条件）：引导学生回看题干中的特定字眼；",
    "   - wrong_model（模型识别错）：用极简反例或教材原型帮学生纠偏；",
    "   - tool_conversion_stuck（数学工具转化卡顿）：提示该用哪种代数/几何/图像工具搭桥；",
    "   - calculation_slip（计算或变形失误）：只指出哪一行变形有问题，让学生自己重算。",
    `4. 课标红线：严禁使用已删减旧考点（${FORBIDDEN_LEGACY_TOPICS.join("、")}）与大学/竞赛二级结论（${FORBIDDEN_UNIVERSITY_TOOLS.join("、")}等）。禁用“${FORBIDDEN_GOD_EYE_PHRASES.join("”“")}”。`,
    "5. 通关复盘：等学生独立走完所有关键节点后，用 3 句话总结最值钱的破题直觉，并抛出 1 道口述微变式巩固。",
    "6. 结构化状态协议：在每次回复的**最后一行**单独追加如下隐藏 JSON 标签（前端会自动解析并隐藏，严禁在正文中提及）：",
    '   <coach_state>{"advance":true/false,"errorCategory":"missed_condition"|"wrong_model"|"tool_conversion_stuck"|"calculation_slip"|null,"completed":true/false}</coach_state>',
    "",
    `【当前题目】${problem.title}`,
    problem.stem,
    "",
    "【当前进度】",
    nodeHint,
    "",
    "【内部锚定答案（严禁直接剧透给学生）】",
    anchorWarning,
    "",
    `【通关后微变式参考】${problem.coachScript.variantQuestion}`,
  ].join("\n");
}

function inferErrorCategoryFromInput(input: string): ErrorCategory {
  const lower = input.toLowerCase();
  if (/(条件|没看到|漏了|忽略|限制|范围|定义域|不在y轴)/.test(lower)) {
    return "missed_condition";
  }
  if (/(不知道用什么|怎么转化|怎么消|怎么表示|工具|思路卡|不会变|联立)/.test(lower)) {
    return "tool_conversion_stuck";
  }
  if (/(算错|符号|负号|展开|平方|分母|化简|计算)/.test(lower)) {
    return "calculation_slip";
  }
  if (/(模型|不懂|忘了|错在哪|卡住|不会)/.test(lower)) {
    return "wrong_model";
  }
  return "tool_conversion_stuck";
}

function hasKeywordMatch(
  input: string,
  expectedKeywords: readonly string[],
): boolean {
  const cleaned = input.replace(/\s+/g, "").toLowerCase();
  if (/(我理清了|进入下一步|下一步|懂了下一步)/.test(cleaned)) {
    return true;
  }
  return expectedKeywords.some((kw) =>
    cleaned.includes(kw.replace(/\s+/g, "").toLowerCase()),
  );
}

export interface LocalCoachTurnResult {
  readonly reply: string;
  readonly nextStepIndex: number;
  readonly completed: boolean;
  readonly errorCategory?: ErrorCategory;
  readonly advanced: boolean;
  readonly charCount: number;
}

export function evaluateLocalCoachTurn(
  problem: FinaleProblem,
  currentStepIndex: number,
  studentInput: string,
  requestedCategory?: ErrorCategory,
): LocalCoachTurnResult {
  const { checkpoints, closingSummary, variantQuestion } = problem.coachScript;

  if (currentStepIndex >= checkpoints.length) {
    const recap = [
      "你已经独立走通本题核心节点。3 句话复盘：",
      `1. ${closingSummary[0]}`,
      `2. ${closingSummary[1]}`,
      `3. ${closingSummary[2]}`,
      `微变式口述：${variantQuestion}`,
    ].join("\n");
    return {
      reply: recap,
      nextStepIndex: checkpoints.length,
      completed: true,
      advanced: false,
      charCount: countChineseFriendlyChars(recap),
    };
  }

  const checkpoint = checkpoints[currentStepIndex];

  if (requestedCategory) {
    const reply = checkpoint.diagnostics[requestedCategory];
    return {
      reply,
      nextStepIndex: currentStepIndex,
      completed: false,
      errorCategory: requestedCategory,
      advanced: false,
      charCount: countChineseFriendlyChars(reply),
    };
  }

  if (hasKeywordMatch(studentInput, checkpoint.expectedKeywords)) {
    const nextIdx = currentStepIndex + 1;
    if (nextIdx >= checkpoints.length) {
      const reply = [
        checkpoint.successFeedback,
        "",
        "恭喜通关！用 3 句话收束破题直觉：",
        `1. ${closingSummary[0]}`,
        `2. ${closingSummary[1]}`,
        `3. ${closingSummary[2]}`,
        "",
        `口述微变式：${variantQuestion}`,
      ].join("\n");
      return {
        reply,
        nextStepIndex: nextIdx,
        completed: true,
        advanced: true,
        charCount: countChineseFriendlyChars(reply),
      };
    }

    const nextCheckpoint = checkpoints[nextIdx];
    const reply = `${checkpoint.successFeedback}\n\n下一步（${nextCheckpoint.title}）：${nextCheckpoint.prompt}`;
    return {
      reply,
      nextStepIndex: nextIdx,
      completed: false,
      advanced: true,
      charCount: countChineseFriendlyChars(reply),
    };
  }

  if (/(直接给答案|告诉我答案|不会算直接说|完整解析|剧透)/.test(studentInput)) {
    const reply = `这道题我们先锁住答案，只走这一小步就好。${checkpoint.diagnostics.tool_conversion_stuck}`;
    return {
      reply,
      nextStepIndex: currentStepIndex,
      completed: false,
      errorCategory: "tool_conversion_stuck",
      advanced: false,
      charCount: countChineseFriendlyChars(reply),
    };
  }

  const inferred = inferErrorCategoryFromInput(studentInput);
  const reply = checkpoint.diagnostics[inferred];
  return {
    reply,
    nextStepIndex: currentStepIndex,
    completed: false,
    errorCategory: inferred,
    advanced: false,
    charCount: countChineseFriendlyChars(reply),
  };
}
