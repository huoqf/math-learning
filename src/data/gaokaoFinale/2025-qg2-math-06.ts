/**
 * @file src/data/gaokaoFinale/2025-qg2-math-06.ts
 * @description 2025 年全国二卷数学第 6 题（5 分，单选题 · 抛物线定义与焦半径）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_06: FinaleProblem = {
  id: "2025-qg2-math-06",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 6,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "抛物线焦半径转化与直线定参求距",
  topic: "conic-section",
  topicLabel: "解析几何 · 抛物线定义",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: [
    "设抛物线 $C:y^2=2px\\,(p>0)$ 的焦点为 $F$，点 $A$ 在 $C$ 上，过 $A$ 作 $C$ 的准线的垂线，垂足为 $B$。若直线 $BF$ 的方程为 $y=-2x+2$，则 $|AF|=$（ ）",
    "A. $3$　　B. $4$　　C. $5$　　D. $6$",
  ].join("\n"),
  officialAnswer: "C. $5$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 3 页双源核对：由 $F(1,0)$ 得 $p=2$、准线 $x=-1$、$B(-1,4)$、$A(4,4)$，故 $|AF|=|AB|=x_A+\\frac{p}{2}=4+1=5$，选 C；修正网传 PDF 第 3 页末行将焦半径公式 $x_0+\\frac{p}{2}$ 误印为 $x_0+\\frac{1}{2}$ 的笔误。",
  deconstruction: {
    primaryMethodLabel: "焦点定参 + 准线垂足回代坐标法",
    visualLinks: [
      {
        label: "抛物线几何性质实验室",
        route: "/conic-parabola",
        usageTip: "调节 $p=2$，拖动点 $A$ 到 $(4,4)$ 直观验证 $|AF|=|AB|=5$。",
        isDedicatedAnimation: false,
      },
      {
        label: "圆锥曲线定义实验室",
        route: "/conic-definition",
        usageTip: "回顾抛物线核心定义：点到焦点距离等于到准线距离。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "抛物线的标准方程、焦点与准线",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "$y^2=2px\\,(p>0)$ 的焦点为 $F\\left(\\frac{p}{2},0\\right)$，准线为 $x=-\\frac{p}{2}$，且 $|AF|=|AB|=x_A+\\frac{p}{2}$。",
          relatedRoute: "/conic-parabola",
          relatedRouteLabel: "打开抛物线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（直线截距 → 焦点 $F$）：令 $y=0$ 得 $x=1$，即 $F(1,0)$、$p=2$、准线 $x=-1$。",
        "接口 2（准线交点 → 纵坐标同高）：令 $x=-1$ 得 $B(-1,4)$，因 $AB\\perp$ 准线，$y_A=y_B=4$，回代抛物线得 $x_A=4$。",
      ],
      disguises: [
        "求焦半径时不要傻用两点距离公式去算 $\\sqrt{(4-1)^2+4^2}$，直接用定义 $|AF|=|AB|=4-(-1)=5$ 更稳更快！",
      ],
    },
    conditionTable: [
      {
        signal: "焦点 $F$ 在直线 $BF:y=-2x+2$ 上",
        triggeredModel: "抛物线焦点在 $x$ 轴正半轴",
        hiddenTrap:
          "$F\\left(\\frac{p}{2},0\\right)$ 给的是 $\\frac{p}{2}=1$，所以 $p=2$（$2p=4$），别错当成 $p=1$。",
        firstAction: "令 $y=0$ 求得 $F(1,0)$，写出 $y^2=4x$ 与准线 $x=-1$。",
      },
      {
        signal: "过 $A$ 作准线垂线，垂足为 $B$，且 $B$ 在 $y=-2x+2$ 上",
        triggeredModel: "准线交点 $B(-1,y_B)$ + 等纵坐标回代",
        hiddenTrap: "$AB$ 垂直准线即平行于 $x$ 轴，故 $y_A=y_B$。",
        firstAction: "令 $x=-1$ 得 $B(-1,4)$，再由 $y_A=4$ 解得 $x_A=4$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由直线 $BF$ 确定焦点 $F$、参数 $p$ 与准线方程",
        scorePoint: "第一步",
        derivation:
          "因为 $F\\left(\\frac{p}{2},0\\right)$ 在直线 $y=-2x+2$ 上，令 $y=0$ 得 $x=1$，故 $F(1,0)$，即 $\\frac{p}{2}=1,\\,p=2$。\n因此抛物线方程为 $y^2=4x$，准线方程为 $x=-1$。",
      },
      {
        id: "step-2",
        title: "求垂足 $B$ 与点 $A$，由定义秒出 $|AF|$",
        scorePoint: "核心转化",
        isDecisiveMove: true,
        motivation:
          "因为 $AB\\perp$ 准线，点 $A,B$ 纵坐标相等，且 $|AF|=|AB|$ 直接变成两横坐标之差，零开方计算！",
        derivation:
          "因为 $B$ 在准线 $x=-1$ 与直线 $y=-2x+2$ 上，令 $x=-1$ 得 $y_B=4$，即 $B(-1,4)$。\n由 $AB\\perp$ 准线知 $y_A=4$，代入 $y^2=4x$ 得 $x_A=4$。\n根据抛物线定义，$|AF|=|AB|=x_A+\\frac{p}{2}=4+1=5$，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-isosceles-focal-radius",
        title: "等腰焦点三角形二倍角焦半径公式法",
        perspective: "几何性质 · 倾斜角联动",
        suitableFor: "objective-fast",
        keyIdea:
          "利用 $|AF|=|AB|$ 与 $AB\\parallel x$ 轴推出 $\\triangle ABF$ 为等腰三角形，把 $BF$ 的斜率 $-2$ 直接转成射线 $FA$ 的倾斜角余弦 $\\cos\\theta=\\frac{3}{5}$！",
        derivation:
          "设准线 $x=-1$ 与 $x$ 轴交于 $D(-1,0)$，记 $\\angle BFD=\\alpha$。由直线 $BF$ 斜率为 $-2$ 得 $\\tan\\alpha=2$。\n因 $AB\\parallel x$ 轴，故 $\\angle ABF=\\angle BFD=\\alpha$；又由抛物线定义 $|AF|=|AB|$，故 $\\angle AFB=\\angle ABF=\\alpha$。\n从而射线 $FA$ 的倾斜角 $\\theta=\\pi-2\\alpha$，于是\n$\\cos\\theta=-\\cos 2\\alpha=\\frac{\\tan^2\\alpha-1}{\\tan^2\\alpha+1}=\\frac{4-1}{4+1}=\\frac{3}{5}.$\n代入焦半径公式 $|AF|=\\frac{p}{1-\\cos\\theta}=\\frac{2}{1-\\frac{3}{5}}=5$，选 C。",
        prosAndCons:
          "不需计算 $B,A$ 坐标，深刻揭示抛物线“焦点三角形等腰 + 焦半径倾斜角”的几何密码。",
        visualLinks: [
          {
            label: "抛物线几何性质实验室",
            route: "/conic-parabola",
            usageTip:
              "拖动焦点弦观察焦半径公式 $|AF|=\\frac{p}{1-\\cos\\theta}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "抛物线极角焦半径与二倍角",
              textbookModule: "选择性必修第一册 · 抛物线的简单几何性质",
              coreIdea:
                "若射线 $FA$ 与 $x$ 轴正方向夹角为 $\\theta$，则 $|AF|=\\frac{p}{1-\\cos\\theta}$。",
              relatedRoute: "/conic-parabola",
              relatedRouteLabel: "打开抛物线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（等腰 + 平行）：推出 $\\angle AFB=\\angle BFD=\\alpha$，锁定 $FA$ 倾斜角为 $\\pi-2\\alpha$。",
          ],
          disguises: [
            "用万能恒等式 $\\cos 2\\alpha=\\frac{1-\\tan^2\\alpha}{1+\\tan^2\\alpha}$ 可零根号算出 $\\cos\\theta=\\frac{3}{5}$。",
          ],
        },
        conditionTable: [
          {
            signal: "直线 $BF$ 斜率为 $-2$",
            triggeredModel: "锐角正切 $\\tan\\alpha=2$",
            hiddenTrap: "$\\theta=\\pi-2\\alpha$ 为锐角，故 $\\cos\\theta>0$。",
            firstAction:
              "计算 $\\cos\\theta=\\frac{\\tan^2\\alpha-1}{\\tan^2\\alpha+1}=\\frac{3}{5}$。",
          },
          {
            signal: "已知 $p=2$ 与 $\\cos\\theta=\\frac{3}{5}$",
            triggeredModel: "焦半径公式 $|AF|=\\frac{p}{1-\\cos\\theta}$",
            hiddenTrap:
              "分母是 $1-\\cos\\theta$ 而不是 $1+\\cos\\theta$（$A$ 在焦点右侧）。",
            firstAction: "算出 $\\frac{2}{2/5}=5$，选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "利用等腰三角形求出 $FA$ 倾斜角余弦",
            scorePoint: "几何洞察",
            isDecisiveMove: true,
            motivation:
              "由 $|AF|=|AB|$ 与 $AB\\parallel x$ 轴瞬间把斜率 $-2$ 翻译成射线 $FA$ 的方向。",
            derivation:
              "设 $\\angle BFD=\\alpha$，则 $\\tan\\alpha=2$，由平行与等腰得 $\\theta=\\pi-2\\alpha$，故 $\\cos\\theta=\\frac{2^2-1}{2^2+1}=\\frac{3}{5}$。",
          },
          {
            id: "alt-step-2",
            title: "代入焦半径公式求 $|AF|$",
            scorePoint: "秒杀收尾",
            derivation:
              "由 $F(1,0)$ 得 $p=2$，代入得 $|AF|=\\frac{p}{1-\\cos\\theta}=\\frac{2}{1-3/5}=5$，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "确定焦点",
        prompt:
          "焦点 $F\\left(\\frac{p}{2},0\\right)$ 在直线 $y=-2x+2$ 上，令 $y=0$ 得到 $F$ 和 $p$ 是多少？",
      },
      {
        level: 2,
        stage: "定位点 B",
        prompt: "准线方程是 $x=-1$，把它代入直线 $BF$ 算出垂足 $B$ 的坐标！",
      },
      {
        level: 3,
        stage: "抛物线定义",
        prompt:
          "$A$ 和 $B$ 纵坐标相同，回代抛物线得 $x_A$ 后，用 $|AF|=|AB|=x_A+\\frac{p}{2}$ 算出答案！",
      },
    ],
    microVariant: {
      title: "将直线斜率改为 $-1$",
      statement: "若直线 $BF$ 的方程变为 $y=-x+1$，其余不变。",
      oralRequirement: "只需口述：此时 $|AF|$ 等于多少？",
      referenceApproach:
        "$F(1,0),\\,p=2$，准线 $x=-1$，$B(-1,2)\\implies y_A=2,\\,x_A=1$，故 $|AF|=1+1=2$（恰好是通径的一半！）。",
    },
  },
  coachScript: {
    openingMessage:
      "先用直线 $y=-2x+2$ 锁定焦点 $F$ 和准线方程，再沿着 $B\\to A$ 求出 $|AF|$ 吧！",
    checkpoints: [
      {
        id: "q06-25b-cp-1",
        title: "求焦点 $F$、点 $A$ 与 $|AF|$",
        prompt: "依次报出 $p$、点 $A$ 坐标及 $|AF|$ 的值。",
        expectedKeywords: ["2", "4", "5", "C"],
        successFeedback:
          "完美！$F(1,0),\\,B(-1,4),\\,A(4,4)$，故 $|AF|=|AB|=5$，选 C！",
        diagnostics: {
          missed_condition:
            "点 $F$ 在 $x$ 轴上，令 $y=0$ 得出的是 $\\frac{p}{2}=1$，所以 $p=2$。",
          wrong_model:
            "抛物线上一点到焦点的距离等于它到准线的距离 $x_A+\\frac{p}{2}$。",
          tool_conversion_stuck:
            "准线是 $x=-1$，代入 $y=-2x+2$ 得 $y_B=4$，也就是 $y_A=4$。",
          calculation_slip:
            "$y^2=4x$ 代入 $y=4$ 得 $x_A=4$，加上 $\\frac{p}{2}=1$ 得 $5$。",
        },
      },
    ],
    closingSummary: [
      "直线 $BF$ 与坐标轴的交点直接给出了焦点 $F$ 和参数 $p$。",
      "牢记 $F\\left(\\frac{p}{2},0\\right)$ 与准线 $x=-\\frac{p}{2}$，切勿混淆 $p$ 与 $\\frac{p}{2}$。",
      "求 $|AF|$ 优先用定义 $|AB|=x_A+\\frac{p}{2}$，零开方稳准快。",
    ],
    variantQuestion: "若直线 $BF$ 改为 $y=-x+1$，请口述 $|AF|$ 是多少？",
  },
};
