/**
 * @file src/data/gaokaoFinale/2026-qg1-math-05.ts
 * @description 2026 年全国一卷数学第 5 题（5 分，单选题 · 抛物线焦点距离）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_05: FinaleProblem = {
  id: "2026-qg1-math-05",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 5,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "共点双抛物线的焦点坐标与焦距计算",
  topic: "conic-section",
  topicLabel: "解析几何 · 抛物线焦点",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "已知抛物线 $C_1:y^2=2p_1x\\,(p_1>0)$ 和 $C_2:x^2=2p_2y\\,(p_2>0)$ 均经过点 $(4,8)$，则 $C_1$ 的焦点与 $C_2$ 的焦点之间的距离为（ ）",
    "A. $12$　　B. $4\\sqrt{5}$　　C. $6$　　D. $\\frac{\\sqrt{65}}{2}$",
  ].join("\n"),
  officialAnswer: "D. $\\frac{\\sqrt{65}}{2}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：$p_1=8\\implies F_1(4,0)$，$p_2=1\\implies F_2\\left(0,\\frac{1}{2}\\right)$，$|F_1F_2|=\\sqrt{16+\\frac{1}{4}}=\\frac{\\sqrt{65}}{2}$，选 D。",
  deconstruction: {
    primaryMethodLabel: "待定系数求焦点法",
    visualLinks: [
      {
        route: "/conic-parabola",
        label: "抛物线焦点与准线实验室",
        usageTip: "对比开口向右与开口向上两种标准抛物线，观察焦距与 $\\frac{p}{2}$ 的关系。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "抛物线标准方程与焦点坐标",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "$y^2=2px$ 的焦点为 $\\left(\\frac{p}{2},0\\right)$；$x^2=2py$ 的焦点为 $\\left(0,\\frac{p}{2}\\right)$。",
          relatedRoute: "/conic-parabola",
          relatedRouteLabel: "打开抛物线实验室",
        },
        {
          name: "平面两点间距离公式",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "坐标轴上两点 $(a,0)$ 与 $(0,b)$ 的距离为 $\\sqrt{a^2+b^2}$。",
          relatedRoute: "/conic-definition",
          relatedRouteLabel: "打开圆锥曲线定义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（曲线过点 → 待定系数）：将 $(4,8)$ 分别代入两条抛物线方程求出 $p_1,p_2$，再除 $2$ 写出焦点。",
      ],
      disguises: [
        "焦参数陷阱：千万别把 $p_1=8,p_2=1$ 直接当成焦点坐标，那样会算出 $\\sqrt{8^2+1^2}=\\sqrt{65}$ 或误判开口轴方向。",
      ],
    },
    conditionTable: [
      {
        signal: "$C_1:y^2=2p_1x$ 与 $C_2:x^2=2p_2y$ 均过点 $(4,8)$",
        triggeredModel: "代入求焦参数 $p_1,p_2$",
        hiddenTrap: "两条抛物线焦点分别在 $x$ 轴正半轴与 $y$ 轴正半轴上，别写反坐标顺序。",
        firstAction: "列 $8^2=2p_1\\cdot 4$ 与 $4^2=2p_2\\cdot 8$，解出 $p_1=8,\\,p_2=1$。",
      },
      {
        signal: "求两焦点之间的距离",
        triggeredModel: "焦点坐标 $\\left(\\frac{p}{2},0\\right),\\left(0,\\frac{p}{2}\\right)$ + 勾股定理",
        hiddenTrap: "焦点坐标用的是 $\\frac{p}{2}$ 而不是 $p$ 或 $2p$。",
        firstAction: "写出 $F_1(4,0)$ 和 $F_2\\left(0,\\frac{1}{2}\\right)$，计算 $\\sqrt{4^2+\\left(\\frac{1}{2}\\right)^2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "代入公共点 $(4,8)$ 确定两焦点坐标",
        scorePoint: "待定系数",
        isDecisiveMove: true,
        motivation:
          "焦点坐标是 $\\frac{p}{2}$，直接用 $x_{F_1}=\\frac{y^2}{4x}$、$y_{F_2}=\\frac{x^2}{4y}$ 可一步到位且减少 $p$ 与 $\\frac{p}{2}$ 混淆。",
        derivation:
          "将点 $(4,8)$ 代入 $C_1:y^2=2p_1x$ 得 $64=8p_1\\implies p_1=8$，故 $C_1$ 的焦点为 $F_1(4,0)$。\n代入 $C_2:x^2=2p_2y$ 得 $16=16p_2\\implies p_2=1$，故 $C_2$ 的焦点为 $F_2\\left(0,\\frac{1}{2}\\right)$。",
      },
      {
        id: "step-2",
        title: "计算两焦点间距离",
        scorePoint: "结果收尾",
        derivation:
          "由两点间距离公式得\n$|F_1F_2|=\\sqrt{(4-0)^2+\\left(0-\\frac{1}{2}\\right)^2}=\\sqrt{16+\\frac{1}{4}}=\\sqrt{\\frac{65}{4}}=\\frac{\\sqrt{65}}{2}.$\n选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "焦点位置与直角边估界排除法",
        perspective: "几何估界与选项排查",
        suitableFor: "objective-fast",
        timeSavingNote: "约 5 秒排除 A、B、C，免去通分与开方化简。",
        keyIdea: "两焦点在坐标轴上构成直角三角形，斜边略大于较长直角边 $4$。",
        derivation:
          "口算焦坐标 $x_{F_1}=\\frac{8^2}{4\\times 4}=4$，$y_{F_2}=\\frac{4^2}{4\\times 8}=\\frac{1}{2}$。在 $\\text{Rt}\\triangle F_1OF_2$ 中，斜边 $|F_1F_2|$ 满足 $4<|F_1F_2|<4+\\frac{1}{2}=4.5$。扫视选项：A 为 $12$，B 为 $4\\sqrt{5}>8$，C 为 $6$，全部大于 $4.5$，立选 D。",
        prosAndCons:
          "优势是省掉通分 $\\frac{65}{4}$ 开方且能立刻自检是否错把 $p$ 当 $\\frac{p}{2}$；边界是仅适合选项量级拉开的选择题。",
        onion: {
          baseModels: [
            {
              name: "直角三角形斜边范围估界",
              textbookModule: "必修第一册 & 初中几何",
              coreIdea: "若直角边为 $a>b>0$，则斜边满足 $a<\\sqrt{a^2+b^2}<a+b$。",
              relatedRoute: "/conic-parabola",
              relatedRouteLabel: "打开抛物线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（焦点在坐标轴 → 直角边）：$F_1(4,0),\\,F_2(0,\\frac{1}{2})$ 与原点自然组成直角三角形。",
          ],
          disguises: [
            "复杂根式吓人：选项 D 写着 $\\frac{\\sqrt{65}}{2}$，其实它只比 $4$ 大一点点，而 A、B、C 全都大得离谱。",
          ],
        },
        conditionTable: [
          {
            signal: "算得焦点 $F_1(4,0)$ 与 $F_2\\left(0,\\frac{1}{2}\\right)$",
            triggeredModel: "三角不等式估界",
            hiddenTrap: "切记焦点横纵坐标是 $\\frac{p}{2}$，不要误代成 $p=8,1$。",
            firstAction: "锁定斜边范围 $(4,\\,4.5)$。",
          },
          {
            signal: "选项为 $12,\\,4\\sqrt{5},\\,6,\\,\\frac{\\sqrt{65}}{2}$",
            triggeredModel: "量级比对排除法",
            hiddenTrap: "粗估 $4\\sqrt{5}>8$、$6>4.5$，均远远越界。",
            firstAction: "直接排除 A、B、C，锁定 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "口算两焦点坐标并界定斜边范围",
            scorePoint: "几何估界",
            isDecisiveMove: true,
            motivation: "利用直角边夹逼，省掉 $\\sqrt{16+\\frac{1}{4}}$ 的通分与开方化简。",
            derivation:
              "$x_{F_1}=\\frac{y^2}{4x}=\\frac{64}{16}=4$，$y_{F_2}=\\frac{x^2}{4y}=\\frac{16}{32}=\\frac{1}{2}$。在 $\\text{Rt}\\triangle F_1OF_2$ 中，$|F_1F_2|$ 必严格大于 $4$ 且小于 $4+\\frac{1}{2}=4.5$。",
          },
          {
            id: "alt1-step-2",
            title: "对比四个选项量级秒选 D",
            scorePoint: "排除收尾",
            derivation:
              "A($12$)、B($4\\sqrt{5}\\approx 8.94$)、C($6$) 均大于 $4.5$，只有 D($\\frac{\\sqrt{65}}{2}\\approx 4.03$) 落在 $(4,4.5)$ 内。选 D。",
          },
        ],
        visualLinks: [
          {
            route: "/conic-parabola",
            label: "抛物线焦点与准线实验室",
            usageTip: "分别查看焦点在 $x$ 轴与 $y$ 轴正半轴的抛物线，验证开口参数越大焦点离原点越远。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "代入方程",
        prompt: "把 $(4,8)$ 分别代入 $y^2=2p_1x$ 和 $x^2=2p_2y$，先求出 $p_1$ 和 $p_2$。",
      },
      {
        level: 2,
        stage: "防坑写焦点",
        prompt: "记住焦点距离原点是 $\\frac{p}{2}$ 而不是 $p$！写出 $F_1$ 和 $F_2$ 的坐标。",
      },
      {
        level: 3,
        stage: "勾股计算",
        prompt: "在坐标轴上的两点 $(4,0)$ 和 $\\left(0,\\frac{1}{2}\\right)$ 距离是多少？",
      },
    ],
    microVariant: {
      title: "将公共点改为 $(2,2)$",
      statement: "若两条抛物线 $C_1:y^2=2p_1x$ 与 $C_2:x^2=2p_2y$ 均经过点 $(2,2)$。",
      oralRequirement: "只需口述：此时两焦点之间的距离是多少？",
      referenceApproach:
        "由对称性 $p_1=p_2=1$，焦点为 $\\left(\\frac{1}{2},0\\right)$ 和 $\\left(0,\\frac{1}{2}\\right)$，距离为 $\\frac{\\sqrt{2}}{2}$。",
    },
  },
  coachScript: {
    openingMessage:
      "先抓防坑口诀：标准抛物线焦点到原点距离是 $\\frac{p}{2}$！把 $(4,8)$ 代入两条方程，算出 $F_1$ 和 $F_2$ 的坐标是什么？",
    checkpoints: [
      {
        id: "q05-26a-cp-1",
        title: "求两焦点坐标与距离",
        prompt: "请给出 $F_1,F_2$ 的坐标以及 $|F_1F_2|$ 对应的选项。",
        expectedKeywords: ["4", "1/2", "√65/2", "D"],
        successFeedback: "通关！$F_1(4,0),\\,F_2(0,\\frac{1}{2})$，距离为 $\\frac{\\sqrt{65}}{2}$，稳选 D！",
        diagnostics: {
          missed_condition: "注意 $C_1$ 焦点在 $x$ 轴，$C_2$ 焦点在 $y$ 轴，它们与原点组成直角三角形。",
          wrong_model: "焦点坐标是 $\\left(\\frac{p}{2},0\\right)$ 和 $\\left(0,\\frac{p}{2}\\right)$，记得除以 $2$（即方程右边系数除以 $4$）。",
          tool_conversion_stuck: "算 $p_1=\\frac{64}{8}=8\\implies F_1(4,0)$；$p_2=\\frac{16}{16}=1\\implies F_2(0,\\frac{1}{2})$，再用勾股定理？",
          calculation_slip: "检查通分：$16+\\frac{1}{4}=\\frac{65}{4}$，开平方得 $\\frac{\\sqrt{65}}{2}$。",
        },
      },
    ],
    closingSummary: [
      "抛物线标准方程中焦点坐标永远是“一次项系数除以 $4$”。",
      "求 $x$ 轴和 $y$ 轴上两点距离时，用三角不等式估界可瞬间排除量级错误的选项。",
      "动笔后顺手确认两条抛物线的开口方向没有写反。",
    ],
    variantQuestion:
      "如果公共点改为 $(2,2)$，请口述两焦点之间的距离是多少？",
  },
};
