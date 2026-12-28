/**
 * @file src/data/gaokaoFinale/2025-qg1-math-04.ts
 * @description 2025 年全国一卷数学第 4 题（5 分，单选题 · 正切函数对称中心）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_04: FinaleProblem = {
  id: "2025-qg1-math-04",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 4,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "正切函数图像对称中心的整体代换与平移追踪",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 正切函数性质",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "已知点 $(a,0)\\,(a>0)$ 是函数 $y=2\\tan\\left(x-\\frac{\\pi}{3}\\right)$ 的图像的一个对称中心，则 $a$ 的最小值为（ ）",
    "A. $\\frac{\\pi}{6}$　　B. $\\frac{\\pi}{3}$　　C. $\\frac{\\pi}{2}$　　D. $\\frac{4\\pi}{3}$",
  ].join("\n"),
  officialAnswer: "B. $\\frac{\\pi}{3}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$x-\\frac{\\pi}{3}=\\frac{k\\pi}{2}\\,(k\\in\\mathbb{Z})\\implies x=\\frac{\\pi}{3}+\\frac{k\\pi}{2}$，满足 $a>0$ 的最小值为 $k=0$ 时的 $\\frac{\\pi}{3}$，选 B。",
  deconstruction: {
    primaryMethodLabel: "整体代换法（x-π/3 = kπ/2）",
    visualLinks: [
      {
        label: "正切函数实验室",
        route: "/trig-tangent",
        usageTip: "观察正切曲线的对称中心间距为 $\\frac{\\pi}{2}$（既有零点又有渐近线中点！）。",
        isDedicatedAnimation: false,
      },
      {
        label: "三角图像变换实验室",
        route: "/trig-transform",
        usageTip: "平移 $\\frac{\\pi}{3}$ 验证 $(a,0)$ 对称中心位置。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "正切函数的对称中心公式",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "$y=\\tan u$ 的对称中心为 $\\left(\\frac{k\\pi}{2},0\\right)\\,(k\\in\\mathbb{Z})$，间距是**半个周期** $\\frac{\\pi}{2}$！",
          relatedRoute: "/trig-tangent",
          relatedRouteLabel: "打开正切函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（整体代换 → $k$ 取值枚举）：$a-\\frac{\\pi}{3}=\\frac{k\\pi}{2}\\implies a=\\frac{\\pi}{3}+\\frac{k\\pi}{2}$。试 $k=-1$ 得 $-\\frac{\\pi}{6}<0$（舍），试 $k=0$ 得 $\\frac{\\pi}{3}>0$！",
      ],
      disguises: [
        "最大易错点：不少同学把正切对称中心误记为 $(k\\pi,0)$，漏掉了渐近线与 $x$ 轴的交点 $\\left(\\frac{\\pi}{2}+k\\pi,0\\right)$！",
      ],
    },
    conditionTable: [
      {
        signal: "函数 $y=2\\tan\\left(x-\\frac{\\pi}{3}\\right)$ 的对称中心 $(a,0)$",
        triggeredModel: "整体代换 $u=x-\\frac{\\pi}{3}=\\frac{k\\pi}{2}$",
        hiddenTrap: "正切函数对称中心间隔是 $\\frac{\\pi}{2}$，包含零点与渐近线交点两类。",
        firstAction: "解出通式 $a=\\frac{\\pi}{3}+\\frac{k\\pi}{2}\\,(k\\in\\mathbb{Z})$。",
      },
      {
        signal: "要求 $a>0$ 且取最小值",
        triggeredModel: "整数 $k$ 试值检验",
        hiddenTrap: "别漏检查 $k=-1$（值为 $-\\frac{\\pi}{6}<0$ 不合题意）。",
        firstAction: "取 $k=0$ 得最小值 $a=\\frac{\\pi}{3}$，选 B。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "整体代换写出对称中心通式",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "牢记 $y=\\tan u$ 的对称中心为 $(\\frac{k\\pi}{2},0)$，直接令内层相位等于 $\\frac{k\\pi}{2}$。",
        derivation:
          "因为 $y=\\tan u$ 的对称中心为 $\\left(\\frac{k\\pi}{2},0\\right)\\,(k\\in\\mathbb{Z})$，所以\n$a-\\frac{\\pi}{3}=\\frac{k\\pi}{2}\\implies a=\\frac{\\pi}{3}+\\frac{k\\pi}{2}\\quad(k\\in\\mathbb{Z}).$",
      },
      {
        id: "step-2",
        title: "结合 $a>0$ 确定最小正值",
        scorePoint: "收尾枚举",
        derivation:
          "当 $k=-1$ 时，$a=-\\frac{\\pi}{6}<0$（舍去）；\n当 $k=0$ 时，$a=\\frac{\\pi}{3}>0$。\n故 $a$ 的最小值为 $\\frac{\\pi}{3}$，选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-shift-track",
        title: "图像向右平移 $\\frac{\\pi}{3}$ 追踪原点法",
        perspective: "数形结合 · 图像平移",
        suitableFor: "objective-fast",
        keyIdea:
          "$y=2\\tan x$ 原先在 $x$ 轴上的对称中心为 $\\dots,-\\frac{\\pi}{2},0,\\frac{\\pi}{2},\\pi,\\dots$，整张图向右平移 $\\frac{\\pi}{3}$ 后立刻读出最小正值！",
        derivation:
          "原函数 $y=2\\tan x$ 靠近原点的三个对称中心横坐标为 $-\\frac{\\pi}{2},\\,0,\\,\\frac{\\pi}{2}$。\n图像整体向右平移 $\\frac{\\pi}{3}$ 个单位后，这三个对称中心分别移动到：\n$-\\frac{\\pi}{2}+\\frac{\\pi}{3}=-\\frac{\\pi}{6},\\quad 0+\\frac{\\pi}{3}=\\frac{\\pi}{3},\\quad \\frac{\\pi}{2}+\\frac{\\pi}{3}=\\frac{5\\pi}{6}.$\n显然满足 $a>0$ 的最小值为 $\\frac{\\pi}{3}$，选 B。",
        prosAndCons: "比解不等式更直观，一秒看出不存在落在 $(0,\\frac{\\pi}{3})$ 内的对称中心。",
        visualLinks: [
          {
            label: "正切函数实验室",
            route: "/trig-tangent",
            usageTip: "直观拖动相位平移验证对称中心同步右移 $\\frac{\\pi}{3}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "函数图像左右平移法则（左加右减）",
              textbookModule: "必修第一册 · 第五章 三角函数",
              coreIdea: "$x\\to x-\\frac{\\pi}{3}$ 将整条曲线及所有对称中心向右平移 $\\frac{\\pi}{3}$。",
              relatedRoute: "/trig-tangent",
              relatedRouteLabel: "打开正切函数实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（平移量对比半周期）：$\\frac{\\pi}{3}<\\frac{\\pi}{2}$，所以原本的 $-\\frac{\\pi}{2}$ 移不到正半轴。",
          ],
          disguises: [
            "选项 A（$\\frac{\\pi}{6}$）恰好是 $-\\frac{\\pi}{6}$ 漏看负号后的陷阱值。",
          ],
        },
        conditionTable: [
          {
            signal: "平移变换 $x-\\frac{\\pi}{3}$",
            triggeredModel: "左加右减",
            hiddenTrap: "是向**右**平移 $\\frac{\\pi}{3}$ 而非向左。",
            firstAction: "把 $-\\frac{\\pi}{2},0,\\frac{\\pi}{2}$ 全部加上 $\\frac{\\pi}{3}$。",
          },
          {
            signal: "比较 $-\\frac{\\pi}{6}$ 与 $\\frac{\\pi}{3}$",
            triggeredModel: "最小正值筛选",
            hiddenTrap: "舍去负值 $-\\frac{\\pi}{6}$，防误选 A（$\\frac{\\pi}{6}$）。",
            firstAction: "锁定 $\\frac{\\pi}{3}$，选 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "列出原函数原点附近的对称中心",
            scorePoint: "几何基础",
            derivation: "$y=2\\tan x$ 的相邻对称中心为 $-\\frac{\\pi}{2},\\,0,\\,\\frac{\\pi}{2}$。",
          },
          {
            id: "alt-step-2",
            title: "全体右移 $\\frac{\\pi}{3}$ 读出最小正值",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用图形平移保对称性，直接加上 $\\frac{\\pi}{3}$ 即可读出最小正对称中心横坐标。",
            derivation: "右移后得到 $-\\frac{\\pi}{6},\\,\\frac{\\pi}{3},\\,\\frac{5\\pi}{6}$，故最小正值为 $\\frac{\\pi}{3}$，选 B。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "记准公式", prompt: "$y=\\tan u$ 的对称中心是 $(\\frac{k\\pi}{2},0)$ 而不是 $(k\\pi,0)$！" },
      { level: 2, stage: "试值防负", prompt: "$a=\\frac{\\pi}{3}+\\frac{k\\pi}{2}$ 中，$k=-1$ 为负，最小正值是 $k$ 取多少？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "若将平移改为向左平移 $\\frac{\\pi}{3}$",
      statement: "函数改为 $y=2\\tan\\left(x+\\frac{\\pi}{3}\\right)$。",
      oralRequirement: "只需口述：此时最小正对称中心横坐标 $a$ 是多少？",
      referenceApproach: "$a=-\\frac{\\pi}{3}+\\frac{k\\pi}{2}$，取 $k=1$ 得 $a=\\frac{\\pi}{6}$（此时渐近线与 $x$ 轴交点成为最近对称中心！）。",
    },
  },
  coachScript: {
    openingMessage: "记住正切函数对称中心的间距是半个周期 $\\frac{\\pi}{2}$！令 $a-\\frac{\\pi}{3}=\\frac{k\\pi}{2}$，满足 $a>0$ 的最小值是多少？",
    checkpoints: [
      {
        id: "q04-25a-cp-1",
        title: "求最小正对称中心横坐标",
        prompt: "写出 $a$ 的最小值及对应选项。",
        expectedKeywords: ["π/3", "pi/3", "B"],
        successFeedback: "正确！$k=-1$ 时为 $-\\frac{\\pi}{6}<0$，$k=0$ 时得最小正值 $\\frac{\\pi}{3}$，选 B！",
        diagnostics: {
          missed_condition: "要求 $a>0$，所以 $k=-1$ 得到的 $-\\frac{\\pi}{6}$ 要舍去。",
          wrong_model: "令内层角 $x-\\frac{\\pi}{3}=\\frac{k\\pi}{2}$（间隔 $\\frac{\\pi}{2}$）。",
          tool_conversion_stuck: "图像向右平移 $\\frac{\\pi}{3}$，原点 $(0,0)$ 移到了哪里？",
          calculation_slip: "最小正值为 $\\frac{\\pi}{3}$，不是 $\\frac{\\pi}{6}$。",
        },
      },
    ],
    closingSummary: [
      "正切函数 $y=\\tan u$ 的对称中心是 $(\\frac{k\\pi}{2},0)$，切勿漏掉渐近线交点。",
      "图像平移法“左加右减”可快速验证最小正值区间。",
      "若题目改成 $x+\\frac{\\pi}{3}$，则必须靠 $k=1$ 的渐近线交点给出 $\\frac{\\pi}{6}$！",
    ],
    variantQuestion: "若函数改为 $y=2\\tan(x+\\frac{\\pi}{3})$，请口述最小正值 $a$ 是多少？",
  },
};
