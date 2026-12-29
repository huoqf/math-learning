import { describe, expect, it } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import katex from "katex";
import { FINALE_PROBLEMS, PDF_ARCHIVE_CATALOG } from "@/data/gaokaoFinale";
import { isValidVisualLabRoute } from "@/data/gaokaoFinale/visualLabs";
import { PATH_TO_LABEL } from "@/data/routeEntries";
import {
  EXTENDED_REFERENCE_BADGE,
  filterFinaleProblems,
  getAvailableYears,
  getCategoryCounts,
  getPaperSeriesCounts,
  getQuestionFormatMeta,
  getTopicSummaries,
  groupProblemsByTopic,
  groupProblemsByYearPaper,
  isExtendedReferenceProblem,
} from "@/math/gaokaoFinaleIndex";
import { validateProblemRedlines } from "@/math/gaokaoFinaleValidator";
import {
  ALL_ERROR_CATEGORIES,
  buildCoachSystemPrompt,
  countChineseFriendlyChars,
  evaluateLocalCoachTurn,
  isWithinCoachLimit,
  sanitizeCoachReply,
} from "@/math/socraticCoachEngine";
import type { FinaleProblem, LogicSkeletonStep } from "@/types/gaokaoFinale";

function cloneProblem(problem: FinaleProblem): FinaleProblem {
  return JSON.parse(JSON.stringify(problem)) as FinaleProblem;
}

function withFirstStep(
  problem: FinaleProblem,
  patch: Partial<LogicSkeletonStep>,
): FinaleProblem {
  const steps = [...problem.deconstruction.logicSteps];
  steps[0] = { ...steps[0], ...patch };
  return {
    ...problem,
    deconstruction: { ...problem.deconstruction, logicSteps: steps },
  };
}

