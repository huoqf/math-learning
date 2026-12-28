/**
 * @file src/data/gaokaoFinale/2025-qg1-math-10.ts
 * @description 2025 年全国一卷数学第 10 题（6 分，多选题 · 抛物线焦点弦与准线直角性质）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_10: FinaleProblem = {
  id: "2025-qg1-math-10",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 10,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "抛物线焦点弦通径最小、准线垂足等距与 ∠AEB 恒直角",
  topic: "conic-section",
  topicLabel: "解析几何 · 抛物线焦点弦",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 5–6 页",
  stem: [
    "设抛物线 $C:y^2=6x$ 的焦点为 $F$，过 $F$ 的直线交 $C$ 于 $A,B$ 两点，过 $A$ 作准线 $l:x=-\\frac{3}{2}$ 的垂线，垂足为 $D$；过 $F$ 且垂直于 $AB$ 的直线交 $l$ 于点 $E$，则（ ）",
    "A. $|AD|=|AF|$",
    "B. $|AE|=|AB|$",
    "C. $|AB|\\ge 6$",
    "D. $|AE|\\cdot|BE|\\ge 18$",
  ].join("\n"),
  officialAnswer: "ACD。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 严重印刷错误：第 5 页选项 A 误印为 $|AE|=|AF|$、第 6 页误印为 $|AH|$，真实选项 A 为 $|AD|=|AF|$。当 $m=0$ 时 $|AB|=6,\\,|EF|=3,\\,|AE|=|BE|=3\\sqrt{2}\\neq 6$（B 错）；一般情形 $|AB|=6(1+m^2)\\ge 6$（C 对）、$|AE|\\cdot|BE|=18(1+m^2)^{3/2}\\ge 18$（D 对），选 ACD。",
  deconstruction: {
    primaryMethodLabel: "设 x = my + 3/2 韦达与直角面积法",
    visualLinks: [
      {
        label: "专属动画：抛物线焦点弦与 ∠AEB 恒直角",
        route: "/gaokao-finale-visual?id=2025-qg1-math-10",
        usageTip: "转动焦弦 $AB$，动态验证 $|AD|=|AF|$、$|AB|\\ge 6$、$\\angle AEB=90^\\circ$ 与 $|AE|\\cdot|BE|\\ge 18$！",
        isDedicatedAnimation: true,
      },
      {
        label: "抛物线性质实验室",
        route: "/conic-parabola",
        usageTip: "巩固抛物线定义、焦点弦通径 $2p$ 与准线性质。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "抛物线定义与焦点弦通径最小值",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "抛物线上任意一点到焦点的距离等于到准线的距离（$|AF|=|AD|$）；所有焦点弦中通径最短，$|AB|_{\\min}=2p=6$。",
          relatedRoute: "/conic-parabola",
          relatedRouteLabel: "打开抛物线实验室",
        },
        {
          name: "设 x = my + c 联立与直角三角形面积法",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "证出 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=0$（即 $\\angle AEB=90^\\circ$）后，立刻用 $2S_{\\triangle AEB}=|AE|\\cdot|BE|=|AB|\\cdot|EF|$ 求乘积！",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（通径特值秒排 B）：取 $x=\\frac{3}{2}$ 时，$A(\\frac{3}{2},3),B(\\frac{3}{2},-3),E(-\\frac{3}{2},0)$，一眼算出 $|AB|=6$ 而 $|AE|=3\\sqrt{2}\\neq 6$！",
        "接口 2（$EF$ 垂直 $AB$ → $\\angle AEB=90^\\circ$）：用斜率或向量点积证 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=0$，把乘积 $|AE|\\cdot|BE|$ 变成 $|AB|\\cdot|EF|=18(1+m^2)^{3/2}$！",
      ],
      disguises: [
        "计算陷阱：千万别硬展开 $|AE|$ 与 $|BE|$ 两个根号相乘；只要先发现 $\\angle AEB=90^\\circ$，面积法一行出答案！",
      ],
    },
    conditionTable: [
      {
        signal: "抛物线 $y^2=6x$，焦点 $F(\\frac{3}{2},0)$，准线 $l:x=-\\frac{3}{2}$",
        triggeredModel: "抛物线定义与基本量 $p=3$",
        hiddenTrap: "$2p=6$，故最短焦点弦（通径）长度为 $6$。",
        firstAction: "由抛物线定义直接判 A（$|AD|=|AF|$）正确。",
      },
      {
        signal: "检验 B（$|AE|=|AB|$）与 D（$|AE|\\cdot|BE|\\ge 18$）",
        triggeredModel: "设 $x=my+\\frac{3}{2}$ 韦达 + 面积法",
        hiddenTrap: "当 $m=0$ 时恰好是等腰直角三角形，$|AE|=3\\sqrt{2}\\neq 6$。",
        firstAction: "先代 $m=0$ 秒排 B，再算 $E(-\\frac{3}{2},3m)$ 与 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=0$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由定义判 A，由通径特值排 B 并联立得 C",
        scorePoint: "选项 A/B/C",
        derivation:
          "**A 正确**：$p=3$，焦点 $F(\\frac{3}{2},0)$，准线 $l:x=-\\frac{3}{2}$。由抛物线定义直接得 $|AD|=|AF|$。\n设直线 $AB:x=my+\\frac{3}{2}$，代入 $y^2=6x$ 得 $y^2-6my-9=0$。\n由韦达定理：$y_A+y_B=6m$，$y_A y_B=-9$。\n**C 正确**：$|AB|=x_A+x_B+p=m(y_A+y_B)+2p=6m^2+6=6(1+m^2)\\ge 6$。\n**B 错误**：取 $m=0$，则 $A(\\frac{3}{2},3),\\,B(\\frac{3}{2},-3),\\,E(-\\frac{3}{2},0)$，此时 $|AB|=6$，$|AE|=\\sqrt{3^2+3^2}=3\\sqrt{2}\\neq 6$。",
      },
      {
        id: "step-2",
        title: "证 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=0$ 并用面积法秒证 D",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "硬算 $|AE|\\cdot|BE|$ 会陷入双重根式；利用 $EF\\perp AB$ 算出 $E(-\\frac{3}{2},3m)$ 并验证 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=0$，直接套直角三角形等面积式 $|AE|\\cdot|BE|=|AB|\\cdot|EF|$！",
        derivation:
          "直线 $EF\\perp AB$ 且过 $F(\\frac{3}{2},0)$，方程为 $y=-m(x-\\frac{3}{2})$。令 $x=-\\frac{3}{2}$ 得 $E(-\\frac{3}{2},3m)$，故 $|EF|=3\\sqrt{1+m^2}$。\n计算 $y_E=3m=\\frac{y_A+y_B}{2}$，且：\n$\\overrightarrow{EA}\\cdot\\overrightarrow{EB}=(x_A+\\frac{3}{2})(x_B+\\frac{3}{2})+(y_A-3m)(y_B-3m).$\n利用 $x_A=\\frac{y_A^2}{6},\\,x_B=\\frac{y_B^2}{6}$ 与 $y_Ay_B=-9,\\,y_A+y_B=6m$：\n- $(x_A+\\frac{3}{2})(x_B+\\frac{3}{2})=\\frac{(y_Ay_B)^2}{36}+\\frac{1}{4}(y_A^2+y_B^2)+\\frac{9}{4}=\\frac{9}{4}+\\frac{36m^2+18}{4}+\\frac{9}{4}=9m^2+9$；\n- $(y_A-3m)(y_B-3m)=y_Ay_B-3m(y_A+y_B)+9m^2=-9-18m^2+9m^2=-9m^2-9$。\n两项相加恰为 $0$，即 $\\angle AEB=90^\\circ$！\n于是 $|AE|\\cdot|BE|=2S_{\\triangle AEB}=|AB|\\cdot|EF|=6(1+m^2)\\cdot 3\\sqrt{1+m^2}=18(1+m^2)^{3/2}\\ge 18$，**D 正确**。综上选 ACD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-angle-geom",
        title: "倾斜角焦弦公式与纯几何垂径等腰直角法",
        perspective: "几何直观 · 倾斜角公式",
        suitableFor: "objective-fast",
        keyIdea:
          "牢记抛物线焦点弦公式 $|AB|=\\frac{2p}{\\sin^2\\theta}$ 与“以焦点弦为直径的圆必与准线相切”——$E$ 正好就是切点！",
        derivation:
          "1. **焦弦与通径**：设直线 $AB$ 倾斜角为 $\\theta\\in(0,\\pi)$，则 $|AB|=\\frac{2p}{\\sin^2\\theta}=\\frac{6}{\\sin^2\\theta}\\ge 6$（C 对）。\n2. **切点即 $E$ 点的几何证明**：记 $AB$ 中点为 $M$，过 $M,B$ 分别作准线 $l$ 的垂线，垂足为 $E',D'$。由梯形中位线性质：\n$|ME'|=\\frac{|AD|+|BD'|}{2}=\\frac{|AF|+|BF|}{2}=\\frac{|AB|}{2}=R.$\n故以 $AB$ 为直径的圆与准线 $l$ 相切于 $E'$！因半径 $ME'\\perp l$ 看似不与 $EF$ 同向——实际上因 $E$ 坐标为 $(-\\frac{3}{2},3m)=(-\\frac{3}{2},\\frac{y_A+y_B}{2})=E'$，故 $E$ 与 $E'$ **重合**！\n3. **直径圆周角 $90^\\circ$**：点 $E$ 在以 $AB$ 为直径的圆上，直接得 $\\angle AEB=90^\\circ$！又 $|EF|=\\frac{p}{\\sin\\theta}=\\frac{3}{\\sin\\theta}$，故\n$|AE|\\cdot|BE|=|AB|\\cdot|EF|=\\frac{6}{\\sin^2\\theta}\\cdot\\frac{3}{\\sin\\theta}=\\frac{18}{\\sin^3\\theta}\\ge 18!$",
        prosAndCons: "直接揭示“$E$ 就是以 $AB$ 为直径的圆与准线的切点”这一惊人几何本质，一行得 $\\frac{18}{\\sin^3\\theta}\\ge 18$！",
        visualLinks: [
          {
            label: "专属动画：抛物线焦点弦与 ∠AEB 恒直角",
            route: "/gaokao-finale-visual?id=2025-qg1-math-10",
            usageTip: "拖动 $m$ 亲眼验证 $E$ 始终与 $AB$ 中点 $M$ 等高，且 $\\angle AEB$ 恒为 $90^\\circ$。",
            isDedicatedAnimation: true,
          },
          {
            label: "抛物线性质实验室",
            route: "/conic-parabola",
            usageTip: "复习焦点弦以直径作圆相切于准线的二级结论。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "焦点弦直径圆相切准线定理",
              textbookModule: "选择性必修第一册 · 第三章 抛物线二级结论",
              coreIdea: "以抛物线焦点弦 $AB$ 为直径的圆必与准线相切，切点横纵坐标等于 $AB$ 中点纵坐标投影。",
              relatedRoute: "/conic-parabola",
              relatedRouteLabel: "打开抛物线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$y_E=\\frac{y_A+y_B}{2}$ → 切点重合）：说明 $E$ 恰落在以 $AB$ 为直径的圆上，从而 $\\angle AEB=90^\\circ$。",
          ],
          disguises: [
            "注意大题中不能直接引用二级结论，但小题中用它 5 秒秒杀极其爽快！",
          ],
        },
        conditionTable: [
          {
            signal: "直线 $AB$ 倾斜角为 $\\theta$，过焦点 $F$",
            triggeredModel: "倾斜角焦弦公式 $|AB|=\\frac{2p}{\\sin^2\\theta}$",
            hiddenTrap: "$\\sin\\theta\\in(0,1]$，故 $|AB|\\ge 2p=6$。",
            firstAction: "秒判 C 正确。",
          },
          {
            signal: "高 $|EF|=\\frac{p}{\\sin\\theta}$ 与 $\\angle AEB=90^\\circ$",
            triggeredModel: "直角面积公式 $|AE|\\cdot|BE|=|AB|\\cdot|EF|$",
            hiddenTrap: "分母是 $\\sin^3\\theta$，当 $\\theta=90^\\circ$ 时最小值为 $18$。",
            firstAction: "写出 $\\frac{18}{\\sin^3\\theta}\\ge 18$，秒判 D 正确。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "识别点 $E$ 为以 $AB$ 为直径的圆与准线的切点",
            scorePoint: "几何洞察",
            isDecisiveMove: true,
            motivation: "因 $y_E=3m=\\frac{y_A+y_B}{2}$，点 $E$ 正是中点 $M$ 在准线上的射影，故 $\\angle AEB=90^\\circ$！",
            derivation:
              "由梯形中位线得 $|ME|=\\frac{|AD|+|BD'|}{2}=\\frac{|AF|+|BF|}{2}=\\frac{|AB|}{2}$，故 $\\angle AEB=90^\\circ$。",
          },
          {
            id: "alt-step-2",
            title: "用倾斜角公式秒证 C、D",
            scorePoint: "秒杀收尾",
            derivation:
              "$|AB|=\\frac{6}{\\sin^2\\theta}\\ge 6$（C 对）；$|EF|=\\frac{3}{\\sin\\theta}$，故 $|AE|\\cdot|BE|=|AB|\\cdot|EF|=\\frac{18}{\\sin^3\\theta}\\ge 18$（D 对），选 ACD。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "判 A/B", prompt: "A 直接套抛物线定义！判 B 时不妨令 $AB$ 垂直于 $x$ 轴（通径 $x=\\frac{3}{2}$），算 $|AB|$ 和 $|AE|$ 相等吗？" },
      { level: 2, stage: "证 D 妙招", prompt: "先算出 $E(-\\frac{3}{2},3m)$，检验 $\\overrightarrow{EA}\\cdot\\overrightarrow{EB}$ 等于多少？再用面积法算 $|AE|\\cdot|BE|$！" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "通径临界时求 ∠AEB 与面积",
      statement: "当焦弦 $AB$ 垂直于 $x$ 轴（$m=0$）时。",
      oralRequirement: "只需口述：此时 $\\triangle AEB$ 是什么三角形？面积是多少？",
      referenceApproach: "等腰直角三角形（斜边 $|AB|=6$，高 $|EF|=3$，直角边 $|AE|=|BE|=3\\sqrt{2}$），面积为 $9$。",
    },
  },
  coachScript: {
    openingMessage: "抛物线焦点弦宝藏题！先用定义判断 A，再代入通径特值 $x=\\frac{3}{2}$ 算出 $|AB|$ 和 $|AE|$，由此判断 B 和 C？",
    checkpoints: [
      {
        id: "q10-25a-cp-1",
        title: "通径特值判 A、B、C",
        prompt: "当 $AB$ 垂直于 $x$ 轴时，$|AB|$ 和 $|AE|$ 各是多少？B 对吗？",
        expectedKeywords: ["6", "3√2", "错", "AC"],
        successFeedback: "很准！$|AB|=6$ 而 $|AE|=3\\sqrt{2}\\neq 6$，所以 A、C 对，B 错！",
        diagnostics: {
          missed_condition: "抛物线 $y^2=6x$ 的 $p=3$，焦点 $F(\\frac{3}{2},0)$，准线 $x=-\\frac{3}{2}$。",
          wrong_model: "A 直接是抛物线定义；B 直接代通径 $x=\\frac{3}{2}$ 反例即可排掉。",
          tool_conversion_stuck: "通径端点为 $(\\frac{3}{2},\\pm 3)$，$E(-\\frac{3}{2},0)$，用勾股定理算 $|AE|$？",
          calculation_slip: "$|AE|=\\sqrt{3^2+3^2}=3\\sqrt{2}\\approx 4.24\\neq 6$。",
        },
      },
      {
        id: "q10-25a-cp-2",
        title: "面积法证 D 正确",
        prompt: "证得 $\\angle AEB=90^\\circ$ 后，怎样一步写出 $|AE|\\cdot|BE|$ 的最小值？最终选什么？",
        expectedKeywords: ["ACD", "18", "面积", "EF"],
        successFeedback: "通关！$|AE|\\cdot|BE|=|AB|\\cdot|EF|=18(1+m^2)^{3/2}\\ge 18$，选 ACD！",
        diagnostics: {
          missed_condition: "题干明确给了 $EF\\perp AB$，所以 $EF$ 正好是 $\\triangle AEB$ 斜边上的高！",
          wrong_model: "不要硬乘 $|AE|$ 与 $|BE|$ 两个根号，用直角三角形面积 $2S=|AE|\\cdot|BE|=|AB|\\cdot|EF|$。",
          tool_conversion_stuck: "算出 $|AB|=6(1+m^2)$ 与 $|EF|=3\\sqrt{1+m^2}$ 后相乘得多少？",
          calculation_slip: "$6\\times 3=18$，故最小值为 $18$，选 ACD。",
        },
      },
    ],
    closingSummary: [
      "抛物线焦点弦题先用定义判等距，再代入通径 $m=0$ 特值快速检验选项。",
      "以焦点弦为直径的圆必切准线于 $E$（$y_E=\\frac{y_A+y_B}{2}$），故 $\\angle AEB=90^\\circ$ 恒成立。",
      "遇直角三角形两直角边之积，优先用面积法转化为“斜边 × 高”。",
    ],
    variantQuestion: "当焦弦 $AB$ 垂直于 $x$ 轴时，请口述 $\\triangle AEB$ 是什么三角形、面积是多少？",
  },
};
