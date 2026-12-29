/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-01.ts
 * @description 2024 年新课标 I 卷数学第 1 题（5 分，单选题 · 集合交集）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_01: FinaleProblem = {
  id: "2024-xkb1-math-01",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 1,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "三次不等式集合与有限集交集的逆向检验",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 集合运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知集合 $A=\\{x\\mid -5<x^3<5\\}$，$B=\\{-3,-1,0,2,3\\}$，则 $A\\cap B=$（ ）",
    "A. $\\{-1,0\\}$　　B. $\\{2,3\\}$　　C. $\\{-3,-1,0\\}$　　D. $\\{-1,0,2\\}$",
  ].join("\n"),
  officialAnswer: "A. $\\{-1,0\\}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 1–2 页双源核对：$1<\\sqrt[3]{5}<2$，故 $A\\cap B=\\{-1,0\\}$，选 A。",
  deconstruction: {
    primaryMethodLabel: "开立方区间估值法",
    visualLinks: [
      {
        label: "集合与维恩图实验室",
        route: "/set",
        usageTip: "直观理解连续区间集合与有限枚举集合取交集的筛选规则。",
        isDedicatedAnimation: false,
      },
      {
        label: "幂函数实验室",
        route: "/function-power",
        usageTip:
          "观察 $y=x^3$ 在 $\\mathbb{R}$ 上严格单调递增，可用水平线 $y=\\pm 5$ 截取区间。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "幂函数 $y=x^3$ 的单调性与集合交集",
          textbookModule: "必修第一册 · 第一章 集合与第三章 幂函数",
          coreIdea:
            "因为 $y=x^3$ 在 $\\mathbb{R}$ 上严格递增，$-5<x^3<5\\iff -\\sqrt[3]{5}<x<\\sqrt[3]{5}$。",
          relatedRoute: "/function-power",
          relatedRouteLabel: "打开幂函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（无理边界 → 整数夹逼）：由 $1^3=1<5<8=2^3$ 得 $1<\\sqrt[3]{5}<2$，瞬间锁定整数 $-1,0$。",
      ],
      disguises: [
        "常见粗心点：把 $2^3=8$ 误看成小于 $5$（或错当成 $2^2=4<5$），误选 D。",
      ],
    },
    conditionTable: [
      {
        signal: "集合 $A=\\{x\\mid -5<x^3<5\\}$",
        triggeredModel: "开立方等价转化为区间",
        hiddenTrap: "是立方 $x^3$ 不是平方 $x^2$，故 $2^3=8>5$ 不在 $A$ 内。",
        firstAction:
          "由 $1<\\sqrt[3]{5}<2$ 写出 $A=(-\\sqrt[3]{5},\\sqrt[3]{5})$。",
      },
      {
        signal: "求 $A\\cap B$，$B=\\{-3,-1,0,2,3\\}$",
        triggeredModel: "逐元素判定归属",
        hiddenTrap: "注意严格不等号 $-5<x^3<5$。",
        firstAction: "筛选出满足条件的 $-1,0$，选 A。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用 $y=x^3$ 递增性估计集合 $A$ 的边界",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "用 $1^3<5<2^3$ 把无理端点 $\\sqrt[3]{5}$ 精准夹在 $(1,2)$ 内，避免盲算近似小数。",
        derivation:
          "因 $1^3=1<5<8=2^3$，故 $1<\\sqrt[3]{5}<2$，从而 $A=(-\\sqrt[3]{5},\\sqrt[3]{5})$。",
      },
      {
        id: "step-2",
        title: "与集合 $B$ 取交集",
        scorePoint: "收尾锁定",
        derivation:
          "在 $B=\\{-3,-1,0,2,3\\}$ 中仅 $-1,0\\in(-\\sqrt[3]{5},\\sqrt[3]{5})$，故 $A\\cap B=\\{-1,0\\}$，选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-direct-cube",
        title: "有限集逆向立方代入检验法",
        perspective: "定义直判 · 零开方",
        suitableFor: "objective-fast",
        timeSavingNote: "不用估算 $\\sqrt[3]{5}$，3 秒心算排除 B/C/D。",
        keyIdea:
          "把 $B$ 中 $5$ 个小整数直接求立方，看哪几个落在 $(-5,5)$ 之间。",
        derivation:
          "依次计算 $B$ 中各元素的立方：\n$(-3)^3=-27,\\;(-1)^3=-1,\\;0^3=0,\\;2^3=8,\\;3^3=27.$\n其中落在 $(-5,5)$ 内的只有 $-1$ 和 $0$，故 $A\\cap B=\\{-1,0\\}$，选 A。",
        prosAndCons:
          "零无理数估值误差，遇到任何高次不等式与有限集求交时都是最快通法。",
        visualLinks: [
          {
            label: "集合与维恩图实验室",
            route: "/set",
            usageTip: "把有限集元素逐个代入不等式筛查，等价于求交集。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "交集定义筛选法",
              textbookModule: "必修第一册 · 第一章 集合",
              coreIdea: "$x\\in A\\cap B\\iff x\\in B$ 且 $-5<x^3<5$。",
              relatedRoute: "/set",
              relatedRouteLabel: "打开集合与维恩图实验室",
            },
          ],
          stitchingPoints: ["接口 1（直接代入 $B$ 中整数）：绕开开立方估值。"],
          disguises: ["重点看清指数是 $3$ 不是 $2$，$2^3=8$ 超界。"],
        },
        conditionTable: [
          {
            signal: "有限集 $B=\\{-3,-1,0,2,3\\}$",
            triggeredModel: "逐个求立方",
            hiddenTrap: "负数的立方仍是负数。",
            firstAction: "算出 $-27,-1,0,8,27$。",
          },
          {
            signal: "比较 $(-5,5)$ 区间",
            triggeredModel: "筛选合格元素",
            hiddenTrap: "$8>5$ 须排除。",
            firstAction: "保留 $-1,0$，选 A。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "计算 $B$ 中五个元素的立方",
            scorePoint: "逆向代入",
            isDecisiveMove: true,
            motivation: "避开开立方估值，直接对小整数求三次幂直观比大小。",
            derivation: "对应立方值依次为 $-27,-1,0,8,27$。",
          },
          {
            id: "alt-step-2",
            title: "筛选落在 $(-5,5)$ 内的元素",
            scorePoint: "锁定选项",
            derivation:
              "仅 $-1,0$ 满足 $-5<x^3<5$，故 $A\\cap B=\\{-1,0\\}$，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "看清指数",
        prompt: "集合 $A$ 里写的是 $x^3$ 还是 $x^2$？把 $2$ 代入算一下是多少？",
      },
      {
        level: 2,
        stage: "逐个检验",
        prompt: "把 $-3,-1,0,2,3$ 分别立方，哪些落在 $-5$ 和 $5$ 之间？",
      },
      {
        level: 3,
        stage: "核对选项",
        prompt: "把满足条件的元素写成集合，对应哪一个选项？",
      },
    ],
    microVariant: {
      title: "将 $x^3$ 改为 $x^2$",
      statement: "若将集合 $A$ 改为 $A=\\{x\\mid -5<x^2<5\\}$，其余不变。",
      oralRequirement: "只需口述：此时 $A\\cap B$ 会多出哪一个元素？",
      referenceApproach:
        "$2^2=4<5$，所以 $2$ 会进入交集，$A\\cap B=\\{-1,0,2\\}$。",
    },
  },
  coachScript: {
    openingMessage:
      "开胃第一题！直接把 $B$ 中的数逐个立方，看看哪些落在 $(-5,5)$ 之间？",
    checkpoints: [
      {
        id: "q01-24a-cp-1",
        title: "筛选交集元素",
        prompt: "写出 $A\\cap B$ 的结果与选项。",
        expectedKeywords: ["-1,0", "A"],
        successFeedback: "秒对！仅 $(-1)^3=-1$、$0^3=0$ 在 $(-5,5)$ 内，选 A！",
        diagnostics: {
          missed_condition: "看清是 $x^3$ 不是 $x^2$，$2^3=8>5$ 不在 $A$ 内。",
          wrong_model: "有限集求交集直接把元素代入不等式最稳。",
          tool_conversion_stuck:
            "算一下 $1^3=1$ 和 $2^3=8$，就知道 $\\sqrt[3]{5}$ 在 $1$ 和 $2$ 之间。",
          calculation_slip: "$(-3)^3=-27<-5$，所以 $-3$ 也要舍掉。",
        },
      },
    ],
    closingSummary: [
      "有限集与不等式求交时，逆向代入比解无理不等式更快更稳。",
      "牢记 $1<\\sqrt[3]{5}<2$，避免将 $2^3=8$ 误当成 $2^2=4$。",
      "看清负数的奇次幂仍是负数。",
    ],
    variantQuestion:
      "若集合 $A$ 改为 $\\{x\\mid -5<x^2<5\\}$，交集 $A\\cap B$ 会多出哪个元素？",
  },
};
