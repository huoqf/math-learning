/**
 * @file src/data/gaokaoFinale/2026-qg2-math-11.ts
 * @description 2026 年全国二卷数学第 11 题（6 分，多选小压轴 · 抛物线与等边三角形）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_11: FinaleProblem = {
  id: "2026-qg2-math-11",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 11,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "抛物线过定点动直线与等边三角形面积最小值",
  topic: "conic-section",
  topicLabel: "解析几何 · 抛物线与等边三角形",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 7–9 页",
  stem: [
    "已知抛物线 $E:y^2=8x$，有一斜率 $k\\,(k>0)$ 的直线 $l$ 过点 $(-1,0)$，点 $A$ 在抛物线 $E$ 上，$B,C$ 两点在直线 $l$ 上，且 $\\triangle ABC$ 为等边三角形，则（ ）",
    "A. 抛物线准线方程为 $x=-2$",
    "B. 若 $l$ 与 $E$ 没有公共点，则 $k>\\sqrt{2}$",
    "C. 若 $l$ 与 $E$ 有唯一公共点 $B$，则 $E$ 的焦点在直线 $AB$ 上",
    "D. 当 $k=2$ 时，$\\triangle ABC$ 面积的最小值为 $\\frac{\\sqrt{3}}{15}$",
  ].join("\n"),
  officialAnswer: "ABD。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 9 页的严重错误：原 PDF 解析误将定点 $(-1,0)$ 写作 $(1,0)$，导致 B/C/D 全错并误判为选 AB。严格按原题定点 $(-1,0)$ 验算得 B 正确、C 错误、D 正确，最终答案为 ABD。已与正式出版真题册《核心卷》第 2-1 页及 P012/P014–015 复核确认。",
  deconstruction: {
    primaryMethodLabel: "判别式法 + 点到直线距离配方求高",
    visualLinks: [
      {
        label: "专属动画：抛物线动直线与等边三角形",
        route: "/gaokao-finale-visual?id=2026-qg2-math-11",
        usageTip: "交互拖动斜率 $k$ 与动点 $y_0$，直观检验相切夹角（C 错）与 $k=2$ 最小面积 $\\frac{\\sqrt{3}}{15}$（D 对）。",
        isDedicatedAnimation: true,
      },
      {
        label: "抛物线性质实验室",
        route: "/conic-parabola",
        usageTip: "巩固抛物线焦点、准线与标准方程基本量关系。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "抛物线标准方程、焦点与准线",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "由 $y^2=8x$ 得 $2p=8,\\,p=4$，故焦点 $F(2,0)$，准线 $x=-\\frac{p}{2}=-2$。",
          relatedRoute: "/conic-parabola",
          relatedRouteLabel: "打开抛物线实验室",
        },
        {
          name: "直线与抛物线位置关系判别式",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "联立 $y=k(x+1)$ 与 $y^2=8x$ 得 $k^2x^2+(2k^2-8)x+k^2=0$，用 $\\Delta=64-32k^2$ 的符号直接判断交点个数。",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
        {
          name: "抛物线点到直线距离配方求最值",
          textbookModule: "必修第一册 · 第二章 二次函数与不等式",
          coreIdea:
            "把点 $A$ 设为 $\\left(\\frac{y_0^2}{8},y_0\\right)$，距离公式分子直接化成关于 $y_0$ 的二次函数，配方立得最小高 $h_{\\min}=\\frac{1}{\\sqrt{5}}$。",
          relatedRoute: "/quadratic",
          relatedRouteLabel: "打开二次函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（等边三角形高 → 点到直线距离）：$B,C$ 在直线 $l$ 上且自由滑动，所以 $\\triangle ABC$ 的高恰好等于点 $A$ 到直线 $l$ 的距离 $h$，面积就是 $S=\\frac{\\sqrt{3}}{3}h^2$！",
        "接口 2（切点验证 → 夹角正切）：当直线与抛物线相切（$k=\\sqrt{2}$）时，切点为 $B(1,2\\sqrt{2})$，只需验证直线 $BF$ 与切线 $l$ 的夹角正切是否为 $\\sqrt{3}$（$60^\\circ$）。",
      ],
      disguises: [
        "设而不求误导（选项 D）：很多同学试图联立设出 $B,C$ 坐标再算边长 $|BC|$；其实 $B,C$ 只是直线 $l$ 上的自由点，只要把 $A$ 到 $l$ 的距离 $h$ 最小化，再按 $h=\\frac{\\sqrt{3}}{2}|BC|$ 反推面积就行！",
        "网传解析陷阱：务必认准题干定点是 $(-1,0)$（在抛物线外部），不要看成焦点旁边的 $(1,0)$。",
      ],
    },
    conditionTable: [
      {
        signal: "$E:y^2=8x$，直线 $l$ 过 $(-1,0)$ 斜率 $k>0$",
        triggeredModel: "抛物线基本量 + 联立判别式",
        hiddenTrap: "切线方程为 $y=k(x+1)$ 不是 $y=k(x-1)$；别漏看 $k>0$ 的条件。",
        firstAction: "先判 A 正确（准线 $x=-2$），再联立写出 $k^2x^2+(2k^2-8)x+k^2=0$。",
      },
      {
        signal: "选项 C：唯一交点 $B$，焦点 $F(2,0)$ 是否在直线 $AB$ 上",
        triggeredModel: "切点坐标 + 两直线夹角正切检验",
        hiddenTrap: "若 $F$ 在直线 $AB$ 上，则直线 $BF$ 与 $l$ 的夹角必须是 $60^\\circ$（正切值为 $\\sqrt{3}$）。",
        firstAction: "由 $\\Delta=0$ 得 $k=\\sqrt{2}$，$B(1,2\\sqrt{2})$，计算 $k_{BF}=-2\\sqrt{2}$ 并套夹角正切公式。",
      },
      {
        signal: "选项 D：$k=2$，求等边 $\\triangle ABC$ 面积最小值",
        triggeredModel: "等边面积 $S=\\frac{\\sqrt{3}}{3}h^2$ + 抛物线坐标配方",
        hiddenTrap: "等边三角形边长 $a=\\frac{2}{\\sqrt{3}}h$，故面积 $S=\\frac{\\sqrt{3}}{4}a^2=\\frac{\\sqrt{3}}{3}h^2$，别记错系数。",
        firstAction: "写 $l:2x-y+2=0$，设 $A\\left(\\frac{y_0^2}{8},y_0\\right)$，把距离分子配成完全平方。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "检验选项 A、B、C（准线、判别式与切点夹角）",
        scorePoint: "选项 A/B/C",
        derivation:
          "**选项 A**：由 $y^2=8x$ 得 $p=4$，故焦点 $F(2,0)$，准线 $x=-2$，A 正确。\n**选项 B**：设 $l:y=k(x+1)\\,(k>0)$，联立 $y^2=8x$ 得 $k^2x^2+(2k^2-8)x+k^2=0$。判别式 $\\Delta=(2k^2-8)^2-4k^4=64-32k^2$。无交点等价于 $\\Delta<0\\iff k^2>2$，结合 $k>0$ 得 $k>\\sqrt{2}$，B 正确。\n**选项 C**：唯一交点等价于 $\\Delta=0\\implies k=\\sqrt{2}$（因 $k>0$）。此时方程化为 $2x^2-4x+2=0$，解得 $x_B=1,\\,y_B=2\\sqrt{2}$，即 $B(1,2\\sqrt{2})$。又 $F(2,0)$，故 $k_{BF}=\\frac{0-2\\sqrt{2}}{2-1}=-2\\sqrt{2}$。直线 $l$ 与 $BF$ 的夹角正切值为\n$\\left|\\frac{k-k_{BF}}{1+k\\cdot k_{BF}}\\right|=\\left|\\frac{\\sqrt{2}+2\\sqrt{2}}{1-4}\\right|=\\frac{3\\sqrt{2}}{3}=\\sqrt{2}\\neq\\sqrt{3}.$\n故 $\\angle FBC\\neq 60^\\circ$，焦点 $F$ 不在直线 $AB$ 上，C 错误。",
      },
      {
        id: "step-2",
        title: "检验选项 D：高化距离配方求等边三角形最小面积",
        scorePoint: "选项 D",
        isDecisiveMove: true,
        motivation:
          "因为 $B,C$ 可在直线 $l$ 上任意取点，所以等边 $\\triangle ABC$ 的最小面积只取决于抛物线上点 $A$ 到直线 $l$ 的最小距离 $h_{\\min}$；利用抛物线单变量设点 $A\\left(\\frac{y_0^2}{8},y_0\\right)$，分子秒变二次函数。",
        derivation:
          "当 $k=2$ 时，直线 $l:y=2(x+1)$，即 $2x-y+2=0$。设 $A\\left(\\frac{y_0^2}{8},y_0\\right)$，则点 $A$ 到直线 $l$ 的距离（即 $\\triangle ABC$ 的高）为：\n$h=\\frac{\\left|\\frac{y_0^2}{4}-y_0+2\\right|}{\\sqrt{2^2+(-1)^2}}=\\frac{\\left|\\frac{1}{4}(y_0-2)^2+1\\right|}{\\sqrt{5}}\\ge\\frac{1}{\\sqrt{5}},$\n当且仅当 $y_0=2$（即 $A\\left(\\frac{1}{2},2\\right)$）时取等号。\n对于高为 $h$ 的等边三角形，其面积为 $S=\\frac{\\sqrt{3}}{3}h^2$，故\n$S_{\\min}=\\frac{\\sqrt{3}}{3}\\cdot\\left(\\frac{1}{\\sqrt{5}}\\right)^2=\\frac{\\sqrt{3}}{15}.$\n故 D 正确。综上选 ABD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-parallel-tangent",
        title: "平行切线平移法（导数直接锁最小距离点）",
        perspective: "数形结合 · 切线平移",
        suitableFor: "objective-fast",
        keyIdea:
          "将直线 $l:y=2x+2$ 向上平移至与抛物线 $y^2=8x$ 相切，切点 $A$ 的斜率恰好为 $2$，瞬间定位最近点 $A\\left(\\frac{1}{2},2\\right)$！",
        derivation:
          "在第一象限将抛物线视作 $x=\\frac{y^2}{8}$，对 $y$ 求导得 $\\frac{dx}{dy}=\\frac{y}{4}$。直线 $l:y=2x+2$ 的斜率为 $2$（即 $\\frac{dx}{dy}=\\frac{1}{2}$），令\n$\\frac{y_0}{4}=\\frac{1}{2}\\implies y_0=2,\\qquad x_0=\\frac{2^2}{8}=\\frac{1}{2}.$\n故最近点必为 $A\\left(\\frac{1}{2},2\\right)$！代点到直线距离公式：\n$h_{\\min}=\\frac{|2\\times\\frac{1}{2}-2+2|}{\\sqrt{2^2+(-1)^2}}=\\frac{1}{\\sqrt{5}},\\qquad S_{\\min}=\\frac{\\sqrt{3}}{3}h_{\\min}^2=\\frac{\\sqrt{3}}{15}.$\n切线与平行线间距离即为最小高，验证 D 正确！",
        prosAndCons: "几何意义极强，省去分子配方步骤，直击最近点。",
        visualLinks: [
          {
            label: "专属动画：抛物线动直线与等边三角形",
            route: "/gaokao-finale-visual?id=2026-qg2-math-11",
            usageTip: "拖到 $k=2, y_0=2$ 直观验证高 $h$ 达到最小值 $\\frac{1}{\\sqrt{5}}$。",
            isDedicatedAnimation: true,
          },
          {
            label: "直线与圆锥曲线实验室",
            route: "/conic-line",
            usageTip: "练习平行切线法求曲线上点到定直线的最值。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "平行切线法求点线最值",
              textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
              coreIdea: "曲线到不相交定直线的最近点，必发生在斜率等于定直线的切点处。",
              relatedRoute: "/conic-line",
              relatedRouteLabel: "打开直线与圆锥曲线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（切线斜率 $2$ → 抛物线切点）：在 $y^2=8x$ 中，切点斜率满足 $k_{\\text{切}}=\\frac{4}{y_0}$。",
          ],
          disguises: [
            "也可以设平行线 $2x-y+c=0$ 联立 $\\Delta=0$ 求得 $c=1$，进而用两平行线距离公式 $\\frac{|2-1|}{\\sqrt{5}}=\\frac{1}{\\sqrt{5}}$。",
          ],
        },
        conditionTable: [
          {
            signal: "求抛物线 $y^2=8x$ 到 $2x-y+2=0$ 的最小距离",
            triggeredModel: "平行直线相切法",
            hiddenTrap: "切线方程为 $2x-y+1=0$，需确认它与原直线无交点（即抛物线在直线右侧）。",
            firstAction: "设平行切线 $y=2x+c$ 或利用斜率 $k=\\frac{4}{y_0}=2$ 求切点。",
          },
          {
            signal: "由最小高反推等边三角形最小面积",
            triggeredModel: "公式 $S=\\frac{\\sqrt{3}}{3}h^2$",
            hiddenTrap: "边长 $a=\\frac{2}{\\sqrt{3}}h$，故系数是 $\\frac{\\sqrt{3}}{3}$。",
            firstAction: "代入 $h_{\\min}=\\frac{1}{\\sqrt{5}}$ 得 $S_{\\min}=\\frac{\\sqrt{3}}{15}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用平行切线法定位距离最小点 $A(\\frac{1}{2},2)$",
            scorePoint: "几何洞察",
            isDecisiveMove: true,
            motivation: "不相交抛物线上距直线最近的点必是平行切线的切点，设 $2x-y+c=0$ 即可一步求出。",
            derivation:
              "联立 $y^2=8x$ 与 $2x-y+c=0$ 得 $y^2-4y+4c=0$。令 $\\Delta=16-16c=0$ 得 $c=1$，切点 $A(\\frac{1}{2},2)$。",
          },
          {
            id: "alt-step-2",
            title: "平行线距离公式直接收尾最小面积",
            scorePoint: "收尾计算",
            derivation:
              "$h_{\\min}=\\frac{|2-1|}{\\sqrt{2^2+(-1)^2}}=\\frac{1}{\\sqrt{5}}$，故 $S_{\\min}=\\frac{\\sqrt{3}}{3}h_{\\min}^2=\\frac{\\sqrt{3}}{15}$，D 正确。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "认准定点是 $(-1,0)$！先联立 $y=k(x+1)$ 与 $y^2=8x$，算出判别式 $\\Delta$ 是多少，直接检验 A 和 B。",
      },
      {
        level: 2,
        stage: "证伪 C 选项",
        prompt:
          "唯一交点时 $k=\\sqrt{2}$、$B(1,2\\sqrt{2})$。如果焦点 $F(2,0)$ 在等边三角形的边 $AB$ 上，直线 $BF$ 和 $l$ 的夹角正切值必须等于多少？",
      },
      {
        level: 3,
        stage: "转化面积",
        prompt:
          "选项 D 中 $B,C$ 可在 $l$ 上自由移动，所以高 $h$ 就是抛物线上点 $A\\left(\\frac{y_0^2}{8},y_0\\right)$ 到 $l:2x-y+2=0$ 的距离。配方求 $h_{\\min}$ 后，用 $S=\\frac{\\sqrt{3}}{3}h^2$ 收尾！",
      },
    ],
    microVariant: {
      title: "检查高为 h 的等边三角形面积公式",
      statement:
        "设等边三角形的高为 $h$。",
      oralRequirement:
        "只需口述：边长 $a$ 用 $h$ 怎么表示？面积 $S$ 为什么等于 $\\frac{\\sqrt{3}}{3}h^2$？",
      referenceApproach:
        "由 $h=\\frac{\\sqrt{3}}{2}a$ 得 $a=\\frac{2}{\\sqrt{3}}h$，故面积 $S=\\frac{1}{2}ah=\\frac{1}{2}\\cdot\\frac{2}{\\sqrt{3}}h^2=\\frac{\\sqrt{3}}{3}h^2$。",
    },
  },
  coachScript: {
    openingMessage:
      "先认准题目给的定点是 $(-1,0)$ 不是 $(1,0)$！先自己核对一下选项 A 的准线方程对不对；再联立 $y=k(x+1)\\,(k>0)$ 与 $y^2=8x$，判别式 $\\Delta$ 等于多少？由此判断 B！",
    checkpoints: [
      {
        id: "q11-26b-cp-1",
        title: "判别式判断 B 选项",
        prompt:
          "请写出联立后的判别式 $\\Delta$（用 $k$ 表示），并确定无交点时 $k$ 的范围。",
        expectedKeywords: ["64-32k^2", "k>√2", "√2", "B", "对"],
        successFeedback: "完全正确！$\\Delta=64-32k^2<0$ 且 $k>0$ 给出 $k>\\sqrt{2}$，所以 B 对！",
        diagnostics: {
          missed_condition:
            "记住直线过的是 $(-1,0)$，方程为 $y=k(x+1)$，且题干给了 $k>0$。",
          wrong_model:
            "直线与抛物线无交点等价于消去 $y$ 后的二次方程判别式 $\\Delta<0$。",
          tool_conversion_stuck:
            "展开 $k^2(x+1)^2=8x$ 得 $k^2x^2+(2k^2-8)x+k^2=0$，算一下 $b^2-4ac$？",
          calculation_slip:
            "$(2k^2-8)^2-4k^4=4k^4-32k^2+64-4k^4=64-32k^2$，四次项刚好消掉！",
        },
      },
      {
        id: "q11-26b-cp-2",
        title: "夹角正切证伪 C 选项",
        prompt:
          "唯一交点时 $k=\\sqrt{2}$、$B(1,2\\sqrt{2})$。焦点 $F(2,0)$，直线 $BF$ 与 $l$ 的夹角正切值是多少？由此 C 对吗？",
        expectedKeywords: ["√2", "根号2", "错", "不等于√3", "≠√3"],
        successFeedback: "火眼金睛！正切值是 $\\sqrt{2}\\neq\\sqrt{3}$，夹角不是 $60^\\circ$，所以 C 错！",
        diagnostics: {
          missed_condition:
            "等边三角形的内角必须是 $60^\\circ$，对应的正切值必须是 $\\sqrt{3}$。",
          wrong_model:
            "不用写出 $AB$ 的方程，直接算 $k_{BF}$ 再用两直线夹角正切公式检验是否为 $\\sqrt{3}$。",
          tool_conversion_stuck:
            "$k_{BF}=\\frac{-2\\sqrt{2}}{1}=-2\\sqrt{2}$，代入 $\\left|\\frac{\\sqrt{2}-(-2\\sqrt{2})}{1+\\sqrt{2}(-2\\sqrt{2})}\\right|$？",
          calculation_slip:
            "分子是 $3\\sqrt{2}$，分母是 $|1-4|=3$，相除得 $\\sqrt{2}$ 不是 $\\sqrt{3}$。",
        },
      },
      {
        id: "q11-26b-cp-3",
        title: "高化距离求面积最小值",
        prompt:
          "$k=2$ 时 $l:2x-y+2=0$。设 $A(\\frac{y_0^2}{8},y_0)$，点 $A$ 到 $l$ 的最小距离 $h_{\\min}$ 是多少？面积最小值选 D 吗？",
        expectedKeywords: ["1/√5", "√5/5", "√3/15", "D", "ABD"],
        successFeedback: "通关！$h_{\\min}=\\frac{1}{\\sqrt{5}}$，$S_{\\min}=\\frac{\\sqrt{3}}{3}h_{\\min}^2=\\frac{\\sqrt{3}}{15}$，答案 ABD！",
        diagnostics: {
          missed_condition:
            "注意 $B,C$ 在直线 $l$ 上可以自由滑动，所以高最小面积就最小。",
          wrong_model:
            "千万别联立求 $B,C$ 坐标，直接用点到直线距离公式配关于 $y_0$ 的二次函数。",
          tool_conversion_stuck:
            "分子是 $\\frac{y_0^2}{4}-y_0+2=\\frac{1}{4}(y_0-2)^2+1$，最小值为 $1$，再除以分母 $\\sqrt{5}$？",
          calculation_slip:
            "面积公式是 $S=\\frac{\\sqrt{3}}{3}h^2$，代入 $h^2=\\frac{1}{5}$ 得 $\\frac{\\sqrt{3}}{15}$。",
        },
      },
    ],
    closingSummary: [
      "抛物线切线夹角检验只需套用一次两直线夹角正切公式，对比是否为 $\\sqrt{3}$ 即可。",
      "两点在定直线上自由滑动形成的等边三角形，最小面积直接由第三顶点到定直线的最小距离决定。",
      "抛物线上设点优先用单参数 $\\left(\\frac{y_0^2}{2p},y_0\\right)$，距离分子秒变二次函数。",
    ],
    variantQuestion:
      "若等边三角形的高为 $h$，请口述为什么面积 $S=\\frac{\\sqrt{3}}{3}h^2$？",
  },
};