describe("gaokaoFinale 红线校验器与题库契约", () => {
  it("已录入的高考压轴真题全部通过 2019 新课标红线校验（0 errors）", () => {
    for (const problem of FINALE_PROBLEMS) {
      const report = validateProblemRedlines(problem);
      expect(
        report.errors,
        `${problem.id} 存在红线违规: ${JSON.stringify(report.errors)}`,
      ).toEqual([]);
      expect(report.passed).toBe(true);
      expect(report.decisiveMoveCount).toBeGreaterThanOrEqual(1);
      expect(report.decisiveMoveCount).toBeLessThanOrEqual(2);
    }
  });

  it("所有底层母题的 relatedRoute 与 visualLinks 均真实有效", () => {
    for (const problem of FINALE_PROBLEMS) {
      for (const model of problem.deconstruction.onion.baseModels) {
        if (model.relatedRoute) {
          expect(
            PATH_TO_LABEL[model.relatedRoute],
            `${problem.id} 的母题「${model.name}」引用了不存在的路由 ${model.relatedRoute}`,
          ).toBeTruthy();
        }
      }
      for (const link of problem.deconstruction.visualLinks ?? []) {
        expect(
          isValidVisualLabRoute(link.route, PATH_TO_LABEL),
          `${problem.id} 的主路线 visualLinks 引用了无效路由 ${link.route}`,
        ).toBe(true);
      }
      for (const alt of problem.deconstruction.alternativeSolutions ?? []) {
        for (const model of alt.onion?.baseModels ?? []) {
          if (model.relatedRoute) {
            expect(
              PATH_TO_LABEL[model.relatedRoute],
              `${problem.id}/${alt.id} 的母题「${model.name}」引用了不存在的路由 ${model.relatedRoute}`,
            ).toBeTruthy();
          }
        }
        for (const link of alt.visualLinks ?? []) {
          expect(
            isValidVisualLabRoute(link.route, PATH_TO_LABEL),
            `${problem.id}/${alt.id} 的 visualLinks 引用了无效路由 ${link.route}`,
          ).toBe(true);
        }
      }
    }
  });

  it("拦截已删减旧考点与上帝视角跳跃词，主步骤拦截大学结论但在 extensionNote 中放行", () => {
    const base = cloneProblem(FINALE_PROBLEMS[0]);

    // audit-disable-next-line discipline/no-beyond-syllabus-terms
    const legacyBad = withFirstStep(base, {
      derivation: "此处改用极坐标求解。",
    });
    expect(
      validateProblemRedlines(legacyBad).errors.some(
        (e) => e.kind === "legacy_topic",
      ),
    ).toBe(true);

    const godEyeBad = withFirstStep(base, { derivation: "显然可得结论成立。" });
    expect(
      validateProblemRedlines(godEyeBad).errors.some(
        (e) => e.kind === "god_eye_phrase",
      ),
    ).toBe(true);

    // audit-disable-next-line discipline/no-beyond-syllabus-terms
    const mainStepUniBad = withFirstStep(base, {
      derivation: "用洛必达法则求导。",
    });
    expect(
      validateProblemRedlines(mainStepUniBad).errors.some(
        (e) => e.kind === "university_tool_in_main_step",
      ),
    ).toBe(true);

    // audit-disable-next-line discipline/no-beyond-syllabus-terms
    const isolatedOk = withFirstStep(base, {
      extensionNote: "选填题可用泰勒展开验证。",
    });
    expect(validateProblemRedlines(isolatedOk).passed).toBe(true);
  });

  it("未锚定参考答案时触发二次核对警告", () => {
    const base = cloneProblem(FINALE_PROBLEMS[0]);
    const report = validateProblemRedlines({
      ...base,
      answerAnchorStatus: "self_verified_unanchored",
    });
    expect(report.warnings.some((w) => w.includes("未提供参考答案"))).toBe(
      true,
    );
  });

  it("answerAnchorNote、step.title 与 oralRequirement 中不得裸露未用 $...$ 包裹的 ASCII 上下标", () => {
    const stripInlineLatex = (s: string) => s.replace(/\$[^$]+\$/g, "");
    const rawMathPattern = /[A-Za-z]_\d|\)\^\d|[a-zA-Z]\^\d/;
    for (const problem of FINALE_PROBLEMS) {
      if (problem.answerAnchorNote) {
        expect(
          rawMathPattern.test(stripInlineLatex(problem.answerAnchorNote)),
          `${problem.id} answerAnchorNote 存在裸露上下标: ${problem.answerAnchorNote}`,
        ).toBe(false);
      }
      for (const step of problem.deconstruction.logicSteps) {
        expect(
          rawMathPattern.test(stripInlineLatex(step.title)),
          `${problem.id} step.title(${step.id}) 存在裸露上下标: ${step.title}`,
        ).toBe(false);
      }
      expect(
        rawMathPattern.test(
          stripInlineLatex(problem.deconstruction.microVariant.oralRequirement),
        ),
        `${problem.id} oralRequirement 存在裸露上下标`,
      ).toBe(false);
    }
  });
});

