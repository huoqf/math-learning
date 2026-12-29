/**
 * @file src/data/gaokaoFinale/2025-qg2-math-13.ts
 * @description 2025 年全国二卷数学第 13 题（5 分，填空题 · 三次函数极值点反求参数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_13: FinaleProblem = {
  id: "2025-qg2-math-13",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 13,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "三次函数零点与极值点重合反求参数及函数值",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 极值点反求参数",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages:
    "第 14 页（网传 PDF 误顺排为第 18 题，已按解析卷纠偏为第 13 题）",
  stem: "若 $x=2$ 是函数 $f(x)=(x-1)(x-2)(x-a)$ 的极值点，则 $f(0)=\\underline{\\qquad}$。",
  officialAnswer: "$-4$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 10–11 页双源核对：由 $f'(2)=0$ 得 $a=2$，验号确认 $x=2$ 为极小值点，故 $f(0)=(-1)(-2)(-2)=-4$；修正网传 PDF 第 14 页顺排误标为第 18 题的题号笔误。",
  deconstruction: {
    primaryMethodLabel: "三项乘积求导 + 极值点变号验算通法",
    visualLinks: [
      {
        label: "导数单调性与极值实验室",
        route: "/derivative-monotonicity",
        usageTip: "切换至三次函数模式，观察重根处图像与 $x$ 轴相切形成极值点。",
        isDedicatedAnimation: false,
      },
      {
        label: "导数四则运算实验室",
        route: "/derivative-operations",
        usageTip: "练习多项式乘积求导法，体会不展开括号直接代值的清爽。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "可导函数极值点的必要与充分条件",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "若 $x_0$ 为可导函数的极值点，必有 $f'(x_0)=0$；反过来必须检验 $f'(x)$ 在 $x_0$ 两侧是否异号！",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（不展开直接求导代 $x=2$）：含 $(x-2)$ 因子的两项在 $x=2$ 处全归零，只剩 $(2-1)(2-a)=0$！",
      ],
      disguises: [
        "计算陷阱：千万别把 $(x-1)(x-2)(x-a)$ 硬展开成三次多项式再求导，既慢又容易算错系数。",
      ],
    },
    conditionTable: [
      {
        signal: "$x=2$ 是 $f(x)=(x-1)(x-2)(x-a)$ 的极值点",
        triggeredModel: "乘积求导 + $f'(2)=0$ + 两侧验号",
        hiddenTrap: "求得 $a=2$ 后必须检验 $f'(x)$ 在 $x=2$ 两侧确实变号。",
        firstAction: "对三项乘积求导并代入 $x=2$ 得 $(2-1)(2-a)=0$。",
      },
      {
        signal: "求 $f(0)$",
        triggeredModel: "直接代入 $x=0$ 计算",
        hiddenTrap: "三个负因子相乘结果是**负数**：$(-1)(-2)(-2)=-4$。",
        firstAction: "计算 $f(0)=(0-1)(0-2)(0-2)=-4$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "乘积求导代 $x=2$ 解出 $a=2$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "保留因式分解结构直接求导，代入 $x=2$ 时所有保留 $(x-2)$ 的项瞬间归零。",
        derivation:
          "$f'(x)=(x-2)(x-a)+(x-1)(x-a)+(x-1)(x-2).$\n由 $f'(2)=0$ 得 $0+0+(2-1)(2-a)=0$，解得 $a=2$。",
      },
      {
        id: "step-2",
        title: "验证变号并求 $f(0)$",
        scorePoint: "检验与收尾",
        derivation:
          "当 $a=2$ 时，$f(x)=(x-1)(x-2)^2$，$f'(x)=(x-2)(3x-4)$。\n当 $x\\in\\left(\\frac{4}{3},2\\right)$ 时 $f'(x)<0$，当 $x\\in(2,+\\infty)$ 时 $f'(x)>0$，故 $x=2$ 确为极小值点。\n代入 $x=0$ 得 $f(0)=(-1)(-2)^2=-4$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-tangent-double-root",
        title: "零点与极值点重合即重根相切几何法",
        perspective: "数形结合 · 三次曲线形态",
        suitableFor: "objective-fast",
        timeSavingNote: "零求导，2 秒瞪眼出 $a=2$。",
        keyIdea:
          "发现 $f(2)=0$ 且 $x=2$ 是极值点，说明曲线在点 $(2,0)$ 处与 $x$ 轴相切（穿过即变号，不穿才是极值），故必有二重因式 $(x-2)^2$！",
        derivation:
          "直接代入知 $f(2)=0$。又 $x=2$ 为极值点，说明 $f(x)$ 在 $x=2$ 附近不改变符号（图像与 $x$ 轴在 $(2,0)$ 处相切而不穿过）。\n因此三次多项式 $f(x)=(x-1)(x-2)(x-a)$ 中 $(x-2)$ 至少是二重因式，只能有 $a=2$。\n故 $f(x)=(x-1)(x-2)^2$，$f(0)=(-1)(-2)^2=-4$。",
        prosAndCons:
          "零求导秒杀一切“既是零点又是极值点”的多项式压轴小题，图像直觉极为强大。",
        visualLinks: [
          {
            label: "导数单调性与极值实验室",
            route: "/derivative-monotonicity",
            usageTip: "感受三次曲线在重根处“碰一下 $x$ 轴再弹回”的几何特征。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "多项式零点重数与图像穿轴规律",
              textbookModule: "选择性必修第二册 · 导数与函数图像",
              coreIdea:
                "若多项式函数同时满足 $f(x_0)=0$ 与 $f'(x_0)=0$，则必含因式 $(x-x_0)^2$。",
              relatedRoute: "/derivative-monotonicity",
              relatedRouteLabel: "打开导数单调性实验室",
            },
          ],
          stitchingPoints: ["接口 1（$f(2)=0$ 且为极值点）→ $a=2$ 唯一确定。"],
          disguises: [
            "注意题目刻意问 $f(0)$ 而不是 $a$，算出 $a=2$ 别直接停笔。",
          ],
        },
        conditionTable: [
          {
            signal: "$f(x)$ 含因子 $(x-2)$ 且 $x=2$ 为极值点",
            triggeredModel: "零点 + 极值点 = 至少二重根",
            hiddenTrap: "三个一次因式里只有 $x-a$ 能变成 $x-2$。",
            firstAction: "锁定 $a=2$，写出 $f(x)=(x-1)(x-2)^2$。",
          },
          {
            signal: "求 $f(0)$",
            triggeredModel: "代入求值",
            hiddenTrap: "三个负数相乘为负。",
            firstAction: "算出 $(-1)\\times 4=-4$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "由 $f(2)=0$ 且 $x=2$ 为极值点判定重根",
            scorePoint: "几何秒杀",
            isDecisiveMove: true,
            motivation:
              "曲线在 $x=2$ 处触及 $x$ 轴并拐回，说明 $(x-2)$ 必为偶次重因式。",
            derivation:
              "因 $f(2)=0$ 且 $x=2$ 为极值点，故 $(x-2)^2$ 整除 $f(x)$，立得 $a=2$。",
          },
          {
            id: "alt-step-2",
            title: "直接计算 $f(0)$",
            scorePoint: "收尾计算",
            derivation: "$f(x)=(x-1)(x-2)^2\\implies f(0)=(-1)(-2)^2=-4$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "不展开求导",
        prompt:
          "不用把括号全展开！用乘积求导法则对三项求导后代入 $x=2$，还剩哪一项？",
      },
      {
        level: 2,
        stage: "几何直觉",
        prompt:
          "$f(2)$ 本身就等于 $0$，又要在 $x=2$ 处取极值，图像与 $x$ 轴在 $(2,0)$ 是穿过还是相切？",
      },
      {
        level: 3,
        stage: "核查符号",
        prompt:
          "算出 $a=2$ 后，把 $x=0$ 代入 $(x-1)(x-2)^2$，结果是正 $4$ 还是负 $4$？",
      },
    ],
    microVariant: {
      title: "继续求另一个极值点",
      statement: "沿用本题确定的 $f(x)=(x-1)(x-2)^2$。",
      oralRequirement: "只需口述：另一个极值点在哪里？是极大值点还是极小值点？",
      referenceApproach:
        "由 $f'(x)=(x-2)(3x-4)$ 得另一极值点为 $x=\\frac{4}{3}$，左侧递增右侧递减，是极大值点。",
    },
  },
  coachScript: {
    openingMessage:
      "发现小彩蛋没？$f(2)$ 本身就是 $0$！试试不展开求导或用重根相切秒求 $a$ 和 $f(0)$！",
    checkpoints: [
      {
        id: "q13-25b-cp-1",
        title: "确定参数 $a$ 与 $f(0)$",
        prompt: "写出参数 $a$ 的值以及 $f(0)$ 的结果。",
        expectedKeywords: ["2", "-4"],
        successFeedback:
          "满分！$a=2$（$(x-2)^2$ 重根相切），$f(0)=(-1)\\times 4=-4$！",
        diagnostics: {
          missed_condition: "题目要求填的是 $f(0)$，不是参数 $a=2$。",
          wrong_model:
            "既可用 $f'(2)=0$（保留因式不展开），也可用“零点+极值点=重根”。",
          tool_conversion_stuck:
            "求导后代 $x=2$，含 $(x-2)$ 的项全是 $0$，只剩 $(2-1)(2-a)=0$。",
          calculation_slip: "三个因子分别是 $-1,-2,-2$，乘积为 $-4$。",
        },
      },
    ],
    closingSummary: [
      "因式分解型多项式求导时千万别硬展开，留着括号代根最清爽。",
      "若 $f(x_0)=0$ 且 $x_0$ 为极值点，图像必在此处与 $x$ 轴相切（重根）。",
      "求 $f(0)$ 时数清负号个数，防止把 $-4$ 写成 $4$。",
    ],
    variantQuestion:
      "沿用 $f(x)=(x-1)(x-2)^2$，它的另一个极值点是多少？是极大还是极小？",
  },
};
