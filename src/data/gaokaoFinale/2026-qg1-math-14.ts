/**
 * @file src/data/gaokaoFinale/2026-qg1-math-14.ts
 * @description 2026 年全国一卷数学第 14 题（5 分，填空小压轴 · 分块求和与公比最值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_14: FinaleProblem = {
  id: "2026-qg1-math-14",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 14,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "每三项求和约束下连续 9 项等比数列公比最大值",
  topic: "sequence",
  topicLabel: "数列综合 · 分块求和与公比最值",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 8–9 页",
  stem:
    "设实数 $q$ 满足：存在数列 $\\{a_n\\}$，使得对于任意 $n\\in\\mathbb{N}^*$，均有 $a_1+a_2+\\dots+a_{3n}=n^2+n$，且 $\\{a_n\\}$ 中有某连续 $9$ 项 $a_k,a_{k+1},\\dots,a_{k+8}$ 是公比为 $q$ 的等比数列，则 $q$ 的最大值为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\sqrt[3]{\\frac{3}{2}}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与本地《数学一卷》及《参考答案及评分建议》双源交叉复核并独立验算：此前从网传 PDF 第 8 页漏印反推修正的 $a_1+a_2+\\dots+a_{3n}=n^2+n$ 已在《数学一卷》原文逐字印证，答案 $\\sqrt[3]{\\frac{3}{2}}$ 完全吻合。",
  deconstruction: {
    primaryMethodLabel: "分块求和 + 模 3 分类排除法",
    visualLinks: [
      {
        route: "/sequence-arithmetic",
        label: "等差数列前 n 项和实验室",
        usageTip: "观察 $S_{3n}=n^2+n$ 对应的三项块和 $B_m=2m$ 呈公差为 $2$ 的等差增长。",
      },
      {
        route: "/sequence-geometric",
        label: "等比数列实验室",
        usageTip: "复习等比数列连续等长子段和依然成等比（公比为 $q^3$）的规律。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等差数列前 n 项和求通项（块和法）",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "把每连续 $3$ 项打包成一块 $B_m=a_{3m-2}+a_{3m-1}+a_{3m}$，由 $S_{3m}=m^2+m$ 立刻得 $B_m=2m$。",
          relatedRoute: "/sequence-arithmetic",
          relatedRouteLabel: "打开等差数列实验室",
        },
        {
          name: "等比数列连续等长块仍成等比",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "若窗口内包含相邻两个完整三项块 $B_{m+1},B_{m+2}$，则它们之比恰好等于公比的立方 $q^3$！",
          relatedRoute: "/sequence-geometric",
          relatedRouteLabel: "打开等比数列实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（前 $3n$ 项和 → 三项块和）：记 $B_m=a_{3m-2}+a_{3m-1}+a_{3m}$，则 $B_m=2m$ 形成等差数列 $2,4,6,8,\\dots$。",
        "接口 2（窗口长度 $9$ → 必含完整块对）：任意连续 $9$ 项中，按 $k\\bmod 3$ 分类：若 $k\\equiv 1$ 则含 $3$ 个完整块（等差连续三项不可能等比，排除！）；否则必含恰好 $2$ 个相邻完整块 $B_{m+1},B_{m+2}$。",
        "接口 3（等比块比 → 分式上界与构造）：$q^3=\\frac{B_{m+2}}{B_{m+1}}=\\frac{m+2}{m+1}=1+\\frac{1}{m+1}\\le\\frac{3}{2}$，在 $m=1$ 时取到并需显式构造验证存在性。",
      ],
      disguises: [
        "漏排 $B_1,B_2$ 陷阱：很多同学一算 $\\frac{B_2}{B_1}=\\frac{4}{2}=2$ 就兴冲冲填 $\\sqrt[3]{2}$！但要同时放进 $B_1$ 和 $B_2$ 并且连续 $9$ 项，起点必须是 $k=1$，此时窗口内会同时包含 $B_1,B_2,B_3$ 三个完整块，而 $2,4,6$ 不成等比，矛盾！",
      ],
    },
    conditionTable: [
      {
        signal: "$a_1+a_2+\\dots+a_{3n}=n^2+n$",
        triggeredModel: "三项分块作差 $B_m=S_{3m}-S_{3m-3}$",
        hiddenTrap: "题目约束的只是每 $3$ 项之和，并未唯一确定单个 $a_n$。",
        firstAction: "记 $B_m=a_{3m-2}+a_{3m-1}+a_{3m}$，算出 $B_m=2m$。",
      },
      {
        signal: "连续 $9$ 项 $a_k,\\dots,a_{k+8}$ 成公比为 $q$ 的等比数列",
        triggeredModel: "按 $k\\bmod 3$ 讨论窗口内完整三项块个数",
        hiddenTrap: "不能取 $k=1$（否则 $B_1=2,B_2=4,B_3=6$ 必须等比，不可能），故最早的相邻完整块对是 $B_2,B_3$！",
        firstAction: "列出 $k\\equiv 1,2,0\\pmod 3$ 三种情况：前者含 $3$ 个完整块矛盾，后两者各含 $2$ 个完整块且 $m\\ge 1$。",
      },
      {
        signal: "求 $q$ 的最大值",
        triggeredModel: "单调函数上界 + 显式构造检验",
        hiddenTrap: "拿到 $q^3\\le\\frac{3}{2}$ 后一定要确认当 $k=2$ 时确实能造出满足全部 $n\\in\\mathbb{N}^*$ 的数列。",
        firstAction: "由 $q^3=\\frac{m+2}{m+1}\\le\\frac{3}{2}$ 取 $m=1,k=2$，令 $a_4=\\frac{4}{1+q+q^2}$、$a_1=2-a_2-a_3$ 验证。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "打包三项块和并排除 $k\\equiv 1\\pmod 3$",
        scorePoint: "核心洞察",
        derivation:
          "记三项块 $B_m=a_{3m-2}+a_{3m-1}+a_{3m}\\,(m\\in\\mathbb{N}^*)$。由题意得 $B_1=S_3=2$；当 $m\\ge 2$ 时，$B_m=S_{3m}-S_{3m-3}=(m^2+m)-[(m-1)^2+(m-1)]=2m$。故对一切 $m\\ge 1$ 都有 $B_m=2m$。\n若连续 $9$ 项的起点满足 $k=3r+1\\,(r\\ge 0)$，则该窗口恰好覆盖 $3$ 个相邻完整块 $B_{r+1},B_{r+2},B_{r+3}$。因为窗口内成公比为 $q$ 的等比数列，这 $3$ 块的和也必成公比为 $q^3$ 的等比数列，即 $B_{r+2}^2=B_{r+1}B_{r+3}$。然而 $(2r+4)^2-(2r+2)(2r+6)=4\\neq 0$，矛盾！故 $k\\not\\equiv 1\\pmod 3$。",
      },
      {
        id: "step-2",
        title: "利用相邻两块比值锁定上界并构造验证可达",
        scorePoint: "胜负手收尾",
        isDecisiveMove: true,
        motivation:
          "排除了 $k\\equiv 1\\pmod 3$ 后，窗口起点至少从 $k=2$（或 $3$）开始，这意味着最早被完整包进去的一对三项块是 $B_2=4$ 和 $B_3=6$，而不是 $B_1=2$ 和 $B_2=4$！",
        derivation:
          "当 $k=3m-1$ 或 $k=3m\\,(m\\ge 1)$ 时，连续 $9$ 项窗口内恰好完整包含相邻的两块 $B_{m+1}$ 与 $B_{m+2}$（因 $k\\le 3m<3m+1$ 且 $k+8\\ge 3m+7>3m+6$）。从而\n$q^3=\\frac{B_{m+2}}{B_{m+1}}=\\frac{2(m+2)}{2(m+1)}=1+\\frac{1}{m+1}.$\n因为 $m\\ge 1$，所以 $q^3\\le 1+\\frac{1}{2}=\\frac{3}{2}$，即 $q\\le\\sqrt[3]{\\frac{3}{2}}$。\n**可达性构造**：取 $m=1,\\,k=2,\\,q=\\sqrt[3]{\\frac{3}{2}}$。令 $a_4=\\frac{4}{1+q+q^2}$，并在 $2\\le j\\le 10$ 上定义 $a_j=a_4 q^{j-4}$，则 $a_2\\sim a_{10}$ 为公比 $q$ 的等比数列，且 $B_2=a_4(1+q+q^2)=4$，$B_3=q^3 B_2=6$。再取 $a_1=2-a_2-a_3$ 使 $B_1=2$，取 $a_{11}=8-a_{10},\\,a_{12}=0$ 使 $B_4=8$，其余 $m\\ge 5$ 任取满足 $B_m=2m$ 即可。故 $q$ 的最大值为 $\\sqrt[3]{\\frac{3}{2}}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "标尺滑动占位模型（20 秒定位最值）",
        perspective: "分块模型直观定位",
        suitableFor: "objective-fast",
        timeSavingNote: "约 20 秒锁定答案 $\\sqrt[3]{\\frac{3}{2}}$，防粗心误填 $\\sqrt[3]{2}$。",
        keyIdea: "把数列画成每 $3$ 项一格的火车车厢，用长度为 $9$ 的标尺在车厢上向右滑动。",
        derivation:
          "将数列划为固定三项格：$[B_1=2]\\,[B_2=4]\\,[B_3=6]\\,[B_4=8]\\,\\dots$。用长度为 $9$ 的窗口从左往右滑：\n- 第 $1$ 格对齐（$a_1\\sim a_9$）时，窗口刚好吞满 $[B_1][B_2][B_3]$ 三整格，但 $2,4,6$ 不成等比，直接划掉！\n- 标尺右移 $1$ 格（$a_2\\sim a_{10}$）或 $2$ 格（$a_3\\sim a_{11}$）时，窗口恰好完整包住相邻两格 $[B_2][B_3]$，此时比值为 $q^3=\\frac{B_3}{B_2}=\\frac{6}{4}=\\frac{3}{2}$；\n- 继续往右滑，相邻两格比值 $\\frac{8}{6},\\frac{10}{8},\\dots$ 严格变小（分子分母同时加 $2$ 的真/假分数规律）。\n又因 $a_1$ 不在窗口内可自由补足 $B_1=2$，故最大值即 $\\sqrt[3]{\\frac{3}{2}}$。",
        prosAndCons:
          "优势是极其直观、彻底避免了“只算 $\\frac{B_2}{B_1}=2$ 却漏查窗口吞入 $B_3$”的致命陷阱；边界是填空题可直接口算锁定，解答题仍需补写严格的分情况证明与显式构造。",
        onion: {
          baseModels: [
            {
              name: "数列分块滑动窗口占位模型",
              textbookModule: "选择性必修第二册 · 第四章 数列",
              coreIdea: "把每 $3$ 项画成一格车厢，长度 $9$ 的标尺滑动时必然吞入 $3$ 整格或 $2$ 整格。",
              relatedRoute: "/sequence-geometric",
              relatedRouteLabel: "打开等比数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（窗口长度 $9$ vs 块长 $3$）：对齐时必吞 $3$ 格（等差不等比，出局），错位时恰含相邻 $2$ 格。",
          ],
          disguises: [
            "首项诱饵：看到 $B_1=2,B_2=4$ 最容易冲动填 $\\sqrt[3]{2}$，滑动标尺一眼发现 $B_1,B_2$ 放进去必连带把 $B_3=6$ 也吞进去！",
          ],
        },
        conditionTable: [
          {
            signal: "前 $3n$ 项和 $S_{3n}=n^2+n$",
            triggeredModel: "每 $3$ 项打包成车厢 $B_m=2m$",
            hiddenTrap: "只确定每节车厢的总重，未固定车厢内部单个数字。",
            firstAction: "写出车厢序列 $2,4,6,8,\\dots$。",
          },
          {
            signal: "长度 $9$ 的连续等比窗口",
            triggeredModel: "标尺向右滑动找最早合法位置",
            hiddenTrap: "从 $a_1$ 开始会同时罩住 $2,4,6$（不满足 $4^2=2\\times 6$）。",
            firstAction: "右移 $1$ 格从 $a_2$ 开始罩住 $B_2=4$ 与 $B_3=6$，得 $q^3=\\frac{3}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "画出车厢序列并排除对齐位置 $a_1\\sim a_9$",
            scorePoint: "防坑排查",
            isDecisiveMove: true,
            motivation: "用可视化标尺滑动替代枯燥的模 $3$ 讨论，一眼看穿 $B_1,B_2$ 不可能单独共存。",
            derivation:
              "将数列按 $3$ 项分格得 $[B_1=2]\\,[B_2=4]\\,[B_3=6]\\,[B_4=8]\\dots$。若标尺对齐放进 $a_1\\sim a_9$，则同时包含 $[B_1][B_2][B_3]$，因 $4^2\\neq 2\\times 6$ 矛盾。",
          },
          {
            id: "alt1-step-2",
            title: "右移标尺锁定最大相邻格比 $\\frac{B_3}{B_2}=\\frac{3}{2}$",
            scorePoint: "秒杀收尾",
            derivation:
              "将标尺右移 $1$ 格至 $a_2\\sim a_{10}$，恰好完整包住 $[B_2=4]$ 与 $[B_3=6]$，此时 $q^3=\\frac{6}{4}=\\frac{3}{2}$；继续右移比值 $\\frac{8}{6},\\frac{10}{8},\\dots$ 递减。又因 $a_1$ 在窗口外可自由补足 $B_1=2$，故 $q_{\\max}=\\sqrt[3]{\\frac{3}{2}}$。",
          },
        ],
        visualLinks: [
          {
            route: "/sequence-arithmetic",
            label: "等差数列前 n 项和实验室",
            usageTip: "验证二次型前 $n$ 项和 $n^2+n$ 对应一次型通项 $2m$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰打包",
        prompt:
          "题目只规定了每 $3$ 项的前缀和 $S_{3n}=n^2+n$，先算出第 $m$ 个三项块 $B_m=a_{3m-2}+a_{3m-1}+a_{3m}$ 等于多少？",
      },
      {
        level: 2,
        stage: "防坑排查",
        prompt:
          "既然 $B_1=2,B_2=4,B_3=6$，你是不是想直接写 $q^3=\\frac{4}{2}=2$？慢着！如果窗口同时包进 $B_1$ 和 $B_2$，长度是 $9$ 的窗口还会把哪一块一起包进来？",
      },
      {
        level: 3,
        stage: "锁定最值",
        prompt:
          "既然不能包含 $3$ 个完整块，最早能被完整包进来的相邻两块是 $B_2$ 和 $B_3$，此时 $q^3$ 等于多少？别忘了确认 $a_1$ 能否自由补足 $B_1=2$。",
      },
    ],
    microVariant: {
      title: "将连续 9 项改为连续 6 项",
      statement:
        "如果把条件中的“某连续 $9$ 项”改为“某连续 $6$ 项”，其余条件不变。",
      oralRequirement:
        "只需口述：此时 $q$ 的最大值会不会变大？为什么可以取到 $B_1,B_2$ 这一对？",
      referenceApproach:
        "会变大为 $\\sqrt[3]{2}$！因为长度 $6$ 的窗口取 $k=1$ 时恰好只包进 $B_1=2$ 和 $B_2=4$，不再包含 $B_3=6$，故 $q^3=\\frac{B_2}{B_1}=2$ 可达。",
    },
  },
  coachScript: {
    openingMessage:
      "这道填空小压轴藏着一个超经典的陷阱！先迈第一步：把每 $3$ 项打包成 $B_m=a_{3m-2}+a_{3m-1}+a_{3m}$，由 $S_{3n}=n^2+n$ 算出的 $B_m$ 通项是什么？",
    checkpoints: [
      {
        id: "q14-26a-cp-1",
        title: "计算三项块通项",
        prompt:
          "请写出 $B_m=S_{3m}-S_{3m-3}$ 的表达式（以及 $B_1,B_2,B_3$ 的具体值）。",
        expectedKeywords: ["2m", "2,4,6", "2, 4, 6", "B_m=2m"],
        successFeedback: "对！$B_m=2m$，即 $2,4,6,8,\\dots$ 是个公差为 $2$ 的等差数列。",
        diagnostics: {
          missed_condition:
            "注意题目只规定了 $3n$ 的前缀和，所以是把每 $3$ 项当成一整块做差。",
          wrong_model:
            "不要试图求出单个 $a_n$，只用 $S_{3m}-S_{3m-3}$ 求整块和 $B_m$。",
          tool_conversion_stuck:
            "计算 $(m^2+m)-[(m-1)^2+(m-1)]$，展开合并同类项试试？",
          calculation_slip:
            "$m^2-(m^2-2m+1)=2m-1$，再加上 $m-(m-1)=1$，合计是 $2m$。",
        },
      },
      {
        id: "q14-26a-cp-2",
        title: "排除 B1 和 B2 锁定最大值",
        prompt:
          "为什么不能取 $q^3=\\frac{B_2}{B_1}=2$？最早能完整放进连续 $9$ 项窗口的两块是哪两块？最终 $q_{\\max}$ 是多少？",
        expectedKeywords: ["B_2", "B_3", "3/2", "6/4", "不成等比", "三个完整块"],
        successFeedback: "通关！如果包进 $B_1,B_2$ 就必连带包进 $B_3$，而 $2,4,6$ 不成等比；所以取 $B_2=4,B_3=6$，得 $q_{\\max}=\\sqrt[3]{\\frac{3}{2}}$！",
        diagnostics: {
          missed_condition:
            "盯住窗口长度是 $9$：从第 $1$ 项开始的连续 $9$ 项是 $a_1\\sim a_9$，刚好占了 $B_1,B_2,B_3$ 三块。",
          wrong_model:
            "等差数列 $2,4,6$ 不可能成等比（$4^2\\neq 2\\times 6$），所以 $k\\equiv 1\\pmod 3$ 全部被排除。",
          tool_conversion_stuck:
            "试试让窗口从 $a_2$ 开始（$a_2\\sim a_{10}$）：它完整包住了哪两块？它们的比值是多少？",
          calculation_slip:
            "因为相隔 $3$ 项，所以 $\\frac{B_3}{B_2}=q^3$ 而不是 $q$，记得开立方根得 $\\sqrt[3]{\\frac{3}{2}}$。",
        },
      },
    ],
    closingSummary: [
      "遇到 $S_{3n}$ 形式的条件，立刻把每 $3$ 项打包成整块 $B_m$ 做差。",
      "连续 $9$ 项等比数列里，任意两个相邻完整三项块之比都是 $q^3$，而 $3$ 个完整块则要求 $B_m,B_{m+1},B_{m+2}$ 成等比。",
      "求离散最大值时务必防坑排除 $k=1$，并顺手用首尾自由项确认边界值可达。",
    ],
    variantQuestion:
      "如果把“某连续 $9$ 项”改为“某连续 $6$ 项”，请口述 $q$ 的最大值会变成多少？",
  },
};
