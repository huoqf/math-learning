/**
 * @file src/data/gaokaoFinale/2025-qg1-math-02.ts
 * @description 2025 年全国一卷数学第 2 题（5 分，单选题 · 补集元素个数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_02: FinaleProblem = {
  id: "2025-qg1-math-02",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 2,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "有限全集下补集的列举法与基数公式计数",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 集合运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "设全集 $U=\\{1,2,3,4,5,6,7,8\\}$，$A=\\{1,3,5\\}$，则 $\\complement_U A$ 中的元素个数为（ ）",
    "A. $0$　　B. $3$　　C. $5$　　D. $8$",
  ].join("\n"),
  officialAnswer: "C. $5$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并修正网传 PDF 解析笔误：原解析误将全集描述为“小于等于 9”，而原题全集实为 $U=\\{1,2,3,4,5,6,7,8\\}$（共 $8$ 个元素）。$\\complement_U A=\\{2,4,6,7,8\\}$，元素个数为 $8-3=5$，选 C。",
  deconstruction: {
    primaryMethodLabel: "列举补集元素计数法",
    visualLinks: [
      {
        label: "集合与维恩图实验室",
        route: "/set",
        usageTip: "在维恩图中直观划分全集 $U$、子集 $A$ 与补集 $\\complement_U A$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "补集的定义与表示",
          textbookModule: "必修第一册 · 第一章 集合与常用逻辑用语",
          coreIdea: "$\\complement_U A=\\{x\\in U\\mid x\\notin A\\}$。",
          relatedRoute: "/set",
          relatedRouteLabel: "打开集合实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（逐个剔除）：从 $1\\sim 8$ 中划掉 $1,3,5$ 后剩余 $2,4,6,7,8$。",
      ],
      disguises: [
        "看清题目问的是“$\\complement_U A$”而非“$A$”（干扰项 B 为 $3$）。",
      ],
    },
    conditionTable: [
      {
        signal: "$U=\\{1,2,3,4,5,6,7,8\\}$，$A=\\{1,3,5\\}$",
        triggeredModel: "补集定义",
        hiddenTrap: "注意 $A\\subseteq U$，确认 $U$ 的最大元素是 $8$ 不是 $9$。",
        firstAction: "划去 $1,3,5$，写出 $\\complement_U A=\\{2,4,6,7,8\\}$。",
      },
      {
        signal: "问补集中的**元素个数**",
        triggeredModel: "有限集计数",
        hiddenTrap: "不要误选 $A$ 的元素个数 $3$。",
        firstAction: "数清共 $5$ 个元素，选 C。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "写出补集 $\\complement_U A$ 的全部元素",
        scorePoint: "第一步",
        derivation:
          "从全集 $U=\\{1,2,3,4,5,6,7,8\\}$ 中去掉 $A=\\{1,3,5\\}$ 的元素，得 $\\complement_U A=\\{2,4,6,7,8\\}$。",
      },
      {
        id: "step-2",
        title: "清点元素个数",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "直接清点列举结果即可零误差得解。",
        derivation: "$\\complement_U A$ 共有 $5$ 个元素，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-cardinality",
        title: "有限集补集基数公式（维恩图视角）",
        perspective: "集合基数 · 减法秒杀",
        suitableFor: "objective-fast",
        keyIdea:
          "对于任意有限全集 $U$ 及其子集 $A$，恒有 $\\text{card}(\\complement_U A)=\\text{card}(U)-\\text{card}(A)$！",
        derivation:
          "因 $A\\subseteq U$，全集 $U$ 可无重叠地分割为 $A$ 与 $\\complement_U A$ 两部分。故：\n$\\text{card}(\\complement_U A)=\\text{card}(U)-\\text{card}(A)=8-3=5.$\n选 C。",
        prosAndCons: "当全集元素上百个时仍可 1 秒口算。",
        visualLinks: [
          {
            label: "集合与维恩图实验室",
            route: "/set",
            usageTip: "直观确认 $A$ 与 $\\complement_U A$ 互不相交且并集为 $U$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "有限集划分与基数加法原理",
              textbookModule: "必修第一册 · 第一章 集合与常用逻辑用语",
              coreIdea: "$A\\cap\\complement_U A=\\varnothing$ 且 $A\\cup\\complement_U A=U$。",
              relatedRoute: "/set",
              relatedRouteLabel: "打开集合实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（无须列举）：只要确认 $A\\subseteq U$，直接用元素个数相减。",
          ],
          disguises: [
            "若 $A$ 中含有不属于 $U$ 的元素，则必须先取 $A\\cap U$ 再相减。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $A=\\{1,3,5\\}\\subseteq U$",
            triggeredModel: "子集核验",
            hiddenTrap: "确保 $A$ 的全部元素都在 $U$ 内。",
            firstAction: "读取 $\\text{card}(U)=8$，$\\text{card}(A)=3$。",
          },
          {
            signal: "求补集元素个数",
            triggeredModel: "基数相减",
            hiddenTrap: "不要算成 $8+3$。",
            firstAction: "计算 $8-3=5$，选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "核验 $A\\subseteq U$ 并读取两集元素个数",
            scorePoint: "前提确认",
            derivation: "$A$ 的元素 $1,3,5$ 均属于 $U$，且 $|U|=8,\\,|A|=3$。",
          },
          {
            id: "alt-step-2",
            title: "套用补集基数公式口算收尾",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "无需逐个写出补集元素，直接利用总数减子集数一步出解。",
            derivation: "$|\\complement_U A|=|U|-|A|=8-3=5$，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "定义", prompt: "$\\complement_U A$ 表示在 $U$ 中但不在 $A$ 中的元素。" },
      { level: 2, stage: "快算", prompt: "用 $U$ 的元素总数减去 $A$ 的元素个数是多少？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "若改为 $U=\\{1,2,\\dots,10\\}$",
      statement: "保持 $A=\\{1,3,5\\}$，将全集扩为 $1\\sim 10$。",
      oralRequirement: "只需口述：此时 $\\complement_U A$ 元素个数为多少？",
      referenceApproach: "$10-3=7$。",
    },
  },
  coachScript: {
    openingMessage: "集合基础题！全集 $U$ 有 $8$ 个元素，$A=\\{1,3,5\\}$ 有 $3$ 个元素，$\\complement_U A$ 有几个元素？",
    checkpoints: [
      {
        id: "q02-25a-cp-1",
        title: "计算补集元素个数",
        prompt: "写出 $\\complement_U A$ 的元素个数及选项。",
        expectedKeywords: ["5", "C"],
        successFeedback: "秒对！$8-3=5$，补集是 $\\{2,4,6,7,8\\}$，选 C！",
        diagnostics: {
          missed_condition: "注意数清 $U$ 到 $8$ 结束（共 $8$ 个数），不是到 $9$。",
          wrong_model: "补集是 $U$ 中去掉 $A$ 的剩余部分。",
          tool_conversion_stuck: "用 $8-3$ 计算即可。",
          calculation_slip: "$8-3=5$，别误选 $A$ 的个数 $3$。",
        },
      },
    ],
    closingSummary: [
      "有限集求补集个数优先用 $|\\complement_U A|=|U|-|A|$（前提是 $A\\subseteq U$）。",
      "看清题目问的是 $A$ 还是 $\\complement_U A$，防选到干扰项。",
      "列举法 $\\{2,4,6,7,8\\}$ 可作为二次复核。",
    ],
    variantQuestion: "若全集扩为 $1\\sim 10$，请口述 $\\complement_U A$ 有几个元素？",
  },
};
