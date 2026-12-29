/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-05.ts
 * @description 2024 年新课标 I 卷数学第 5 题（5 分，单选题 · 圆柱与圆锥侧面积与体积）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_05: FinaleProblem = {
  id: "2024-xkb1-math-05",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 5,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "等底等高圆柱圆锥侧面积相等求体积",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 旋转体表面积与体积",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知圆柱和圆锥的底面半径相等，侧面积相等，且它们的高均为 $\\sqrt{3}$，则圆锥的体积为（ ）",
    "A. $2\\sqrt{3}\\pi$　　B. $3\\sqrt{3}\\pi$　　C. $6\\sqrt{3}\\pi$　　D. $9\\sqrt{3}\\pi$",
  ].join("\n"),
  officialAnswer: "B. $3\\sqrt{3}\\pi$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 3 页双源核对：$l=2h=2\\sqrt{3},\\,r=3,\\,V=3\\sqrt{3}\\pi$，选 B。",
  deconstruction: {
    primaryMethodLabel: "侧面积公式列方程求半径通法",
    visualLinks: [
      {
        label: "旋转体结构特征 3D 实验室",
        route: "/solid-rotation-body",
        usageTip:
          "对比圆柱与圆锥的侧面展开图：矩形 $2\\pi rh$ 与扇形 $\\pi rl$。",
        isDedicatedAnimation: false,
      },
      {
        label: "锥体体积推导实验室",
        route: "/solid-pyramid-derivation",
        usageTip: "回顾圆锥体积公式前的系数 $\\frac{1}{3}$ 由来。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "圆柱与圆锥侧面积及体积公式",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "$S_{\\text{柱侧}}=2\\pi rh$，$S_{\\text{锥侧}}=\\pi rl$，其中圆锥母线 $l=\\sqrt{r^2+h^2}$；体积 $V_{\\text{锥}}=\\frac{1}{3}\\pi r^2 h$。",
          relatedRoute: "/solid-rotation-body",
          relatedRouteLabel: "打开旋转体实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（侧面积相等 → 消去 $\\pi r$）：$2\\pi rh=\\pi rl\\implies l=2h=2\\sqrt{3}$，立得 $r=3$。",
      ],
      disguises: [
        "诱饵项 D（$9\\sqrt{3}\\pi$）正是忘了圆锥体积公式前面的 $\\frac{1}{3}$ 而算成了圆柱体积！",
      ],
    },
    conditionTable: [
      {
        signal: "圆柱和圆锥等底半径 $r$、等高 $h=\\sqrt{3}$、侧面积相等",
        triggeredModel: "侧面公式 $2\\pi rh=\\pi rl$",
        hiddenTrap: "圆锥侧面积是 $\\pi rl$（带母线 $l$，不带高 $h$！）。",
        firstAction: "先约去 $\\pi r$ 得 $l=2h$，再用 $l^2=r^2+h^2$ 求 $r$。",
      },
      {
        signal: "求圆锥体积",
        triggeredModel: "$V=\\frac{1}{3}\\pi r^2 h$",
        hiddenTrap: "千万别漏前面的系数 $\\frac{1}{3}$（选项 D 是诱饵）。",
        firstAction: "代入 $r=3,\\,h=\\sqrt{3}$ 算出 $3\\sqrt{3}\\pi$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由侧面积相等求圆锥母线长 $l$ 与底面半径 $r$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "直接约去共同的 $\\pi r$ 得到黄金比例 $l=2h$，立刻算出 $r=3$。",
        derivation:
          "设底面半径为 $r\\,(r>0)$，圆锥母线长为 $l=\\sqrt{r^2+h^2}$。由侧面积相等得：\n$2\\pi rh=\\pi rl\\implies l=2h.$\n因 $h=\\sqrt{3}$，故 $l=2\\sqrt{3}$，从而 $r=\\sqrt{l^2-h^2}=\\sqrt{12-3}=3$。",
      },
      {
        id: "step-2",
        title: "代入圆锥体积公式求解",
        scorePoint: "收尾计算",
        derivation:
          "$V=\\frac{1}{3}\\pi r^2 h=\\frac{1}{3}\\pi\\times 3^2\\times\\sqrt{3}=3\\sqrt{3}\\pi$，选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-30-60-90",
        title: "轴截面 $30^\\circ$-$60^\\circ$-$90^\\circ$ 特征三角形法",
        perspective: "空间降维 · 特殊角几何",
        suitableFor: "objective-fast",
        timeSavingNote: "零平方根运算，3 秒直读 $r=\\sqrt{3}h=3$。",
        keyIdea:
          "从 $l=2h$ 一眼认出圆锥轴截面的半三角形是 $30^\\circ$-$60^\\circ$-$90^\\circ$ 直角三角形，直角边满足 $r=\\sqrt{3}h=3$！",
        derivation:
          "由 $2\\pi rh=\\pi rl$ 得 $l=2h$。在圆锥轴截面直角三角形中，斜边 $l$ 是高 $h$ 的 $2$ 倍，故母线与底面所成角为 $30^\\circ$，另一条直角边（底面半径）为 $r=\\sqrt{3}h=\\sqrt{3}\\cdot\\sqrt{3}=3$。\n代入体积公式得 $V=\\frac{1}{3}\\pi r^2 h=3\\sqrt{3}\\pi$，选 B。",
        prosAndCons:
          "零开方计算，直观建立“$l=2h\\iff$ 底角 $30^\\circ$”的空间几何反射。",
        visualLinks: [
          {
            label: "旋转体结构特征 3D 实验室",
            route: "/solid-rotation-body",
            usageTip:
              "观察圆锥轴截面等腰三角形的底角为 $30^\\circ$、顶角为 $120^\\circ$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "圆锥轴截面直角三角形关系",
              textbookModule: "必修第二册 · 旋转体结构",
              coreIdea: "高 $h$、底面半径 $r$、母线 $l$ 满足 $l^2=r^2+h^2$。",
              relatedRoute: "/solid-rotation-body",
              relatedRouteLabel: "打开旋转体实验室",
            },
          ],
          stitchingPoints: ["接口 1（$l=2h$）→ 特殊比 $h:r:l=1:\\sqrt{3}:2$。"],
          disguises: [
            "注意最后问的是圆锥体积，不要误填圆柱体积 $9\\sqrt{3}\\pi$。",
          ],
        },
        conditionTable: [
          {
            signal: "等底圆锥与圆柱侧面积相等",
            triggeredModel: "$l=2h$",
            hiddenTrap: "斜边是高 $h$ 的 $2$ 倍，不是半径 $r$ 的 $2$ 倍。",
            firstAction: "写出 $h:r:l=1:\\sqrt{3}:2$，立得 $r=3$。",
          },
          {
            signal: "求圆锥体积",
            triggeredModel: "乘以 $\\frac{1}{3}$",
            hiddenTrap: "警惕诱饵项 $9\\sqrt{3}\\pi$。",
            firstAction: "算出 $3\\sqrt{3}\\pi$，选 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "由 $l=2h$ 识别 $1:\\sqrt{3}:2$ 特征直角三角形",
            scorePoint: "几何洞察",
            isDecisiveMove: true,
            motivation: "用特殊直角三角形三边比替代解方程开平方。",
            derivation:
              "由 $2\\pi rh=\\pi rl$ 得 $l=2h$，故 $r=\\sqrt{3}h=\\sqrt{3}\\times\\sqrt{3}=3$。",
          },
          {
            id: "alt-step-2",
            title: "代入圆锥体积公式",
            scorePoint: "收尾锁定",
            derivation:
              "$V=\\frac{1}{3}\\pi\\times 9\\times\\sqrt{3}=3\\sqrt{3}\\pi$，选 B。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "列侧面积",
        prompt:
          "圆柱侧面积 $2\\pi rh$ 和圆锥侧面积 $\\pi rl$ 相等，约去 $\\pi r$ 得到什么？",
      },
      {
        level: 2,
        stage: "求底半径",
        prompt:
          "已知高 $h=\\sqrt{3}$、母线 $l=2h=2\\sqrt{3}$，底面半径 $r$ 是多少？",
      },
      {
        level: 3,
        stage: "防坑提醒",
        prompt: "圆锥体积公式最前面有个几分之一？千万别选成圆柱体积！",
      },
    ],
    microVariant: {
      title: "继续求圆锥侧面展开图的圆心角",
      statement: "沿用本题算出的 $r=3,\\,l=2\\sqrt{3}$。",
      oralRequirement: "只需口述：圆锥侧面展开扇形的圆心角弧度数是多少？",
      referenceApproach:
        "$\\theta=\\frac{2\\pi r}{l}=\\frac{6\\pi}{2\\sqrt{3}}=\\sqrt{3}\\pi$。",
    },
  },
  coachScript: {
    openingMessage:
      "写出圆柱和圆锥的侧面积相等式，约掉 $\\pi r$ 就秒出 $l$ 和 $r$！圆锥体积是多少？",
    checkpoints: [
      {
        id: "q05-24a-cp-1",
        title: "求底面半径 $r$ 与圆锥体积",
        prompt: "先报出母线 $l$ 和半径 $r$，再写出圆锥体积与选项。",
        expectedKeywords: ["3", "3√3", "B"],
        successFeedback:
          "满分！$l=2\\sqrt{3},\\,r=3$，圆锥体积 $3\\sqrt{3}\\pi$，选 B！",
        diagnostics: {
          missed_condition:
            "题目问的是**圆锥**体积，公式前面别忘 $\\frac{1}{3}$。",
          wrong_model:
            "圆柱侧面积是 $2\\pi rh$，圆锥侧面积是 $\\pi rl$（用母线 $l$）。",
          tool_conversion_stuck:
            "约掉 $\\pi r$ 得 $l=2h=2\\sqrt{3}$，再用 $r=\\sqrt{l^2-h^2}$ 算半径。",
          calculation_slip:
            "$r^2=12-3=9$，$V=\\frac{1}{3}\\pi\\cdot 9\\cdot\\sqrt{3}=3\\sqrt{3}\\pi$。",
        },
      },
    ],
    closingSummary: [
      "等底等高圆柱与圆锥侧面积相等等价于 $l=2h$，即底角为 $30^\\circ$。",
      "由 $1:\\sqrt{3}:2$ 可零开方直读底面半径 $r=\\sqrt{3}h$。",
      "求圆锥体积时刻警惕漏乘 $\\frac{1}{3}$。",
    ],
    variantQuestion:
      "沿用本题 $r=3,\\,l=2\\sqrt{3}$，请口述侧面展开扇形的圆心角弧度数。",
  },
};
