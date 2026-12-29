/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-03.ts
 * @description 2024 年新课标 I 卷数学第 3 题（5 分，单选题 · 向量垂直）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_03: FinaleProblem = {
  id: "2024-xkb1-math-03",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 3,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "平面向量垂直坐标求解与完全平方重根几何意义",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 平面向量数量积",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知向量 $\\vec{a}=(0,1)$，$\\vec{b}=(2,x)$，若 $\\vec{b}\\perp(\\vec{b}-4\\vec{a})$，则 $x=$（ ）",
    "A. $-2$　　B. $-1$　　C. $1$　　D. $2$",
  ].join("\n"),
  officialAnswer: "D. $2$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 2 页双源核对：$(x-2)^2=0\\implies x=2$，选 D。",
  deconstruction: {
    primaryMethodLabel: "先求差向量坐标再点积配完全平方法",
    visualLinks: [
      {
        label: "向量数量积实验室",
        route: "/vector-dot-product",
        usageTip:
          "观察 $\\vec{b}=(2,2)$ 与 $\\vec{b}-4\\vec{a}=(2,-2)$ 恰好垂直且等长。",
        isDedicatedAnimation: false,
      },
      {
        label: "向量线性运算实验室",
        route: "/vector-linear",
        usageTip:
          "感受点 $B(2,x)$ 落在以原点和 $A'(0,4)$ 为直径的圆上时与直线 $x=2$ 相切于 $(2,2)$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "向量线性运算、垂直充要条件",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "$\\vec{b}\\perp(\\vec{b}-4\\vec{a})\\iff \\vec{b}\\cdot(\\vec{b}-4\\vec{a})=0$。",
          relatedRoute: "/vector-dot-product",
          relatedRouteLabel: "打开向量数量积实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（垂直方程 → 完全平方）：$4+x(x-4)=x^2-4x+4=(x-2)^2=0$，恰好唯一解 $x=2$！",
      ],
      disguises: [
        "符号易错：别把 $\\vec{b}-4\\vec{a}=(2,x-4)$ 误算成 $(2,x+4)$。",
      ],
    },
    conditionTable: [
      {
        signal: "$\\vec{a}=(0,1),\\,\\vec{b}=(2,x)$",
        triggeredModel: "坐标数乘与减法",
        hiddenTrap: "$4\\vec{a}=(0,4)$，作差后横坐标不变。",
        firstAction: "写出 $\\vec{b}-4\\vec{a}=(2,x-4)$。",
      },
      {
        signal: "$\\vec{b}\\perp(\\vec{b}-4\\vec{a})$",
        triggeredModel: "数量积为零",
        hiddenTrap: "二次方程有重根 $x=2$，唯一对应选项 D。",
        firstAction: "列 $2\\cdot 2+x(x-4)=0$ 并配方求解。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求差向量坐标并列垂直方程",
        scorePoint: "第一步",
        derivation:
          "$\\vec{b}-4\\vec{a}=(2,x)-(0,4)=(2,x-4)$。由 $\\vec{b}\\perp(\\vec{b}-4\\vec{a})$ 得 $2\\times 2+x(x-4)=0$。",
      },
      {
        id: "step-2",
        title: "配成完全平方解出 $x$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "展开后正好是完全平方 $(x-2)^2=0$，唯一锁定正根 $x=2$。",
        derivation: "$x^2-4x+4=0\\iff (x-2)^2=0\\implies x=2$，选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-distribute-circle",
        title: "数量积分配律展开与直径圆相切几何法",
        perspective: "运算律 · 几何轨迹",
        suitableFor: "all",
        keyIdea:
          "由 $|\\vec{b}|^2-4\\vec{a}\\cdot\\vec{b}=0$ 一步得 $4+x^2-4x=0$；几何上即点 $(2,x)$ 在以 $(0,0),(0,4)$ 为直径的圆 $x^2+(y-2)^2=4$ 上，切点唯一为 $(2,2)$！",
        derivation:
          "由 $\\vec{b}\\cdot(\\vec{b}-4\\vec{a})=0$ 展开得 $|\\vec{b}|^2-4\\vec{a}\\cdot\\vec{b}=0$。\n代入坐标得 $(2^2+x^2)-4(0\\cdot 2+1\\cdot x)=0$，即 $x^2-4x+4=0$。\n配方得 $x^2+(x-2)^2$ 对应的圆方程 $2^2+(x-2)^2=4\\implies (x-2)^2=0\\implies x=2$，选 D。",
        prosAndCons:
          "零差向量坐标书写，顺便点透“直径圆与竖直线 $x=2$ 相切”的重根几何本质。",
        visualLinks: [
          {
            label: "向量数量积实验室",
            route: "/vector-dot-product",
            usageTip:
              "拖动终点体会以 $(0,2)$ 为圆心、半径为 $2$ 的直径圆与 $x=2$ 唯一相切。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "数量积分配律与圆的直径角定理",
              textbookModule: "必修第二册 · 向量数量积 + 选择性必修第一册 · 圆",
              coreIdea:
                "若 $\\overrightarrow{OB}\\perp\\overrightarrow{AB}$，则点 $B$ 落在以 $OA$ 为直径的圆上。",
              relatedRoute: "/vector-dot-product",
              relatedRouteLabel: "打开向量数量积实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（直径为 $4$、横坐标为 $2$）：半径恰为 $2$，直线 $x=2$ 与圆相切于 $(2,2)$！",
          ],
          disguises: ["记住直径圆切点即可一秒心算，不必解二次方程。"],
        },
        conditionTable: [
          {
            signal:
              "$\\vec{b}\\cdot(\\vec{b}-4\\vec{a})=0$ 且 $4\\vec{a}=(0,4)$",
            triggeredModel: "以 $(0,0),(0,4)$ 为直径的圆",
            hiddenTrap: "圆心 $(0,2)$，半径 $r=2$。",
            firstAction: "判定点 $(2,x)$ 到圆心 $(0,2)$ 距离等于 $2$。",
          },
          {
            signal: "距离方程 $2^2+(x-2)^2=2^2$",
            triggeredModel: "直接读出 $x=2$",
            hiddenTrap: "唯一切点。",
            firstAction: "锁定 $x=2$，选 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "展开垂直式转化为圆方程",
            scorePoint: "数形转化",
            isDecisiveMove: true,
            motivation:
              "利用 $|\\vec{b}|^2=4\\vec{a}\\cdot\\vec{b}$ 配方看出直径圆与竖直线相切。",
            derivation: "$4+x^2-4x=0\\iff 2^2+(x-2)^2=4$。",
          },
          {
            id: "alt-step-2",
            title: "唯一切点锁定 $x=2$",
            scorePoint: "秒杀收尾",
            derivation: "故 $(x-2)^2=0\\implies x=2$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "算差向量",
        prompt: "先计算 $\\vec{b}-4\\vec{a}=(2,x)-(0,4)$ 等于什么？",
      },
      {
        level: 2,
        stage: "垂直方程",
        prompt:
          "用 $\\vec{b}\\cdot(\\vec{b}-4\\vec{a})=0$ 列出的二次方程可以配成什么完全平方？",
      },
      {
        level: 3,
        stage: "回验",
        prompt: "把 $x=2$ 代回验证 $(2,2)$ 与 $(2,-2)$ 的数量积是否为 $0$？",
      },
    ],
    microVariant: {
      title: "将 $4\\vec{a}$ 改为 $5\\vec{a}$",
      statement: "若条件改为 $\\vec{b}\\perp(\\vec{b}-5\\vec{a})$。",
      oralRequirement: "只需口述：此时 $x$ 有几个解？分别是多少？",
      referenceApproach:
        "$4+x(x-5)=x^2-5x+4=(x-1)(x-4)=0$，有两个解 $x=1$ 或 $x=4$（直线 $x=2$ 割圆）。",
    },
  },
  coachScript: {
    openingMessage:
      "先求 $\\vec{b}-4\\vec{a}$，再用垂直点积为零解出 $x$，答案是哪项？",
    checkpoints: [
      {
        id: "q03-24a-cp-1",
        title: "求解 $x$",
        prompt: "写出垂直方程和最终 $x$ 的值与选项。",
        expectedKeywords: ["2", "D"],
        successFeedback: "秒对！$(x-2)^2=0\\implies x=2$，选 D！",
        diagnostics: {
          missed_condition:
            "注意是 $\\vec{b}-4\\vec{a}$ 不是 $\\vec{b}-\\vec{a}$。",
          wrong_model: "两向量垂直等价于数量积为 $0$。",
          tool_conversion_stuck:
            "写出 $\\vec{b}-4\\vec{a}=(2,x-4)$，再和 $(2,x)$ 做点积。",
          calculation_slip: "$4+x^2-4x=(x-2)^2=0$，故 $x=+2$ 不是 $-2$。",
        },
      },
    ],
    closingSummary: [
      "向量垂直 $\\vec{b}\\perp(\\vec{b}-4\\vec{a})$ 可展开为 $|\\vec{b}|^2=4\\vec{a}\\cdot\\vec{b}$。",
      "几何上该条件等价于端点落在以原点与 $(0,4)$ 为直径的圆上。",
      "完全平方 $(x-2)^2=0$ 对应圆与直线 $x=2$ 相切。",
    ],
    variantQuestion: "若把 $4\\vec{a}$ 改为 $5\\vec{a}$，请口述 $x$ 的全部解。",
  },
};
