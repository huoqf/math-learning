/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-02.ts
 * @description 2024 年新课标 I 卷数学第 2 题（5 分，单选题 · 复数方程）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_02: FinaleProblem = {
  id: "2024-xkb1-math-02",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 2,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "分式复数方程分离常数法与去分母求解",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 复数运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "若 $\\frac{z}{z-1}=1+i$，则 $z=$（ ）",
    "A. $-1-i$　　B. $-1+i$　　C. $1-i$　　D. $1+i$",
  ].join("\n"),
  officialAnswer: "C. $1-i$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 2 页双源核对：分离常数得 $\\frac{1}{z-1}=i\\implies z=1-i$，选 C。",
  deconstruction: {
    primaryMethodLabel: "分子分离常数法",
    visualLinks: [
      {
        label: "复数几何意义实验室",
        route: "/complex-geometric",
        usageTip: "观察 $z=1-i$ 与 $z-1=-i$ 在复平面上的向量平移关系。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "复数分式变形与倒数公式",
          textbookModule: "必修第二册 · 第七章 复数",
          coreIdea:
            "把 $\\frac{z}{z-1}$ 拆成 $1+\\frac{1}{z-1}$，两边的 $1$ 瞬间抵消，直接用 $\\frac{1}{i}=-i$ 出解。",
          relatedRoute: "/complex-geometric",
          relatedRouteLabel: "打开复数几何意义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（分离常数 → 消去 $1$）：$\\frac{z-1+1}{z-1}=1+\\frac{1}{z-1}=1+i\\implies \\frac{1}{z-1}=i$。",
      ],
      disguises: ["直接去分母乘开也能做，但分离常数只需一行心算。"],
    },
    conditionTable: [
      {
        signal: "分式 $\\frac{z}{z-1}=1+i$",
        triggeredModel: "分离常数拆项",
        hiddenTrap: "注意拆完是 $+\\frac{1}{z-1}$ 不是 $-\\frac{1}{z-1}$。",
        firstAction: "改写为 $1+\\frac{1}{z-1}=1+i$ 并消去 $1$。",
      },
      {
        signal: "$z-1=\\frac{1}{i}$",
        triggeredModel: "纯虚数倒数公式 $\\frac{1}{i}=-i$",
        hiddenTrap: "回乘检验 $i(-i)=-i^2=1$。",
        firstAction: "得出 $z-1=-i\\implies z=1-i$，选 C。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "分子分离常数消去两侧的 $1$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "注意到右侧恰好有常数 $1$，分子凑 $z-1+1$ 立刻消去 $1$，把 $z$ 的出现次数降到一次。",
        derivation:
          "$\\frac{z}{z-1}=\\frac{(z-1)+1}{z-1}=1+\\frac{1}{z-1}=1+i\\implies \\frac{1}{z-1}=i.$",
      },
      {
        id: "step-2",
        title: "取倒数移项求 $z$",
        scorePoint: "收尾计算",
        derivation: "$z-1=\\frac{1}{i}=-i\\implies z=1-i$，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-cross-multiply",
        title: "去分母解一次复数方程通法",
        perspective: "方程通法 · 合并同类项",
        suitableFor: "all",
        keyIdea:
          "两边同乘 $z-1$ 展开，把含 $z$ 的项移到一边，系数化成 $i$ 后同乘 $-i$ 求解。",
        derivation:
          "由题意得 $z=(1+i)(z-1)=(1+i)z-1-i$。\n移项合并得 $iz=1+i$。\n两边同除以 $i$（即乘 $-i$）：\n$z=\\frac{1+i}{i}=\\frac{1}{i}+1=1-i,$ 选 C。",
        prosAndCons: "不需要灵机一动凑分子，适合一切分式复数方程。",
        visualLinks: [
          {
            label: "复数几何意义实验室",
            route: "/complex-geometric",
            usageTip:
              "验证 $\\frac{1+i}{i}=(1+i)(-i)=1-i$ 相当于顺时针旋转 $90^\\circ$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "复数线性方程求解",
              textbookModule: "必修第二册 · 第七章 复数",
              coreIdea: "去分母、移项、合并含 $z$ 项，最后除以复系数。",
              relatedRoute: "/complex-geometric",
              relatedRouteLabel: "打开复数几何意义实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（展开后 $z$ 项相消）：$(1+i)z-z=iz$，只剩下单项系数 $i$。",
          ],
          disguises: ["移项时注意符号：$1+i=(1+i)z-z=iz$。"],
        },
        conditionTable: [
          {
            signal: "分式复数等式 $\\frac{z}{z-1}=1+i$",
            triggeredModel: "交叉相乘去分母",
            hiddenTrap: "检查 $z\\neq 1$。",
            firstAction: "写 $z=(1+i)(z-1)$ 并展开。",
          },
          {
            signal: "整理得 $iz=1+i$",
            triggeredModel: "两边同乘 $-i$",
            hiddenTrap: "$i\\cdot(-i)=1$。",
            firstAction: "算出 $z=(1+i)(-i)=1-i$，选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "去分母移项得 $iz=1+i$",
            scorePoint: "通法展开",
            isDecisiveMove: true,
            motivation:
              "用常规去分母解方程避免技巧依赖，展开后两侧 $z$ 恰好抵消。",
            derivation: "$z=(1+i)z-(1+i)\\implies iz=1+i$。",
          },
          {
            id: "alt-step-2",
            title: "两边同除以 $i$ 得 $z$",
            scorePoint: "收尾求解",
            derivation: "$z=\\frac{1+i}{i}=\\frac{1}{i}+1=1-i$，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "分离常数",
        prompt: "把左边写成 $1+\\frac{1}{z-1}$，两边的 $1$ 抵消后剩下什么？",
      },
      {
        level: 2,
        stage: "倒数符号",
        prompt: "$\\frac{1}{i}$ 等于 $i$ 还是 $-i$？乘回去检验一下！",
      },
      {
        level: 3,
        stage: "移项回验",
        prompt:
          "把 $z=1-i$ 代回原式 $\\frac{z}{z-1}$，看是不是正好等于 $1+i$？",
      },
    ],
    microVariant: {
      title: "将右侧改为 $1-i$",
      statement: "若方程改为 $\\frac{z}{z-1}=1-i$。",
      oralRequirement: "只需口述：此时 $z$ 等于多少？",
      referenceApproach:
        "$\\frac{1}{z-1}=-i\\implies z-1=\\frac{1}{-i}=i\\implies z=1+i$。",
    },
  },
  coachScript: {
    openingMessage:
      "看到左侧 $\\frac{z}{z-1}$ 和右侧 $1+i$ 了吗？分离常数消掉 $1$，秒出 $z$！",
    checkpoints: [
      {
        id: "q02-24a-cp-1",
        title: "求解复数 $z$",
        prompt: "写出 $\\frac{1}{z-1}$ 的值以及最终 $z$ 与选项。",
        expectedKeywords: ["1-i", "C"],
        successFeedback:
          "秒杀！$\\frac{1}{z-1}=i\\implies z-1=-i\\implies z=1-i$，选 C！",
        diagnostics: {
          missed_condition: "别停在 $z-1=-i$，记得把 $-1$ 移到右边加 $1$。",
          wrong_model:
            "既可分离常数 $1+\\frac{1}{z-1}=1+i$，也可去分母得 $iz=1+i$。",
          tool_conversion_stuck: "$z-1=\\frac{1}{i}=\\frac{i}{i^2}=-i$。",
          calculation_slip:
            "回验：$\\frac{1-i}{-i}=1+\\frac{1}{-i}=1+i$，符号完全正确。",
        },
      },
    ],
    closingSummary: [
      "分式复数方程优先试分离常数，往往一步消元。",
      "牢记 $\\frac{1}{i}=-i$ 与 $\\frac{1}{-i}=i$，每次用回代校验最稳。",
      "去分母解一次方程是任何时候都能兜底的通法。",
    ],
    variantQuestion: "若右侧改为 $1-i$，请口述 $z$ 等于多少？",
  },
};
