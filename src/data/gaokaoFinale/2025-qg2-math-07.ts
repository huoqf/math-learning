/**
 * @file src/data/gaokaoFinale/2025-qg2-math-07.ts
 * @description 2025 年全国二卷数学第 7 题（5 分，单选题 · 等差数列前 n 项和）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_07: FinaleProblem = {
  id: "2025-qg2-math-07",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 7,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "等差数列前 n 项和方程组与平均项数列速解",
  topic: "sequence",
  topicLabel: "数列 · 等差数列求和",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: [
    "记 $S_n$ 为等差数列 $\\{a_n\\}$ 的前 $n$ 项和，若 $S_3=6$，$S_5=-5$，则 $S_6=$（ ）",
    "A. $-20$　　B. $-15$　　C. $-10$　　D. $-5$",
  ].join("\n"),
  officialAnswer: "B. $-15$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》及本地 PDF 双源核对：解得 $a_1=5,\\,d=-3$，故 $S_6=-15$，选 B。",
  deconstruction: {
    primaryMethodLabel: "基本量 $(a_1,d)$ 方程组通法",
    visualLinks: [
      {
        label: "等差数列实验室",
        route: "/sequence-arithmetic",
        usageTip:
          "设置 $a_1=5,\\,d=-3$，观察前 $n$ 项和散点呈开口向下的抛物线分布。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等差数列前 n 项和公式",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "$S_n=na_1+\\frac{n(n-1)}{2}d$，两个独立条件联立二元一次方程组即可唯一确定 $(a_1,d)$。",
          relatedRoute: "/sequence-arithmetic",
          relatedRouteLabel: "打开等差数列实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（约去 $3$ 和 $5$ → 极简方程组）：$S_3=3(a_1+d)=6\\implies a_1+d=2$；$S_5=5(a_1+2d)=-5\\implies a_1+2d=-1$。",
      ],
      disguises: [
        "别忘了两式分别能整体约掉 $3$ 和 $5$，否则系数变大容易算错符号。",
      ],
    },
    conditionTable: [
      {
        signal: "等差数列中 $S_3=6,\\,S_5=-5$",
        triggeredModel: "前 $n$ 项和基本量方程组",
        hiddenTrap:
          "注意系数分别是 $\\frac{3\\times 2}{2}=3$ 与 $\\frac{5\\times 4}{2}=10$。",
        firstAction: "化简得 $a_1+d=2$ 与 $a_1+2d=-1$。",
      },
      {
        signal: "求 $S_6$",
        triggeredModel: "代入求和公式",
        hiddenTrap: "带负公差计算时括号要加清：$15\\times(-3)=-45$。",
        firstAction: "算出 $a_1=5,\\,d=-3$ 后代入 $S_6=6a_1+15d$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "列方程组并化简求解基本量 $a_1,d$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "利用 $S_3=3a_2$、$S_5=5a_3$ 先约去 $3$ 与 $5$，让方程组秒变两步心算。",
        derivation:
          "设公差为 $d$，由题意得：\n$\\begin{cases}3a_1+3d=6,\\\\ 5a_1+10d=-5,\\end{cases}\\iff \\begin{cases}a_1+d=2,\\\\ a_1+2d=-1.\\end{cases}$\n两式相减得 $d=-3$，回代得 $a_1=5$。",
      },
      {
        id: "step-2",
        title: "代入求和公式计算 $S_6$",
        scorePoint: "收尾计算",
        derivation:
          "$S_6=6a_1+\\frac{6\\times 5}{2}d=6\\times 5+15\\times(-3)=30-45=-15$，选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-average-sequence",
        title: "平均项数列 $\\left\\{\\frac{S_n}{n}\\right\\}$ 等差速解法",
        perspective: "高维结构 · 线性降阶",
        suitableFor: "objective-fast",
        timeSavingNote: "不用求 $a_1$，3 秒口算得 $S_6=-15$。",
        keyIdea:
          "对任意等差数列，数列 $\\left\\{\\frac{S_n}{n}\\right\\}$ 依然是等差数列（公差为 $\\frac{d}{2}$），直接由第 $3$、$5$ 项线性外推第 $6$ 项！",
        derivation:
          "因为 $\\frac{S_n}{n}=a_1+\\frac{d}{2}(n-1)$ 是关于 $n$ 的一次函数，构成等差数列：\n- 第 $3$ 项：$\\frac{S_3}{3}=\\frac{6}{3}=2$；\n- 第 $5$ 项：$\\frac{S_5}{5}=\\frac{-5}{5}=-1$。\n其公差为 $d'=\\frac{-1-2}{5-3}=-\\frac{3}{2}$。于是第 $6$ 项为：\n$\\frac{S_6}{6}=\\frac{S_5}{5}+d'=-1-\\frac{3}{2}=-\\frac{5}{2},$\n故 $S_6=6\\times\\left(-\\frac{5}{2}\\right)=-15$，选 B。",
        prosAndCons:
          "零方程组、零基本量回代，同时强化“$S_n$ 无常数项二次特征 $\\iff \\frac{S_n}{n}$ 为等差数列”的本质。",
        visualLinks: [
          {
            label: "等差数列实验室",
            route: "/sequence-arithmetic",
            usageTip: "观察平均项 $\\frac{S_n}{n}$ 落在一条直线上。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "平均项数列 $\\left\\{\\frac{S_n}{n}\\right\\}$ 的等差性",
              textbookModule: "选择性必修第二册 · 第四章 等差数列",
              coreIdea:
                "若 $\\{a_n\\}$ 等差，则 $\\left\\{\\frac{S_n}{n}\\right\\}$ 也等差且公差为 $\\frac{d}{2}$。",
              relatedRoute: "/sequence-arithmetic",
              relatedRouteLabel: "打开等差数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（已知 $S_3,S_5$ → 已知 $b_3,b_5$）：线性一步外推 $b_6$ 后乘 $6$。",
          ],
          disguises: [
            "别误把 $b_n=\\frac{S_n}{n}$ 的公差 $-\\frac{3}{2}$ 当成原数列公差 $d=-3$。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $S_3=6,\\,S_5=-5$",
            triggeredModel: "构造 $b_n=\\frac{S_n}{n}$",
            hiddenTrap: "$b_n$ 的公差是 $\\frac{d}{2}$，不是 $d$。",
            firstAction: "算出 $b_3=2,\\,b_5=-1$ 与公差 $d'=-\\frac{3}{2}$。",
          },
          {
            signal: "求 $S_6$",
            triggeredModel: "$S_6=6b_6$",
            hiddenTrap: "外推一步后记得乘回分母 $6$。",
            firstAction: "算 $b_6=-\\frac{5}{2}$，乘 $6$ 得 $-15$，选 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "计算平均项 $b_3,b_5$ 并求其公差",
            scorePoint: "结构降维",
            isDecisiveMove: true,
            motivation:
              "利用 $\\frac{S_n}{n}$ 成等差的性质跳过解方程组，直接心算公差。",
            derivation:
              "令 $b_n=\\frac{S_n}{n}$，则 $b_3=2,\\,b_5=-1$，公差 $d'=\\frac{-1-2}{5-3}=-\\frac{3}{2}$。",
          },
          {
            id: "alt-step-2",
            title: "外推 $b_6$ 并还原 $S_6$",
            scorePoint: "快速收尾",
            derivation:
              "$b_6=b_5+d'=-1-\\frac{3}{2}=-\\frac{5}{2}$，故 $S_6=6b_6=-15$，选 B。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "等差中项",
        prompt:
          "利用等差中项，$S_3=3a_2$，$S_5=5a_3$，所以 $a_2$ 和 $a_3$ 各是多少？",
      },
      {
        level: 2,
        stage: "求公差首项",
        prompt: "由 $a_2=2,\\,a_3=-1$ 立得公差 $d$ 和首项 $a_1$ 各是多少？",
      },
      {
        level: 3,
        stage: "求和计算",
        prompt: "代入 $S_6=6a_1+15d$ 或 $S_6=S_5+a_6$ 算出最终值！",
      },
    ],
    microVariant: {
      title: "继续求 $S_n$ 的最大值",
      statement: "沿用本题算出的 $a_1=5,\\,d=-3$。",
      oralRequirement:
        "只需口述：前 $n$ 项和 $S_n$ 在第几项取到最大值？最大值是多少？",
      referenceApproach:
        "前三项为 $5,2,-1$，从 $a_3$ 开始转负，故 $n=2$ 时 $S_n$ 取最大值 $S_2=5+2=7$。",
    },
  },
  coachScript: {
    openingMessage:
      "用 $S_3=3a_2$、$S_5=5a_3$ 瞬间锁定 $a_2$ 和 $a_3$，算出 $S_6$ 等于多少？",
    checkpoints: [
      {
        id: "q07-25b-cp-1",
        title: "求解 $a_1,d$ 与 $S_6$",
        prompt: "报出 $a_2,a_3$（或 $a_1,d$）以及 $S_6$。",
        expectedKeywords: ["-3", "-15", "B"],
        successFeedback:
          "秒杀！$a_2=2,\\,a_3=-1,\\,d=-3,\\,a_1=5$，$S_6=-15$，选 B！",
        diagnostics: {
          missed_condition:
            "等差数列奇数项求和恰好等于项数乘中间项：$S_3=3a_2,\\,S_5=5a_3$。",
          wrong_model: "也可直接列方程组 $3a_1+3d=6$ 与 $5a_1+10d=-5$。",
          tool_conversion_stuck:
            "先求 $d=a_3-a_2=-3$，再算 $a_6=a_3+3d=-10$，用 $S_5+a_6$ 最快。",
          calculation_slip: "检查负号：$-5+(-10)=-15$，选 B。",
        },
      },
    ],
    closingSummary: [
      "奇数项前 $n$ 项和秒化中间项：$S_3=3a_2,\\,S_5=5a_3$。",
      "牢记 $\\left\\{\\frac{S_n}{n}\\right\\}$ 自身也是等差数列，公差为 $\\frac{d}{2}$。",
      "求 $S_6$ 时直接用 $S_5+a_6$ 比重新套求和公式更少算错。",
    ],
    variantQuestion:
      "沿用本题数列，前 $n$ 项和 $S_n$ 在第几项取最大值？最大值是多少？",
  },
};
