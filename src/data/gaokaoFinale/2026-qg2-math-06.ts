/**
 * @file src/data/gaokaoFinale/2026-qg2-math-06.ts
 * @description 2026 年全国二卷数学第 6 题（5 分，单选题 · 分组分配计数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_06: FinaleProblem = {
  id: "2026-qg2-math-06",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 6,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "受限人员捆绑与不相邻的分组分配方案计数",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 计数原理",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 2–3 页",
  stem: [
    "现有甲、乙、丙、丁等 $8$ 人分成 $A,B$ 两个技术小组，要求每组 $4$ 人，且甲、乙必须在一起，丙、丁不能在一起，则不同的分配方案有（ ）",
    "A. $10$ 种　　B. $12$ 种　　C. $16$ 种　　D. $24$ 种",
  ].join("\n"),
  officialAnswer: "C. $16$ 种。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 2–3 页交叉核对：选组放甲乙 $C_2^1=2$，分丙丁 $A_2^2=2$，再从余下 $4$ 人中选 $1$ 人补进甲乙所在组 $C_4^1=4$，共 $2\\times 2\\times 4=16$ 种，选 C。",
  deconstruction: {
    primaryMethodLabel: "直接定位法（先定特殊人再补齐名额）",
    visualLinks: [
      {
        label: "组合计数模型实验室",
        route: "/combinatorics-models",
        usageTip: "回顾捆绑、插空与分组分配典型计数模型。",
        isDedicatedAnimation: false,
      },
      {
        label: "排列组合基础实验室",
        route: "/probability-counting",
        usageTip: "演练分类加法与分步乘法计数原理。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "分步乘法计数原理与组合数",
          textbookModule: "选择性必修第三册 · 第六章 计数原理",
          coreIdea:
            "按约束最强的特殊元素（甲乙捆绑、丙丁分开）优先安排，剩余人员只需补齐两组人数差额。",
          relatedRoute: "/combinatorics-models",
          relatedRouteLabel: "打开组合计数模型实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（$A,B$ 有标签 → 不除以 $A_2^2$）：因为小组名叫 $A$ 和 $B$（不同组），所以甲乙进 $A$ 和进 $B$ 是两种不同方案。",
        "接口 2（名额锁定 → 只补 $1$ 人）：甲乙同组且丙丁分居两组后，甲乙所在组已有 $3$ 人，只需从剩余 $4$ 人中挑 $1$ 人即可确定全部 $8$ 人去向！",
      ],
      disguises: [
        "重排误区：部分同学忘了 $A,B$ 组有区分度而少乘 $2$（误选 $8$），或误把剩余 $4$ 人再全排。",
      ],
    },
    conditionTable: [
      {
        signal: "甲、乙必须在一起，分入 $A,B$ 两组（每组 $4$ 人）",
        triggeredModel: "捆绑法 + 优先定位",
        hiddenTrap: "$A,B$ 是两个不同小组，甲乙整组有 $2$ 种去向。",
        firstAction: "先给“甲乙”整体选组：$C_2^1=2$ 种。",
      },
      {
        signal: "丙、丁不能在一起",
        triggeredModel: "一人一组全排列",
        hiddenTrap: "丙和丁必须分别进入 $A,B$ 两组，共 $A_2^2=2$ 种。",
        firstAction: "再安排丙、丁进入不同小组：$A_2^2=2$ 种；此时甲乙所在组已有 $3$ 人。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "优先安排特殊四人（甲乙、丙丁）",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "直接把“甲乙同组、丙丁异组”的四人落位，每组恰好占去名额并让剩余 $4$ 人的分配退化为极简的 $C_4^1$。",
        derivation:
          "第一步：将甲、乙捆绑，选择进入 $A$ 组或 $B$ 组，有 $C_2^1=2$ 种方法；\n第二步：丙、丁必须分在两组，有 $A_2^2=2$ 种方法。\n此时甲、乙所在组已有 $3$ 人（甲、乙及丙或丁之一），另一组已有 $1$ 人。",
      },
      {
        id: "step-2",
        title: "从其余 $4$ 人中补齐甲乙所在组",
        scorePoint: "乘法收尾",
        derivation:
          "第三步：从余下的 $4$ 人中任选 $1$ 人加入甲、乙所在组（余下 $3$ 人自动归入另一组），有 $C_4^1=4$ 种方法。\n由分步乘法计数原理，共有 $2\\times 2\\times 4=16$ 种方案，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-complement",
        title: "正难则反（总同组方案减四全同组方案）",
        perspective: "补集思想 · 交叉核验",
        suitableFor: "all",
        keyIdea:
          "先算“甲乙在一起”的全部方案数，再减去“甲乙在一起且丙丁也在一起”的违规方案数！",
        derivation:
          "① 仅要求甲乙在一起：选甲乙组 $C_2^1=2$，再从剩余 $6$ 人中选 $2$ 人陪甲乙 $C_6^2=15$，共 $2\\times 15=30$ 种。\n② 甲乙在一起且丙丁也在一起（违规）：\n- 四人同组：$C_2^1=2$ 种；\n- 甲乙与丙丁分居两组：甲乙选组 $C_2^1=2$，再从余下 $4$ 人选 $2$ 人配甲乙 $C_4^2=6$，共 $12$ 种。\n违规合计 $2+12=14$ 种。\n故合法方案数为 $30-14=16$ 种，选 C！",
        prosAndCons: "独立于直接定位法，非常适合复核有没有漏计情况。",
        visualLinks: [
          {
            label: "排列组合基础实验室",
            route: "/probability-counting",
            usageTip: "对比直接计数与正难则反补集计数。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "补集排除计数法",
              textbookModule: "选择性必修第三册 · 第六章 计数原理",
              coreIdea: "满足 $P$ 且不满足 $Q$ 的方案数 = 满足 $P$ 总数 − 满足 $P$ 且 $Q$ 数。",
              relatedRoute: "/probability-counting",
              relatedRouteLabel: "打开计数原理实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（违规分类）：丙丁同组分为“与甲乙同组”和“与甲乙异组”两类。",
          ],
          disguises: [
            "切勿漏掉“甲乙丙丁四人同组”的 $2$ 种违规情况。",
          ],
        },
        conditionTable: [
          {
            signal: "仅考虑甲乙同组的总方案数",
            triggeredModel: "捆绑补人",
            hiddenTrap: "余下 $6$ 人中选 $2$ 人与甲乙凑满 $4$ 人，别忘了乘 $C_2^1$。",
            firstAction: "算出 $C_2^1\\cdot C_6^2=30$。",
          },
          {
            signal: "扣除甲乙同组且丙丁同组的方案",
            triggeredModel: "分类加法（同组 / 异组）",
            hiddenTrap: "四人同组时甲乙丙丁已满 $4$ 人，余下 $4$ 人全去另一组。",
            firstAction: "算出违规数 $2+2\\times C_4^2=14$，相减得 $16$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "计算甲乙同组的总方案数",
            scorePoint: "全集计数",
            derivation: "甲乙选组 $C_2^1=2$，补选 $2$ 人 $C_6^2=15$，共 $30$ 种。",
          },
          {
            id: "alt-step-2",
            title: "减去丙丁同组的违规方案",
            scorePoint: "核心排除",
            isDecisiveMove: true,
            motivation: "用正难则反将“丙丁不同组”转化为更直观的“丙丁同组”两类计数，交叉验算无误。",
            derivation:
              "四人同组 $2$ 种，甲乙与丙丁各占一组 $2\\times C_4^2=12$ 种，共违规 $14$ 种。故合法方案 $30-14=16$ 种，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "优先排特殊人",
        prompt: "先给甲乙整体选 $A$ 或 $B$ 组，再给丙丁分到不同组，这时甲乙所在组已经有了几人？",
      },
      {
        level: 2,
        stage: "补齐剩余名额",
        prompt: "还需要从剩余 $4$ 人里挑几人进入甲乙组？别忘了乘起来！",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "取消组名改为无序均分两组",
      statement: "若仅要求分成两个各 $4$ 人的无标签小组（不区分 $A,B$）。",
      oralRequirement: "只需口述：方案数会变成多少种？",
      referenceApproach: "去掉 $A,B$ 标签需除以 $A_2^2=2$，故变为 $16\\div 2=8$ 种。",
    },
  },
  coachScript: {
    openingMessage: "计数题先排限制最多的人！把甲乙整体分进 $A$ 或 $B$ 组，再把丙丁分在两组，最后补齐甲乙组。三步乘积是多少？",
    checkpoints: [
      {
        id: "q06-26b-cp-1",
        title: "分步乘法计算总方案数",
        prompt: "写出三步各自的方案数及最终结果。",
        expectedKeywords: ["16", "C", "2*2*4"],
        successFeedback: "完全正确！$C_2^1\\cdot A_2^2\\cdot C_4^1=2\\times 2\\times 4=16$ 种，选 C！",
        diagnostics: {
          missed_condition: "注意 $A,B$ 是两个不同名称的小组，甲乙选组有 $2$ 种。",
          wrong_model: "丙丁不能在一起，所以丙丁必定一人一组（$A_2^2=2$ 种）。",
          tool_conversion_stuck: "甲乙组已有 $3$ 人（含丙或丁之一），只需从余下 $4$ 人中再选 $1$ 人。",
          calculation_slip: "$2\\times 2\\times 4=16$，不是 $12$ 或 $24$。",
        },
      },
    ],
    closingSummary: [
      "分组分配先处理“捆绑”和“不相邻”的特殊元素，可令剩余名额极简。",
      "务必区分“有标签组（$A,B$ 组）”与“无标签均分”，决定是否除以 $A_2^2$。",
      "用“正难则反”（$30-14=16$）复核可确保零漏计、零重复。",
    ],
    variantQuestion: "如果把“$A,B$ 两个技术小组”改为不区分组名的两个小组，方案数变成多少？",
  },
};
