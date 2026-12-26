/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-22.ts
 * @description 2023 年新课标 I 卷数学第 22 题（12 分，解析几何 · 抛物线内接矩形周长压轴）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_22: FinaleProblem = {
  id: "2023-xkb1-math-22",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 22,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "抛物线内接三顶点矩形的斜率设元与周长严格下界证明",
  topic: "conic-section",
  topicLabel: "解析几何 · 抛物线内接矩形周长压轴",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册 & 第二册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 6–7 页",
  stem: [
    "在直角坐标系 $xOy$ 中，点 $P$ 到 $x$ 轴的距离等于点 $P$ 到点 $\\left(0,\\frac{1}{2}\\right)$ 的距离，记动点 $P$ 的轨迹为 $W$。",
    "(1) 求 $W$ 的方程；",
    "(2) 已知矩形 $ABCD$ 有三个顶点在 $W$ 上，证明：矩形 $ABCD$ 的周长大于 $3\\sqrt{3}$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $y=x^2+\\frac{1}{4}$（或 $x^2=y-\\frac{1}{4}$）；",
    "(2) 见解析（利用垂直斜率乘积为 $-1$、三角不等式放缩与导数最小值，并由取等条件 $k=1$ 与 $k=\\frac{\\sqrt{2}}{2}$ 互斥证得严格大于 $3\\sqrt{3}$）。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 6–7 页核对并独立验算，修正原 PDF 第 7 页 2 处排版笔误：① 第 (1) 问“准线为 $y=$”漏印 $0$；② 第 (2) 问辅助函数 $f(x)=\\frac{(1+x)^3}{x}$ 分母误印为 $k$，并显式补全了证明严格不等号 $>$ 必需的“两次放缩取等条件互斥”说明。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "抛物线轨迹定义（平移标准型）",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "到定直线 $y=0$ 与定点 $(0,\\frac{1}{2})$ 等距，直接两边平方得 $y=x^2+\\frac{1}{4}$，斜率公式化简为 $k_{AB}=x_1+x_2$。",
          relatedRoute: "/conic-parabola",
          relatedRouteLabel: "打开抛物线实验室",
        },
        {
          name: "弦长公式与绝对值三角不等式放缩",
          textbookModule: "选择性必修第一册 · 第三章 直线与圆锥曲线",
          coreIdea:
            "利用对称性限制 $0<k\\le 1$，将 $|x_1-x_2|+\\frac{1}{k}|x_3-x_2|$ 放缩成 $|x_1-x_2|+|x_3-x_2|\\ge|x_1-x_3|=k+\\frac{1}{k}$！",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
        {
          name: "导数求单变量函数最小值",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "令 $t=k^2\\in(0,1]$，对 $g(t)=\\frac{(1+t)^3}{t}$ 求导得驻点 $t=\\frac{1}{2}$、最小值 $\\frac{27}{4}$，开方乘 $2$ 正好凑出 $3\\sqrt{3}$。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（矩形垂直 $\\to$ 横坐标之和相乘为 $-1$）：在 $y=x^2+\\frac{1}{4}$ 上两点斜率就是横坐标之和，故 $AB\\perp BC\\iff (x_1+x_2)(x_3+x_2)=-1$！",
        "接口 2（消去中间点 $x_2$ $\\to$ 只留单参数 $k$）：$|x_1-x_2|+|x_3-x_2|\\ge|x_1-x_3|=|(x_1+x_2)-(x_3+x_2)|=k+\\frac{1}{k}$，神奇地消掉三个点坐标只剩一个 $k$！",
        "接口 3（取等互斥 $\\to$ 严格大于）：前一步放缩取等要求 $k=1$，后一步导数最小值取等要求 $k=\\frac{\\sqrt{2}}{2}$，不可能同时成立，所以是**严格大于** $3\\sqrt{3}$！",
      ],
      disguises: [
        "题目说“矩形有三个顶点在抛物线上”，第四个顶点 $D$ 在哪根本不用管！矩形的周长完全由直角顶点 $B$ 与相邻两顶点 $A,C$ 决定，即 $L=2(|AB|+|BC|)$。",
      ],
    },
    conditionTable: [
      {
        signal: "点 $P$ 到 $x$ 轴距离等于到 $\\left(0,\\frac{1}{2}\\right)$ 距离",
        triggeredModel: "抛物线定义（直接坐标平方）",
        hiddenTrap: "准线是 $y=0$ 而非 $y=-\\frac{p}{2}$，直接平方比套标准平移公式更稳妥可靠。",
        firstAction: "列 $|y|=\\sqrt{x^2+\\left(y-\\frac{1}{2}\\right)^2}$，平方化简得 $y=x^2+\\frac{1}{4}$。",
      },
      {
        signal: "矩形 $ABCD$ 有三个顶点在 $W$ 上，证明周长 $>3\\sqrt{3}$",
        triggeredModel: "两点斜率 $x_i+x_j$ + 绝对值放缩 + 导数求最值",
        hiddenTrap: "最后是**严格大于** $>$，必须明确写出两次放缩的取等条件（$k=1$ 与 $k=\\frac{\\sqrt{2}}{2}$）无法同时成立！还要说明边不可能平行坐标轴。",
        firstAction: "设 $A,B,C$ 在 $W$ 上且 $AB\\perp BC$，利用 $k_{AB}=x_1+x_2=k$ 与 $k_{BC}=x_3+x_2=-\\frac{1}{k}$ 写出半周长 $|AB|+|BC|$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：坐标法直接平方求抛物线轨迹方程",
        scorePoint: "约 3 分",
        derivation:
          "设动点 $P(x,y)$，由题意知点 $P$ 到 $x$ 轴的距离为 $|y|$，到点 $\\left(0,\\frac{1}{2}\\right)$ 的距离为 $\\sqrt{x^2+\\left(y-\\frac{1}{2}\\right)^2}$。于是\n$|y|=\\sqrt{x^2+\\left(y-\\frac{1}{2}\\right)^2}.$\n两边平方并化简：$y^2=x^2+y^2-y+\\frac{1}{4}$，故轨迹 $W$ 的方程为\n$y=x^2+\\frac{1}{4}.$",
      },
      {
        id: "step-2",
        title: "第 (2) 问前段：斜率设元并用三角不等式消去 $x_1,x_2,x_3$",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "如果把三个点 $x_1,x_2,x_3$ 硬代进弦长公式再求偏导，考场绝对做不完。利用 $y=x^2+\\frac{1}{4}$ 上弦斜率等于横坐标之和这一绝美性质，先把 $k_{BC}=-\\frac{1}{k}$ 写出来，再用 $\\frac{1}{k}\\ge 1$ 和绝对值三角不等式一口气消光所有坐标！",
        derivation:
          "不妨设矩形的三个顶点 $A(x_1,y_1),B(x_2,y_2),C(x_3,y_3)$ 在抛物线 $W$ 上，且 $AB\\perp BC$。\n因抛物线 $y=x^2+\\frac{1}{4}$ 上任意两点不同则纵坐标可同但斜率不会同时为 $0$ 与不存在（若 $AB$ 平行于 $x$ 轴，则 $BC$ 垂直于 $x$ 轴，与抛物线除 $B$ 外无第二交点，矛盾），故直线 $AB,BC$ 的斜率均存在且不为 $0$。\n计算斜率：\n$k_{AB}=\\frac{y_1-y_2}{x_1-x_2}=\\frac{x_1^2-x_2^2}{x_1-x_2}=x_1+x_2,\\qquad k_{BC}=x_3+x_2.$\n令 $k=x_1+x_2$，由 $AB\\perp BC$ 得 $k_{AB}\\cdot k_{BC}=-1$，即 $x_3+x_2=-\\frac{1}{k}$。\n由互换 $A,C$ 的对称性及抛物线关于 $y$ 轴对称（必要时将图形关于 $y$ 轴翻折使 $k>0$），不妨设 $0<k\\le 1$。\n此时半周长为：\n$|AB|+|BC|=\\sqrt{1+k^2}\\,|x_1-x_2|+\\sqrt{1+\\frac{1}{k^2}}\\,|x_3-x_2|$\n$=\\sqrt{1+k^2}\\left(|x_1-x_2|+\\frac{1}{k}|x_3-x_2|\\right).$\n因为 $0<k\\le 1$，有 $\\frac{1}{k}\\ge 1$；再由三角不等式 $|x_1-x_2|+|x_3-x_2|\\ge|x_1-x_3|$，得：\n$|AB|+|BC|\\ge\\sqrt{1+k^2}\\left(|x_1-x_2|+|x_3-x_2|\\right)\\ge\\sqrt{1+k^2}\\,|x_1-x_3|.$\n又 $x_1-x_3=(x_1+x_2)-(x_3+x_2)=k+\\frac{1}{k}=\\frac{1+k^2}{k}>0$，故\n$|AB|+|BC|\\ge\\sqrt{1+k^2}\\cdot\\frac{1+k^2}{k}=\\sqrt{\\frac{(1+k^2)^3}{k^2}}.$",
      },
      {
        id: "step-3",
        title: "第 (2) 问后段：导数求最小并由取等互斥证得严格大于 $3\\sqrt{3}$",
        scorePoint: "约 4 分",
        derivation:
          "令 $t=k^2\\in(0,1]$，构造函数 $g(t)=\\frac{(1+t)^3}{t}\\,(0<t\\le 1)$。求导得\n$g'(t)=\\frac{3(1+t)^2\\cdot t-(1+t)^3}{t^2}=\\frac{(1+t)^2(2t-1)}{t^2}.$\n- 当 $t\\in\\left(0,\\frac{1}{2}\\right)$ 时，$g'(t)<0$，$g(t)$ 单调递减；\n- 当 $t\\in\\left(\\frac{1}{2},1\\right]$ 时，$g'(t)>0$，$g(t)$ 单调递增。\n故 $g(t)$ 在 $t=\\frac{1}{2}$（即 $k=\\frac{\\sqrt{2}}{2}$）处取得唯一最小值：\n$g(t)\\ge g\\left(\\frac{1}{2}\\right)=\\frac{\\left(\\frac{3}{2}\\right)^3}{\\frac{1}{2}}=\\frac{27}{4}.$\n**关键检验（严格不等号）**：前段放缩 $\\frac{1}{k}|x_3-x_2|\\ge|x_3-x_2|$ 取等号当且仅当 $k=1$（因 $x_3\\neq x_2$）；而 $g(t)=\\frac{27}{4}$ 取等号当且仅当 $k=\\frac{\\sqrt{2}}{2}$。两者不能同时成立，故上述不等链至少有一处严格大于：\n$|AB|+|BC|>\\sqrt{\\frac{27}{4}}=\\frac{3\\sqrt{3}}{2}.$\n因此矩形 $ABCD$ 的周长 $2(|AB|+|BC|)>3\\sqrt{3}$ 得证。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "利用抛物线斜率",
        prompt:
          "求出 $y=x^2+\\frac{1}{4}$ 后，计算曲线上两点 $A(x_1,y_1)$ 和 $B(x_2,y_2)$ 连线的斜率，它会简化成什么？",
      },
      {
        level: 2,
        stage: "对称限定 $k$ 范围",
        prompt:
          "令 $k=k_{AB}=x_1+x_2$，则 $k_{BC}=x_3+x_2=-\\frac{1}{k}$。由于互换 $A,C$ 可交换 $k$ 与 $-\\frac{1}{k}$，结合抛物线关于 $y$ 轴对称，可以把 $k$ 限制在哪个区间？",
      },
      {
        level: 3,
        stage: "放缩消光坐标",
        prompt:
          "当 $0<k\\le 1$ 时有 $\\frac{1}{k}\\ge 1$，再配合三角不等式 $|x_1-x_2|+|x_3-x_2|\\ge|x_1-x_3|$，看看 $x_1-x_3$ 怎么用 $k$ 表示？",
      },
      {
        level: 4,
        stage: "严格不等号收尾",
        prompt:
          "对 $g(t)=\\frac{(1+t)^3}{t}$ 求导找出最小值 $\\frac{27}{4}$ 后，别忘对比一下“$\\frac{1}{k}=1$”和“$t=\\frac{1}{2}$”能不能同时发生！",
      },
    ],
    microVariant: {
      title: "检查 $t=k^2$ 在 $\\left(0,\\frac{1}{2}\\right)$ 上 $g(t)$ 的取值特征",
      statement:
        "若将原抛物线改为一般型 $y=ax^2+c\\,(a>0)$，问第 (2) 问中斜率乘积 $-1$ 转化出的等式会变成什么？",
      oralRequirement:
        "只需口述：此时 $(x_1+x_2)(x_3+x_2)$ 等于什么常数？",
      referenceApproach:
        "因为 $k_{AB}=a(x_1+x_2)$，$k_{BC}=a(x_3+x_2)$，由 $k_{AB}k_{BC}=-1$ 得 $(x_1+x_2)(x_3+x_2)=-\\frac{1}{a^2}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这是 2023 年新高考 I 卷最漂亮的压轴题！第 (1) 问可直接平方求得 $W:y=x^2+\\frac{1}{4}$。进入第 (2) 问：设矩形三顶点 $A,B,C$ 在 $W$ 上且 $AB\\perp BC$，用斜率公式写出 $k_{AB}$ 和 $k_{BC}$ 的关系？",
    checkpoints: [
      {
        id: "q22-23a-cp-1",
        title: "斜率设元与垂直关系",
        prompt:
          "在 $y=x^2+\\frac{1}{4}$ 上，写出 $k_{AB}$ 与 $x_1,x_2$ 的关系，以及 $AB\\perp BC$ 带来的等式。",
        expectedKeywords: ["x_1+x_2", "-1", "k", "-1/k", "x_3+x_2"],
        successFeedback: "漂亮！$k_{AB}=x_1+x_2=k$，$k_{BC}=x_3+x_2=-\\frac{1}{k}$，于是 $x_1-x_3=k+\\frac{1}{k}$！",
        diagnostics: {
          missed_condition:
            "记住矩形第四个顶点 $D$ 不用在抛物线上，周长只取决于 $2(|AB|+|BC|)$。",
          wrong_model:
            "先用平方差公式化简两点斜率：$\\frac{x_1^2-x_2^2}{x_1-x_2}=x_1+x_2$。",
          tool_conversion_stuck:
            "设 $x_1+x_2=k$，由垂直得 $x_3+x_2=-\\frac{1}{k}$，两式相减就能得到什么？",
          calculation_slip:
            "相减得 $(x_1+x_2)-(x_3+x_2)=x_1-x_3=k-(-\\frac{1}{k})=k+\\frac{1}{k}$。",
        },
      },
      {
        id: "q22-23a-cp-2",
        title: "放缩消元与单变量表达",
        prompt:
          "设 $0<k\\le 1$，将半周长 $|AB|+|BC|=\\sqrt{1+k^2}\\left(|x_1-x_2|+\\frac{1}{k}|x_3-x_2|\\right)$ 放缩成只含 $k$ 的式子。",
        expectedKeywords: ["(1+k^2)^3", "k^2", "三角不等式", "k+1/k"],
        successFeedback: "神级消元！两次放缩得到 $|AB|+|BC|\\ge\\sqrt{\\frac{(1+k^2)^3}{k^2}}$，三个坐标全消失了！",
        diagnostics: {
          missed_condition:
            "因 $0<k\\le 1$，所以 $\\frac{1}{k}\\ge 1$，可以把 $\\frac{1}{k}$ 放缩掉换成 $1$。",
          wrong_model:
            "先提出公因子 $\\sqrt{1+k^2}$，再利用绝对值三角不等式 $|a|+|b|\\ge|a-b|$ 消去 $x_2$。",
          tool_conversion_stuck:
            "算 $\\sqrt{1+k^2}\\cdot\\left(k+\\frac{1}{k}\\right)=\\sqrt{1+k^2}\\cdot\\frac{1+k^2}{k}$ 合并成根式？",
          calculation_slip:
            "放进根号里后是 $\\sqrt{\\frac{(1+k^2)^3}{k^2}}$，注意分子是三次方。",
        },
      },
      {
        id: "q22-23a-cp-3",
        title: "导数求最小值与取等互斥",
        prompt:
          "令 $t=k^2\\in(0,1]$，求出 $g(t)=\\frac{(1+t)^3}{t}$ 的最小值点 $t$ 和最小值，再说明为何最终是严格大于 $3\\sqrt{3}$？",
        expectedKeywords: ["1/2", "27/4", "互斥", "不能同时", "k=1"],
        successFeedback: "满分通关！$g(\\frac{1}{2})=\\frac{27}{4}$，而前步取等要求 $k=1$、后步要求 $k=\\frac{\\sqrt{2}}{2}$，两者互斥故严格大于 $3\\sqrt{3}$！",
        diagnostics: {
          missed_condition:
            "题目要求证**严格大于** $3\\sqrt{3}$，只算出最小值 $\\frac{27}{4}$ 还不够，必须交代取等条件互斥。",
          wrong_model:
            "对 $g(t)=\\frac{(1+t)^3}{t}$ 求导并因式分解出 $(1+t)^2(2t-1)$。",
          tool_conversion_stuck:
            "令 $2t-1=0$ 得 $t=\\frac{1}{2}$，代回算 $\\frac{(3/2)^3}{1/2}$ 等于多少？",
          calculation_slip:
            "$\\frac{27/8}{1/2}=\\frac{27}{4}$，开方得 $\\frac{3\\sqrt{3}}{2}$，乘 $2$ 得周长 $>3\\sqrt{3}$。",
        },
      },
    ],
    closingSummary: [
      "抛物线 $y=x^2+c$ 上两点斜率就是横坐标之和，配合垂直关系可把两直线斜率锁成 $k$ 与 $-\\frac{1}{k}$。",
      "含多个动点绝对值求和时，先靠对称性限定 $0<k\\le 1$，再用三角不等式一口气消去中间点。",
      "证明严格不等式 $>$ 的压轴收尾，务必检查整条不等链中各步取等条件是否互斥。",
    ],
    variantQuestion:
      "若抛物线改为 $y=ax^2+c\\,(a>0)$，请口述垂直条件 $(x_1+x_2)(x_3+x_2)$ 会变成多少？",
  },
};
