/**
 * @file src/data/gaokaoFinale/2025-qg2-math-03.ts
 * @description 2025 年全国二卷数学第 3 题（5 分，单选题 · 集合交集）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_03: FinaleProblem = {
  id: "2025-qg2-math-03",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 3,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "三次方程解集化简与有限集逆向代入交集",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 集合运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知集合 $A=\\{-4,0,1,2,8\\}$，$B=\\{x\\mid x^3=x\\}$，则 $A\\cap B=$（ ）",
    "A. $\\{0,1,2\\}$　　B. $\\{1,2,8\\}$　　C. $\\{2,8\\}$　　D. $\\{0,1\\}$",
  ].join("\n"),
  officialAnswer: "D. $\\{0,1\\}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》及本地 PDF 双源核对：$B=\\{-1,0,1\\}$，$A\\cap B=\\{0,1\\}$，选 D。",
  deconstruction: {
    primaryMethodLabel: "因式分解求集合 B 后取交集",
    visualLinks: [
      {
        label: "集合与维恩图实验室",
        route: "/set",
        usageTip: "观察两有限集合取交集即筛选公共元素。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数零点实验室",
        route: "/function-zero",
        usageTip:
          "把 $x^3=x$ 看作 $g(x)=x^3-x$ 的零点问题，共 $3$ 个实根 $-1,0,1$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "高次方程移项因式分解",
          textbookModule: "必修第一册 · 第一章 集合与常用逻辑用语",
          coreIdea:
            "求解 $x^3=x$ 时严禁两边直接约去 $x$（会漏根 $0$），必须移项提公因式 $x(x-1)(x+1)=0$。",
          relatedRoute: "/set",
          relatedRouteLabel: "打开集合与维恩图实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（描述法 → 列举法）：先解出 $B=\\{-1,0,1\\}$，再与 $A$ 求公共元素得 $\\{0,1\\}$。",
      ],
      disguises: [
        "漏根陷阱：若直接两边同除 $x$ 得 $x=\\pm 1$，会误丢元素 $0$（好在选项无 $\\{1\\}$）。",
      ],
    },
    conditionTable: [
      {
        signal: "集合 $B=\\{x\\mid x^3=x\\}$",
        triggeredModel: "移项提公因式解三次方程",
        hiddenTrap: "不能直接两边除以 $x$，必须保留 $x=0$。",
        firstAction: "移项变形为 $x(x^2-1)=0$，写出完整解集 $B=\\{-1,0,1\\}$。",
      },
      {
        signal: "求 $A\\cap B$ 且 $A$ 是有限小集合",
        triggeredModel: "逐元素筛选公共项",
        hiddenTrap: "注意 $-1\\notin A$，不要把 $-1$ 错放进交集。",
        firstAction:
          "核对 $A=\\{-4,0,1,2,8\\}$ 与 $B$ 的共同元素得 $\\{0,1\\}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "移项因式分解求集合 $B$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "用移项提公因式替代危险的同除操作，一次性不重不漏拿到全部实根。",
        derivation:
          "$x^3=x\\iff x^3-x=0\\iff x(x-1)(x+1)=0$，故 $B=\\{-1,0,1\\}$。",
      },
      {
        id: "step-2",
        title: "与集合 $A$ 取交集",
        scorePoint: "收尾锁定",
        derivation:
          "$A=\\{-4,0,1,2,8\\}$，公共元素为 $0,1$，故 $A\\cap B=\\{0,1\\}$，选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-direct-substitute",
        title: "有限集逆向代入检验法",
        perspective: "命题逻辑 · 定义直判",
        suitableFor: "objective-fast",
        timeSavingNote: "免解高次方程，5 秒排除全部干扰项。",
        keyIdea:
          "求 $A\\cap B$ 就是把 $A$ 中满足 $B$ 条件的数挑出来，根本不需要先求出 $B$ 的全部元素！",
        derivation:
          "直接把 $A$ 中的每个元素代入方程 $x^3=x$ 检验：\n- $x=-4$：$(-4)^3=-64\\neq -4$（舍）；\n- $x=0$：$0^3=0$（留）；\n- $x=1$：$1^3=1$（留）；\n- $x=2$：$2^3=8\\neq 2$（舍）；\n- $x=8$：$8^3=512\\neq 8$（舍）。\n故 $A\\cap B=\\{0,1\\}$，选 D。",
        prosAndCons:
          "对复杂方程（如超越方程）交集题极其省时；但若 $A$ 为连续区间则需回到通法。",
        visualLinks: [
          {
            label: "集合与维恩图实验室",
            route: "/set",
            usageTip:
              "理解 $x\\in A\\cap B\\iff x\\in A$ 且 $x$ 满足 $B$ 的描述性质。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "交集定义的等价筛选",
              textbookModule: "必修第一册 · 第一章 集合",
              coreIdea: "$A\\cap\\{x\\mid P(x)\\}=\\{x\\in A\\mid P(x)\\}$。",
              relatedRoute: "/set",
              relatedRouteLabel: "打开集合与维恩图实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（先看 $A$ 再验 $B$）：有限集直接筛选，绕开解方程。",
          ],
          disguises: [
            "选填题里别只盯着 $B$ 看，也可以用 $2^3=8\\neq 2$ 一秒排掉 A、B、C！",
          ],
        },
        conditionTable: [
          {
            signal: "选项 A、B、C 均含元素 $2$",
            triggeredModel: "特值证伪排除",
            hiddenTrap: "只需要检验 $x=2$ 一个数就能排掉三个选项！",
            firstAction: "代入 $x=2$ 得 $2^3=8\\neq 2$，排除 A、B、C。",
          },
          {
            signal: "确认唯一剩余选项 D",
            triggeredModel: "回代验证 $0,1$",
            hiddenTrap: "双保险确认无题设误读。",
            firstAction: "验证 $0^3=0$、$1^3=1$，锁 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "检验公共干扰元素 $x=2$",
            scorePoint: "一票否决",
            isDecisiveMove: true,
            motivation:
              "观察选项 A/B/C 都包含 $2$，代入 $2^3=8\\neq 2$ 一击排除三项。",
            derivation:
              "当 $x=2$ 时，$2^3=8\\neq 2$，故 $2\\notin B$，立即排除 A、B、C。",
          },
          {
            id: "alt-step-2",
            title: "复核 $x=0$ 与 $x=1$ 均满足条件",
            scorePoint: "收尾确认",
            derivation: "$0^3=0$ 且 $1^3=1$，故 $A\\cap B=\\{0,1\\}$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "移项分解",
        prompt: "解 $x^3=x$ 不要直接约掉 $x$，移项提出公因式后有几个根？",
      },
      {
        level: 2,
        stage: "求交集",
        prompt:
          "把 $B=\\{-1,0,1\\}$ 和 $A=\\{-4,0,1,2,8\\}$ 对照，共同元素是谁？",
      },
      {
        level: 3,
        stage: "秒杀复盘",
        prompt: "回头看四个选项，其实只检验 $x=2$ 一个数就能排掉几项？",
      },
    ],
    microVariant: {
      title: "改为求 $A\\cup B$",
      statement: "若将题目设问改为求 $A\\cup B$。",
      oralRequirement: "只需口述：并集中共有几个元素？",
      referenceApproach:
        "$A\\cup B=\\{-4,-1,0,1,2,8\\}$，注意 $-1$ 会新加进来，共 $6$ 个元素。",
    },
  },
  coachScript: {
    openingMessage:
      "别忘了 $0$！解出 $B=\\{x\\mid x^3=x\\}$ 并找出它与 $A$ 的交集吧。",
    checkpoints: [
      {
        id: "q03-25b-cp-1",
        title: "求解交集 $A\\cap B$",
        prompt: "先写出 $B$ 的全部元素，再写出 $A\\cap B$ 和选项。",
        expectedKeywords: ["0,1", "D"],
        successFeedback: "全对！$B=\\{-1,0,1\\}$，交集为 $\\{0,1\\}$，选 D！",
        diagnostics: {
          missed_condition: "别漏掉 $x=0$，也别把不在 $A$ 里的 $-1$ 写进交集。",
          wrong_model: "移项提公因式 $x(x^2-1)=0$ 求解全部实根。",
          tool_conversion_stuck:
            "也可以直接把 $A$ 里的数逐个代进 $x^3=x$ 检验。",
          calculation_slip: "$2^3=8\\neq 2$，所以 $2$ 不在交集里。",
        },
      },
    ],
    closingSummary: [
      "解 $x^3=x$ 严禁同除 $x$，必须移项提公因式防止漏根 $0$。",
      "有限集交题直接用代入检验更快，甚至能一票排除多项。",
      "写交集结果时确认每个元素同时属于两边。",
    ],
    variantQuestion: "若改求 $A\\cup B$，并集中共有几个元素？",
  },
};
