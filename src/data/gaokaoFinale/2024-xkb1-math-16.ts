/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-16.ts
 * @description 2024 年新课标 I 卷数学第 16 题（15 分，解答大题 · 椭圆方程与定面积直线方程）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_16: FinaleProblem = {
  id: "2024-xkb1-math-16",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 16,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "椭圆标准方程与双定点三角形定面积求弦方程",
  topic: "conic-section",
  topicLabel: "解析几何 · 椭圆与面积求直线",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "已知 $A(0,3)$ 和 $P\\left(3,\\frac{3}{2}\\right)$ 为椭圆 $C:\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\,(a>b>0)$ 上两点。",
    "(1) 求 $C$ 的离心率；",
    "(2) 若过 $P$ 的直线 $l$ 交 $C$ 于另一点 $B$，且 $\\triangle ABP$ 的面积为 $9$，求 $l$ 的方程。",
  ].join("\n"),
  officialAnswer: [
    "(1) $e=\\frac{1}{2}$；",
    "(2) 直线 $l$ 的方程为 $3x-2y-6=0$ 或 $x-2y=0$（即 $y=\\frac{3}{2}x-3$ 或 $y=\\frac{1}{2}x$）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 14–19 页双源核对：修正网传 PDF 第 4 页将 $\\triangle ABP$ 乱码印为 VABP 的笔误；答案 $e=\\frac{1}{2}$ 与两条直线方程经平行线平移法与已知一根拆底法双重验算完全吻合。",
  deconstruction: {
    primaryMethodLabel: "定底 AP 平行线平移求交点 B 法",
    visualLinks: [
      {
        label: "直线与圆锥曲线联立实验室",
        route: "/conic-line",
        usageTip: "对比定底平移法与已知一根联立拆底法的计算量差异。",
        isDedicatedAnimation: false,
      },
      {
        label: "椭圆性质实验室",
        route: "/conic-properties",
        usageTip:
          "验证上顶点 $A(0,3)$、离心率 $\\frac{1}{2}$ 对应椭圆 $\\frac{x^2}{12}+\\frac{y^2}{9}=1$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "椭圆标准方程基本量与上顶点识别",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "点 $A(0,3)$ 恰为椭圆上顶点，瞬间锁死 $b=3$，代入 $P\\left(3,\\frac{3}{2}\\right)$ 解出 $a^2=12$ 与 $e=\\frac{1}{2}$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开椭圆性质实验室",
        },
        {
          name: "平行线距离公式（等积变换找点 $B$）",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "因为 $A,P$ 是**两个定点**，以 $|AP|$ 作底，$S_{\\triangle ABP}=9$ 等价于点 $B$ 落在与直线 $AP$ 平行的两条定直线上！",
          relatedRoute: "/conic-line",
          relatedRouteLabel: "打开直线与圆锥曲线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（面积定值 → 平行线距离）：$|AP|=\\frac{3\\sqrt{5}}{2}$，故 $B$ 到 $AP:x+2y-6=0$ 的距离 $d=\\frac{2S}{|AP|}=\\frac{12\\sqrt{5}}{5}$。",
        "接口 2（一侧有两交点、另一侧无交点）：$x+2y+6=0$ 与椭圆交出 $B(0,-3)$ 和 $B\\left(-3,-\\frac{3}{2}\\right)$；而 $x+2y-18=0$ 的判别式 $\\Delta<0$ 无解！",
      ],
      disguises: [
        "千万别忘了检验另一侧平行线 $x+2y-18=0$ 是否与椭圆相交（解答题必须写明 $\\Delta=-207<0$ 舍去，才能拿满步骤分！）。",
      ],
    },
    conditionTable: [
      {
        signal: "椭圆过 $A(0,3)$ 与 $P\\left(3,\\frac{3}{2}\\right)$",
        triggeredModel: "代入上顶点 $b=3$ 解 $a^2$",
        hiddenTrap:
          "离心率 $e=\\sqrt{1-\\frac{b^2}{a^2}}$，别算成 $\\frac{b}{a}$。",
        firstAction: "得 $b^2=9,\\,a^2=12$，算出 $e=\\frac{1}{2}$。",
      },
      {
        signal: "两定点 $A,P$ 与动点 $B$ 满足 $S_{\\triangle ABP}=9$",
        triggeredModel: "定底 $AP$ + 平行线平移距离公式",
        hiddenTrap: "平行线有**两条**（$AP$ 上下两侧），必须两条都联立检验。",
        firstAction:
          "求出 $AP:x+2y-6=0$ 与距离 $d=\\frac{12\\sqrt{5}}{5}$，设 $x+2y+C=0$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：求椭圆 $C$ 的方程与离心率",
        scorePoint: "约 4 分",
        derivation:
          "将 $A(0,3)$ 代入得 $b=3$（$b^2=9$）。将 $P\\left(3,\\frac{3}{2}\\right)$ 代入得 $\\frac{9}{a^2}+\\frac{9/4}{9}=1\\implies \\frac{9}{a^2}=\\frac{3}{4}\\implies a^2=12$。\n故椭圆方程为 $\\frac{x^2}{12}+\\frac{y^2}{9}=1$，离心率 $e=\\sqrt{1-\\frac{b^2}{a^2}}=\\sqrt{1-\\frac{9}{12}}=\\frac{1}{2}$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：定底 $AP$ 平行线平移求出全部合法点 $B$ 与直线 $l$",
        scorePoint: "约 11 分",
        isDecisiveMove: true,
        motivation:
          "因为 $A,P$ 全是定点，用平行线直接“切”出点 $B$ 的坐标，比硬设过 $P$ 斜率 $k$ 联立去解含参二次方程直观十倍！",
        derivation:
          "直线 $AP$ 的斜率 $k_{AP}=\\frac{3/2-3}{3-0}=-\\frac{1}{2}$，方程为 $x+2y-6=0$。弦长 $|AP|=\\sqrt{3^2+\\left(-\\frac{3}{2}\\right)^2}=\\frac{3\\sqrt{5}}{2}$。\n设点 $B$ 到直线 $AP$ 的距离为 $d$，由 $S_{\\triangle ABP}=\\frac{1}{2}|AP|\\cdot d=9$ 得 $d=\\frac{18}{3\\sqrt{5}/2}=\\frac{12\\sqrt{5}}{5}$。\n设过 $B$ 且平行于 $AP$ 的直线方程为 $x+2y+C=0$，由平行线距离公式：\n$\\frac{|C+6|}{\\sqrt{5}}=\\frac{12\\sqrt{5}}{5}\\implies |C+6|=12\\implies C=6\\text{ 或 }C=-18.$\n1. **当 $C=6$ 时**：联立 $\\begin{cases}x+2y+6=0,\\\\ 3x^2+4y^2=36,\\end{cases}$ 消去 $x$ 得 $3(-2y-6)^2+4y^2=36\\implies 16y^2+72y+72=0\\implies 2y^2+9y+9=0$，解得 $y=-3$ 或 $y=-\\frac{3}{2}$。对应 $B(0,-3)$ 或 $B\\left(-3,-\\frac{3}{2}\\right)$。\n   - 过 $P\\left(3,\\frac{3}{2}\\right)$ 与 $B(0,-3)$ 的直线方程为 $3x-2y-6=0$；\n   - 过 $P\\left(3,\\frac{3}{2}\\right)$ 与 $B\\left(-3,-\\frac{3}{2}\\right)$ 的直线方程为 $x-2y=0$。\n2. **当 $C=-18$ 时**：联立得 $2y^2-27y+117=0$，判别式 $\\Delta=(-27)^2-4\\times 2\\times 117=-207<0$，与椭圆无交点（舍去）。\n综上，直线 $l$ 的方程为 $3x-2y-6=0$ 或 $x-2y=0$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-known-root-vieta",
        title: "过 $P$ 设线利用已知根 $x_P=3$ + $y$ 轴拆底面积法",
        perspective: "联立韦达 · 零开方根号",
        suitableFor: "free-response-rigorous",
        keyIdea:
          "因为直线 $l$ 已知经过椭圆上的点 $P\\left(3,\\frac{3}{2}\\right)$，联立后的二次方程**必有一根 $x_1=3$**！直接用韦达积一步算出 $x_B$，再用 $y$ 轴交点 $Q$ 拆底计算面积，全程零根号！",
        derivation:
          "若直线 $l$ 斜率不存在，则 $l:x=3$，另一交点为 $B\\left(3,-\\frac{3}{2}\\right)$，此时 $|PB|=3$，$A$ 到 $l$ 的距离为 $3$，$S_{\\triangle ABP}=\\frac{1}{2}\\times 3\\times 3=\\frac{9}{2}\\neq 9$，舍去。\n故设 $l:y-\\frac{3}{2}=k(x-3)$，它与 $y$ 轴的交点为 $Q\\left(0,\\frac{3}{2}-3k\\right)$，则 $|AQ|=\\left|3-\\left(\\frac{3}{2}-3k\\right)\\right|=\\frac{3}{2}|2k+1|$。\n联立 $l$ 与椭圆 $3x^2+4y^2=36$，已知 $x_P=3$ 为一根，消去 $y$ 整理得：\n$(3+4k^2)x^2+12k(1-2k)x+36k^2-36k-27=0.$\n由两根之积 $3x_B=\\frac{36k^2-36k-27}{3+4k^2}$ 得 $x_B=\\frac{12k^2-12k-9}{3+4k^2}$。\n从而 $3-x_B=\\frac{6(2k+3)}{3+4k^2}$。由 $y$ 轴拆底面积公式：\n$S_{\\triangle ABP}=\\frac{1}{2}|AQ|\\cdot|3-x_B|=\\frac{9|(2k+1)(2k+3)|}{2(3+4k^2)}=9\\iff |(2k+1)(2k+3)|=2(3+4k^2).$\n- 当 $(2k+1)(2k+3)=2(3+4k^2)$ 时：$4k^2+8k+3=8k^2+6\\implies 4k^2-8k+3=0\\implies (2k-1)(2k-3)=0$，解得 $k=\\frac{1}{2}$ 或 $k=\\frac{3}{2}$；\n- 当 $(2k+1)(2k+3)=-2(3+4k^2)$ 时：$12k^2+8k+9=0$，判别式 $\\Delta=64-432=-368<0$，无实根。\n故直线 $l$ 的方程为 $x-2y=0$ 或 $3x-2y-6=0$。",
        prosAndCons:
          "呼应“已知一根联立韦达”的高考高频套路，全程不出现任何根号；主路线的平行线平移法则在几何直觉与计算简洁度上更胜一筹。",
        visualLinks: [
          {
            label: "直线与圆锥曲线联立实验室",
            route: "/conic-line",
            usageTip:
              "验证两条直线 $y=\\frac{1}{2}x$ 与 $y=\\frac{3}{2}x-3$ 恰分别经过原点与 $(2,0)$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "已知交点韦达降次法与水平宽拆底面积",
              textbookModule: "选择性必修第一册 · 直线与圆锥曲线",
              coreIdea:
                "若直线过曲线上已知点 $P(x_P,y_P)$，可直接用 $x_P\\cdot x_B=\\frac{c}{a}$ 求出另一交点。",
              relatedRoute: "/conic-line",
              relatedRouteLabel: "打开直线与圆锥曲线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$y$ 轴拆底）：$|AQ|$ 与 $|x_P-x_B|$ 的乘积直接等于两倍面积，彻底绕开点到直线距离。",
          ],
          disguises: [
            "绝对值拆成正负两种情况时，负号支恰好 $\\Delta<0$ 无解（正对应平行线 $C=-18$ 与椭圆相离）。",
          ],
        },
        conditionTable: [
          {
            signal: "直线 $l$ 过 $P\\left(3,\\frac{3}{2}\\right)$",
            triggeredModel: "排铅垂线 + 设斜截式 + 已知一根 $x_P=3$",
            hiddenTrap:
              "不要忘了检验铅垂线 $x=3$（面积 $\\frac{9}{2}\\neq 9$）。",
            firstAction:
              "用 $x_B=\\frac{12k^2-12k-9}{3+4k^2}$ 直接算出 $3-x_B$。",
          },
          {
            signal: "绝对值方程 $|(2k+1)(2k+3)|=2(3+4k^2)$",
            triggeredModel: "分正负两支解二次方程",
            hiddenTrap: "负支 $12k^2+8k+9=0$ 判别式为负须写明舍去。",
            firstAction:
              "解正支得 $(2k-1)(2k-3)=0\\implies k=\\frac{1}{2},\\frac{3}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "排除铅垂线并用已知根 $x_P=3$ 表示 $3-x_B$",
            scorePoint: "降次消元",
            isDecisiveMove: true,
            motivation:
              "利用已知交点横坐标 $3$ 直接避开求根公式，把 $x_B$ 写成有理分式。",
            derivation:
              "排铅垂线 $x=3$ 后，由两根之积 $3x_B=\\frac{36k^2-36k-27}{3+4k^2}$ 得 $3-x_B=\\frac{6(2k+3)}{3+4k^2}$。",
          },
          {
            id: "alt-step-2",
            title: "用 $y$ 轴拆底面积公式解出两条直线斜率",
            scorePoint: "分类收尾",
            derivation:
              "解 $|(2k+1)(2k+3)|=2(3+4k^2)$，正支得 $k=\\frac{1}{2}$ 或 $\\frac{3}{2}$，负支 $\\Delta<0$ 无解。故直线为 $x-2y=0$ 或 $3x-2y-6=0$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问",
        prompt:
          "把 $A(0,3)$ 代进椭圆立刻锁定 $b=3$，再代 $P\\left(3,\\frac{3}{2}\\right)$ 算出 $a^2$ 和离心率 $e$！",
      },
      {
        level: 2,
        stage: "平行线转换",
        prompt:
          "$A,P$ 都是定点！算出 $|AP|=\\frac{3\\sqrt{5}}{2}$ 后，点 $B$ 到直线 $AP$ 的距离 $d$ 必须是多少？",
      },
      {
        level: 3,
        stage: "防漏检查",
        prompt:
          "平行线 $x+2y+C=0$ 解出 $C=6$ 和 $C=-18$，别忘了验证哪一条与椭圆无交点！",
      },
    ],
    microVariant: {
      title:
        "观察两解 $B(0,-3)$ 与 $B\\left(-3,-\\frac{3}{2}\\right)$ 的几何对称性",
      statement:
        "沿用本题椭圆方程与两条直线对应的交点 $B_1(0,-3)$、$B_2\\left(-3,-\\frac{3}{2}\\right)$。",
      oralRequirement:
        "只需口述：点 $B_1,B_2$ 分别与题干中哪两个已知点关于原点中心对称？",
      referenceApproach:
        "$B_1(0,-3)$ 与 $A(0,3)$ 关于原点对称，$B_2\\left(-3,-\\frac{3}{2}\\right)$ 与 $P\\left(3,\\frac{3}{2}\\right)$ 关于原点对称，所以两条直线分别过 $(0,0)$ 和椭圆下顶点！",
    },
  },
  coachScript: {
    openingMessage:
      "双定点 $A,P$ 给出定面积 $9$，最爽的思路是以 $|AP|$ 作底找平行线！先求出第 (1) 问的离心率吧！",
    checkpoints: [
      {
        id: "q16-24a-cp-1",
        title: "求椭圆方程与离心率",
        prompt: "写出椭圆标准方程与离心率 $e$。",
        expectedKeywords: ["12", "9", "1/2"],
        successFeedback:
          "正确！$\\frac{x^2}{12}+\\frac{y^2}{9}=1$，离心率 $e=\\frac{1}{2}$！",
        diagnostics: {
          missed_condition: "点 $A(0,3)$ 就是上顶点，所以直接得到 $b=3$。",
          wrong_model:
            "代入 $P\\left(3,\\frac{3}{2}\\right)$ 算出 $a^2=12$，再用 $e=\\sqrt{1-b^2/a^2}$。",
          tool_conversion_stuck:
            "$\\frac{9}{a^2}+\\frac{1}{4}=1\\implies \\frac{9}{a^2}=\\frac{3}{4}$。",
          calculation_slip:
            "$e=\\sqrt{1-\\frac{9}{12}}=\\sqrt{\\frac{1}{4}}=\\frac{1}{2}$。",
        },
      },
      {
        id: "q16-24a-cp-2",
        title: "平行线求两条直线方程",
        prompt:
          "报出点 $B$ 到直线 $AP$ 的距离 $d$，以及两条合法直线 $l$ 的方程。",
        expectedKeywords: ["12√5/5", "x-2y=0", "3x-2y-6=0", "1/2", "3/2"],
        successFeedback:
          "满分通关！平行线 $x+2y+6=0$ 切出 $B(0,-3)$ 与 $B\\left(-3,-\\frac{3}{2}\\right)$，对应直线 $3x-2y-6=0$ 与 $x-2y=0$！",
        diagnostics: {
          missed_condition:
            "解出两条平行线 $C=6$ 和 $C=-18$ 后，务必验证 $C=-18$ 的判别式 $\\Delta<0$ 无解。",
          wrong_model:
            "定底 $|AP|=\\frac{3\\sqrt{5}}{2}$，用 $d=\\frac{2S}{|AP|}$ 转成平行线距离公式。",
          tool_conversion_stuck:
            "直线 $AP$ 为 $x+2y-6=0$，设平行线 $x+2y+C=0$，列 $\\frac{|C+6|}{\\sqrt{5}}=\\frac{12\\sqrt{5}}{5}$。",
          calculation_slip:
            "联立 $x+2y+6=0$ 与椭圆解得 $B(0,-3)$ 与 $B(-3,-3/2)$，分别与 $P(3,3/2)$ 连线。",
        },
      },
    ],
    closingSummary: [
      "两定点一动点给面积时，首选定底平行线平移法，几何直观且免含参联立。",
      "平行线必有两侧两条，解答题务必检验另一侧是否 $\\Delta<0$ 无交点。",
      "注意两点 $B_1,B_2$ 恰为 $A,P$ 关于原点的对称点，验证起来非常清爽。",
    ],
    variantQuestion:
      "试口述：算出的两个点 $B(0,-3)$ 和 $B\\left(-3,-\\frac{3}{2}\\right)$ 分别与哪两个已知点关于原点对称？",
  },
};
