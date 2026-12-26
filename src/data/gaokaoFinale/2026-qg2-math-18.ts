/**
 * @file src/data/gaokaoFinale/2026-qg2-math-18.ts
 * @description 2026 年全国二卷数学第 18 题（17 分，解答大题 · 椭圆交轨与圆锥曲线分类）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_18: FinaleProblem = {
  id: "2026-qg2-math-18",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 18,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "椭圆通径、交轨方程反解代入与曲线中心形状分类",
  topic: "conic-section",
  topicLabel: "解析几何 · 轨迹方程与曲线分类",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 15–16 页",
  stem: [
    "椭圆 $E:\\frac{x^2}{a^2}+y^2=1\\,(a>1)$，过右焦点垂直于 $x$ 轴的直线被 $E$ 所截线段长为 $\\sqrt{2}$。",
    "(1) 求 $E$ 的离心率；",
    "(2) $O$ 为坐标原点，给定点 $G(t_0,0)\\,(t_0\\neq 0)$；$A(x_0,y_0)\\,(y_0\\neq 0)$ 在 $E$ 上，过点 $A$ 作 $y$ 轴的垂线，交 $y$ 轴于点 $B$，直线 $AO$ 与 $GB$ 交于点 $P$。当 $A$ 在 $E$ 上运动时，$P$ 的轨迹为 $M$。",
    "(i) 求 $M$ 的方程；",
    "(ii) $M$ 是否有中心点？当 $t_0$ 为何值时，$M$ 有中心点？当 $M$ 有中心点时，平移 $M$ 到 $M'$，使 $O$ 为 $M'$ 的中心点，说明 $M'$ 为何形状？",
  ].join("\n"),
  officialAnswer: [
    "(1) $E$ 的离心率为 $\\frac{\\sqrt{2}}{2}$；",
    "(2)(i) $M$ 的方程为 $(t_0^2-2)x^2+4t_0 x+2t_0^2 y^2-2t_0^2=0\\,(y\\neq 0)$；",
    "(2)(ii) 当 $t_0=\\pm\\sqrt{2}$ 时，$M$ 为抛物线（挖去顶点）无中心点；当 $t_0\\neq\\pm\\sqrt{2}$ 且 $t_0\\neq 0$ 时，$M$ 有唯一中心点 $\\left(-\\frac{2t_0}{t_0^2-2},0\\right)$，平移到 $M'$ 后：当 $|t_0|>\\sqrt{2}$ 时 $M'$ 为椭圆（不含 $y=0$ 两点），当 $0<|t_0|<\\sqrt{2}$ 时 $M'$ 为双曲线（不含 $y=0$ 两点）。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 15–16 页的 2 处 OCR 笔误：① 题干误将“交 $y$ 轴于点 $B$”印为“交 $E$ 于点 $B$”；② 答案框误将 $t_0\\neq\\pm\\sqrt{2}$ 印为 $x_0\\neq\\sqrt{2}$。同时严格保留 $y\\neq 0$ 的挖点边界条件。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "椭圆通径公式与基本量关系",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "椭圆通径长为 $\\frac{2b^2}{a}$，这里 $b=1$，所以 $\\frac{2}{a}=\\sqrt{2}\\implies a=\\sqrt{2},\\,c=1,\\,e=\\frac{\\sqrt{2}}{2}$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开椭圆性质实验室",
        },
        {
          name: "相关点法（反解代入）求轨迹方程",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "交点 $P(x,y)$ 同时满足直线 $AO$ 与直线 $GB$ 的方程，直接反解出 $x_0,y_0$（用 $x,y$ 表示）再代入 $x_0^2+2y_0^2=2$ 即可！",
          relatedRoute: "/conic-locus-invariants",
          relatedRouteLabel: "打开轨迹方程与不变量实验室",
        },
        {
          name: "配方法判定二次曲线形状",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "对含 $x^2,x,y^2$ 的方程配方，看 $x^2$ 与 $y^2$ 系数的正负号关系：一方为 $0$ 是抛物线，同正为椭圆，一正一负为双曲线。",
          relatedRoute: "/conic-definition",
          relatedRouteLabel: "打开圆锥曲线定义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（两条直线交点 → 反向表达 $(x_0,y_0)$）：因为 $A(x_0,y_0)$ 在直线 $OP$ 上、$B(0,y_0)$ 在直线 $GP$ 上，不用先求 $P$ 再消参，直接把 $y_0,x_0$ 用 $(x,y)$ 反解出来，一行代入椭圆方程！",
        "接口 2（挖点限制 → 完整轨迹）：因 $y_0\\neq 0$，对应的点 $P$ 满足 $y\\neq 0$ 且 $x\\neq t_0$（但当 $x=t_0$ 时直线 $AO$ 与 $GB$ 平行/重合情况需排查，实测方程在 $x=t_0$ 处代入得 $t_0^4-2t_0^2+4t_0^2+2t_0^2y^2-2t_0^2=t_0^2(t_0^2+2y^2)\\neq 0$，故 $x=t_0$ 本就不在方程上！）。",
      ],
      disguises: [
        "顺序陷阱：如果先联立解出 $x=f(x_0,y_0),\\,y=g(x_0,y_0)$ 再消去 $x_0,y_0$ 会绕远路；反解 $x_0,y_0$ 一步到位！",
        "符号易错（双曲线）：当 $0<|t_0|<\\sqrt{2}$ 时，右端常数 $\\frac{2t_0^4}{t_0^2-2}<0$，左右同乘 $-1$ 后变成 $Y^2$ 项为负、$X^2$ 项为正的标准焦点在 $x$ 轴上的双曲线！",
      ],
    },
    conditionTable: [
      {
        signal: "$E:\\frac{x^2}{a^2}+y^2=1$，通径长为 $\\sqrt{2}$",
        triggeredModel: "通径长公式 $\\frac{2b^2}{a}$",
        hiddenTrap: "本题 $b^2=1$，别误把 $c$ 代错，算出 $a=\\sqrt{2}$ 后还要求 $c=1$ 和 $e=\\frac{c}{a}$。",
        firstAction: "由 $\\frac{2}{a}=\\sqrt{2}$ 得 $a=\\sqrt{2},\\,c=1,\\,e=\\frac{\\sqrt{2}}{2}$。",
      },
      {
        signal: "$B(0,y_0)$，$G(t_0,0)$，$P=AO\\cap GB$",
        triggeredModel: "相关点法反解 $x_0,y_0$",
        hiddenTrap: "记得检查 $x_0=\\frac{t_0 x}{t_0-x}$ 与 $y_0=\\frac{t_0 y}{t_0-x}$ 要求 $y\\neq 0$（由 $y_0\\neq 0$ 决定）。",
        firstAction: "写 $GB$ 截距式 $\\frac{x}{t_0}+\\frac{y}{y_0}=1$ 与 $AO$ 比例式 $\\frac{x_0}{y_0}=\\frac{x}{y}$，直接解出 $x_0,y_0$。",
      },
      {
        signal: "对 $(t_0^2-2)x^2+4t_0 x+2t_0^2 y^2-2t_0^2=0$ 分类",
        triggeredModel: "按 $t_0^2-2$ 的正负零配方",
        hiddenTrap: "别忘了单独讨论退化情形 $t_0=\\pm\\sqrt{2}$（此时 $x^2$ 项消失，是抛物线，没有对称中心！）。",
        firstAction: "分 $t_0^2=2$、$t_0^2>2$、$0<t_0^2<2$ 三种情况配方并写出中心坐标。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由通径长求椭圆方程与离心率",
        scorePoint: "约 4 分",
        derivation:
          "由题意知 $b=1$，右焦点为 $F(c,0)$，将 $x=c$ 代入 $\\frac{x^2}{a^2}+y^2=1$ 得 $y^2=1-\\frac{c^2}{a^2}=\\frac{1}{a^2}$，故通径长为 $\\frac{2}{a}=\\sqrt{2}$，解得 $a=\\sqrt{2}$。又 $c=\\sqrt{a^2-b^2}=1$，所以离心率 $e=\\frac{c}{a}=\\frac{\\sqrt{2}}{2}$，椭圆 $E$ 的方程为 $\\frac{x^2}{2}+y^2=1$（即 $x^2+2y^2=2$）。",
      },
      {
        id: "step-2",
        title: "第 (2)(i) 问：反解 $(x_0,y_0)$ 一步代入求轨迹 $M$",
        scorePoint: "约 6 分",
        isDecisiveMove: true,
        motivation:
          "正着求交点 $P$ 再消去 $x_0,y_0$ 绕弯太多；因为 $A,O,P$ 共线直接给出 $\\frac{x_0}{y_0}=\\frac{x}{y}$，$G,B,P$ 共线给出截距式，两行就能把 $(x_0,y_0)$ 用 $(x,y)$ 干净表达并代入 $x_0^2+2y_0^2=2$！",
        derivation:
          "设 $P(x,y)$。因 $y_0\\neq 0$，必有 $y\\neq 0$。由 $G(t_0,0),\\,B(0,y_0),\\,P(x,y)$ 三点共线，得截距式 $\\frac{x}{t_0}+\\frac{y}{y_0}=1$，解得\n$y_0=\\frac{t_0 y}{t_0-x}\\quad(x\\neq t_0).$\n又 $A(x_0,y_0),\\,O(0,0),\\,P(x,y)$ 三点共线，得 $\\frac{x_0}{y_0}=\\frac{x}{y}$，从而\n$x_0=\\frac{t_0 x}{t_0-x}.$\n将其代入椭圆方程 $x_0^2+2y_0^2=2$ 并两边同乘 $(t_0-x)^2$ 得：\n$t_0^2 x^2+2t_0^2 y^2=2(t_0-x)^2,$\n展开整理得轨迹 $M$ 的方程：\n$(t_0^2-2)x^2+4t_0 x+2t_0^2 y^2-2t_0^2=0\\quad(y\\neq 0).$\n（注：$x=t_0$ 代入该方程得 $t_0^2(t_0^2+2y^2)>0\\neq 0$，故 $x=t_0$ 已自动不在方程上。）",
      },
      {
        id: "step-3",
        title: "第 (2)(ii) 问：按 $t_0^2-2$ 正负零分类判定中心点与曲线形状",
        scorePoint: "约 7 分",
        isDecisiveMove: true,
        motivation:
          "观察到方程中只有 $x^2,x,y^2$ 与常数项，系数 $t_0^2-2$ 的正负零直接把圆锥曲线切成“抛物线、椭圆、双曲线”三块，配方即可一目了然。",
        derivation:
          "① 当 $t_0=\\pm\\sqrt{2}$ 时，$t_0^2-2=0$，方程化为 $y^2=\\mp\\sqrt{2}x+1\\,(y\\neq 0)$，表示抛物线（挖去与 $x$ 轴的交点），**无中心点**。\n② 当 $t_0\\neq\\pm\\sqrt{2}$ 且 $t_0\\neq 0$ 时，对 $x$ 配方得：\n$(t_0^2-2)\\left(x+\\frac{2t_0}{t_0^2-2}\\right)^2+2t_0^2 y^2=2t_0^2+\\frac{4t_0^2}{t_0^2-2}=\\frac{2t_0^4}{t_0^2-2}.$\n故 $M$ 存在唯一中心点 $\\left(-\\frac{2t_0}{t_0^2-2},0\\right)$。平移使中心落在原点 $O$ 后，新曲线 $M'$ 的方程为\n$(t_0^2-2)X^2+2t_0^2 Y^2=\\frac{2t_0^4}{t_0^2-2}\\quad(Y\\neq 0).$\n- 若 $|t_0|>\\sqrt{2}$，则 $t_0^2-2>0$，两边同除右端正常数后 $X^2,Y^2$ 系数均正（且系数不等），故 $M'$ 为**椭圆**（挖去 $Y=0$ 处的两点）；\n- 若 $0<|t_0|<\\sqrt{2}$，则 $t_0^2-2<0$，两边同乘 $-1$ 得 $(2-t_0^2)X^2-2t_0^2 Y^2=\\frac{2t_0^4}{2-t_0^2}$，故 $M'$ 为**双曲线**（挖去 $Y=0$ 处的两点）。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "第 (2)(i) 问千万别先解交点 $P$ 的坐标！试着用 $P(x,y)$ 反向写出 $y_0$（来自 $GB$ 截距式）和 $x_0$（来自 $AO$ 共线）。",
      },
      {
        level: 2,
        stage: "整理方程",
        prompt:
          "把 $x_0=\\frac{t_0 x}{t_0-x}$ 与 $y_0=\\frac{t_0 y}{t_0-x}$ 代进 $x_0^2+2y_0^2=2$，同乘 $(t_0-x)^2$ 后，$x^2$ 的系数是多少？",
      },
      {
        level: 3,
        stage: "分类讨论",
        prompt:
          "配方 $(t_0^2-2)(x+\\frac{2t_0}{t_0^2-2})^2+2t_0^2 y^2=\\frac{2t_0^4}{t_0^2-2}$ 时，别忘了先单独拿掉 $t_0^2-2=0$（抛物线）这一种无中心情况！",
      },
    ],
    microVariant: {
      title: "检查 t0=2 时 M' 的具体形状与离心率",
      statement:
        "取参数 $t_0=2$。",
      oralRequirement:
        "只需口述：此时 $|t_0|>\\sqrt{2}$ 对应的曲线 $M'$ 是椭圆还是双曲线？它的中心点横坐标是多少？",
      referenceApproach:
        "$t_0=2>\\sqrt{2}$，故 $M'$ 是椭圆（$2X^2+8Y^2=16$ 即 $\\frac{X^2}{8}+\\frac{Y^2}{2}=1$，挖去 $Y=0$ 两点）；中心点为 $\\left(-\\frac{4}{2},0\\right)=(-2,0)$。",
    },
  },
  coachScript: {
    openingMessage:
      "第 (1) 问由通径 $\\frac{2}{a}=\\sqrt{2}$ 立刻得 $a=\\sqrt{2},\\,c=1,\\,e=\\frac{\\sqrt{2}}{2}$。进第 (2)(i) 问：用 $P(x,y)$ 反解出 $B(0,y_0)$ 的纵坐标 $y_0$ 和 $x_0$，各等于多少？",
    checkpoints: [
      {
        id: "q18-26b-cp-1",
        title: "反解 (x0,y0) 求轨迹",
        prompt:
          "请写出 $x_0,y_0$（用 $t_0,x,y$ 表示），并整理出轨迹 $M$ 的方程。",
        expectedKeywords: ["t_0^2-2", "t_0x", "t_0y", "t_0-x", "4t_0x"],
        successFeedback: "漂亮！反解代入一步得出 $(t_0^2-2)x^2+4t_0 x+2t_0^2 y^2-2t_0^2=0\\,(y\\neq 0)$！",
        diagnostics: {
          missed_condition:
            "记住 $B$ 是 $A$ 在 **$y$ 轴**上的垂足，所以 $B(0,y_0)$，$GB$ 过 $(t_0,0)$ 和 $(0,y_0)$。",
          wrong_model:
            "不要先求 $P$ 再消参，直接利用截距式 $\\frac{x}{t_0}+\\frac{y}{y_0}=1$ 和 $\\frac{x_0}{y_0}=\\frac{x}{y}$ 反解 $x_0,y_0$。",
          tool_conversion_stuck:
            "从 $\\frac{y}{y_0}=1-\\frac{x}{t_0}=\\frac{t_0-x}{t_0}$ 解出 $y_0$，再代进 $x_0=\\frac{x}{y}y_0$？",
          calculation_slip:
            "代入 $x_0^2+2y_0^2=2$ 后展开 $2(t_0-x)^2=2t_0^2-4t_0x+2x^2$，移项后 $x^2$ 系数是 $t_0^2-2$。",
        },
      },
      {
        id: "q18-26b-cp-2",
        title: "配方判定三种曲线",
        prompt:
          "对 $(t_0^2-2)x^2+4t_0 x+2t_0^2 y^2-2t_0^2=0$ 分类配方：$t_0$ 取什么值时无中心点？$|t_0|>\\sqrt{2}$ 和 $0<|t_0|<\\sqrt{2}$ 各是什么形状？",
        expectedKeywords: ["±√2", "抛物线", "椭圆", "双曲线"],
        successFeedback: "满分通关！$t_0=\\pm\\sqrt{2}$ 是抛物线无中心；$|t_0|>\\sqrt{2}$ 为椭圆；$0<|t_0|<\\sqrt{2}$ 为双曲线！",
        diagnostics: {
          missed_condition:
            "分母里出现了 $t_0^2-2$，所以先单独检查 $t_0=\\pm\\sqrt{2}$ 的情况！",
          wrong_model:
            "看 $x^2$ 和 $y^2$ 项系数与右端常数的正负号关系，同正为椭圆，一正一负为双曲线。",
          tool_conversion_stuck:
            "配方后右端常数是 $\\frac{2t_0^4}{t_0^2-2}$。当 $t_0^2<2$ 时，$X^2$ 系数与右端同为负、$Y^2$ 系数为正，同乘 $-1$ 后是什么曲线？",
          calculation_slip:
            "核对右端通分：$2t_0^2+\\frac{4t_0^2}{t_0^2-2}=\\frac{2t_0^4-4t_0^2+4t_0^2}{t_0^2-2}=\\frac{2t_0^4}{t_0^2-2}$。",
        },
      },
    ],
    closingSummary: [
      "相关点法求交轨方程时，优先用动点 $P(x,y)$ 反解已知曲线上的点 $(x_0,y_0)$。",
      "二次曲线含参分类先切开平方项系数为 $0$ 的抛物线退化情况，再按正负判椭圆或双曲线。",
      "务必留意原题 $y_0\\neq 0$ 传导过来的挖点边界 $y\\neq 0$。",
    ],
    variantQuestion:
      "取 $t_0=2$，请口述 $M'$ 是椭圆还是双曲线？原曲线 $M$ 的中心坐标是多少？",
  },
};