describe("socraticCoachEngine 模式 B 教练状态机", () => {
  it("生成的 System Prompt 包含锁死答案、150 字上限与四维错因诊断铁律", () => {
    const prompt = buildCoachSystemPrompt(FINALE_PROBLEMS[0]);
    expect(prompt).toContain("锁死答案");
    expect(prompt).toContain("150 字以内");
    expect(prompt).toContain("读题漏条件");
    expect(prompt).toContain("模型识别错");
    expect(prompt).toContain("数学工具转化卡顿");
    expect(prompt).toContain("计算或变形失误");
  });

  it("所有节点的提问与四维错因降级提示严格控制在 150 字以内", () => {
    for (const problem of FINALE_PROBLEMS) {
      expect(problem.coachScript.closingSummary).toHaveLength(3);
      for (const cp of problem.coachScript.checkpoints) {
        expect(
          isWithinCoachLimit(cp.prompt, 150),
          `${problem.id}/${cp.id} prompt 超长: ${countChineseFriendlyChars(cp.prompt)}`,
        ).toBe(true);
        for (const cat of ALL_ERROR_CATEGORIES) {
          const hint = cp.diagnostics[cat];
          expect(
            isWithinCoachLimit(hint, 150),
            `${problem.id}/${cp.id}/${cat} hint 超长: ${countChineseFriendlyChars(hint)}`,
          ).toBe(true);
        }
      }
    }
  });

  it("请求错因诊断时不剧透不推进，走完全部节点后输出 3 句话复盘与微变式", () => {
    const problem = FINALE_PROBLEMS[0];
    const stuck = evaluateLocalCoachTurn(
      problem,
      0,
      "我卡住了",
      "missed_condition",
    );
    expect(stuck.advanced).toBe(false);
    expect(stuck.nextStepIndex).toBe(0);
    expect(stuck.errorCategory).toBe("missed_condition");

    let step = 0;
    let completed = false;
    let lastReply = "";
    while (!completed) {
      const res = evaluateLocalCoachTurn(problem, step, "我理清了，进入下一步");
      step = res.nextStepIndex;
      completed = res.completed;
      lastReply = res.reply;
    }
    expect(completed).toBe(true);
    expect(lastReply).toContain("3 句话");
    expect(lastReply).toContain("口述微变式");
  });

  it("sanitizeCoachReply 剥离 <think> 思考过程并安全解析 <coach_state> 协议块", () => {
    const raw = [
      "<think>内部推理：答案是 3√3，千万不能提前透露给学生。</think>",
      "先别急着求最大值，试试写出 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}$ 中 $\\lambda$ 的表达式？",
      '<coach_state>{"advance":true,"errorCategory":"missed_condition","completed":false}</coach_state>',
    ].join("\n");

    const parsed = sanitizeCoachReply(raw);
    expect(parsed.displayContent).not.toContain("think");
    expect(parsed.displayContent).not.toContain("3√3");
    expect(parsed.displayContent).not.toContain("coach_state");
    expect(parsed.advance).toBe(true);
    expect(parsed.errorCategory).toBe("missed_condition");
    expect(parsed.completed).toBe(false);

    // 异常 JSON 容错降级
    const broken = sanitizeCoachReply(
      "请再检查一下符号。<coach_state>{broken json</coach_state>",
    );
    expect(broken.displayContent).toBe("请再检查一下符号。");
    expect(broken.advance).toBe(false);
    expect(broken.errorCategory).toBeUndefined();
    expect(broken.completed).toBe(false);

    // 未闭合 <think> 标签也不得泄露思考内容
    const unclosed = sanitizeCoachReply("再想一步。<think>泄露的草稿");
    expect(unclosed.displayContent).toBe("再想一步。");
  });
});

