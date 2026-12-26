/**
 * @file src/math/gaokaoFinaleValidator.ts
 * @description 2019 版新课标红线、禁用大学结论隔离、禁用上帝视角词与答案锚定校验器（纯函数）。
 * 严禁引入 React / DOM / Store / 副作用。
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

// audit-disable-next-line discipline/no-beyond-syllabus-terms
export const FORBIDDEN_LEGACY_TOPICS = ["三视图", "线性规划", "极坐标", "参数方程"] as const;

// audit-disable-next-line discipline/no-beyond-syllabus-terms
export const FORBIDDEN_UNIVERSITY_TOOLS = ["洛必达", "泰勒展开", "琴生不等式", "拉格朗日中值", "柯西中值", "斯托尔兹"] as const;

export const FORBIDDEN_GOD_EYE_PHRASES = [
  "显然可得",
  "易知",
  "巧妙构造",
  "不难发现",
] as const;

export type RedlineViolationKind =
  | "legacy_topic"
  | "university_tool_in_main_step"
  | "god_eye_phrase"
  | "structure";

export interface RedlineIssue {
  readonly kind: RedlineViolationKind;
  readonly location: string;
  readonly token?: string;
  readonly message: string;
}

export interface RedlineValidationReport {
  readonly passed: boolean;
  readonly errors: readonly RedlineIssue[];
  readonly warnings: readonly string[];
  readonly decisiveMoveCount: number;
  readonly isolatedExtensionCount: number;
}

function scanTextField(
  text: string,
  location: string,
  errors: RedlineIssue[],
  options: { checkUniversityTools: boolean },
): void {
  for (const term of FORBIDDEN_LEGACY_TOPICS) {
    if (text.includes(term)) {
      errors.push({
        kind: "legacy_topic",
        location,
        token: term,
        message: `检测到已删减旧考点「${term}」，不得作为新高考标准解法`,
      });
    }
  }

  if (options.checkUniversityTools) {
    for (const tool of FORBIDDEN_UNIVERSITY_TOOLS) {
      if (text.includes(tool)) {
        errors.push({
          kind: "university_tool_in_main_step",
          location,
          token: tool,
          message: `主步骤混入超纲/大学结论「${tool}」，必须移入 extensionNote 并显式隔离`,
        });
      }
    }
  }

  for (const phrase of FORBIDDEN_GOD_EYE_PHRASES) {
    if (text.includes(phrase)) {
      errors.push({
        kind: "god_eye_phrase",
        location,
        token: phrase,
        message: `检测到“上帝视角”跳跃词「${phrase}」，请写清常规思路卡点与转化动机`,
      });
    }
  }
}

export function validateProblemRedlines(
  problem: FinaleProblem,
): RedlineValidationReport {
  const errors: RedlineIssue[] = [];
  const warnings: string[] = [];

  const { onion, conditionTable, logicSteps, hintCards, microVariant } =
    problem.deconstruction;

  onion.baseModels.forEach((item, idx) => {
    scanTextField(
      `${item.name} ${item.textbookModule} ${item.coreIdea}`,
      `onion.baseModels[${idx}]`,
      errors,
      { checkUniversityTools: true },
    );
  });
  onion.stitchingPoints.forEach((text, idx) => {
    scanTextField(text, `onion.stitchingPoints[${idx}]`, errors, {
      checkUniversityTools: true,
    });
  });
  onion.disguises.forEach((text, idx) => {
    scanTextField(text, `onion.disguises[${idx}]`, errors, {
      checkUniversityTools: true,
    });
  });

  conditionTable.forEach((row, idx) => {
    scanTextField(
      `${row.signal} ${row.triggeredModel} ${row.hiddenTrap} ${row.firstAction}`,
      `conditionTable[${idx}]`,
      errors,
      { checkUniversityTools: true },
    );
  });

  let decisiveMoveCount = 0;
  let isolatedExtensionCount = 0;

  logicSteps.forEach((step, idx) => {
    const loc = `logicSteps[${idx}](${step.id})`;
    scanTextField(step.title, `${loc}.title`, errors, {
      checkUniversityTools: true,
    });
    scanTextField(step.derivation, `${loc}.derivation`, errors, {
      checkUniversityTools: true,
    });
    if (step.motivation) {
      scanTextField(step.motivation, `${loc}.motivation`, errors, {
        checkUniversityTools: true,
      });
    }
    if (step.isDecisiveMove) {
      decisiveMoveCount += 1;
      if (!step.motivation || step.motivation.trim().length < 10) {
        errors.push({
          kind: "structure",
          location: `${loc}.motivation`,
          message: "标为“胜负手”的步骤必须附带具体的思考动机说明",
        });
      }
    }
    if (step.extensionNote && step.extensionNote.trim().length > 0) {
      isolatedExtensionCount += 1;
      scanTextField(step.extensionNote, `${loc}.extensionNote`, errors, {
        checkUniversityTools: false,
      });
    }
  });

  if (decisiveMoveCount < 1 || decisiveMoveCount > 2) {
    warnings.push(
      `建议每道压轴题标注 1–2 个“破题胜负手”，当前标注了 ${decisiveMoveCount} 个`,
    );
  }

  if (hintCards.length < 3 || hintCards.length > 4) {
    errors.push({
      kind: "structure",
      location: "hintCards",
      message: `阶梯提示卡数量应为 3–4 张，当前为 ${hintCards.length} 张`,
    });
  }
  hintCards.forEach((card, idx) => {
    scanTextField(`${card.stage} ${card.prompt}`, `hintCards[${idx}]`, errors, {
      checkUniversityTools: true,
    });
    if (idx > 0 && card.level <= hintCards[idx - 1].level) {
      errors.push({
        kind: "structure",
        location: `hintCards[${idx}].level`,
        message: "阶梯提示卡 level 必须严格递增",
      });
    }
  });

  scanTextField(
    `${microVariant.title} ${microVariant.statement} ${microVariant.oralRequirement} ${microVariant.referenceApproach}`,
    "microVariant",
    errors,
    { checkUniversityTools: true },
  );

  if (problem.answerAnchorStatus === "self_verified_unanchored") {
    warnings.push("未提供官方标准答案，关键数值与临界条件请二次核对");
  } else if (
    problem.answerAnchorStatus === "official_with_pdf_typo_fixed" &&
    (!problem.answerAnchorNote || problem.answerAnchorNote.trim().length === 0)
  ) {
    warnings.push("已标记修复 PDF 笔误，建议在 answerAnchorNote 中写明修正细节");
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    decisiveMoveCount,
    isolatedExtensionCount,
  };
}
