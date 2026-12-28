/**
 * @file src/data/gaokaoFinale/2025-qg1-math-13.ts
 * @description 2025 年全国一卷数学第 13 题（5 分，填空题 · 等比数列片段和求公比）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_13: FinaleProblem = {
  id: "2025-qg1-math-13",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 13,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "等比数列片段和比例求公比（防漏负根）",
  topic: "sequence",
  topicLabel: "数列 · 等比数列性质",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 7–8 页",
  stem:
    "若一个等比数列的前 $4$ 项和为 $4$，前 $8$ 项和为 $68$，则该等比数列的公比为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\pm 2$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$S_8-S_4=64=q^4 S_4=4q^4\\implies q^4=16\\implies q=\\pm 2$（偶次方开根务必保留正负两根）。",
  deconstruction: {
    primaryMethodLabel: "等比片段和性质 S₈ - S₄ = q⁴ S₄",
    visualLinks: [
      {
        label: "等比数列实验室",
        route: "/sequence-geometric",
        usageTip: "分别设置 $q=2$ 与 $q=-2$，直观对比两组前 $4$ 项和与前 $8$ 项和。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等比数列片段和比例性质",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "后 $4$ 项与前 $4$ 项逐项相差公比的 $4$ 次方，故 $S_8-S_4=q^4 S_4$。",
          relatedRoute: "/sequence-geometric",
          relatedRouteLabel: "打开等比数列实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（整体替换 → $q^4=16$）：无需写首项 $a_1$ 或分式求和公式，一行直得 $q^4=16$。",
      ],
      disguises: [
        "头号丢分坑：解 $q^4=16$ 时**漏掉负根 $-2$**！本题并未限制等比数列各项为正。",
      ],
    },
    conditionTable: [
      {
        signal: "等比数列 $S_4=4,\\,S_8=68$",
        triggeredModel: "片段和关系 $S_8-S_4=q^4 S_4$",
        hiddenTrap: "题干未说“各项均为正数”，$q$ 可以为负数！",
        firstAction: "先检验 $q=1$ 不成立（$S_8=2S_4=8\\neq 68$），再列 $q^4=\\frac{68-4}{4}=16$。",
      },
      {
        signal: "解偶次幂方程 $q^4=16$",
        triggeredModel: "实数域开四次方根",
        hiddenTrap: "必有正负两个实根 $q=2$ 和 $q=-2$。",
        firstAction: "完整填写 $\\pm 2$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用片段和关系列出 $q^4=16$",
        scorePoint: "第一步",
        derivation:
          "设等比数列前 $4$ 项为 $a_1,a_2,a_3,a_4$，后 $4$ 项分别为 $q^4a_1,q^4a_2,q^4a_3,q^4a_4$。\n故 $S_8-S_4=q^4 S_4$，代入得 $68-4=4q^4\\implies 4q^4=64\\implies q^4=16$。",
      },
      {
        id: "step-2",
        title: "在实数域开四次方根保留正负两解",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "因题干未限定正项等比数列，解偶次方程 $q^4=16$ 必须同时保留正根 $2$ 和负根 $-2$！",
        derivation:
          "解得 $q=\\pm 2$（经验证，$q=2$ 时 $a_1=\\frac{4}{15}$，$q=-2$ 时 $a_1=-\\frac{4}{5}$，两组均满足 $S_4=4,S_8=68$）。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-sum-factor",
        title: "前 n 项和公式平方差因式分解法",
        perspective: "代数公式 · 分类验证",
        suitableFor: "all",
        keyIdea:
          "先排除 $q=1$，再直接作比 $\\frac{S_8}{S_4}=\\frac{1-q^8}{1-q^4}=1+q^4=17$！",
        derivation:
          "若 $q=1$，则 $S_8=2S_4=8\\neq 68$，故 $q\\neq 1$。\n套用等比前 $n$ 项和公式并相除：\n$\\frac{S_8}{S_4}=\\frac{\\frac{a_1(1-q^8)}{1-q}}{\\frac{a_1(1-q^4)}{1-q}}=\\frac{1-q^8}{1-q^4}=1+q^4=\\frac{68}{4}=17.$\n故 $q^4=16\\implies q=\\pm 2$！",
        prosAndCons: "用平方差公式 $1-q^8=(1-q^4)(1+q^4)$ 直接消去 $a_1$ 与 $1-q$，严谨且涵盖 $q=1$ 检验。",
        visualLinks: [
          {
            label: "等比数列实验室",
            route: "/sequence-geometric",
            usageTip: "直观对比 $q=2$ 与 $q=-2$ 两种方案的 $S_4$ 与 $S_8$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "等比前 n 项和公式与平方差分解",
              textbookModule: "选择性必修第二册 · 第四章 数列",
              coreIdea: "$\\frac{S_{2k}}{S_k}=\\frac{1-q^{2k}}{1-q^k}=1+q^k\\,(q\\neq 1)$。",
              relatedRoute: "/sequence-geometric",
              relatedRouteLabel: "打开等比数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（分类讨论 $q=1$）：使用求和公式 $\\frac{a_1(1-q^n)}{1-q}$ 之前务必先排 $q=1$。",
          ],
          disguises: [
            "分母 $1-q^4$ 不为零等价于 $q\\neq\\pm 1$；本题 $q=-1$ 时 $S_4=0\\neq 4$ 亦被排除。",
          ],
        },
        conditionTable: [
          {
            signal: "套用 $S_n=\\frac{a_1(1-q^n)}{1-q}$",
            triggeredModel: "先排除 $q=\\pm 1$",
            hiddenTrap: "$q=1$ 时 $S_8=8\\neq 68$；$q=-1$ 时 $S_4=0\\neq 4$。",
            firstAction: "两式相除得 $1+q^4=17$。",
          },
          {
            signal: "方程 $q^4=16$",
            triggeredModel: "偶次根双解",
            hiddenTrap: "切勿漏填 $-2$。",
            firstAction: "写出 $q=\\pm 2$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "排除 $q=\\pm 1$ 并作比化简",
            scorePoint: "严谨分类",
            derivation:
              "若 $q=1$ 则 $S_8=2S_4=8\\neq 68$；若 $q=-1$ 则 $S_4=0\\neq 4$。故 $q^4\\neq 1$，相除得 $1+q^4=\\frac{68}{4}=17$。",
          },
          {
            id: "alt-step-2",
            title: "求解 $q^4=16$ 得双解",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "检查并保留正负两根，避免因习惯性假设正项数列而丢分。",
            derivation: "解得 $q^4=16\\implies q=\\pm 2$。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "片段和", prompt: "等比数列中 $S_8-S_4$ 与 $S_4$ 之间相差 $q$ 的几次方？" },
      { level: 2, stage: "防漏根", prompt: "题目有说“正项等比数列”吗？解 $q^4=16$ 有几个实数根？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "若改为 $S_3=4,\\,S_6=36$",
      statement: "前 $3$ 项和为 $4$，前 $6$ 项和为 $36$。",
      oralRequirement: "只需口述：此时公比 $q$ 有几个解？是多少？",
      referenceApproach: "$q^3=\\frac{36-4}{4}=8$，奇次方在实数域仅有唯一解 $q=2$。",
    },
  },
  coachScript: {
    openingMessage: "等比数列已知 $S_4=4,\\,S_8=68$，用片段和性质 $S_8-S_4=q^4 S_4$ 可以立刻算出 $q^4$。注意题目没有限定正项，最终 $q$ 是多少？",
    checkpoints: [
      {
        id: "q13-25a-cp-1",
        title: "求等比数列公比 q（防漏负根）",
        prompt: "写出全部满足条件的公比 $q$。",
        expectedKeywords: ["±2", "+-2", "-2", "2和-2"],
        successFeedback: "漂亮！没有掉进漏负根的坑：$q^4=16\\implies q=\\pm 2$！",
        diagnostics: {
          missed_condition: "题干没写“各项均为正数”，所以偶次根必须同时保留 $+2$ 和 $-2$！",
          wrong_model: "利用 $S_8-S_4=q^4 S_4$，代入得 $64=4q^4$。",
          tool_conversion_stuck: "解出 $q^4=16$，想一想 $(-2)^4$ 等于多少？",
          calculation_slip: "$S_8-S_4=68-4=64$，除以 $4$ 是 $16$，开四次方得 $\\pm 2$。",
        },
      },
    ],
    closingSummary: [
      "等比数列遇 $S_k$ 与 $S_{2k}$，优先用 $S_{2k}-S_k=q^k S_k$ 或 $\\frac{S_{2k}}{S_k}=1+q^k$。",
      "看到偶次方 $q^4=16$，第一时间警觉题目是否限定“正项”，无限定必写 $\\pm 2$。",
      "而奇次方（如 $q^3=8$）在实数域只有唯一解 $q=2$。",
    ],
    variantQuestion: "若改为前 $3$ 项和为 $4$、前 $6$ 项和为 $36$，请口述公比 $q$ 有几个实数解？",
  },
};
