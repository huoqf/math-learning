/**
 * @file src/data/gaokaoFinale/2024-xkb2-math-08.ts
 * @description 2024 年新课标 II 卷数学第 8 题（5 分，单选小压轴 · 同零点恒成立与二次最值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB2_MATH_08: FinaleProblem = {
  id: "2024-xkb2-math-08",
  subject: "math",
  year: 2024,
  paper: "新课标II卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "线性与对数乘积非负恒成立的同零点条件",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 同零点恒成立",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2024-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 3–4 页",
  stem: [
    "设函数 $f(x)=(x+a)\\ln(x+b)$，若 $f(x)\\ge 0$，则 $a^2+b^2$ 的最小值为（  ）",
    "A. $\\frac{1}{8}$    B. $\\frac{1}{4}$    C. $\\frac{1}{2}$    D. $1$",
  ].join("\n"),
  officialAnswer: "C（$\\frac{1}{2}$）。",
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：两因子均在定义域 $(-b,+\\infty)$ 上严格递增，非负恒成立等价于两零点重合 $-a=1-b$，即 $b-a=1$，故 $a^2+b^2=(b-1)^2+b^2=2\\left(b-\\frac{1}{2}\\right)^2+\\frac{1}{2}\\ge\\frac{1}{2}$。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "单调乘积函数的变号零点分析",
          textbookModule: "必修第一册 · 第四章 函数的零点与方程的解",
          coreIdea:
            "两个在 $(-b,+\\infty)$ 上均严格递增的连续函数相乘，若零点不同，则在两零点之间必出现“一正一负”使乘积严格为负。",
          relatedRoute: "/function-zero",
          relatedRouteLabel: "打开函数零点实验室",
        },
        {
          name: "消元配方法求二次最值",
          textbookModule: "必修第一册 · 第二章 一元二次函数、方程和不等式",
          coreIdea:
            "将直线约束 $b-a=1$ 代入目标式 $a^2+b^2$，化为单变量二次函数配平方求最小值。",
          relatedRoute: "/quadratic",
          relatedRouteLabel: "打开二次函数实验室",
        },
        {
          name: "对数函数的定义域与单调性",
          textbookModule: "必修第一册 · 第四章 对数函数",
          coreIdea:
            "$\\ln(x+b)$ 的定义域是 $(-b,+\\infty)$，且唯一零点 $x_2=1-b$ 严格落在该定义域内部。",
          relatedRoute: "/function-logarithmic",
          relatedRouteLabel: "打开对数函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（恒非负 $\\to$ 同零点）：把“$f(x)\\ge 0$ 对所有 $x>-b$ 恒成立”翻译为两个递增因子的零点必须重合，瞬间消掉不等号得到等式 $b-a=1$。",
        "接口 2（二元约束 $\\to$ 单变量配方）：把 $a=b-1$ 代入 $a^2+b^2$，二次函数开口向上直接读出最小值 $\\frac{1}{2}$。",
      ],
      disguises: [
        "看似导数题：题目给了乘积式 $f(x)=(x+a)\\ln(x+b)$，诱导考生去求导算极值点；实际上不用求导，靠零点穿根符号分析两行即可锁死参数关系。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=(x+a)\\ln(x+b)\\ge 0$ 在定义域上恒成立",
        triggeredModel: "双递增因子穿根变号分析（同零点原理）",
        hiddenTrap: "注意先核对定义域 $x>-b$，并确认对数零点 $1-b$ 严格在定义域内；若 $-a\\le -b$ 则定义域内 $x+a>0$ 而 $\\ln(x+b)$ 在 $(-b,1-b)$ 上为负，同样不满足。",
        firstAction: "写出两个因子的零点 $x_1=-a$ 与 $x_2=1-b$，分类讨论 $x_1<x_2$、$x_1>x_2$、$x_1=x_2$ 三种位置。",
      },
      {
        signal: "求 $a^2+b^2$ 的最小值",
        triggeredModel: "等式消元配方或点到直线距离",
        hiddenTrap: "不要盲目套用基本不等式把 $a,b$ 当正数；本题取等时 $a=-\\frac{1}{2}<0$、$b=\\frac{1}{2}>0$。",
        firstAction: "将 $a=b-1$ 代入 $a^2+b^2$，配方得 $2\\left(b-\\frac{1}{2}\\right)^2+\\frac{1}{2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由定义域与符号分析推出同零点条件 $b-a=1$",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "直接求导会出现含双参数的超越方程，根本解不出极值点。但把 $f(x)$ 看成两个严格递增因子的乘积后，只要两者的零点不重合，就一定能在两零点之间找到一个“一正一负”的 $x$ 让 $f(x)<0$。",
        derivation:
          "函数 $f(x)$ 的定义域为 $(-b,+\\infty)$。记 $g(x)=x+a$，$h(x)=\\ln(x+b)$，两者在 $(-b,+\\infty)$ 上均严格递增，零点分别为 $x_1=-a$ 与 $x_2=1-b$（且 $x_2=1-b>-b$ 恒在定义域内）。\n- 若 $x_1<x_2$：取 $x_0\\in(\\max\\{-b,x_1\\},x_2)$，则 $x_0>-b$，此时 $g(x_0)>0$ 而 $h(x_0)<0$，故 $f(x_0)<0$，矛盾；\n- 若 $x_1>x_2$：取 $x_0\\in(x_2,x_1)$，则 $x_0>x_2>-b$，此时 $g(x_0)<0$ 而 $h(x_0)>0$，故 $f(x_0)<0$，矛盾；\n- 若 $x_1=x_2$：则对 $x\\in(-b,x_2)$ 有 $g(x)<0,h(x)<0$，对 $x\\in(x_2,+\\infty)$ 有 $g(x)>0,h(x)>0$，故 $f(x)\\ge 0$ 恒成立。\n因此充要条件为 $-a=1-b$，即 $b-a=1$。",
      },
      {
        id: "step-2",
        title: "消元配方求 $a^2+b^2$ 的最小值",
        scorePoint: "收尾得解",
        derivation:
          "由 $b-a=1$ 得 $a=b-1$，代入目标式并配方：\n$a^2+b^2=(b-1)^2+b^2=2b^2-2b+1=2\\left(b-\\frac{1}{2}\\right)^2+\\frac{1}{2}.$\n当 $b=\\frac{1}{2}$，$a=-\\frac{1}{2}$ 时取到最小值 $\\frac{1}{2}$。故选 C。",
        extensionNote:
          "解析几何秒看：条件 $b-a=1$ 表示点 $(a,b)$ 在直线 $x-y+1=0$ 上，$a^2+b^2$ 即原点 $(0,0)$ 到该直线距离的平方 $d^2=\\left(\\frac{|1|}{\\sqrt{1^2+(-1)^2}}\\right)^2=\\frac{1}{2}$。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "克制求导",
        prompt:
          "先别急着对 $f(x)$ 求导！分别写出因子 $x+a$ 和 $\\ln(x+b)$ 的单调性与各自零点，看看它们的定义域左端点在哪里？",
      },
      {
        level: 2,
        stage: "同零点洞察",
        prompt:
          "如果 $-a$ 和 $1-b$ 不相等，在它们之间的区间里（且保证 $x>-b$），这两个因子的正负号会怎么样？由此推出什么等式？",
      },
      {
        level: 3,
        stage: "消元求最值",
        prompt:
          "得到 $b-a=1$ 后，把 $a=b-1$ 代入 $a^2+b^2$ 配平方（或算原点到直线 $a-b+1=0$ 的距离平方）。",
      },
    ],
    microVariant: {
      title: "将 $f(x)$ 改为 $(x+a)(e^{x+b}-1)\\ge 0$",
      statement:
        "若函数 $f(x)=(x+a)(e^{x+b}-1)\\ge 0$ 对所有 $x\\in\\mathbb{R}$ 恒成立，求 $a^2+b^2$ 的最小值。",
      oralRequirement:
        "只需口述：此时两个零点重合得到的等式是什么？$a^2+b^2$ 的最小值是多少？",
      referenceApproach:
        "两递增因子零点分别为 $-a$ 与 $-b$，重合得 $a=b$，故 $a^2+b^2\\ge 0$（当 $a=b=0$ 时取最小值 $0$）。",
    },
  },
  coachScript: {
    openingMessage:
      "这道单选小压轴千万别去硬求导！把 $f(x)=(x+a)\\ln(x+b)$ 看成两个严格递增因子的乘积，在定义域 $(-b,+\\infty)$ 上，两零点 $-a$ 与 $1-b$ 必须满足什么关系才能让 $f(x)\\ge 0$ 恒成立？",
    checkpoints: [
      {
        id: "q08-24b-cp-1",
        title: "推出同零点等式",
        prompt:
          "请写出使 $f(x)\\ge 0$ 在 $(-b,+\\infty)$ 恒成立的参数等式。",
        expectedKeywords: ["b-a=1", "a=b-1", "-a=1-b", "a+1=b", "重合"],
        successFeedback: "秒抓本质！只要两零点不重合，中间必有一正一负使 $f(x)<0$，故必有 $-a=1-b$（即 $b-a=1$）。",
        diagnostics: {
          missed_condition:
            "记住定义域是 $x>-b$，而 $\\ln(x+b)$ 的零点 $1-b$ 恒大于 $-b$，一定落在定义域内。",
          wrong_model:
            "不需要求导算驻点；画两条上升直线的草图，想想什么时候它们的乘积永不落到 $x$ 轴下方。",
          tool_conversion_stuck:
            "设 $x_1=-a$，$x_2=1-b$。若 $x_1<x_2$，在 $(\\max\\{-b,x_1\\},x_2)$ 上两个因子正负号是什么？",
          calculation_slip:
            "解 $\\ln(x+b)=0$ 得 $x+b=1$，即 $x_2=1-b$（不是 $-b$）。",
        },
      },
      {
        id: "q08-24b-cp-2",
        title: "求 $a^2+b^2$ 最小值",
        prompt:
          "在 $b-a=1$ 的条件下，$a^2+b^2$ 的最小值是多少？应选哪个选项？",
        expectedKeywords: ["1/2", "0.5", "C", "c"],
        successFeedback: "通关！配方得 $2(b-\\frac{1}{2})^2+\\frac{1}{2}\\ge\\frac{1}{2}$，选 C！",
        diagnostics: {
          missed_condition:
            "注意 $a$ 可以是负数（取等时 $a=-\\frac{1}{2}$），不要误套正数基本不等式。",
          wrong_model:
            "直接把 $a=b-1$ 代入 $a^2+b^2$ 变单变量二次函数，或者算原点到直线 $a-b+1=0$ 的距离平方。",
          tool_conversion_stuck:
            "展开 $(b-1)^2+b^2=2b^2-2b+1$，提取 $2$ 配方得到什么？",
          calculation_slip:
            "核对一下：顶点在 $b=\\frac{1}{2}$，代入得 $\\left(-\\frac{1}{2}\\right)^2+\\left(\\frac{1}{2}\\right)^2=\\frac{1}{2}$。",
        },
      },
    ],
    closingSummary: [
      "两个同增（或同减）连续函数的乘积恒非负，第一直觉是检验“两零点必须重合”。",
      "用定义域端点与零点位置排查反例区间，比盲目求导快十倍且零漏解。",
      "遇 $a^2+b^2$ 配线性约束，消元配方与“原点到直线距离平方”可互为双保险。",
    ],
    variantQuestion:
      "若把题目改为 $(x+a)(e^{x+b}-1)\\ge 0$ 恒成立，请口述 $a,b$ 满足什么等式？",
  },
};
