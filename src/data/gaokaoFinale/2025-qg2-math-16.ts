/**
 * @file src/data/gaokaoFinale/2025-qg2-math-16.ts
 * @description 2025 年全国二卷数学第 16 题（15 分，解答大题 · 椭圆标准方程与过定点弦面积）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_16: FinaleProblem = {
  id: "2025-qg2-math-16",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 16,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "椭圆过顶点动直线割弦与三角形最大面积临界",
  topic: "conic-section",
  topicLabel: "解析几何 · 椭圆与面积弦长",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages:
    "第 8–9 页（网传 PDF 误顺排为第 13 题且联立等式右侧有笔误，已按解析卷第 13–14 页双源纠偏）",
  stem: [
    "已知椭圆 $C:\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\,(a>b>0)$ 的离心率为 $\\frac{\\sqrt{2}}{2}$，长轴长为 $4$。",
    "(1) 求 $C$ 的方程；",
    "(2) 过点 $(0,-2)$ 的直线 $l$ 与 $C$ 交于 $A,B$ 两点，$O$ 为坐标原点，若 $\\triangle OAB$ 的面积为 $\\sqrt{2}$，求 $|AB|$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $\\frac{x^2}{4}+\\frac{y^2}{2}=1$；",
    "(2) $|AB|=\\sqrt{5}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 13–14 页双源核对：修正网传 PDF 第 8–9 页两处笔误（题号误顺排为第 13 题；第 9 页 $(x_1+x_2)^2-4x_1x_2=2$ 展开行误将右端印为 $=4$）。验算得 $k^2=\\frac{3}{2}$ 唯一取到最大面积 $\\sqrt{2}$ 且 $|AB|=\\sqrt{5}$。",
  deconstruction: {
    primaryMethodLabel: "斜截式联立韦达 + y 轴截距拆底面积法",
    visualLinks: [
      {
        label: "专属动画：椭圆过定点动直线与面积临界",
        route: "/gaokao-finale-visual?id=2025-qg2-math-16",
        usageTip:
          "拖动斜率 $k$ 跨过相切临界 $\\frac{\\sqrt{2}}{2}$ 与面积峰值 $\\frac{\\sqrt{6}}{2}$，实时看到 $|AB|=\\sqrt{5}$！",
        isDedicatedAnimation: true,
      },
      {
        label: "直线与圆锥曲线联立实验室",
        route: "/conic-line",
        usageTip: "对比斜截式与反设法在椭圆韦达联立中的计算量差异。",
        isDedicatedAnimation: false,
      },
      {
        label: "椭圆性质实验室",
        route: "/conic-properties",
        usageTip: "回顾离心率 $e=\\frac{c}{a}$ 与 $a^2=b^2+c^2$ 的基本关系。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "椭圆标准方程与基本量关系",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "长轴长 $2a=4\\implies a=2$，$e=\\frac{c}{a}=\\frac{\\sqrt{2}}{2}\\implies c=\\sqrt{2}$，从而 $b^2=a^2-c^2=2$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开椭圆性质实验室",
        },
        {
          name: "直线与椭圆联立韦达定理及弦长面积",
          textbookModule: "选择性必修第一册 · 第三章 直线与圆锥曲线的位置关系",
          coreIdea:
            "过点 $P(0,-2)$ 的直线与椭圆相交时斜率必存在（$x=0$ 与椭圆交于 $(0,\\pm\\sqrt{2})$ 无法构成 $\\triangle OAB$），用 $|OP|=2$ 作底得 $S_{\\triangle OAB}=|x_1-x_2|$！",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（铅垂直线排除）：直线 $x=0$ 过原点 $O$，此时面积为 $0\\neq\\sqrt{2}$，故可安全设 $l:y=kx-2$。",
        "接口 2（以 $y$ 轴截距为公共底）：$|OP|=2$ 使 $S_{\\triangle OAB}=\\frac{1}{2}\\cdot 2\\cdot|x_1-x_2|=|x_1-x_2|$，无需点到直线距离公式！",
        "接口 3（面积方程变完全平方）：$(2k^2-3)^2=0$ 唯一解出 $k^2=\\frac{3}{2}$，刚好满足 $\\Delta>0$ 且得 $|AB|=\\sqrt{5}$。",
      ],
      disguises: [
        "很多同学直接套 $S=\\frac{1}{2}|AB|\\cdot d$ 再消元，其实 $|AB|$ 里的 $\\sqrt{1+k^2}$ 和 $d=\\frac{2}{\\sqrt{1+k^2}}$ 的分母刚好约掉，只剩下 $|x_1-x_2|$！",
      ],
    },
    conditionTable: [
      {
        signal: "离心率 $\\frac{\\sqrt{2}}{2}$，长轴长 $4$",
        triggeredModel: "椭圆基本量 $(a,b,c)$",
        hiddenTrap: "长轴长是 $2a$ 不是 $a$；$b^2=a^2-c^2$。",
        firstAction:
          "算出 $a=2,\\,c=\\sqrt{2},\\,b^2=2$，写出 $\\frac{x^2}{4}+\\frac{y^2}{2}=1$。",
      },
      {
        signal:
          "过 $(0,-2)$ 的直线与椭圆交于 $A,B$，$S_{\\triangle OAB}=\\sqrt{2}$",
        triggeredModel: "设斜截式 $y=kx-2$ + 联立韦达",
        hiddenTrap:
          "先说明斜率存在（若 $l$ 为 $y$ 轴则 $O,A,B$ 共线，面积为 $0$）；求得 $k^2$ 后必验 $\\Delta>0$。",
        firstAction:
          "联立得 $(1+2k^2)x^2-8kx+4=0$，算 $\\Delta=16(2k^2-1)>0$。",
      },
      {
        signal: "求 $|AB|$（已知 $|x_1-x_2|=\\sqrt{2}$）",
        triggeredModel: "弦长公式 $|AB|=\\sqrt{1+k^2}|x_1-x_2|$",
        hiddenTrap:
          "不用重新算判别式！直接把 $|x_1-x_2|=\\sqrt{2}$ 和 $k^2=\\frac{3}{2}$ 代入即得。",
        firstAction: "计算 $\\sqrt{1+\\frac{3}{2}}\\cdot\\sqrt{2}=\\sqrt{5}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：求椭圆 $C$ 的标准方程",
        scorePoint: "约 4 分",
        derivation:
          "由题意得 $2a=4\\implies a=2$；又 $e=\\frac{c}{a}=\\frac{\\sqrt{2}}{2}\\implies c=\\sqrt{2}$。\n因此 $b^2=a^2-c^2=4-2=2$，故椭圆 $C$ 的方程为 $\\frac{x^2}{4}+\\frac{y^2}{2}=1$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问前半：设斜截式联立并用 $|x_1-x_2|=\\sqrt{2}$ 解 $k^2$",
        scorePoint: "约 7 分",
        isDecisiveMove: true,
        motivation:
          "利用 $|OP|=2$ 把三角形面积直接简化成 $|x_1-x_2|$，绕开繁琐的点到直线距离分母。",
        derivation:
          "若直线 $l$ 斜率不存在，则为 $y$ 轴，此时 $O,A,B$ 三点共线，$S_{\\triangle OAB}=0$，不合题意。故设 $l:y=kx-2$，$A(x_1,y_1),\\,B(x_2,y_2)$。\n联立 $\\begin{cases}y=kx-2,\\\\ x^2+2y^2=4,\\end{cases}$ 消去 $y$ 得：\n$(1+2k^2)x^2-8kx+4=0.$\n由 $\\Delta=64k^2-16(1+2k^2)=16(2k^2-1)>0$，得 $k^2>\\frac{1}{2}$。\n由韦达定理：$x_1+x_2=\\frac{8k}{1+2k^2}$，$x_1x_2=\\frac{4}{1+2k^2}$。\n记点 $P(0,-2)$，则 $S_{\\triangle OAB}=\\frac{1}{2}|OP|\\cdot|x_1-x_2|=|x_1-x_2|=\\sqrt{2}$。\n两边平方得 $(x_1+x_2)^2-4x_1x_2=2$，即\n$\\frac{16(2k^2-1)}{(1+2k^2)^2}=2\\iff 8(2k^2-1)=(1+2k^2)^2\\iff 4k^4-12k^2+9=0\\iff (2k^2-3)^2=0.$\n解得 $k^2=\\frac{3}{2}$（满足 $k^2>\\frac{1}{2}$）。",
      },
      {
        id: "step-3",
        title: "第 (2) 问后半：直接代入弦长公式得 $|AB|$",
        scorePoint: "约 4 分",
        derivation:
          "因为 $|x_1-x_2|=\\sqrt{2}$ 且 $k^2=\\frac{3}{2}$，所以\n$|AB|=\\sqrt{1+k^2}\\cdot|x_1-x_2|=\\sqrt{1+\\frac{3}{2}}\\cdot\\sqrt{2}=\\sqrt{5}.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-inverse-line-amgm",
        title: "反设直线 $x=t(y+2)$ + 基本不等式洞察最大面积",
        perspective: "双法互验 · 最值临界",
        suitableFor: "all",
        keyIdea:
          "反设 $x=t(y+2)$（对应 `.docx` 解析卷思路）得 $S_{\\triangle OAB}=\\frac{4|t|\\sqrt{2-t^2}}{t^2+2}$；把分母拆成 $t^2+2=2t^2+(2-t^2)$ 后用基本不等式即可一步证得 $S_{\\triangle OAB}\\le\\sqrt{2}$，等号恰好在 $2t^2=2-t^2\\iff t^2=\\frac{2}{3}$ 处唯一取到，交叉验证 $k^2=\\frac{3}{2}$ 与 $|AB|=\\sqrt{5}$。",
        derivation:
          "由题设直线 $l$ 的斜率不为 $0$（若 $y=-2$ 则与椭圆无交点），设 $l:x=t(y+2)$。\n联立 $x^2+2y^2=4$ 得 $(t^2+2)y^2+4t^2 y+4t^2-4=0$。\n判别式 $\\Delta=16t^4-4(t^2+2)(4t^2-4)=16(2-t^2)>0\\implies t^2<2$。\n由韦达定理算得 $|y_1-y_2|=\\frac{4\\sqrt{2-t^2}}{t^2+2}$。\n因 $l$ 过 $P(0,-2)$，利用 $|OP|=2$ 与横纵坐标关系得 $S_{\\triangle OAB}=\\frac{1}{2}\\cdot 2\\cdot|t||y_1-y_2|=\\frac{4|t|\\sqrt{2-t^2}}{t^2+2}$。\n因 $t=0$ 时直线为 $x=0$，面积为 $0\\neq\\sqrt{2}$，故 $0<t^2<2$，从而 $2t^2>0$ 且 $2-t^2>0$。\n将分母拆为 $t^2+2=2t^2+(2-t^2)$，由基本不等式得：\n$t^2+2=2t^2+(2-t^2)\\ge 2\\sqrt{2t^2(2-t^2)}=2\\sqrt{2}|t|\\sqrt{2-t^2},$\n因此 $S_{\\triangle OAB}=\\frac{4|t|\\sqrt{2-t^2}}{2t^2+(2-t^2)}\\le\\frac{4|t|\\sqrt{2-t^2}}{2\\sqrt{2}|t|\\sqrt{2-t^2}}=\\sqrt{2}$。\n等号当且仅当 $2t^2=2-t^2\\iff t^2=\\frac{2}{3}$（满足 $0<t^2<2$；亦可通过平方化简 $\\frac{4|t|\\sqrt{2-t^2}}{t^2+2}=\\sqrt{2}\\iff 8t^2(2-t^2)=(t^2+2)^2\\iff 9t^4-12t^2+4=0\\iff (3t^2-2)^2=0$ 等价解得）。\n于是 $|AB|=\\sqrt{1+t^2}|y_1-y_2|=\\sqrt{1+\\frac{2}{3}}\\cdot\\frac{4\\sqrt{4/3}}{8/3}=\\sqrt{\\frac{5}{3}}\\cdot\\sqrt{3}=\\sqrt{5}$。",
        prosAndCons:
          "主路线（斜截式）在求 $S_{\\triangle OAB}=|x_1-x_2|$ 时更短；反设法与主路线互为验算，且能顺手证明 $\\sqrt{2}$ 恰好是 $\\triangle OAB$ 面积的全局最大值。",
        visualLinks: [
          {
            label: "专属动画：椭圆过定点动直线与面积临界",
            route: "/gaokao-finale-visual?id=2025-qg2-math-16",
            usageTip:
              "拖动滑块确认面积曲线在 $k=\\frac{\\sqrt{6}}{2}\\approx 1.225$ 处刚好触及峰值 $\\sqrt{2}$！",
            isDedicatedAnimation: true,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "反设直线方程与韦达弦长",
              textbookModule: "选择性必修第一册 · 直线与圆锥曲线",
              coreIdea:
                "若直线不水平，设为 $x=t(y+2)$ 并消去 $x$；注意先排除水平线 $y=-2$。",
              relatedRoute: "/conic-line",
              relatedRouteLabel: "打开直线与圆锥曲线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$|x_1-x_2|=|t||y_1-y_2|$）：将面积写成完全平方 $(3t^2-2)^2=0$。",
          ],
          disguises: [
            "虽然有两个关于 $y$ 轴对称的斜率 $k=\\pm\\frac{\\sqrt{6}}{2}$，但弦长 $|AB|=\\sqrt{5}$ 是唯一确定的！",
          ],
        },
        conditionTable: [
          {
            signal: "定点 $(0,-2)$ 在椭圆下顶点 $(0,-\\sqrt{2})$ 下方",
            triggeredModel: "反设 $x=t(y+2)$ 并排水平线",
            hiddenTrap: "$y=-2$ 与椭圆相离，故 $k\\neq 0$ 安全合法。",
            firstAction: "消去 $x$ 得 $(t^2+2)y^2+4t^2 y+4t^2-4=0$。",
          },
          {
            signal: "面积方程 $(3t^2-2)^2=0$",
            triggeredModel: "验算 $\\Delta>0$ 并代入弦长",
            hiddenTrap: "$t^2=\\frac{2}{3}<2$ 满足判别式大于零。",
            firstAction: "计算 $\\sqrt{1+t^2}|y_1-y_2|=\\sqrt{5}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "排除水平线并反设 $x=t(y+2)$ 联立椭圆",
            scorePoint: "反设消元",
            derivation:
              "水平线 $y=-2$ 与椭圆无交点，故设 $x=t(y+2)$，联立得 $(t^2+2)y^2+4t^2 y+4t^2-4=0$，由 $\\Delta=16(2-t^2)>0$ 得 $t^2<2$。",
          },
          {
            id: "alt-step-2",
            title:
              "拆分母用基本不等式（互验完全平方）得 $t^2=\\frac{2}{3}$ 并算 $|AB|$",
            scorePoint: "双法互验",
            isDecisiveMove: true,
            motivation:
              "由 $0<t^2<2$ 把分母拆成 $t^2+2=2t^2+(2-t^2)$，既用基本不等式一步证出 $S_{\\triangle OAB}\\le\\sqrt{2}$，又与等价方程 $(3t^2-2)^2=0$ 及斜截式 $k^2=\\frac{3}{2}$ 互为验证。",
            derivation:
              "因 $t^2+2=2t^2+(2-t^2)\\ge 2\\sqrt{2}|t|\\sqrt{2-t^2}$，故 $S_{\\triangle OAB}=\\frac{4|t|\\sqrt{2-t^2}}{t^2+2}\\le\\sqrt{2}$，等号当且仅当 $2t^2=2-t^2\\iff t^2=\\frac{2}{3}$（等价于平方化简 $(3t^2-2)^2=0$，且满足 $0<t^2<2$），从而 $|AB|=\\sqrt{\\frac{5}{3}}\\cdot\\sqrt{3}=\\sqrt{5}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问",
        prompt:
          "由 $2a=4$ 和 $e=\\frac{c}{a}=\\frac{\\sqrt{2}}{2}$，快速求出 $a^2$ 和 $b^2$！",
      },
      {
        level: 2,
        stage: "简化面积",
        prompt:
          "直线过 $y$ 轴上的定点 $P(0,-2)$，把 $\\triangle OAB$ 拆成左右两个三角形，$S_{\\triangle OAB}$ 等于 $|x_1-x_2|$ 的多少倍？",
      },
      {
        level: 3,
        stage: "快速收尾",
        prompt:
          "算出 $k^2=\\frac{3}{2}$ 后，别再重算判别式！直接把 $|x_1-x_2|=\\sqrt{2}$ 代进弦长公式 $|AB|=\\sqrt{1+k^2}|x_1-x_2|$！",
      },
    ],
    microVariant: {
      title: "为何题目刚好规定面积为 $\\sqrt{2}$？",
      statement:
        "在斜截式推导中令 $u=2k^2-1>0$，把面积改写成 $S=\\frac{4\\sqrt{u}}{u+2}$。",
      oralRequirement:
        "只需口述：用基本不等式证明 $S$ 的最大值是多少？什么时候取等？",
      referenceApproach:
        "因 $u+2\\ge 2\\sqrt{2u}$，故 $S\\le\\frac{4\\sqrt{u}}{2\\sqrt{2u}}=\\sqrt{2}$，等号当且仅当 $u=2$ 即 $k^2=\\frac{3}{2}$ 时取到！",
    },
  },
  coachScript: {
    openingMessage:
      "标准椭圆大题！先求出椭圆方程，再想想怎么用定点 $P(0,-2)$ 把面积公式秒简成 $|x_1-x_2|$！",
    checkpoints: [
      {
        id: "q16-25b-cp-1",
        title: "求椭圆方程",
        prompt: "写出椭圆 $C$ 的标准方程。",
        expectedKeywords: ["4", "2", "x^2/4+y^2/2=1"],
        successFeedback: "正确！$\\frac{x^2}{4}+\\frac{y^2}{2}=1$。",
        diagnostics: {
          missed_condition: "长轴长是 $2a=4$，所以 $a=2$，$a^2=4$。",
          wrong_model: "利用 $e=\\frac{c}{a}$ 和 $b^2=a^2-c^2$ 求基本量。",
          tool_conversion_stuck:
            "先算 $c=a\\cdot e=2\\cdot\\frac{\\sqrt{2}}{2}=\\sqrt{2}$。",
          calculation_slip: "$b^2=a^2-c^2=4-2=2$。",
        },
      },
      {
        id: "q16-25b-cp-2",
        title: "联立解斜率并求弦长 $|AB|$",
        prompt: "报出 $k^2$ 的值与最终弦长 $|AB|$。",
        expectedKeywords: ["3/2", "√5"],
        successFeedback:
          "通关！$(2k^2-3)^2=0\\implies k^2=\\frac{3}{2}$，$|AB|=\\sqrt{\\frac{5}{2}}\\cdot\\sqrt{2}=\\sqrt{5}$！",
        diagnostics: {
          missed_condition:
            "设 $y=kx-2$ 前记得一句话排除铅垂直线 $x=0$（此时面积为 $0$）。",
          wrong_model:
            "利用 $|OP|=2$ 得 $S_{\\triangle OAB}=\\frac{1}{2}\\cdot 2\\cdot|x_1-x_2|=|x_1-x_2|=\\sqrt{2}$。",
          tool_conversion_stuck:
            "联立得 $(1+2k^2)x^2-8kx+4=0$，代入 $(x_1+x_2)^2-4x_1x_2=2$。",
          calculation_slip:
            "最后直接用 $|AB|=\\sqrt{1+k^2}|x_1-x_2|=\\sqrt{1+\\frac{3}{2}}\\cdot\\sqrt{2}=\\sqrt{5}$。",
        },
      },
    ],
    closingSummary: [
      "过 $y$ 轴定点 $P(0,b)$ 的三角形面积直接写 $S=\\frac{1}{2}|b|\\cdot|x_1-x_2|$，省掉距离公式。",
      "设斜截式前先一句话排除铅垂直线，解出 $k^2$ 后必验 $\\Delta>0$。",
      "已得 $|x_1-x_2|=\\sqrt{2}$ 时直接乘 $\\sqrt{1+k^2}$ 出弦长，零重复运算。",
    ],
    variantQuestion:
      "试口述：为什么 $\\sqrt{2}$ 恰好是 $\\triangle OAB$ 面积能取到的最大值？",
  },
};