describe("gaokaoFinale 题库规模、双维度索引与字号防回归", () => {
  it("题库包含 114 道跨 2023–2026 四年、全部 7 个知识专题的真题（35 大题 + 24 选填小压轴 + 55 选填基础/中档）", () => {
    expect(FINALE_PROBLEMS).toHaveLength(114);
    expect(getAvailableYears(FINALE_PROBLEMS)).toEqual([
      2026, 2025, 2024, 2023,
    ]);
    expect(getTopicSummaries(FINALE_PROBLEMS)).toHaveLength(7);

    const counts = getCategoryCounts(FINALE_PROBLEMS);
    expect(counts).toEqual({
      total: 114,
      freeResponse: 35,
      objectiveFinale: 24,
      objectiveRegular: 55,
    });

    const formats = new Set(FINALE_PROBLEMS.map((p) => p.questionFormat));
    expect(formats).toEqual(
      new Set(["free-response", "single-choice", "multi-choice", "fill-blank"]),
    );
    expect(getQuestionFormatMeta("free-response").label).toBe("解答大题");
    expect(getQuestionFormatMeta("single-choice").label).toBe("单选小压轴");
    expect(getQuestionFormatMeta("multi-choice").label).toBe("多选小压轴");
    expect(getQuestionFormatMeta("fill-blank").label).toBe("填空小压轴");
    expect(
      getQuestionFormatMeta("single-choice", "objective-regular").label,
    ).toBe("单选题");
    expect(
      getQuestionFormatMeta("multi-choice", "objective-regular").label,
    ).toBe("多选题");
    expect(getQuestionFormatMeta("fill-blank", "objective-regular").label).toBe(
      "填空题",
    );
    expect(
      getQuestionFormatMeta("single-choice", "objective-finale").label,
    ).toBe("单选小压轴");
  });

  it("按年份/试卷分组：年份降序、一卷先于二卷、同卷题号升序", () => {
    const groups = groupProblemsByYearPaper(FINALE_PROBLEMS);
    expect(groups.map((g) => g.title)).toEqual([
      "2026 全国一卷",
      "2026 全国二卷",
      "2025 全国一卷",
      "2025 全国二卷",
      "2024 新课标I卷",
      "2024 新课标II卷",
      "2023 新课标I卷",
      "2023 新课标II卷",
    ]);
    const y2026q1 = groups.find((g) => g.title === "2026 全国一卷")!;
    expect(y2026q1.problems.map((p) => p.questionNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    const y2026q2 = groups.find((g) => g.title === "2026 全国二卷")!;
    expect(y2026q2.problems.map((p) => p.questionNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    const y2025q1 = groups.find((g) => g.title === "2025 全国一卷")!;
    expect(y2025q1.problems.map((p) => p.questionNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    const y2025q2 = groups.find((g) => g.title === "2025 全国二卷")!;
    expect(y2025q2.problems.map((p) => p.questionNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    const y2024q1 = groups.find((g) => g.title === "2024 新课标I卷")!;
    expect(y2024q1.problems.map((p) => p.questionNumber)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    const y2024q2 = groups.find((g) => g.title === "2024 新课标II卷")!;
    expect(y2024q2.problems.map((p) => p.questionNumber)).toEqual([
      8, 11, 14, 17, 18, 19,
    ]);
    const y2023q1 = groups.find((g) => g.title === "2023 新课标I卷")!;
    expect(y2023q1.problems.map((p) => p.questionNumber)).toEqual([
      11, 12, 16, 19, 20, 21, 22,
    ]);
    const y2023q2 = groups.find((g) => g.title === "2023 新课标II卷")!;
    expect(y2023q2.problems.map((p) => p.questionNumber)).toEqual([
      11, 12, 16, 20, 21, 22,
    ]);
  });

  it("按知识点分组与组合筛选（含大题/选填小压轴筛选）工作正常", () => {
    const topicGroups = groupProblemsByTopic(FINALE_PROBLEMS);
    expect(topicGroups).toHaveLength(7);
    expect(topicGroups[0].title).toBe("函数与导数");

    const filtered = filterFinaleProblems(FINALE_PROBLEMS, {
      statusFilter: "bookmarked",
      yearFilter: 2025,
      bookmarkedIds: ["2025-qg1-math-17", "2024-xkb1-math-19"],
      masteredIds: ["2025-qg1-math-17"],
    });
    expect(filtered.map((p) => p.id)).toEqual(["2025-qg1-math-17"]);

    const objectiveOnly = filterFinaleProblems(FINALE_PROBLEMS, {
      categoryFilter: "objective-finale",
      yearFilter: 2026,
    });
    expect(objectiveOnly.map((p) => p.id)).toEqual([
      "2026-qg1-math-08",
      "2026-qg1-math-11",
      "2026-qg1-math-14",
      "2026-qg2-math-08",
      "2026-qg2-math-11",
      "2026-qg2-math-14",
    ]);

    const regularOnly = filterFinaleProblems(FINALE_PROBLEMS, {
      categoryFilter: "objective-regular",
    });
    expect(regularOnly.map((p) => p.id)).toEqual([
      "2026-qg1-math-01",
      "2026-qg1-math-02",
      "2026-qg1-math-03",
      "2026-qg1-math-04",
      "2026-qg1-math-05",
      "2026-qg1-math-06",
      "2026-qg1-math-07",
      "2026-qg1-math-09",
      "2026-qg1-math-10",
      "2026-qg1-math-12",
      "2026-qg1-math-13",
      "2026-qg2-math-01",
      "2026-qg2-math-02",
      "2026-qg2-math-03",
      "2026-qg2-math-04",
      "2026-qg2-math-05",
      "2026-qg2-math-06",
      "2026-qg2-math-07",
      "2026-qg2-math-09",
      "2026-qg2-math-10",
      "2026-qg2-math-12",
      "2026-qg2-math-13",
      "2025-qg1-math-01",
      "2025-qg1-math-02",
      "2025-qg1-math-03",
      "2025-qg1-math-04",
      "2025-qg1-math-05",
      "2025-qg1-math-06",
      "2025-qg1-math-07",
      "2025-qg1-math-09",
      "2025-qg1-math-10",
      "2025-qg1-math-12",
      "2025-qg1-math-13",
      "2025-qg2-math-01",
      "2025-qg2-math-02",
      "2025-qg2-math-03",
      "2025-qg2-math-04",
      "2025-qg2-math-05",
      "2025-qg2-math-06",
      "2025-qg2-math-07",
      "2025-qg2-math-08",
      "2025-qg2-math-09",
      "2025-qg2-math-12",
      "2025-qg2-math-13",
      "2024-xkb1-math-01",
      "2024-xkb1-math-02",
      "2024-xkb1-math-03",
      "2024-xkb1-math-04",
      "2024-xkb1-math-05",
      "2024-xkb1-math-06",
      "2024-xkb1-math-07",
      "2024-xkb1-math-09",
      "2024-xkb1-math-10",
      "2024-xkb1-math-12",
      "2024-xkb1-math-13",
    ]);

    const unmastered = filterFinaleProblems(FINALE_PROBLEMS, {
      statusFilter: "unmastered",
      categoryFilter: "free-response",
      topicFilter: "conic-section",
      masteredIds: ["2025-qg1-math-18"],
    });
    expect(unmastered.map((p) => p.id)).toEqual([
      "2026-qg1-math-18",
      "2026-qg2-math-18",
      "2025-qg2-math-16",
      "2024-xkb1-math-16",
      "2023-xkb1-math-22",
      "2023-xkb2-math-21",
    ]);
  });

  it("防字号回归：src/features/gaokaoFinale/ 下所有 .tsx 严禁 text-[0..11px] 与 text-xs", () => {
    const root = resolve(process.cwd(), "src/features/gaokaoFinale");
    const tsxFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) {
          walk(full);
        } else if (entry.endsWith(".tsx")) {
          tsxFiles.push(full);
        }
      }
    };
    walk(root);
    expect(tsxFiles.length).toBeGreaterThanOrEqual(8);

    const sub12 = /\btext-\[(?:[0-9]|1[01])(?:\.[0-9]+)?px\]/;
    const xs = /\btext-xs\b/;
    const offenders: string[] = [];
    for (const file of tsxFiles) {
      const content = readFileSync(file, "utf-8");
      if (sub12.test(content)) offenders.push(`${file}: 包含 <12px 任意字号`);
      if (xs.test(content)) offenders.push(`${file}: 包含 text-xs`);
    }
    expect(offenders).toEqual([]);
  });

  it("全字段离线 KaTeX 渲染、转义纯净度与 $...$ 定界符守卫", () => {
    const SKIP_KEYS = new Set([
      "id",
      "paper",
      "subject",
      "category",
      "questionFormat",
      "sourcePdf",
      "answerAnchorStatus",
      "relatedRoute",
      "expectedKeywords",
    ]);
    const controlCharRe = /[\t\f\b\r\v]/;
    const rawLatexRe = /\\[a-zA-Z]{2,}/;
    const rawSubSupRe = /[A-Za-z]_\d|\)\^\d|[a-zA-Z]\^\d/;
    const rawSymbolRe = /\b[fghFGH]'\([a-zA-Z0-9]\)|√[0-9a-zA-Z(]|[≤≥≠]/;

    const issues: string[] = [];

    const checkText = (id: string, fieldPath: string, text: string) => {
      if (controlCharRe.test(text)) {
        issues.push(`${id} [${fieldPath}] 含疑似单反斜杠错误转义控制字符`);
      }

      let i = 0;
      let plain = "";
      while (i < text.length) {
        if (text[i] === "$" && text[i + 1] === "$") {
          const end = text.indexOf("$$", i + 2);
          if (end === -1) {
            issues.push(`${id} [${fieldPath}] 存在未闭合的 $$`);
            break;
          }
          const expr = text.slice(i + 2, end).trim();
          if (!expr) {
            issues.push(`${id} [${fieldPath}] 存在空的 $$ 公式`);
          } else {
            try {
              katex.renderToString(expr, {
                displayMode: true,
                throwOnError: true,
                strict: "ignore",
              });
            } catch (err) {
              issues.push(
                `${id} [${fieldPath}] KaTeX 块级解析失败 "${expr}": ${String(err)}`,
              );
            }
          }
          i = end + 2;
          plain += " ";
        } else if (text[i] === "$") {
          const end = text.indexOf("$", i + 1);
          if (end === -1) {
            issues.push(`${id} [${fieldPath}] 存在未闭合的 $`);
            break;
          }
          const expr = text.slice(i + 1, end).trim();
          if (!expr) {
            issues.push(`${id} [${fieldPath}] 存在空的 $ 公式`);
          } else {
            try {
              katex.renderToString(expr, {
                displayMode: false,
                throwOnError: true,
                strict: "ignore",
              });
            } catch (err) {
              issues.push(
                `${id} [${fieldPath}] KaTeX 行内解析失败 "${expr}": ${String(err)}`,
              );
            }
          }
          i = end + 1;
          plain += " ";
        } else {
          plain += text[i];
          i += 1;
        }
      }

      if (rawLatexRe.test(plain)) {
        issues.push(
          `${id} [${fieldPath}] $...$ 外裸露 LaTeX 指令: "${plain.match(rawLatexRe)?.[0]}"`,
        );
      }
      if (rawSubSupRe.test(plain)) {
        issues.push(
          `${id} [${fieldPath}] $...$ 外裸露 ASCII 上下标: "${plain.match(rawSubSupRe)?.[0]}"`,
        );
      }
      if (rawSymbolRe.test(plain)) {
        issues.push(
          `${id} [${fieldPath}] $...$ 外裸露数学符号: "${plain.match(rawSymbolRe)?.[0]}"`,
        );
      }
    };

    const walk = (id: string, value: unknown, fieldPath: string) => {
      if (typeof value === "string") {
        checkText(id, fieldPath, value);
      } else if (Array.isArray(value)) {
        value.forEach((item, idx) => walk(id, item, `${fieldPath}[${idx}]`));
      } else if (value && typeof value === "object") {
        for (const [key, val] of Object.entries(value)) {
          if (SKIP_KEYS.has(key)) continue;
          walk(id, val, fieldPath ? `${fieldPath}.${key}` : key);
        }
      }
    };

    for (const problem of FINALE_PROBLEMS) {
      walk(problem.id, problem, "");
    }

    expect(issues).toEqual([]);
  });

  it("教练全文本字数 ≤150 字，且每题条件翻译表至少 2 行", () => {
    for (const problem of FINALE_PROBLEMS) {
      expect(
        problem.deconstruction.conditionTable.length,
        `${problem.id} conditionTable 行数不足 2 行`,
      ).toBeGreaterThanOrEqual(2);

      expect(
        isWithinCoachLimit(problem.coachScript.openingMessage, 150),
        `${problem.id} openingMessage 超长: ${countChineseFriendlyChars(problem.coachScript.openingMessage)}`,
      ).toBe(true);
      expect(
        isWithinCoachLimit(problem.coachScript.variantQuestion, 150),
        `${problem.id} variantQuestion 超长: ${countChineseFriendlyChars(problem.coachScript.variantQuestion)}`,
      ).toBe(true);

      for (const cp of problem.coachScript.checkpoints) {
        expect(
          isWithinCoachLimit(cp.successFeedback, 150),
          `${problem.id}/${cp.id} successFeedback 超长: ${countChineseFriendlyChars(cp.successFeedback)}`,
        ).toBe(true);
      }
    }
  });

  it("PDF_ARCHIVE_CATALOG 与 FINALE_PROBLEMS 双向一致、12 份卷库文件均存在（8 份 complete + 4 份 pending）且 sourcePdf 均真实存在", () => {
    const catalogIds = PDF_ARCHIVE_CATALOG.flatMap(
      (item) => item.ingestedProblemIds,
    ).sort();
    const problemIds = FINALE_PROBLEMS.map((p) => p.id).sort();
    expect(catalogIds).toEqual(problemIds);
    expect(PDF_ARCHIVE_CATALOG).toHaveLength(12);
    const completeItems = PDF_ARCHIVE_CATALOG.filter(
      (item) => item.status === "complete",
    );
    const pendingItems = PDF_ARCHIVE_CATALOG.filter(
      (item) => item.status === "pending",
    );
    expect(completeItems).toHaveLength(8);
    expect(pendingItems).toHaveLength(4);
    expect(
      completeItems.filter((item) => item.coverageScope === "full-paper"),
    ).toHaveLength(5);

    for (const item of PDF_ARCHIVE_CATALOG) {
      expect(
        existsSync(resolve(process.cwd(), "高考真题", item.filename)),
        `卷库文件不存在: 高考真题/${item.filename}`,
      ).toBe(true);
    }

    for (const problem of FINALE_PROBLEMS) {
      expect(
        existsSync(resolve(process.cwd(), problem.sourcePdf)),
        `${problem.id} 指向的 PDF 不存在: ${problem.sourcePdf}`,
      ).toBe(true);
    }
  });

  it("一题多解红线校验拦截超纲工具/重名 id/空字段，且三份全卷（57 题）多路线全覆盖", () => {
    const base = cloneProblem(FINALE_PROBLEMS[0]);
    const badAlt: FinaleProblem = {
      ...base,
      deconstruction: {
        ...base.deconstruction,
        alternativeSolutions: [
          {
            id: "dup-1",
            title: "错误另解",
            perspective: "超纲视角",
            suitableFor: "objective-fast",
            keyIdea: " ",
            // audit-disable-next-line discipline/no-beyond-syllabus-terms
            derivation: "此处用洛必达法则秒解。",
            prosAndCons: "显然可得。",
          },
          {
            id: "dup-1",
            title: "重复 id",
            perspective: "旧考点",
            suitableFor: "all",
            keyIdea: "测试",
            // audit-disable-next-line discipline/no-beyond-syllabus-terms
            derivation: "用极坐标计算。",
            prosAndCons: "",
          },
        ],
      },
    };

    const report = validateProblemRedlines(badAlt);
    expect(report.passed).toBe(false);
    expect(
      report.errors.some((e) => e.kind === "university_tool_in_main_step"),
    ).toBe(true);
    expect(report.errors.some((e) => e.kind === "legacy_topic")).toBe(true);
    expect(report.errors.some((e) => e.kind === "god_eye_phrase")).toBe(true);
    expect(report.errors.some((e) => e.message.includes("重复"))).toBe(true);
    expect(report.errors.some((e) => e.message.includes("keyIdea"))).toBe(true);
    expect(report.errors.some((e) => e.message.includes("prosAndCons"))).toBe(
      true,
    );

    const fullPaperTargets = [
      { year: 2026, paper: "全国一卷" },
      { year: 2026, paper: "全国二卷" },
      { year: 2025, paper: "全国一卷" },
      { year: 2025, paper: "全国二卷" },
      { year: 2024, paper: "新课标I卷" },
    ] as const;

    for (const target of fullPaperTargets) {
      const paperProblems = FINALE_PROBLEMS.filter(
        (p) => p.year === target.year && p.paper === target.paper,
      );
      expect(
        paperProblems,
        `${target.year} ${target.paper} 应包含完整 19 题`,
      ).toHaveLength(19);
      for (const p of paperProblems) {
        const alts = p.deconstruction.alternativeSolutions ?? [];
        expect(
          alts.length,
          `${p.id} 缺少 alternativeSolutions`,
        ).toBeGreaterThanOrEqual(1);
        for (const alt of alts) {
          expect(
            alt.onion?.baseModels.length ?? 0,
            `${p.id}/${alt.id} 缺少专属 onion`,
          ).toBeGreaterThanOrEqual(1);
          expect(
            alt.conditionTable?.length ?? 0,
            `${p.id}/${alt.id} 缺少专属 conditionTable`,
          ).toBeGreaterThanOrEqual(2);
          expect(
            alt.logicSteps?.length ?? 0,
            `${p.id}/${alt.id} 缺少专属 logicSteps`,
          ).toBeGreaterThanOrEqual(2);
          const decisive = (alt.logicSteps ?? []).filter(
            (s) => s.isDecisiveMove,
          ).length;
          expect(
            decisive,
            `${p.id}/${alt.id} 需标注 1–2 个胜负手`,
          ).toBeGreaterThanOrEqual(1);
          expect(
            decisive,
            `${p.id}/${alt.id} 需标注 1–2 个胜负手`,
          ).toBeLessThanOrEqual(2);
        }
      }
    }

    for (const dedicatedId of [
      "2026-qg1-math-06",
      "2026-qg1-math-11",
      "2026-qg1-math-18",
      "2026-qg1-math-19",
      "2026-qg2-math-11",
      "2026-qg2-math-18",
      "2025-qg1-math-08",
      "2025-qg1-math-10",
      "2025-qg2-math-11",
      "2025-qg2-math-16",
      "2024-xkb1-math-07",
      "2024-xkb1-math-11",
    ]) {
      const prob = FINALE_PROBLEMS.find((p) => p.id === dedicatedId)!;
      expect(
        (prob.deconstruction.visualLinks ?? []).some(
          (l) =>
            l.isDedicatedAnimation &&
            l.route === `/gaokao-finale-visual?id=${dedicatedId}`,
        ),
        `${dedicatedId} 缺少专属数形结合动画入口`,
      ).toBe(true);
    }
  });

  it("卷别区分与二卷/II卷拓展参考素材标注严格一致", () => {
    expect(getPaperSeriesCounts(FINALE_PROBLEMS)).toEqual({
      total: 114,
      paper1: 64,
      paper2: 50,
    });

    const paper1Problems = filterFinaleProblems(FINALE_PROBLEMS, {
      paperFilter: "paper-1",
    });
    const paper2Problems = filterFinaleProblems(FINALE_PROBLEMS, {
      paperFilter: "paper-2",
    });
    expect(paper1Problems).toHaveLength(64);
    expect(paper2Problems).toHaveLength(50);

    for (const p of paper1Problems) {
      expect(p.paperSeries).toBe("paper-1");
      expect(p.materialRole).toBe("core");
      expect(isExtendedReferenceProblem(p)).toBe(false);
    }
    for (const p of paper2Problems) {
      expect(p.paperSeries).toBe("paper-2");
      expect(p.materialRole).toBe("extended-reference");
      expect(isExtendedReferenceProblem(p)).toBe(true);
    }

    const comboFiltered = filterFinaleProblems(FINALE_PROBLEMS, {
      paperFilter: "paper-2",
      yearFilter: 2026,
      categoryFilter: "free-response",
    });
    expect(comboFiltered.map((p) => p.id)).toEqual([
      "2026-qg2-math-15",
      "2026-qg2-math-16",
      "2026-qg2-math-17",
      "2026-qg2-math-18",
      "2026-qg2-math-19",
    ]);

    const groups = groupProblemsByYearPaper(FINALE_PROBLEMS);
    for (const g of groups) {
      const isExtRef = g.problems.every((p) => isExtendedReferenceProblem(p));
      if (isExtRef) {
        expect(g.badgeLabel).toBe(EXTENDED_REFERENCE_BADGE.label);
      } else {
        expect(g.badgeLabel).toBeUndefined();
      }
    }

    const overridden: FinaleProblem = {
      ...cloneProblem(paper1Problems[0]),
      id: "synthetic-override-test",
      materialRole: "extended-reference",
    };
    expect(isExtendedReferenceProblem(overridden)).toBe(true);
    const overriddenGroups = groupProblemsByYearPaper([overridden]);
    expect(overriddenGroups[0].badgeLabel).toBe(EXTENDED_REFERENCE_BADGE.label);

    const extCatalog = PDF_ARCHIVE_CATALOG.filter(
      (item) => item.materialRole === "extended-reference",
    );
    expect(extCatalog).toHaveLength(6);
    for (const item of extCatalog) {
      expect(item.paperSeries).toBe("paper-2");
    }
  });
});
