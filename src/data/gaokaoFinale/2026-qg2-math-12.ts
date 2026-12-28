/**
 * @file src/data/gaokaoFinale/2026-qg2-math-12.ts
 * @description 2026 年全国二卷数学第 12 题（5 分，填空题 · 等差数列前 6 项和）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_12: FinaleProblem = {
  id: "2026-qg2-math-12",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "等差数列前六项和的公式法与对称配对法",
  topic: "sequence",
  topicLabel: "数列 · 等差数列",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 5 页",
  stem:
    "$S_n$ 为等差数列 $\\{a_n\\}$ 的前 $n$ 项和，若 $a_1=-1$，$a_4=5$，则 $S_6=\\underline{\\qquad}$。",
  officialAnswer: "$24$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 5 页交叉核对：$d=\\frac{5-(-1)}{3}=2$，$a_6=9$，$S_6=\\frac{6(-1+9)}{2}=24$。",
  deconstruction: {
    primaryMethodLabel: "基本量法（求公差 d 套前 n 项和公式）",
    visualLinks: [
      {
        label: "等差数列实验室",
        route: "/sequence-arithmetic",
        usageTip: "观察等差数列离散点列与梯形面积求和几何意义。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等差数列通项与前 n 项和公式",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "$a_n=a_1+(n-1)d$，$S_n=na_1+\\frac{n(n-1)}{2}d=\\frac{n(a_1+a_n)}{2}$。",
          relatedRoute: "/sequence-arithmetic",
          relatedRouteLabel: "打开等差数列实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（两点定公差）：由 $a_4-a_1=3d=6$ 秒出 $d=2$。",
      ],
      disguises: [
        "细心检查：下标差 $4-1=3$ 而不是 $4$，别把 $d$ 算成 $\\frac{3}{2}$。",
      ],
    },
    conditionTable: [
      {
        signal: "等差数列中 $a_1=-1,\\,a_4=5$",
        triggeredModel: "斜率公式求公差 $d=\\frac{a_4-a_1}{4-1}$",
        hiddenTrap: "分母是 $3$ 不是 $4$，分子是 $5-(-1)=6$。",
        firstAction: "算出 $d=2$。",
      },
      {
        signal: "求 $S_6$",
        triggeredModel: "等差数列求和公式",
        hiddenTrap: "注意负首项 $a_1=-1$ 的符号。",
        firstAction: "代 $S_6=6a_1+15d=-6+30=24$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由 $a_1,a_4$ 确定公差 $d$",
        scorePoint: "第一步",
        derivation:
          "设公差为 $d$，则 $a_4=a_1+3d$，即 $5=-1+3d$，解得 $d=2$。",
      },
      {
        id: "step-2",
        title: "代入前 $n$ 项和公式求 $S_6$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "已知首项 $a_1$ 与公差 $d$，直接套公式 $S_n=na_1+\\frac{n(n-1)}{2}d$ 一步得结果。",
        derivation:
          "$S_6=6\\times(-1)+\\frac{6\\times 5}{2}\\times 2=-6+30=24.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-symmetry-pair",
        title: "下标等和对称配对法 $S_6=3(a_3+a_4)$",
        perspective: "对称性质 · 免求公差",
        suitableFor: "objective-fast",
        keyIdea:
          "利用 $a_1+a_6=a_2+a_5=a_3+a_4$，算出 $a_3=3$ 后一行口算 $3\\times(3+5)=24$！",
        derivation:
          "由 $a_1=-1,a_4=5$ 得 $d=2$，故 $a_3=a_4-d=3$。利用等差数列下标等和性质：\n$S_6=(a_1+a_6)+(a_2+a_5)+(a_3+a_4)=3(a_3+a_4)=3\\times(3+5)=24.$",
        prosAndCons: "比套 $\\frac{n(n-1)}{2}$ 更不容易算错系数，且直观对称。",
        visualLinks: [
          {
            label: "等差数列实验室",
            route: "/sequence-arithmetic",
            usageTip: "直观演示倒序相加与对称配对相等性质。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "等差数列下标等和性质",
              textbookModule: "选择性必修第二册 · 第四章 数列",
              coreIdea: "若 $p+q=r+s$，则 $a_p+a_q=a_r+a_s$。",
              relatedRoute: "/sequence-arithmetic",
              relatedRouteLabel: "打开等差数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（偶数项和 → 中间两项）：$S_{2k}=k(a_k+a_{k+1})$。",
          ],
          disguises: [
            "别把 $S_6$ 误写成 $6a_3$（偶数项没有唯一正中项）。",
          ],
        },
        conditionTable: [
          {
            signal: "求偶数项和 $S_6$",
            triggeredModel: "中间两项配对 $S_6=3(a_3+a_4)$",
            hiddenTrap: "系数是 $\\frac{6}{2}=3$，括号里是 $a_3+a_4$。",
            firstAction: "算出 $a_3=3$，直接算 $3\\times(3+5)$。",
          },
          {
            signal: "校验 $a_1+a_6=a_3+a_4$",
            triggeredModel: "首尾和验证",
            hiddenTrap: "$a_6=9$，$-1+9=8=3+5$ 吻合。",
            firstAction: "确认答案为 $24$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "写出相邻中间项 $a_3$",
            scorePoint: "快捷定位",
            derivation: "由 $d=2$ 得 $a_3=a_4-2=3$。",
          },
          {
            id: "alt-step-2",
            title: "对称配对秒得 $S_6$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用偶数项前 $2k$ 项和等于 $k$ 倍中间两项之和，免去繁琐乘除。",
            derivation: "$S_6=3(a_3+a_4)=3\\times(3+5)=24$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "求公差",
        prompt: "由 $a_4-a_1=3d$ 先算出公差 $d$ 是多少？",
      },
      {
        level: 2,
        stage: "对称配对",
        prompt: "$S_6=3(a_3+a_4)$，算一下 $a_3$ 就能口算得出答案！",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "改为求 $S_7$",
      statement: "沿用本题 $a_1=-1,\\,a_4=5$。",
      oralRequirement: "只需口述：为什么 $S_7=7a_4$？结果是多少？",
      referenceApproach: "奇数项和等于项数乘中间项，$S_7=7a_4=7\\times 5=35$。",
    },
  },
  coachScript: {
    openingMessage: "等差数列送分题！已知 $a_1=-1$，$a_4=5$，先算出公差 $d$，再求出 $S_6$。",
    checkpoints: [
      {
        id: "q12-26b-cp-1",
        title: "求公差 d 与 S6",
        prompt: "写出公差 $d$ 和 $S_6$ 的值。",
        expectedKeywords: ["24", "d=2", "2"],
        successFeedback: "完全正确！$d=2$，$a_6=9$，$S_6=\\frac{6(-1+9)}{2}=24$！",
        diagnostics: {
          missed_condition: "下标差为 $4-1=3$，所以 $3d=5-(-1)=6$。",
          wrong_model: "套用 $S_6=6a_1+15d$ 或对称配对 $S_6=3(a_3+a_4)$。",
          tool_conversion_stuck: "先得 $d=2$，再算 $a_3=3$，代入 $3\\times(3+5)$。",
          calculation_slip: "注意 $a_1=-1$ 是负数，$6\\times(-1)+30=24$。",
        },
      },
    ],
    closingSummary: [
      "等差数列求前 $n$ 项和可灵活选择基本量法或对称配对法。",
      "偶数项和 $S_{2k}=k(a_k+a_{k+1})$，奇数项和 $S_{2k-1}=(2k-1)a_k$。",
      "留意负首项符号与下标差 $4-1=3$。",
    ],
    variantQuestion: "沿用本题条件，请口述 $S_7$ 等于多少？",
  },
};
