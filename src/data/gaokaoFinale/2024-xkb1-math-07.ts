/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-07.ts
 * @description 2024 年新课标 I 卷数学第 7 题（5 分，单选题 · 三角函数图像交点个数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_07: FinaleProblem = {
  id: "2024-xkb1-math-07",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 7,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "不同周期正弦曲线在 [0,2π] 的交点个数判定",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 图像交点与周期",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "当 $x\\in[0,2\\pi]$ 时，曲线 $y=\\sin x$ 与 $y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$ 的交点个数为（ ）",
    "A. $3$　　B. $4$　　C. $6$　　D. $8$",
  ].join("\n"),
  officialAnswer: "C. $6$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 4 页双源核对并严格验算，修正网传 PDF 第 2 页两处严重错误：① 答案框误印为 B（$4$ 个），正确交点个数为 $6$ 个（选 C）；② 题干 $x\\in[0,2\\pi]$ 符号乱码。",
  deconstruction: {
    primaryMethodLabel: "周期对齐五点法作图数交点通法",
    visualLinks: [
      {
        label: "专属动画：双弦交点动态扫描计数",
        route: "/gaokao-finale-visual?id=2024-xkb1-math-07",
        usageTip:
          "拖动扫描线 $x_0$ 从 $0$ 扫到 $2\\pi$，亲眼数出 $3$ 个完整周期内共穿越 $6$ 次！",
        isDedicatedAnimation: true,
      },
      {
        label: "三角函数图像变换实验室",
        route: "/trig-transform",
        usageTip:
          "对比 $T=\\frac{2\\pi}{3}$ 高频波与 $T=2\\pi$ 低频波的振幅和周期关系。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数零点实验室",
        route: "/function-zero",
        usageTip: "体会用极值点正负交替锁定区间内至少一个交点的思想。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "正弦型函数周期、振幅与五点法作图",
          textbookModule: "必修第一册 · 第五章 三角函数的图象与性质",
          coreIdea:
            "$y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$ 的周期为 $\\frac{2\\pi}{3}$，在 $[0,2\\pi]$ 上恰有 $3$ 个完整周期；振幅 $2>1$ 保证每个波峰高于 $1$、波谷低于 $-1$！",
          relatedRoute: "/trig-transform",
          relatedRouteLabel: "打开三角函数图像变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（高频振幅 $2>1$ → 必穿带）：高频波在每个半周期里都要从 $y=2$ 穿到 $y=-2$（或反之），必然穿过夹在 $[-1,1]$ 内的 $y=\\sin x$！",
        "接口 2（检查左右端点防漏/多算）：$x=0$ 与 $x=2\\pi$ 处高频波取 $-1<0=\\sin 0$，两端均不额外多出或少掉交点，严格 $3\\times 2=6$ 个！",
      ],
      disguises: [
        "粗略草图易错：画图不核对 $x=0$ 初值 $2\\sin\\left(-\\frac{\\pi}{6}\\right)=-1$ 和波峰位置 $x=\\frac{2\\pi}{9}$，极易误数成 $4$ 个（选项 B）或 $8$ 个（选项 D）。",
      ],
    },
    conditionTable: [
      {
        signal:
          "高频曲线 $y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$，区间 $[0,2\\pi]$",
        triggeredModel: "周期 $T=\\frac{2\\pi}{3}$ 计数 + 端点检验",
        hiddenTrap:
          "检查初值 $x=0$ 时 $y=-1$（不是 $0$！），终值 $x=2\\pi$ 时同样是 $-1$。",
        firstAction:
          "先标出 $[0,2\\pi]$ 内高频波的 $3$ 个波峰与 $3$ 个波谷横坐标。",
      },
      {
        signal: "慢曲线 $y=\\sin x\\in[-1,1]$ 与振幅 $2$ 的快曲线求交点",
        triggeredModel: "穿越带 $[-1,1]$ 计数",
        hiddenTrap:
          "每个单调半周期至多且恰好穿越 $1$ 次，需确认不会因局部回头而多穿。",
        firstAction:
          "沿 $6$ 段相邻极值区间数出每段恰好 $1$ 个交点，共 $6$ 个。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "计算周期并标出端点与极值点",
        scorePoint: "第一步",
        derivation:
          "函数 $y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$ 的最小正周期为 $T=\\frac{2\\pi}{3}$，在 $[0,2\\pi]$ 上恰有 $3$ 个完整周期。\n左右端点处：$x=0$ 与 $x=2\\pi$ 时，均有 $\\sin x=0$ 而 $2\\sin\\left(3x-\\frac{\\pi}{6}\\right)=-1$，故端点都不是交点。",
      },
      {
        id: "step-2",
        title: "数清 $3$ 个完整周期内的穿越次数",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "快曲线振幅 $2>1$，每一个波峰 $+2$ 都在 $y=\\sin x$ 上方、每一个波谷 $-2$ 都在 $y=\\sin x$ 下方，从端点出发共完成 $6$ 次上下穿越。",
        derivation:
          "令 $3x-\\frac{\\pi}{6}=\\frac{\\pi}{2}+k\\pi\\,(k=0,1,\\dots,5)$，得 $[0,2\\pi]$ 内依次的极值点为：\n$x_k=\\frac{2\\pi}{9}+\\frac{k\\pi}{3}\\quad(k=0,1,2,3,4,5),$\n依次交替取最大值 $+2$（位于 $y=\\sin x$ 上方）和最小值 $-2$（位于 $y=\\sin x$ 下方）。\n再核对首尾：$x=0$ 处快曲线为 $-1<0$，到 $x_0=\\frac{2\\pi}{9}$ 升至 $+2$（第 $1$ 个交点）；经 $x_1\\to x_2\\to x_3\\to x_4\\to x_5$ 依次变号 $5$ 次（第 $2$～$6$ 个交点）；最后从 $x_5=\\frac{17\\pi}{9}$ 的 $-2$ 升至 $x=2\\pi$ 的 $-1<0$（无交点）。共 $6$ 个交点，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-derivative-monotonic",
        title: "差函数极值交替 + 穿越带导数严格单调证明法",
        perspective: "导数严格证明 · 零草图误差",
        suitableFor: "all",
        keyIdea:
          "用差函数 $g(x)=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)-\\sin x$ 的导数证明：只要落在 $|2\\sin(3x-\\frac{\\pi}{6})|\\le 1$ 的穿越带内，$|6\\cos(3x-\\frac{\\pi}{6})|\\ge 3\\sqrt{3}>1\\ge|\\cos x|$，所以每个穿越带内**有且仅有** $1$ 个零点！",
        derivation:
          "令 $g(x)=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)-\\sin x$，则 $g'(x)=6\\cos\\left(3x-\\frac{\\pi}{6}\\right)-\\cos x$。\n任意交点必满足 $\\left|\\sin\\left(3x-\\frac{\\pi}{6}\\right)\\right|=\\frac{|\\sin x|}{2}\\le\\frac{1}{2}$。\n此时必有 $\\left|\\cos\\left(3x-\\frac{\\pi}{6}\\right)\\right|\\ge\\frac{\\sqrt{3}}{2}$，从而\n$\\left|6\\cos\\left(3x-\\frac{\\pi}{6}\\right)\\right|\\ge 3\\sqrt{3}\\approx 5.196>1\\ge|\\cos x|.$\n这意味着在快曲线处于 $[-1,1]$ 的每一段连续区间内，$g'(x)$ 恒严格同号（单调）！\n而在 $[0,2\\pi]$ 内快曲线从 $-1$ 出发经过 $+2,-2,+2,-2,+2,-2$ 回到 $-1$，恰有 $6$ 次穿过 $[-1,1]$ 带，且两端值异号，故**有且仅有 $6$ 个交点**，选 C。",
        prosAndCons:
          "彻底消灭“手绘草图会不会相切多交”的心理顾虑，是绝对严密的满分分析法。",
        visualLinks: [
          {
            label: "专属动画：双弦交点动态扫描计数",
            route: "/gaokao-finale-visual?id=2024-xkb1-math-07",
            usageTip:
              "观察淡色带 $[-1,1]$ 内快曲线极其陡峭，每穿越一次严格只有一个红点交点。",
            isDedicatedAnimation: true,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "导数斜率支配与零点唯一性",
              textbookModule:
                "必修第一册 · 零点存在定理 + 选择性必修第二册 · 导数",
              coreIdea:
                "若在所有可能相交的区间带内 $|f'(x)|>|h'(x)|$，则差函数严格单调无回头重交。",
              relatedRoute: "/function-zero",
              relatedRouteLabel: "打开函数零点实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$|2\\sin(\\cdot)|\\le 1$）→ $|6\\cos(\\cdot)|\\ge 3\\sqrt{3}>1$：导数绝不变号！",
          ],
          disguises: [
            "最后一段 $\\left[\\frac{17\\pi}{9},2\\pi\\right]$ 上快曲线仍在 $[-2,-1]$ 区间，不进入 $y=\\sin x\\in[-\\sin\\frac{\\pi}{9},0]$ 范围，无第 $7$ 个交点！",
          ],
        },
        conditionTable: [
          {
            signal: "交点满足 $2\\sin(3x-\\frac{\\pi}{6})=\\sin x$",
            triggeredModel:
              "缩范围至 $|\\sin(3x-\\frac{\\pi}{6})|\\le\\frac{1}{2}$",
            hiddenTrap: "只看穿越带内的导数即可，不必全区间求导符号。",
            firstAction:
              "算出 $|6\\cos(3x-\\frac{\\pi}{6})|\\ge 3\\sqrt{3}>|\\cos x|$。",
          },
          {
            signal: "统计 $[0,2\\pi]$ 内穿过 $[-1,1]$ 带的段数",
            triggeredModel: "极值点交替变号计数",
            hiddenTrap: "检查首尾端点：$x=0,2\\pi$ 处快曲线都是 $-1$。",
            firstAction: "确认 $6$ 次穿越对应 $6$ 个唯一交点，选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "证明穿越带 $[-1,1]$ 内差函数严格单调",
            scorePoint: "唯一性保障",
            isDecisiveMove: true,
            motivation:
              "用斜率下界 $3\\sqrt{3}>1$ 彻底排除局部回头产生多余交点的可能。",
            derivation:
              "当 $\\left|2\\sin\\left(3x-\\frac{\\pi}{6}\\right)\\right|\\le 1$ 时，$|6\\cos(3x-\\frac{\\pi}{6})|\\ge 3\\sqrt{3}>1\\ge|\\cos x|$，故 $g'(x)$ 恒同号。",
          },
          {
            id: "alt-step-2",
            title: "核对首尾与 $6$ 个极值点得出交点总数",
            scorePoint: "严谨计数",
            derivation:
              "$g(0)=-1<0$，依次在 $x_0,\\dots,x_5$ 处正负交替，末段 $g(2\\pi)=-1<0$，故有且仅有 $6$ 个交点，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "算周期",
        prompt:
          "曲线 $y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$ 的周期是多少？在 $[0,2\\pi]$ 里包含几个完整周期？",
      },
      {
        level: 2,
        stage: "查端点",
        prompt: "把 $x=0$ 和 $x=2\\pi$ 分别代进两条曲线，谁高谁低？",
      },
      {
        level: 3,
        stage: "数穿越",
        prompt:
          "快曲线振幅为 $2$，每个周期里波峰高于 $1$、波谷低于 $-1$，总共穿越 $y=\\sin x$ 几次？",
      },
    ],
    microVariant: {
      title:
        "若将振幅 $2$ 改为 $2\\sin(3x-\\frac{\\pi}{6})+0$ 并在 $[0,4\\pi]$ 上观察",
      statement: "若区间扩大为 $x\\in[0,4\\pi]$，其余不变。",
      oralRequirement: "只需口述：交点总数会变成多少个？",
      referenceApproach:
        "两曲线周期均为 $2\\pi$ 的整数分之一（公共周期 $2\\pi$），$[0,4\\pi]$ 恰为两个完整周期，交点数翻倍为 $12$ 个。",
    },
  },
  coachScript: {
    openingMessage:
      "先算快曲线 $y=2\\sin\\left(3x-\\frac{\\pi}{6}\\right)$ 在 $[0,2\\pi]$ 有几个周期，再查左右端点高度，共有几个交点？",
    checkpoints: [
      {
        id: "q07-24a-cp-1",
        title: "确定周期与交点总数",
        prompt: "报出快曲线周期、端点值及交点个数选项。",
        expectedKeywords: ["2π/3", "6", "C"],
        successFeedback:
          "漂亮！周期 $\\frac{2\\pi}{3}$ 共 $3$ 周期，端点均为 $-1<0$，每个周期穿 $2$ 次共 $6$ 个交点，选 C！",
        diagnostics: {
          missed_condition:
            "别漏查 $x=0$ 和 $x=2\\pi$ 处的初值：$2\\sin(-\\frac{\\pi}{6})=-1<0$。",
          wrong_model:
            "快曲线振幅 $2>1$，每次从波峰到波谷或反向必穿过 $y=\\sin x$。",
          tool_conversion_stuck:
            "把 $3$ 个波峰 $+2$ 和 $3$ 个波谷 $-2$ 按顺序排在 $[0,2\\pi]$ 上数变号次数。",
          calculation_slip:
            "共 $6$ 个极值点从 $-1$ 出发变号 $6$ 次回到 $-1$，对应 $6$ 个交点（选 C）。",
        },
      },
    ],
    closingSummary: [
      "快慢三角波交点数 = 快波在区间内完整穿越 $[-1,1]$ 带的次数。",
      "务必检查左右端点函数值，防止漏算或多算边界交点。",
      "穿越带内快波导数下界 $3\\sqrt{3}>1$ 确保每次穿越唯一不回头。",
    ],
    variantQuestion: "如果把区间扩大到 $[0,4\\pi]$，交点总数会变成多少个？",
  },
};
