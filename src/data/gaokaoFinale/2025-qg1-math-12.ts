/**
 * @file src/data/gaokaoFinale/2025-qg1-math-12.ts
 * @description 2025 年全国一卷数学第 12 题（5 分，填空题 · 指数曲线切线求参数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_12: FinaleProblem = {
  id: "2025-qg1-math-12",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "指数曲线已知切线方程求参数：导数法与切线放缩法",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 导数几何意义",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 7 页",
  stem:
    "若直线 $y=2x+5$ 是曲线 $y=e^x+x+a$ 的切线，则 $a=\\underline{\\qquad}$。",
  officialAnswer: "$4$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$y'=e^x+1=2\\implies x_0=0$，切点 $(0,5)$ 代入曲线得 $1+0+a=5\\implies a=4$。",
  deconstruction: {
    primaryMethodLabel: "导数斜率定切点法",
    visualLinks: [
      {
        label: "导数与切线实验室",
        route: "/derivative",
        usageTip: "观察切点 $(0,5)$ 处切线斜率与函数值的同步匹配。",
        isDedicatedAnimation: false,
      },
      {
        label: "切线放缩实验室",
        route: "/derivative-tangent-scaling",
        usageTip: "直观验证 $e^x\\ge x+1$ 平移后恰与 $y=2x+5$ 相切于 $x=0$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "导数的几何意义（切点双等式）",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "切点 $(x_0,y_0)$ 同时满足：① $f'(x_0)=k$；② 切点同时在曲线与切线上。",
          relatedRoute: "/derivative",
          relatedRouteLabel: "打开导数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（斜率 → 切点横坐标）：$e^{x_0}+1=2\\implies e^{x_0}=1\\implies x_0=0$。",
      ],
      disguises: [
        "常见粗心：求出 $x_0=0$ 后直接把 $a$ 误算成 $5$，漏掉了 $e^0=1$ 这一项！",
      ],
    },
    conditionTable: [
      {
        signal: "切线斜率 $k=2$，曲线 $y=e^x+x+a$",
        triggeredModel: "求导令 $y'=2$",
        hiddenTrap: "常数 $a$ 求导为 $0$，$x$ 求导为 $1$。",
        firstAction: "解 $e^{x_0}+1=2$ 得 $x_0=0$。",
      },
      {
        signal: "切点在直线 $y=2x+5$ 与曲线上",
        triggeredModel: "代切点双等式",
        hiddenTrap: "别忘 $e^0=1$，不是 $0$！",
        firstAction: "由 $y_0=5=e^0+0+a$ 解得 $a=4$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求导并由斜率 $2$ 锁定切点 $(0,5)$",
        scorePoint: "第一步",
        derivation:
          "设切点为 $(x_0,y_0)$。由 $y'=e^x+1$ 得 $e^{x_0}+1=2$，解得 $x_0=0$。代入切线方程 $y=2x+5$ 得 $y_0=5$，即切点为 $(0,5)$。",
      },
      {
        id: "step-2",
        title: "将切点代入曲线方程解出 $a=4$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "切点是曲线与切线的唯一公共点，直接代入即可解出参数 $a$。",
        derivation:
          "将 $(0,5)$ 代入 $y=e^x+x+a$ 得 $5=e^0+0+a=1+a$，解得 $a=4$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-tangent-scale",
        title: "经典切线放缩 $e^x\\ge x+1$ 平移秒杀法",
        perspective: "不等式放缩 · 零求导",
        suitableFor: "objective-fast",
        keyIdea:
          "对经典不等式 $e^x\\ge x+1$（当且仅当 $x=0$ 取等）两边同加 $x+a$，得 $e^x+x+a\\ge 2x+1+a$，与切线 $2x+5$ 对比立刻得 $1+a=5\\implies a=4$！",
        derivation:
          "由经典切线放缩不等式知对一切 $x\\in\\mathbb{R}$ 恒有 $e^x\\ge x+1$，且当且仅当 $x=0$ 时取等号。\n两边同加 $x+a$ 得：\n$e^x+x+a\\ge 2x+(1+a).$\n故直线 $y=2x+(1+a)$ 是曲线 $y=e^x+x+a$ 的斜率为 $2$ 的唯一切线（因 $y'=e^x+1$ 严格递增）。与 $y=2x+5$ 对比截距得 $1+a=5\\implies a=4$！",
        prosAndCons: "全程免求导草稿，直接把已知曲线拆成 $e^x$ 与线性部分秒出截距。",
        visualLinks: [
          {
            label: "切线放缩实验室",
            route: "/derivative-tangent-scaling",
            usageTip: "直观演示 $e^x\\ge x+1$ 的唯一切点 $(0,1)$ 与平移关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "指数经典切线不等式 $e^x\\ge x+1$",
              textbookModule: "选择性必修第二册 · 第五章 导数的综合应用",
              coreIdea: "曲线 $y=e^x$ 在 $(0,1)$ 处切线即为 $y=x+1$。",
              relatedRoute: "/derivative-tangent-scaling",
              relatedRouteLabel: "打开切线放缩实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（同斜率切线唯一性）：因 $y'=e^x+1$ 单调递增，斜率为 $2$ 的切线只有一条。",
          ],
          disguises: [
            "切记把 $y=2x+5$ 拆成 $(x+1)+(x+4)$，不要拆错常数。",
          ],
        },
        conditionTable: [
          {
            signal: "曲线含 $e^x$ 且切线斜率为 $2=1+1$",
            triggeredModel: "配凑 $e^x\\ge x+1$",
            hiddenTrap: "必须同时确认 $x=0$ 是唯一切点。",
            firstAction: "两边加 $x+a$ 得切线 $y=2x+1+a$。",
          },
          {
            signal: "与 $y=2x+5$ 对比截距",
            triggeredModel: "待定系数相等",
            hiddenTrap: "$1+a=5$ 不是 $a=5$。",
            firstAction: "解得 $a=4$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "由 $e^x\\ge x+1$ 直接构造斜率为 2 的切线",
            scorePoint: "放缩构造",
            isDecisiveMove: true,
            motivation: "利用 $e^x+x+a\\ge 2x+1+a$ 且仅在 $x=0$ 取等，无需解导数方程即得唯一切线！",
            derivation: "因 $y=e^x+x+a$ 的导数严格递增，其斜率为 $2$ 的唯一切线为 $y=2x+1+a$。",
          },
          {
            id: "alt-step-2",
            title: "匹配截距求得 $a=4$",
            scorePoint: "秒杀收尾",
            derivation: "由 $1+a=5$ 得 $a=4$。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "求切点", prompt: "令导数 $y'=e^x+1=2$，解出切点横坐标 $x_0$！" },
      { level: 2, stage: "防粗心", prompt: "切点 $(0,5)$ 代入 $y=e^x+x+a$ 时，别忘了 $e^0=1$！" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "若切线改为 $y=3x+5$",
      statement: "曲线仍为 $y=e^x+x+a$，切线改为 $y=3x+5$。",
      oralRequirement: "只需口述：此时切点横坐标 $x_0$ 是多少？$a$ 等于多少？",
      referenceApproach: "$e^{x_0}+1=3\\implies x_0=\\ln 2$，$y_0=3\\ln 2+5=2+\\ln 2+a\\implies a=2\\ln 2+3$。",
    },
  },
  coachScript: {
    openingMessage: "切线问题抓住“切点双等式”：先令 $y'=e^x+1=2$ 找到切点 $(0,5)$，再代回曲线方程算出的 $a$ 是多少？",
    checkpoints: [
      {
        id: "q12-25a-cp-1",
        title: "求切点与参数 a",
        prompt: "写出切点坐标和参数 $a$ 的值。",
        expectedKeywords: ["4", "(0,5)", "a=4"],
        successFeedback: "秒对！切点为 $(0,5)$，$1+0+a=5\\implies a=4$！",
        diagnostics: {
          missed_condition: "注意 $e^0=1$ 不是 $0$，所以是 $1+a=5$。",
          wrong_model: "先令导数等于切线斜率 $2$ 找切点，再把切点代进原曲线。",
          tool_conversion_stuck: "也可以直接用切线放缩 $e^x+x+a\\ge 2x+1+a$，对比 $2x+5$ 得 $1+a=5$！",
          calculation_slip: "$a=5-1=4$，不是 $5$。",
        },
      },
    ],
    closingSummary: [
      "切线求参永远抓住“斜率相等 $f'(x_0)=k$”与“切点共线 $f(x_0)=kx_0+b$”。",
      "含 $e^x$ 的切线题可直接联想 $e^x\\ge x+1$ 快速核验。",
      "代 $x=0$ 时牢记 $e^0=1$，防漏减 $1$。",
    ],
    variantQuestion: "如果切线改为 $y=3x+5$，请口述切点横坐标 $x_0$ 变成多少？",
  },
};
