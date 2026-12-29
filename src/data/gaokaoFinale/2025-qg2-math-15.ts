/**
 * @file src/data/gaokaoFinale/2025-qg2-math-15.ts
 * @description 2025 年全国二卷数学第 15 题（13 分，解答大题 · 三角恒等变换、值域与单调区间）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_15: FinaleProblem = {
  id: "2025-qg2-math-15",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 15,
  totalScore: 13,
  category: "free-response",
  questionFormat: "free-response",
  title: "余弦平移叠加化一型函数的值域与单调区间",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 恒等变换与函数性质",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages:
    "第 7–8 页（网传 PDF 误顺排为第 12 题且漏印题干函数式，已按解析卷第 12–13 页补齐纠偏）",
  stem: [
    "已知函数 $f(x)=\\cos(2x+\\varphi)\\,(0\\le\\varphi<\\pi)$，$f(0)=\\frac{1}{2}$。",
    "(1) 求 $\\varphi$；",
    "(2) 设函数 $g(x)=f(x)+f\\left(x-\\frac{\\pi}{6}\\right)$，求 $g(x)$ 的值域和单调区间。",
  ].join("\n"),
  officialAnswer: [
    "(1) $\\varphi=\\frac{\\pi}{3}$；",
    "(2) 值域为 $[-\\sqrt{3},\\sqrt{3}]$；单调递增区间为 $\\left[-\\frac{7\\pi}{12}+k\\pi,-\\frac{\\pi}{12}+k\\pi\\right]\\,(k\\in\\mathbb{Z})$（等价写作 $\\left[\\frac{5\\pi}{12}+k\\pi,\\frac{11\\pi}{12}+k\\pi\\right]\\,(k\\in\\mathbb{Z})$），单调递减区间为 $\\left[-\\frac{\\pi}{12}+k\\pi,\\frac{5\\pi}{12}+k\\pi\\right]\\,(k\\in\\mathbb{Z})$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 12–13 页双源核对：补齐网传 PDF 第 7 页漏印的题干解析式 $f(x)=\\cos(2x+\\varphi)\\,(0\\le\\varphi<\\pi),\\,f(0)=\\frac{1}{2}$ 并纠偏顺排题号（原误标为第 12 题，实为第 15 题）；增区间两种写法因周期 $\\pi$ 完全等价。",
  deconstruction: {
    primaryMethodLabel: "两角和余弦展开 + 辅助角公式化一型",
    visualLinks: [
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip:
          "复习两角和余弦展开及辅助角公式 $a\\cos\\theta+b\\sin\\theta$。",
        isDedicatedAnimation: false,
      },
      {
        label: "三角函数图像变换实验室",
        route: "/trig-transform",
        usageTip:
          "输入 $y=\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right)$ 直观核验值域 $[-\\sqrt{3},\\sqrt{3}]$ 与增减区间。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "两角和差公式与辅助角化一型",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "把 $g(x)=\\cos\\left(2x+\\frac{\\pi}{3}\\right)+\\cos 2x$ 展开合并为 $\\frac{3}{2}\\cos 2x-\\frac{\\sqrt{3}}{2}\\sin 2x=\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right)$。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
        {
          name: "整体换元求三角函数单调区间",
          textbookModule: "必修第一册 · 第五章 三角函数的图象与性质",
          coreIdea:
            "令 $u=2x+\\frac{\\pi}{6}$，将 $u$ 分别限制在 $\\cos u$ 的递减区间 $[2k\\pi,\\pi+2k\\pi]$ 与递增区间 $[\\pi+2k\\pi,2\\pi+2k\\pi]$ 反解 $x$。",
          relatedRoute: "/trig-transform",
          relatedRouteLabel: "打开三角函数图像变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（代入 $x-\\frac{\\pi}{6}$ 刚好消初相）：$2\\left(x-\\frac{\\pi}{6}\\right)+\\frac{\\pi}{3}=2x$，第二项化为最简 $\\cos 2x$！",
        "接口 2（整体换元别忘 $+k\\pi$）：解 $2k\\pi\\le 2x+\\frac{\\pi}{6}\\le\\pi+2k\\pi$ 后整体除以 $2$，周期由 $2\\pi$ 变为 $\\pi$。",
      ],
      disguises: [
        "余弦函数的单调性与正弦相反：$[2k\\pi,\\pi+2k\\pi]$ 是**递减**区间，写反就会整问丢分；且结尾必须注明 $k\\in\\mathbb{Z}$！",
      ],
    },
    conditionTable: [
      {
        signal: "$f(0)=\\frac{1}{2}$ 且 $0\\le\\varphi<\\pi$",
        triggeredModel: "余弦在 $[0,\\pi)$ 严格递减",
        hiddenTrap:
          "$\\cos\\varphi=\\frac{1}{2}$ 在 $[0,\\pi)$ 内只有唯一解 $\\frac{\\pi}{3}$（无 $-\\frac{\\pi}{3}$）。",
        firstAction:
          "由 $\\cos\\varphi=\\frac{1}{2}$ 唯一确定 $\\varphi=\\frac{\\pi}{3}$。",
      },
      {
        signal: "$g(x)=f(x)+f\\left(x-\\frac{\\pi}{6}\\right)$",
        triggeredModel: "展开合并 + 辅助角公式",
        hiddenTrap:
          "注意 $2\\left(x-\\frac{\\pi}{6}\\right)=2x-\\frac{\\pi}{3}$，展开括号别漏乘系数 $2$。",
        firstAction:
          "写出 $g(x)=\\cos\\left(2x+\\frac{\\pi}{3}\\right)+\\cos 2x$ 并化简。",
      },
      {
        signal: "求值域和单调区间",
        triggeredModel: "整体换元法",
        hiddenTrap:
          "余弦递减对应 $[2k\\pi,\\pi+2k\\pi]$；记得写全 $k\\in\\mathbb{Z}$ 且用闭区间或开区间一致。",
        firstAction: "先写值域 $[-\\sqrt{3},\\sqrt{3}]$，再分别解增减不等式。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由 $f(0)=\\frac{1}{2}$ 确定 $\\varphi$",
        scorePoint: "约 3 分",
        derivation:
          "由题意得 $f(0)=\\cos\\varphi=\\frac{1}{2}$。因为 $0\\le\\varphi<\\pi$，且 $\\cos\\varphi$ 在 $[0,\\pi]$ 上单调递减，所以 $\\varphi=\\frac{\\pi}{3}$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问前半：展开并用辅助角公式化一型",
        scorePoint: "约 5 分",
        isDecisiveMove: true,
        motivation:
          "代入 $x-\\frac{\\pi}{6}$ 恰好消去第二项初相，只展开第一项即可合成单一余弦函数，一举通杀值域与单调性。",
        derivation:
          "由 (1) 知 $f(x)=\\cos\\left(2x+\\frac{\\pi}{3}\\right)$，故\n$g(x)=\\cos\\left(2x+\\frac{\\pi}{3}\\right)+\\cos\\left[2\\left(x-\\frac{\\pi}{6}\\right)+\\frac{\\pi}{3}\\right]=\\cos\\left(2x+\\frac{\\pi}{3}\\right)+\\cos 2x$\n$=\\left(\\frac{1}{2}\\cos 2x-\\frac{\\sqrt{3}}{2}\\sin 2x\\right)+\\cos 2x=\\frac{3}{2}\\cos 2x-\\frac{\\sqrt{3}}{2}\\sin 2x$\n$=\\sqrt{3}\\left(\\frac{\\sqrt{3}}{2}\\cos 2x-\\frac{1}{2}\\sin 2x\\right)=\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right).$",
      },
      {
        id: "step-3",
        title: "第 (2) 问后半：求值域与单调增减区间",
        scorePoint: "约 5 分",
        derivation:
          "因为 $\\cos\\left(2x+\\frac{\\pi}{6}\\right)\\in[-1,1]$，所以 $g(x)$ 的值域为 $[-\\sqrt{3},\\sqrt{3}]$。\n- **单调递增区间**：令 $-\\pi+2k\\pi\\le 2x+\\frac{\\pi}{6}\\le 2k\\pi\\,(k\\in\\mathbb{Z})$，解得 $-\\frac{7\\pi}{12}+k\\pi\\le x\\le -\\frac{\\pi}{12}+k\\pi\\,(k\\in\\mathbb{Z})$（等价于 $\\left[\\frac{5\\pi}{12}+k\\pi,\\frac{11\\pi}{12}+k\\pi\\right],\\,k\\in\\mathbb{Z}$）。\n- **单调递减区间**：令 $2k\\pi\\le 2x+\\frac{\\pi}{6}\\le \\pi+2k\\pi\\,(k\\in\\mathbb{Z})$，解得 $-\\frac{\\pi}{12}+k\\pi\\le x\\le \\frac{5\\pi}{12}+k\\pi\\,(k\\in\\mathbb{Z})$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-symmetric-midangle",
        title: "对称中角拆角化简法（一步消去正弦项）",
        perspective: "对称换元 · 零辅助角",
        suitableFor: "all",
        timeSavingNote: "少做两步通分与辅助角逆推，极低出错率。",
        keyIdea:
          "观察两个角 $2x+\\frac{\\pi}{3}$ 与 $2x$ 关于中角 $t=2x+\\frac{\\pi}{6}$ 恰好对称，改写成 $\\cos\\left(t+\\frac{\\pi}{6}\\right)+\\cos\\left(t-\\frac{\\pi}{6}\\right)$ 后正弦交叉项瞬间抵消！",
        derivation:
          "设中角 $t=2x+\\frac{\\pi}{6}$，则 $2x+\\frac{\\pi}{3}=t+\\frac{\\pi}{6}$、$2x=t-\\frac{\\pi}{6}$。\n分别用课标内两角和、两角差余弦公式展开：\n$g(x)=\\cos\\left(t+\\frac{\\pi}{6}\\right)+\\cos\\left(t-\\frac{\\pi}{6}\\right)$\n$=\\left(\\cos t\\cos\\frac{\\pi}{6}-\\sin t\\sin\\frac{\\pi}{6}\\right)+\\left(\\cos t\\cos\\frac{\\pi}{6}+\\sin t\\sin\\frac{\\pi}{6}\\right)$\n$=2\\cos t\\cos\\frac{\\pi}{6}=2\\cdot\\frac{\\sqrt{3}}{2}\\cos\\left(2x+\\frac{\\pi}{6}\\right)=\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right).$\n后续值域与单调区间同主路线一致。",
        prosAndCons:
          "完全不需凑辅助角系数 $\\sqrt{(3/2)^2+(-\\sqrt{3}/2)^2}=\\sqrt{3}$，一步精准出标准形式。",
        visualLinks: [
          {
            label: "三角函数图像变换实验室",
            route: "/trig-transform",
            usageTip:
              "观察对称叠加两列同频余弦波的合振幅恰好为 $2\\cos\\frac{\\pi}{6}=\\sqrt{3}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "对称中角与两角和差余弦公式",
              textbookModule: "必修第一册 · 第五章 三角恒等变换",
              coreIdea:
                "两个角度为 $A,B$ 时，令 $t=\\frac{A+B}{2},\\,d=\\frac{A-B}{2}$，交叉正弦项自动抵消。",
              relatedRoute: "/trig-formulas",
              relatedRouteLabel: "打开三角恒等变换实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（取平均角 $t=2x+\\frac{\\pi}{6}$）：两角改写为 $t\\pm\\frac{\\pi}{6}$，正负 $\\sin t\\sin\\frac{\\pi}{6}$ 直接消去。",
          ],
          disguises: [
            "记得在答案中把 $t$ 换回 $2x+\\frac{\\pi}{6}$ 再求单调区间。",
          ],
        },
        conditionTable: [
          {
            signal:
              "同频余弦之和 $\\cos\\left(2x+\\frac{\\pi}{3}\\right)+\\cos 2x$",
            triggeredModel: "取对称中角 $t=\\frac{(2x+\\pi/3)+2x}{2}$",
            hiddenTrap: "半差是 $\\frac{\\pi}{6}$ 而不是 $\\frac{\\pi}{3}$。",
            firstAction:
              "改写为 $\\cos\\left(t+\\frac{\\pi}{6}\\right)+\\cos\\left(t-\\frac{\\pi}{6}\\right)$。",
          },
          {
            signal: "展开合并两式",
            triggeredModel: "交叉项正负抵消",
            hiddenTrap: "系数是 $2\\cos\\frac{\\pi}{6}=\\sqrt{3}$。",
            firstAction:
              "直接写出 $\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right)$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "取对称中角 $t=2x+\\frac{\\pi}{6}$ 改写两角",
            scorePoint: "对称降维",
            isDecisiveMove: true,
            motivation:
              "用中角加减半差把非对称相加变成对称展开，无需事后再凑辅助角。",
            derivation:
              "令 $t=2x+\\frac{\\pi}{6}$，则 $g(x)=\\cos\\left(t+\\frac{\\pi}{6}\\right)+\\cos\\left(t-\\frac{\\pi}{6}\\right)$。",
          },
          {
            id: "alt-step-2",
            title: "展开抵消正弦项得标准形",
            scorePoint: "一步化一",
            derivation:
              "展开后 $\\mp\\sin t\\sin\\frac{\\pi}{6}$ 相消，得 $g(x)=2\\cos t\\cos\\frac{\\pi}{6}=\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right)$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问",
        prompt:
          "把 $x=0$ 代入 $\\cos(2x+\\varphi)=\\frac{1}{2}$，在 $[0,\\pi)$ 内唯一的 $\\varphi$ 是多少？",
      },
      {
        level: 2,
        stage: "化简 g(x)",
        prompt:
          "代入 $x-\\frac{\\pi}{6}$ 后第二项变成最简的 $\\cos 2x$！试着取中角 $t=2x+\\frac{\\pi}{6}$ 或展开用辅助角合成。",
      },
      {
        level: 3,
        stage: "单调区间防坑",
        prompt:
          "余弦函数 $\\cos u$ 在 $[2k\\pi,\\pi+2k\\pi]$ 上是递减还是递增？最后记得写 $k\\in\\mathbb{Z}$！",
      },
    ],
    microVariant: {
      title: "将相加改为相减 $h(x)=f(x)-f\\left(x-\\frac{\\pi}{6}\\right)$",
      statement:
        "若改为 $h(x)=\\cos\\left(2x+\\frac{\\pi}{3}\\right)-\\cos 2x$。",
      oralRequirement:
        "只需口述：用中角 $t=2x+\\frac{\\pi}{6}$ 化简后，$h(x)$ 的振幅和值域是多少？",
      referenceApproach:
        "$h(x)=-2\\sin t\\sin\\frac{\\pi}{6}=-\\sin\\left(2x+\\frac{\\pi}{6}\\right)$，振幅为 $1$，值域为 $[-1,1]$。",
    },
  },
  coachScript: {
    openingMessage:
      "送分大题别丢细节！第 (1) 问求出 $\\varphi$ 后，把 $g(x)$ 化成 $A\\cos(2x+\\theta)$ 形式吧！",
    checkpoints: [
      {
        id: "q15-25b-cp-1",
        title: "求初相 $\\varphi$ 与化简 $g(x)$",
        prompt: "先报出 $\\varphi$ 的值和 $g(x)$ 化简后的标准式。",
        expectedKeywords: ["π/3", "√3", "π/6"],
        successFeedback:
          "很稳！$\\varphi=\\frac{\\pi}{3}$，$g(x)=\\sqrt{3}\\cos\\left(2x+\\frac{\\pi}{6}\\right)$，值域 $[-\\sqrt{3},\\sqrt{3}]$！",
        diagnostics: {
          missed_condition:
            "第 (1) 问范围是 $0\\le\\varphi<\\pi$，唯一确定 $\\varphi=\\frac{\\pi}{3}$。",
          wrong_model:
            "既可展开用辅助角公式，也可取中角 $t=2x+\\frac{\\pi}{6}$ 抵消正弦项。",
          tool_conversion_stuck:
            "先算 $f\\left(x-\\frac{\\pi}{6}\\right)=\\cos\\left(2x-\\frac{\\pi}{3}+\\frac{\\pi}{3}\\right)=\\cos 2x$。",
          calculation_slip:
            "合振幅为 $2\\cos\\frac{\\pi}{6}=\\sqrt{3}$，相位为 $+\\frac{\\pi}{6}$。",
        },
      },
      {
        id: "q15-25b-cp-2",
        title: "写对单调增减区间",
        prompt:
          "写出 $g(x)$ 的单调递减区间（别漏 $+k\\pi$ 和 $k\\in\\mathbb{Z}$）。",
        expectedKeywords: ["-π/12", "5π/12"],
        successFeedback:
          "完美通关！递减区间 $\\left[-\\frac{\\pi}{12}+k\\pi,\\frac{5\\pi}{12}+k\\pi\\right]\\,(k\\in\\mathbb{Z})$！",
        diagnostics: {
          missed_condition: "别漏写末尾的 $k\\in\\mathbb{Z}$！",
          wrong_model:
            "余弦函数的单调递减区间对应括号内角度属于 $[2k\\pi,\\pi+2k\\pi]$。",
          tool_conversion_stuck:
            "解不等式 $2k\\pi\\le 2x+\\frac{\\pi}{6}\\le\\pi+2k\\pi$，先减 $\\frac{\\pi}{6}$ 再除以 $2$。",
          calculation_slip:
            "注意左端点是 $-\\frac{\\pi}{12}+k\\pi$，右端点是 $\\frac{5\\pi}{12}+k\\pi$。",
        },
      },
    ],
    closingSummary: [
      "代入 $x-\\frac{\\pi}{6}$ 恰消初相，取对称中角 $t=2x+\\frac{\\pi}{6}$ 可一步化简。",
      "牢记余弦递减区间对应 $[2k\\pi,\\pi+2k\\pi]$，切勿与正弦混淆。",
      "解答题单调区间务必带全周期项 $+k\\pi$ 和 $k\\in\\mathbb{Z}$。",
    ],
    variantQuestion:
      "若改为相减 $h(x)=f(x)-f\\left(x-\\frac{\\pi}{6}\\right)$，它的值域是多少？",
  },
};
