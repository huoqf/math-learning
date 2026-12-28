/**
 * @file src/data/gaokaoFinale/2025-qg1-math-07.ts
 * @description 2025 年全国一卷数学第 7 题（5 分，单选题 · 圆上到直线距离为定值的点个数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_07: FinaleProblem = {
  id: "2025-qg1-math-07",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 7,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "圆上到定直线距离为 1 的点恰有 2 个的半径范围",
  topic: "conic-section",
  topicLabel: "解析几何 · 直线与圆",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: [
    "若圆 $x^2+(y+2)^2=r^2\\,(r>0)$ 上到直线 $y=\\sqrt{3}x+2$ 的距离为 $1$ 的点有且仅有 $2$ 个，则 $r$ 的取值范围是（ ）",
    "A. $(0,1)$　　B. $(1,3)$　　C. $(3,+\\infty)$　　D. $(0,+\\infty)$",
  ].join("\n"),
  officialAnswer: "B. $(1,3)$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：圆心 $(0,-2)$ 到直线 $\\sqrt{3}x-y+2=0$ 的距离 $d=\\frac{|0+2+2|}{2}=2$。由恰有 $2$ 个点等价于 $|r-d|<1$，即 $|r-2|<1\\implies 1<r<3$，选 B。",
  deconstruction: {
    primaryMethodLabel: "圆心距临界不等式 |r - d| < 1",
    visualLinks: [
      {
        label: "直线与圆位置关系实验室",
        route: "/line-circle",
        usageTip: "调节圆半径 $r$ 观察两平行线与圆交点总数从 $0\\to 1\\to 2\\to 3\\to 4$ 的临界跃迁。",
        isDedicatedAnimation: false,
      },
      {
        label: "圆的方程实验室",
        route: "/circle-equation",
        usageTip: "确认圆心坐标 $(0,-2)$ 的正负号。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "点到直线距离公式",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "$d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$，圆心 $(0,-2)$ 到 $\\sqrt{3}x-y+2=0$ 的距离为 $2$。",
          relatedRoute: "/line-circle",
          relatedRouteLabel: "打开直线与圆实验室",
        },
        {
          name: "圆上到直线距离为 h 的点数分类模型",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "恰有 $2$ 个点 $\\iff d-h<r<d+h$（即 $|r-d|<h$），对应一条平行线相交、另一条相离。",
          relatedRoute: "/line-circle",
          relatedRouteLabel: "打开直线与圆实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（圆心距 $d=2$ → 双临界）：$r=2-1=1$（恰 $1$ 点），$r=2+1=3$（恰 $3$ 点），中间区间 $(1,3)$ 恰有 $2$ 点！",
      ],
      disguises: [
        "端点陷阱：$r=1$ 时只有 $1$ 个点（内切于近平行线），$r=3$ 时有 $3$ 个点（外切于远平行线），故均为**开区间**。",
      ],
    },
    conditionTable: [
      {
        signal: "圆 $x^2+(y+2)^2=r^2$，直线 $y=\\sqrt{3}x+2$",
        triggeredModel: "点到直线距离公式",
        hiddenTrap: "圆心是 $(0,-2)$ 不是 $(0,2)$，一般式为 $\\sqrt{3}x-y+2=0$。",
        firstAction: "计算圆心距 $d=\\frac{|0-(-2)+2|}{\\sqrt{3+1}}=2$。",
      },
      {
        signal: "距离为 $1$ 的点有且仅有 $2$ 个",
        triggeredModel: "临界不等式 $|r-d|<1$",
        hiddenTrap: "牢记开区间 $(d-1,d+1)$，不包含 $1$ 和 $3$。",
        firstAction: "解 $|r-2|<1$ 得 $1<r<3$，选 B。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "计算圆心 $(0,-2)$ 到直线 $l$ 的距离 $d$",
        scorePoint: "第一步",
        derivation:
          "直线化为一般式 $\\sqrt{3}x-y+2=0$，圆心 $C(0,-2)$ 到直线的距离为：\n$d=\\frac{|\\sqrt{3}\\times 0-(-2)+2|}{\\sqrt{(\\sqrt{3})^2+(-1)^2}}=\\frac{4}{2}=2.$",
      },
      {
        id: "step-2",
        title: "利用恰有 2 点的临界条件求解 $r$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "与已知直线相距为 $1$ 的点落在两条平行直线上；要使这两条平行线与圆共有 $2$ 个交点，必须近线相交（$r>d-1$）、远线相离（$r<d+1$）。",
        derivation:
          "圆上到直线 $l$ 距离为 $1$ 的点恰有 $2$ 个，等价于 $|r-d|<1$，即 $|r-2|<1$，解得 $1<r<3$。\n故选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-parallel-band",
        title: "双平行线带状区域几何法",
        perspective: "数形结合 · 轨道分解",
        suitableFor: "objective-fast",
        keyIdea:
          "到直线 $\\sqrt{3}x-y+2=0$ 距离为 $1$ 的全体点组成两条平行直线 $l_1:\\sqrt{3}x-y+4=0$ 与 $l_2:\\sqrt{3}x-y=0$，分别计算圆心到它们的距离即可！",
        derivation:
          "与 $l$ 平行且距离为 $1$ 的两条直线满足 $\\frac{|C-2|}{2}=1\\implies C=4$ 或 $C=0$，即：\n- 近线 $l_2:\\sqrt{3}x-y=0$，圆心 $C(0,-2)$ 到 $l_2$ 距离 $d_2=\\frac{2}{2}=1$；\n- 远线 $l_1:\\sqrt{3}x-y+4=0$，圆心 $C(0,-2)$ 到 $l_1$ 距离 $d_1=\\frac{6}{2}=3$。\n两线与圆总交点数恰为 $2$，等价于圆与 $l_2$ 相交（$r>1$）且与 $l_1$ 相离（$r<3$），即 $r\\in(1,3)$，选 B！",
        prosAndCons: "无需死背 $|r-d|<h$ 结论，把“距离为定值”直接翻译成两条具体平行线，零记忆负担！",
        visualLinks: [
          {
            label: "直线与圆位置关系实验室",
            route: "/line-circle",
            usageTip: "直观验证 $d_2=1<r<3=d_1$ 时两线与圆恰好产生 $2$ 个交点。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "两平行直线间距离公式",
              textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
              coreIdea: "平行线 $Ax+By+C_1=0$ 与 $Ax+By+C_2=0$ 距离为 $\\frac{|C_1-C_2|}{\\sqrt{A^2+B^2}}$。",
              relatedRoute: "/line-circle",
              relatedRouteLabel: "打开直线与圆实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（点数 = 两平行线交点数之和）：只有 $2+0=2$ 满足恰有 $2$ 点。",
          ],
          disguises: [
            "别漏掉“$r=1$ 时 $1+0=1$，$r=3$ 时 $2+1=3$，$r>3$ 时 $2+2=4$”这几个临界。",
          ],
        },
        conditionTable: [
          {
            signal: "构造距离为 $1$ 的双平行线",
            triggeredModel: "平行线常数偏移 $\\Delta C=\\pm 1\\cdot\\sqrt{A^2+B^2}=\\pm 2$",
            hiddenTrap: "近线与远线到圆心距离分别为 $2-1=1$ 与 $2+1=3$。",
            firstAction: "写出 $l_1,l_2$ 并分别求圆心距 $d_1=3,\\,d_2=1$。",
          },
          {
            signal: "交点总数恰为 $2$",
            triggeredModel: "近线相交且远线相离",
            hiddenTrap: "开区间 $(1,3)$，两端点分别是 $1$ 个点和 $3$ 个点。",
            firstAction: "锁定 $1<r<3$，选 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "写出两平行辅助线并求圆心距",
            scorePoint: "轨迹翻译",
            derivation:
              "到 $l$ 距离为 $1$ 的轨迹为两平行线 $l_1:\\sqrt{3}x-y+4=0$（圆心距 $3$）与 $l_2:\\sqrt{3}x-y=0$（圆心距 $1$）。",
          },
          {
            id: "alt-step-2",
            title: "由交点数和为 2 锁定 $r\\in(1,3)$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "两条平行线与圆各自最多 $2$ 个交点，总交点数为 $2$ 必是近线相交（$2$）且远线相离（$0$）。",
            derivation: "故 $r>d_2=1$ 且 $r<d_1=3$，即 $r\\in(1,3)$，选 B。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "算距离", prompt: "圆心是 $(0,-2)$，它到 $\\sqrt{3}x-y+2=0$ 的距离 $d$ 是多少？" },
      { level: 2, stage: "判点数", prompt: "把 $r$ 从 $0$ 慢慢变大，经过哪两个临界值交点数分别变成 $1$ 个和 $3$ 个？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "改为“有且仅有 3 个点”",
      statement: "沿用本题条件，问距离为 $1$ 的点有且仅有 $3$ 个时 $r$ 等于多少？",
      oralRequirement: "只需口述：$r$ 等于多少？",
      referenceApproach: "近线相交（$2$ 点）、远线相切（$1$ 点），故 $r=d+1=3$。",
    },
  },
  coachScript: {
    openingMessage: "先算圆心 $(0,-2)$ 到直线 $\\sqrt{3}x-y+2=0$ 的距离 $d$，再套用“恰有 $2$ 个点”的半径区间公式！你算出的 $r$ 范围是多少？",
    checkpoints: [
      {
        id: "q07-25a-cp-1",
        title: "算圆心距与半径范围",
        prompt: "写出距离 $d$ 和 $r$ 的取值范围及选项。",
        expectedKeywords: ["(1,3)", "1<r<3", "B", "d=2"],
        successFeedback: "完全正确！$d=2$，$|r-2|<1$ 即 $r\\in(1,3)$，选 B！",
        diagnostics: {
          missed_condition: "圆心坐标是 $(0,-2)$ 不是 $(0,2)$，注意 $(y+2)^2$ 的符号。",
          wrong_model: "恰有 $2$ 个点等价于一条平行线相交、另一条相离，即 $d-1<r<d+1$。",
          tool_conversion_stuck: "$d=\\frac{|0-(-2)+2|}{\\sqrt{3+1}}=\\frac{4}{2}=2$，接下来解 $|r-2|<1$？",
          calculation_slip: "$r=1$ 时只有 $1$ 个点，$r=3$ 时有 $3$ 个点，所以是开区间 $(1,3)$。",
        },
      },
    ],
    closingSummary: [
      "圆上到直线距离为 $h$ 的点数规律：$r<d-h$（$0$ 点）、$=d-h$（$1$ 点）、$(d-h,d+h)$（$2$ 点）、$=d+h$（$3$ 点）、$>d+h$（$4$ 点）。",
      "本质上是两条距已知直线为 $h$ 的平行线与圆的交点数之和。",
      "一般式求点线距离前务必核对圆心符号与 $\\sqrt{A^2+B^2}$。",
    ],
    variantQuestion: "如果题目改为“有且仅有 $3$ 个点”，请口述 $r$ 等于多少？",
  },
};
