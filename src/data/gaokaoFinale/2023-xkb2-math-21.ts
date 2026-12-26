/**
 * @file src/data/gaokaoFinale/2023-xkb2-math-21.ts
 * @description 2023 年新课标 II 卷数学第 21 题（12 分，解析几何 · 双曲线非对称韦达定直线）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB2_MATH_21: FinaleProblem = {
  id: "2023-xkb2-math-21",
  subject: "math",
  year: 2023,
  paper: "新课标II卷",
  questionNumber: 21,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "双曲线过定点割线交点恒在定直线的非对称韦达消元",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线非对称韦达定直线",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2023-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 6–7 页",
  stem: [
    "已知双曲线 $C$ 的中心为坐标原点，左焦点为 $(-2\\sqrt{5},0)$，离心率为 $\\sqrt{5}$。",
    "(1) 求 $C$ 的方程；",
    "(2) 记 $C$ 的左、右顶点分别为 $A_1,A_2$，过点 $(-4,0)$ 的直线与 $C$ 的左支交于 $M,N$ 两点，$M$ 在第二象限，直线 $MA_1$ 与 $NA_2$ 交于点 $P$。证明：点 $P$ 在定直线上。",
  ].join("\n"),
  officialAnswer: [
    "(1) $\\frac{x^2}{4}-\\frac{y^2}{16}=1$；",
    "(2) 见解析（点 $P$ 恒在定直线 $x=-1$ 上）。",
  ].join("\n"),
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 6–7 页核对并独立验算：设直线 $x=ty-4$，由韦达得 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$，代入 $\\frac{x+2}{x-2}=\\frac{y_2(ty_1-2)}{y_1(ty_2-6)}$ 恰好约去 $(3y_1-y_2)$ 得 $-\\frac{1}{3}$，解得定直线 $x=-1$。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "双曲线标准方程与基本量关系",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "由 $c=2\\sqrt{5}$ 与 $e=\\frac{c}{a}=\\sqrt{5}$ 秒得 $a=2$，$b^2=c^2-a^2=16$，写出方程 $\\frac{x^2}{4}-\\frac{y^2}{16}=1$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开圆锥曲线几何性质实验室",
        },
        {
          name: "直线与双曲线联立（反设法 $x=ty-4$）",
          textbookModule: "选择性必修第一册 · 第三章 直线与圆锥曲线",
          coreIdea:
            "定点 $(-4,0)$ 在 $x$ 轴上，反设 $x=ty-4$ 天然兼容斜率不存在（$t=0$）情形，避免分类讨论。",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
        {
          name: "非对称韦达（和积比例代换法）",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线定值定点专题",
          coreIdea:
            "遇到不对称比值 $\\frac{ty_1y_2-2y_2}{ty_1y_2-6y_1}$，利用韦达定理自身的比例关系 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$ 直接整体替掉 $ty_1y_2$！",
          relatedRoute: "/conic-locus-invariants",
          relatedRouteLabel: "打开圆锥曲线轨迹与不变量实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（联立韦达 $\\to$ 积和转化）：$y_1+y_2=\\frac{32t}{4t^2-1}$ 与 $y_1y_2=\\frac{48}{4t^2-1}$ 恰好满足 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$，成为化简不对称分式的金钥匙！",
        "接口 2（消去 $y$ $\\to$ 约掉 $(3y_1-y_2)$）：把 $ty_1y_2$ 换成 $\\frac{3}{2}(y_1+y_2)$ 后，分子分母瞬间齐次成 $\\frac{1}{2}(3y_1-y_2)$ 与 $-\\frac{3}{2}(3y_1-y_2)$，比值恒为 $-\\frac{1}{3}$！",
      ],
      disguises: [
        "非对称卡点：常规对称韦达拼凑 $y_1+y_2$ 与 $y_1y_2$ 会彻底卡在 $-2y_2$ 与 $-6y_1$ 不对称上；必须反向思考“把 $ty_1y_2$ 换回 $y_1+y_2$”，让分子分母同时变成 $y_1,y_2$ 的一次齐次式！",
      ],
    },
    conditionTable: [
      {
        signal: "左焦点 $(-2\\sqrt{5},0)$，离心率 $\\sqrt{5}$",
        triggeredModel: "双曲线标准方程基本量",
        hiddenTrap: "双曲线焦点在 $x$ 轴上且 $c^2=a^2+b^2$，别误写成椭圆的 $a^2-b^2$。",
        firstAction: "算出 $a=2$、$b^2=16$，写出 $A_1(-2,0),A_2(2,0)$。",
      },
      {
        signal: "过 $(-4,0)$ 的直线交左支于 $M,N$（$M$ 在第二象限），证明 $MA_1\\cap NA_2$ 在定直线上",
        triggeredModel: "反设 $x=ty-4$ + 和积比例替换 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$",
        hiddenTrap: "必须检验 $M,N$ 都在左支的条件（$4t^2-1<0$ 且 $y_1>0>y_2$），并说明约分的因子 $3y_1-y_2>0\\neq 0$；同时验证 $MA_1$ 与 $NA_2$ 的交点横坐标 $x=-1$。",
        firstAction: "联立 $x=ty-4$ 与 $4x^2-y^2=16$，写出 $y_1+y_2$、$y_1y_2$ 及关系式 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由焦点与离心率求双曲线方程",
        scorePoint: "约 3 分",
        derivation:
          "由题意知双曲线焦点在 $x$ 轴上，设其方程为 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\,(a>0,b>0)$。\n已知 $c=2\\sqrt{5}$，$e=\\frac{c}{a}=\\sqrt{5}$，故 $a=2$，$b^2=c^2-a^2=20-4=16$。\n因此双曲线 $C$ 的方程为 $\\frac{x^2}{4}-\\frac{y^2}{16}=1$，左、右顶点分别为 $A_1(-2,0)$，$A_2(2,0)$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：反设联立并巧用积和代换证明 $x_P=-1$",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "两直线 $MA_1$ 与 $NA_2$ 消去 $y$ 后会出现不对称的 $ty_1y_2-2y_2$ 与 $ty_1y_2-6y_1$。与其强行凑对称式，不如反其道而行——利用韦达定理的 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$ 把二次项降成一次式，分子分母同约 $(3y_1-y_2)$！",
        derivation:
          "过点 $(-4,0)$ 的直线若与 $x$ 轴重合，则只与左右顶点相交，不合题意；故可设直线 $MN$ 的方程为 $x=ty-4$，设 $M(x_1,y_1),N(x_2,y_2)$。因 $M,N$ 都在左支且 $M$ 在第二象限，必有 $y_1>0>y_2$。\n将 $x=ty-4$ 代入 $4x^2-y^2=16$ 并整理得：\n$(4t^2-1)y^2-32ty+48=0.$\n判别式 $\\Delta=(-32t)^2-4(4t^2-1)\\cdot 48=256t^2+192>0$ 恒成立。因 $y_1y_2=\\frac{48}{4t^2-1}<0$，故 $4t^2-1<0$，且韦达定理给出\n$y_1+y_2=\\frac{32t}{4t^2-1},\\qquad y_1y_2=\\frac{48}{4t^2-1}.$\n观察两式系数立即发现关键比例关系：\n$ty_1y_2=\\frac{48t}{4t^2-1}=\\frac{3}{2}\\cdot\\frac{32t}{4t^2-1}=\\frac{3}{2}(y_1+y_2).$\n又直线 $MA_1:y=\\frac{y_1}{x_1+2}(x+2)$ 与 $NA_2:y=\\frac{y_2}{x_2-2}(x-2)$ 联立，设交点为 $P(x,y)$（注意到 $x_1+2=ty_1-2$，$x_2-2=ty_2-6$）：\n$\\frac{x+2}{x-2}=\\frac{y_2(x_1+2)}{y_1(x_2-2)}=\\frac{ty_1y_2-2y_2}{ty_1y_2-6y_1}=\\frac{\\frac{3}{2}(y_1+y_2)-2y_2}{\\frac{3}{2}(y_1+y_2)-6y_1}=\\frac{\\frac{3}{2}y_1-\\frac{1}{2}y_2}{-\\frac{9}{2}y_1+\\frac{3}{2}y_2}=\\frac{\\frac{1}{2}(3y_1-y_2)}{-\\frac{3}{2}(3y_1-y_2)}.$\n因为 $y_1>0>y_2$，有 $3y_1-y_2>0$（不为 $0$），约分得\n$\\frac{x+2}{x-2}=-\\frac{1}{3}\\implies 3(x+2)=-(x-2)\\implies 4x=-4\\implies x=-1.$\n故点 $P$ 恒在定直线 $x=-1$ 上。",
        extensionNote:
          "射影几何秒预判（仅用于考场验证定直线位置，不可写入大题解答步骤）：过定点 $B(-4,0)$ 的弦 $MN$ 与两顶点连线交点所在定直线即为点 $B$ 关于双曲线的极线 $\\frac{(-4)x}{4}-\\frac{0\\cdot y}{16}=1$，即 $x=-1$！考场先心算锁死答案 $x=-1$，再用上面的和积代换稳拿满分。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "反设直线方程",
        prompt:
          "定点 $(-4,0)$ 在 $x$ 轴上，设直线为 $x=ty-4$（兼容垂直 $x$ 轴情况）。联立 $4x^2-y^2=16$ 写出 $y_1+y_2$ 与 $y_1y_2$！",
      },
      {
        level: 2,
        stage: "发现积和比例",
        prompt:
          "盯住 $y_1+y_2=\\frac{32t}{4t^2-1}$ 和 $y_1y_2=\\frac{48}{4t^2-1}$，用哪个常数乘以 $(y_1+y_2)$ 正好等于 $ty_1y_2$？",
      },
      {
        level: 3,
        stage: "非对称降次约分",
        prompt:
          "联立 $MA_1$ 与 $NA_2$ 消去 $y$ 得 $\\frac{x+2}{x-2}=\\frac{ty_1y_2-2y_2}{ty_1y_2-6y_1}$，把 $ty_1y_2$ 替成 $\\frac{3}{2}(y_1+y_2)$，分子分母能同时约掉哪个公因式？",
      },
    ],
    microVariant: {
      title: "验证特例 $t=0$（垂直 $x$ 轴直线 $x=-4$）的交点",
      statement:
        "取 $t=0$，即直线 $MN$ 为 $x=-4$，求出 $M,N$ 坐标及直线 $MA_1,NA_2$ 的交点 $P$。",
      oralRequirement:
        "只需口述：此时点 $M$ 坐标是多少？两直线交点 $P$ 的横坐标是不是 $-1$？",
      referenceApproach:
        "代入 $x=-4$ 得 $y^2=48\\implies M(-4,4\\sqrt{3}),N(-4,-4\\sqrt{3})$；联立 $MA_1:y=-2\\sqrt{3}(x+2)$ 与 $NA_2:y=\\frac{2\\sqrt{3}}{3}(x-2)$ 得 $x=-1$，完美印证！",
    },
  },
  coachScript: {
    openingMessage:
      "这道双曲线定直线大题是“非对称韦达”的教科书范本！假定你已由第 (1) 问求出了双曲线方程。反设直线 $x=ty-4$ 联立 $4x^2-y^2=16$ 后，写出 $ty_1y_2$ 与 $y_1+y_2$ 的比例关系？",
    checkpoints: [
      {
        id: "q21-23b-cp-1",
        title: "联立韦达求积和关系",
        prompt:
          "整理得 $(4t^2-1)y^2-32ty+48=0$，写出 $y_1+y_2$、$y_1y_2$ 以及 $ty_1y_2$ 等于几倍 $(y_1+y_2)$？",
        expectedKeywords: ["3/2", "1.5", "32t", "48"],
        successFeedback: "眼神太毒！$y_1+y_2=\\frac{32t}{4t^2-1}$、$y_1y_2=\\frac{48}{4t^2-1}$，恰好有 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$！",
        diagnostics: {
          missed_condition:
            "记住题干限定 $M,N$ 在左支且 $M$ 在第二象限，所以 $y_1>0>y_2$，即 $4t^2-1<0$。",
          wrong_model:
            "这是非对称韦达的标准信号：把 $ty_1y_2$ 与 $y_1+y_2$ 的比值直接算出来！",
          tool_conversion_stuck:
            "算一下 $\\frac{ty_1y_2}{y_1+y_2}=\\frac{48t}{32t}$ 约分后等于多少？",
          calculation_slip:
            "$\\frac{48}{32}=\\frac{3}{2}$，所以 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$。",
        },
      },
      {
        id: "q21-23b-cp-2",
        title: "替换约分锁死定直线",
        prompt:
          "联立 $MA_1,NA_2$ 消去 $y$ 得 $\\frac{x+2}{x-2}=\\frac{ty_1y_2-2y_2}{ty_1y_2-6y_1}$。代入 $ty_1y_2=\\frac{3}{2}(y_1+y_2)$ 化简后，定直线方程是什么？",
        expectedKeywords: ["x=-1", "-1", "-1/3", "3y_1-y_2"],
        successFeedback: "通关！约去正因子 $(3y_1-y_2)$ 得 $\\frac{x+2}{x-2}=-\\frac{1}{3}$，解得 $x=-1$！",
        diagnostics: {
          missed_condition:
            "约分前别忘说明：因为 $y_1>0>y_2$，所以 $3y_1-y_2>0$，绝不为 $0$。",
          wrong_model:
            "把 $ty_1y_2$ 统一换成 $\\frac{3}{2}(y_1+y_2)$，分子分母就会同时出现 $(3y_1-y_2)$！",
          tool_conversion_stuck:
            "分子化简为 $\\frac{3}{2}y_1-\\frac{1}{2}y_2$，分母化简为 $-\\frac{9}{2}y_1+\\frac{3}{2}y_2$，比值是多少？",
          calculation_slip:
            "解 $\\frac{x+2}{x-2}=-\\frac{1}{3}$ 得 $3x+6=-x+2\\implies 4x=-4\\implies x=-1$。",
        },
      },
    ],
    closingSummary: [
      "过 $x$ 轴定点的弦与圆锥曲线联立，优先反设 $x=ty+m$ 以天然兼容垂直 $x$ 轴情况。",
      "遇到不对称分式 $\\frac{ty_1y_2+py_2}{ty_1y_2+qy_1}$，第一时间用韦达定理的比例关系把 $ty_1y_2$ 整体换回 $y_1+y_2$。",
      "定直线大题可先代最简特例（如 $t=0$）预判结果 $x=-1$，再完成一般性严密证明。",
    ],
    variantQuestion:
      "若取特例 $t=0$（即直线 $x=-4$），请口述 $M$ 的坐标与交点 $P$ 的横坐标？",
  },
};
