/**
 * @file src/data/gaokaoFinale/2025-qg1-math-19.ts
 * @description 2025 年全国一卷数学第 19 题（17 分，三角函数与导数压轴）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_19: FinaleProblem = {
  id: "2025-qg1-math-19",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 19,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "双余弦组合函数、局部存在性引理与全局最值博弈",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 三角压轴",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 14–15 页",
  stem: [
    "(1) 求函数 $f(x)=5\\cos x-\\cos 5x$ 在 $\\left[0,\\frac{\\pi}{4}\\right]$ 上的最大值；",
    "(2) 给定 $\\theta\\in(0,\\pi)$，$a\\in\\mathbb{R}$，证明：存在 $y\\in[a-\\theta,a+\\theta]$，使得 $\\cos y\\le\\cos\\theta$；",
    "(3) 设 $b\\in\\mathbb{R}$，若存在 $\\varphi\\in\\mathbb{R}$ 使得 $5\\cos x-\\cos(5x+\\varphi)\\le b$ 对 $x\\in\\mathbb{R}$ 恒成立，求 $b$ 的最小值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 最大值为 $3\\sqrt{3}$（在 $x=\\frac{\\pi}{6}$ 处取到）；",
    "(2) 见解析（利用余弦函数 $2\\pi$-周期性与偶性归约到 $a_0\\in[0,\\pi]$，分类选取 $y_0=a_0$ 或 $y_0=\\theta$ 即可证得）；",
    "(3) $b$ 的最小值为 $3\\sqrt{3}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 15 页的 2 处排版笔误：① 第 (2) 问网传 PDF 写成开区间 $(a-\\theta,a+\\theta)$，但在 $a=0$ 时开区间内任意 $y$ 均满足 $|y|<\\theta$ 故 $\\cos y>\\cos\\theta$，命题不成立（原页解析末尾亦写作闭区间 $[a-\\theta,a+\\theta]$），已修正为闭区间；② 第 (3) 问原页混用了字母 $t$ 与 $\\varphi$，已统一为 $\\varphi$。",
  deconstruction: {
    primaryMethodLabel: "导数驻点 + 周期偶性折叠 + 双向界定法",
    visualLinks: [
      {
        label: "导数单调性与极值实验室",
        route: "/derivative-monotonicity",
        usageTip: "观察双余弦组合函数在 $[0,\\frac{\\pi}{4}]$ 上的驻点与峰值 $3\\sqrt{3}$。",
        isDedicatedAnimation: false,
      },
      {
        label: "诱导公式与对称实验室",
        route: "/trig-identity",
        usageTip: "直观理解单位圆上余弦函数周期偶性归约到 $[0,\\pi]$ 的过程。",
        isDedicatedAnimation: false,
      },
      {
        label: "三角函数图像变换实验室",
        route: "/trig-transform",
        usageTip: "体验内层相位 $\\varphi$ 滑动时 $5x+\\varphi$ 窗口在单位圆上的平移。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "导数研究函数单调性与最值",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "对 $f(x)=5\\cos x-\\cos 5x$ 求导得到 $5(\\sin 5x-\\sin x)$，通过正弦方程求驻点并判断区间内导数符号。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "余弦函数的周期性、偶性与单调性",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "任何实数 $a$ 都可利用 $2\\pi$-周期性与偶性等价折叠到 $[0,\\pi]$ 内；在 $[0,\\pi]$ 上 $\\cos t$ 严格单调递减，比较函数值等价于比较自变量大小。",
          relatedRoute: "/trig-identity",
          relatedRouteLabel: "打开诱导公式与对称实验室",
        },
        {
          name: "恒成立与存在性双量词最值（双向界定）",
          textbookModule: "必修第一册 · 第一章 集合与常用逻辑用语 + 第五章 三角函数",
          coreIdea:
            "求“存在 $\\varphi$ 使 $\\forall x,\\,g_\\varphi(x)\\le b$”的最小 $b$，必须双向证明：① 找一个具体 $\\varphi_0$ 证明上界 $b_0$ 可达；② 对任意 $\\varphi$ 找一个坏点 $x_0$ 证明 $g_\\varphi(x_0)\\ge b_0$。",
          relatedRoute: "/trig-transform",
          relatedRouteLabel: "打开三角函数图像变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（导数零点 → 诱导公式）：$f'(x)=5(\\sin 5x-\\sin x)=0$ 不需要和差化积硬背公式，直接用“两角正弦相等 $\\Leftrightarrow$ 同角差 $2k\\pi$ 或互补差 $2k\\pi$”即可解出区间内唯一驻点 $x=\\frac{\\pi}{6}$。",
        "接口 2（区间存在性引理 → 频率放大 5 倍）：第 (2) 问刻意给了一段长度为 $2\\theta$ 的区间 $[a-\\theta,a+\\theta]$；第 (3) 问只要把 $x$ 限制在 $\\left[-\\frac{\\pi}{6},\\frac{\\pi}{6}\\right]$ 上，内层相位 $y=5x+\\varphi$ 正好扫过 $\\left[\\varphi-\\frac{5\\pi}{6},\\varphi+\\frac{5\\pi}{6}\\right]$，完美吻合 $a=\\varphi,\\,\\theta=\\frac{5\\pi}{6}$！",
        "接口 3（局部同步最值）：选对 $x_0$ 后，$5\\cos x_0\\ge 5\\cos\\frac{\\pi}{6}=\\frac{5\\sqrt{3}}{2}$ 且 $-\\cos(5x_0+\\varphi)\\ge -\\cos\\frac{5\\pi}{6}=\\frac{\\sqrt{3}}{2}$，两项同时下界相加刚好凑回 $3\\sqrt{3}$。",
      ],
      disguises: [
        "第 (1) 问特意把区间截在 $\\left[0,\\frac{\\pi}{4}\\right]$，看似只问局部最大值，实则是引导你算出关键数字 $3\\sqrt{3}$ 和临界角 $\\frac{\\pi}{6}$，为第 (3) 问埋下“答案锚点”。",
        "第 (2) 问看起来像一道抽象的存在性证明，诱导学生往端点代入或三角和差化积上硬推，其实把 $a$ 折叠到 $[0,\\pi]$ 后只有两行。",
        "第 (3) 问同时出现 $\\exists\\varphi$ 和 $\\forall x$ 两个量词，如果试图直接对任意 $\\varphi$ 求最大值解析式，会彻底卡死。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=5\\cos x-\\cos 5x$，求在 $\\left[0,\\frac{\\pi}{4}\\right]$ 上的最大值",
        triggeredModel: "求导找驻点 + 正弦值相等的诱导关系",
        hiddenTrap: "解 $\\sin 5x=\\sin x$ 时别漏掉“互补”支 $5x+x=\\pi+2k\\pi$；只写 $5x=x+2k\\pi$ 会漏掉 $x=\\frac{\\pi}{6}$。",
        firstAction: "写 $f'(x)=5(\\sin 5x-\\sin x)$，在 $x\\in\\left[0,\\frac{\\pi}{4}\\right]$ 内同时列出 $5x=x+2k\\pi$ 与 $5x=\\pi-x+2k\\pi$。",
      },
      {
        signal: "给定 $\\theta\\in(0,\\pi),\\,a\\in\\mathbb{R}$，证 $\\exists y\\in[a-\\theta,a+\\theta]$ 使 $\\cos y\\le\\cos\\theta$",
        triggeredModel: "余弦周期偶性归约到单调递减区间 $[0,\\pi]$",
        hiddenTrap: "直接分类讨论实数 $a$ 的无限多个周期非常臃肿；先利用周期性与偶性把中心归约到 $a_0\\in[0,\\pi]$ 最稳。",
        firstAction: "令 $a_0\\in[0,\\pi]$ 满足 $\\cos a_0=\\cos a$，写出 $a_0$ 的两种位置：$a_0\\in[\\theta,\\pi]$ 与 $a_0\\in[0,\\theta)$。",
      },
      {
        signal: "存在 $\\varphi\\in\\mathbb{R}$ 使 $5\\cos x-\\cos(5x+\\varphi)\\le b$ 对 $x\\in\\mathbb{R}$ 恒成立，求 $b_{\\min}$",
        triggeredModel: "双向界定（先猜后证：存在性上界 + 任意性下界）",
        hiddenTrap: "只算出 $\\varphi=0$ 时的最大值 $3\\sqrt{3}$ 不能拿满分！必须反过来证明：无论 $\\varphi$ 取何值，都不可能把全局最大值压到 $3\\sqrt{3}$ 以下。",
        firstAction: "先取特殊值 $\\varphi=0$ 验证 $f(x)\\le 3\\sqrt{3}$ 对 $\\forall x\\in\\mathbb{R}$ 成立；再思考怎么把 $x$ 限制在 $\\left[-\\frac{\\pi}{6},\\frac{\\pi}{6}\\right]$ 调用第 (2) 问。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：求导并在区间内精确解驻点",
        scorePoint: "约 4 分",
        derivation:
          "对 $f(x)=5\\cos x-\\cos 5x$ 求导得 $f'(x)=-5\\sin x+5\\sin 5x=5(\\sin 5x-\\sin x)$。当 $x\\in\\left[0,\\frac{\\pi}{4}\\right]$ 时，$5x\\in\\left[0,\\frac{5\\pi}{4}\\right]$。令 $\\sin 5x=\\sin x$：\n- 若 $5x=x+2k\\pi\\,(k\\in\\mathbb{Z})$，则 $x=\\frac{k\\pi}{2}$，区间内只有 $x=0$；\n- 若 $5x=\\pi-x+2k\\pi\\,(k\\in\\mathbb{Z})$，则 $x=\\frac{\\pi}{6}+\\frac{k\\pi}{3}$，区间内只有 $x=\\frac{\\pi}{6}$。\n检验符号：当 $x\\in\\left(0,\\frac{\\pi}{6}\\right)$ 时，$x<5x<\\pi-x$，故 $\\sin 5x>\\sin x$，$f'(x)>0$，$f(x)$ 单调递增；当 $x\\in\\left(\\frac{\\pi}{6},\\frac{\\pi}{4}\\right)$ 时，$\\pi-x<5x<\\frac{5\\pi}{4}$，故 $\\sin 5x<\\sin x$，$f'(x)<0$，$f(x)$ 单调递减。因此\n$f(x)_{\\max}=f\\left(\\frac{\\pi}{6}\\right)=5\\cdot\\frac{\\sqrt{3}}{2}-\\left(-\\frac{\\sqrt{3}}{2}\\right)=3\\sqrt{3}.$",
      },
      {
        id: "step-2",
        title: "第 (2) 问：周期偶性折叠到 $[0,\\pi]$ 两行击穿",
        scorePoint: "约 5 分",
        isDecisiveMove: true,
        motivation:
          "为什么不直接对 $a$ 做三角和差展开？因为 $a$ 可以在整个实轴上乱跑，区间 $[a-\\theta,a+\\theta]$ 与波谷的相对位置有无穷多种。但余弦函数既是 $2\\pi$-周期函数又是偶函数，把任意 $a$ 平移加翻折到 $[0,\\pi]$ 后，余弦在 $[0,\\pi]$ 上严格递减，只需要比大小就行。",
        derivation:
          "因为 $\\cos$ 是周期为 $2\\pi$ 的偶函数，总存在 $k\\in\\mathbb{Z}$ 与 $\\varepsilon\\in\\{1,-1\\}$，使得 $a_0=\\varepsilon(a-2k\\pi)\\in[0,\\pi]$。若能找到 $y_0\\in[a_0-\\theta,a_0+\\theta]$ 满足 $\\cos y_0\\le\\cos\\theta$，则令 $y=2k\\pi+\\varepsilon y_0$，必有 $|y-a|=|y_0-a_0|\\le\\theta$（即 $y\\in[a-\\theta,a+\\theta]$）且 $\\cos y=\\cos y_0\\le\\cos\\theta$。下面在 $[0,\\pi]$ 内对 $a_0$ 分两类：\n- 若 $a_0\\in[\\theta,\\pi]$，取 $y_0=a_0\\in[a_0-\\theta,a_0+\\theta]$，因 $\\cos$ 在 $[0,\\pi]$ 上单调递减，有 $\\cos y_0=\\cos a_0\\le\\cos\\theta$；\n- 若 $a_0\\in[0,\\theta)$，则 $a_0-\\theta<0<\\theta<a_0+\\theta$，故 $y_0=\\theta\\in[a_0-\\theta,a_0+\\theta]$，且 $\\cos y_0=\\cos\\theta\\le\\cos\\theta$。\n综上，命题得证。",
        extensionNote:
          "几何直觉上，区间 $[a-\\theta,a+\\theta]$ 是单位圆上以 $a$ 为中点、半弧长为 $\\theta$ 的一段闭圆弧，其总弧长为 $2\\theta$。而满足 $\\cos y>\\cos\\theta$ 的区域是右半开弧 $(-\\theta,\\theta)$，其总弧长恰好也是 $2\\theta$。一段长为 $2\\theta$ 的闭弧不可能完全掉进另一段长为 $2\\theta$ 的开弧内部，因此必至少包含一个满足 $\\cos y\\le\\cos\\theta$ 的点。",
      },
      {
        id: "step-3",
        title: "第 (3) 问前半（可达性）：用 $\\varphi=0$ 证明 $b_{\\min}\\le 3\\sqrt{3}$",
        scorePoint: "约 4 分",
        derivation:
          "先猜测 $b_{\\min}=3\\sqrt{3}$，并取 $\\varphi=0$ 检验 $f(x)=5\\cos x-\\cos 5x$ 对全体 $x\\in\\mathbb{R}$ 是否都满足 $f(x)\\le 3\\sqrt{3}$。因为 $f(x)$ 是周期为 $2\\pi$ 的偶函数，只需考察 $x\\in[0,\\pi]$：\n- 当 $x\\in\\left[0,\\frac{\\pi}{4}\\right]$ 时，由 (1) 知 $f(x)\\le f\\left(\\frac{\\pi}{6}\\right)=3\\sqrt{3}$；\n- 当 $x\\in\\left(\\frac{\\pi}{4},\\pi\\right]$ 时，因为 $\\cos x$ 在 $[0,\\pi]$ 上单调递减，有 $\\cos x<\\cos\\frac{\\pi}{4}=\\frac{\\sqrt{2}}{2}$，又 $-\\cos 5x\\le 1$，所以\n$f(x)<\\frac{5\\sqrt{2}}{2}+1<\\frac{5\\times 1.5}{2}+1=4.75<3\\sqrt{3}\\;(\\text{因 }3\\sqrt{3}=\\sqrt{27}>\\sqrt{25}=5).$\n故当 $\\varphi=0$ 时，对 $\\forall x\\in\\mathbb{R}$ 都有 $f(x)\\le 3\\sqrt{3}$，从而 $b_{\\min}\\le 3\\sqrt{3}$。",
      },
      {
        id: "step-4",
        title: "第 (3) 问后半（必要性）：锁定窗口直接套用第 (2) 问",
        scorePoint: "约 4 分",
        isDecisiveMove: true,
        motivation:
          "面对任意未知相位 $\\varphi$，直接求最大值会卡在 $\\sin(5x+\\varphi)$ 与 $\\sin x$ 无法同步解方程。回头看第 (1) 问最大值点 $x=\\frac{\\pi}{6}$ 时两项刚好贡献 $\\frac{5\\sqrt{3}}{2}$ 和 $\\frac{\\sqrt{3}}{2}$；于是倒逼我们把 $x$ 锁在 $\\left[-\\frac{\\pi}{6},\\frac{\\pi}{6}\\right]$ 上，既保住 $5\\cos x\\ge\\frac{5\\sqrt{3}}{2}$，又让内层 $5x+\\varphi$ 恰好张开宽度为 $2\\times\\frac{5\\pi}{6}$ 的区间，严丝合缝地调用第 (2) 问！",
        derivation:
          "下面证明：对任意给定的 $\\varphi\\in\\mathbb{R}$，总存在 $x_0\\in\\mathbb{R}$ 使得 $5\\cos x_0-\\cos(5x_0+\\varphi)\\ge 3\\sqrt{3}$。在 (2) 中取 $\\theta=\\frac{5\\pi}{6}\\in(0,\\pi)$，$a=\\varphi$，则存在\n$y_0\\in\\left[\\varphi-\\frac{5\\pi}{6},\\;\\varphi+\\frac{5\\pi}{6}\\right]$\n使得 $\\cos y_0\\le\\cos\\frac{5\\pi}{6}=-\\frac{\\sqrt{3}}{2}$。令 $x_0=\\frac{y_0-\\varphi}{5}$，则 $x_0\\in\\left[-\\frac{\\pi}{6},\\frac{\\pi}{6}\\right]$，于是 $\\cos x_0\\ge\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2}$，且 $\\cos(5x_0+\\varphi)=\\cos y_0\\le-\\frac{\\sqrt{3}}{2}$。因此\n$5\\cos x_0-\\cos(5x_0+\\varphi)\\ge 5\\cdot\\frac{\\sqrt{3}}{2}-\\left(-\\frac{\\sqrt{3}}{2}\\right)=3\\sqrt{3}.$\n所以任何满足条件的 $b$ 都必有 $b\\ge 3\\sqrt{3}$。结合前半部分，$b$ 的最小值为 $3\\sqrt{3}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-unit-circle-arc",
        title: "单位圆闭弧覆盖几何直观法（击穿第 2 问）",
        perspective: "数形结合 · 单位圆弧长",
        suitableFor: "all",
        keyIdea:
          "满足 $\\cos y>\\cos\\theta$ 的点在单位圆上是开弧 $(-\\theta,\\theta)$（长 $2\\theta$），而 $[a-\\theta,a+\\theta]$ 是长为 $2\\theta$ 的闭弧——长 $2\\theta$ 的闭弧绝不可能完全塞进长 $2\\theta$ 的开弧内！",
        derivation:
          "将第 (2) 问放到单位圆上考察：\n- 不等式 $\\cos y>\\cos\\theta\\,(\\theta\\in(0,\\pi))$ 的解集在单位圆上恰为以 $(1,0)$ 为中点的**开圆弧** $I_{\\text{开}}=(-\\theta,\\theta)$，其弧长为 $2\\theta$；\n- 自变量范围 $y\\in[a-\\theta,a+\\theta]$ 在单位圆上对应以角 $a$ 为中点的**闭圆弧** $I_{\\text{闭}}$，其弧长恰好也是 $2\\theta$。\n反证：假设对所有 $y\\in[a-\\theta,a+\\theta]$ 都有 $\\cos y>\\cos\\theta$，则意味着闭弧 $I_{\\text{闭}}$ 完全被包含在开弧 $I_{\\text{开}}$ 内部！\n但闭弧总长度 $2\\theta$ 等于开弧长度 $2\\theta$，且两端点为闭、开弧两端点为开，故必存在某个端点或其附近点落出开弧之外（矛盾）！\n因此必存在 $y\\in[a-\\theta,a+\\theta]$ 使得 $\\cos y\\le\\cos\\theta$。",
        prosAndCons: "用一幅单位圆草图就能 $3$ 秒看透命题本质，并瞬间明白为什么网传 PDF 的“开区间 $(a-\\theta,a+\\theta)$”一定是错印！",
        visualLinks: [
          {
            label: "诱导公式与对称实验室",
            route: "/trig-identity",
            usageTip: "在单位圆上对比开弧 $(-\\theta,\\theta)$ 与闭弧 $[a-\\theta,a+\\theta]$ 的包含关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "单位圆上的余弦值与横坐标对应",
              textbookModule: "必修第一册 · 第五章 三角函数",
              coreIdea: "$\\cos y\\le\\cos\\theta$ 等价于单位圆上终边对应点的横坐标不超过 $\\cos\\theta$。",
              relatedRoute: "/trig-identity",
              relatedRouteLabel: "打开诱导公式与对称实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（等长闭弧无法真包含于开弧）：弧长均为 $2\\theta$，一旦 $a$ 偏离 $0$ 就至少一端越界；$a=0$ 时两端点恰好踩在 $\\pm\\theta$ 上取等。",
          ],
          disguises: [
            "考场正式证明仍需配齐主路线的周期偶性代数归约，保证严密满分。",
          ],
        },
        conditionTable: [
          {
            signal: "$\\cos y>\\cos\\theta$（$\\theta\\in(0,\\pi)$）",
            triggeredModel: "单位圆右半开弧 $(-\\theta,\\theta)$",
            hiddenTrap: "弧长为 $2\\theta$ 且两端为空心开端点。",
            firstAction: "在单位圆右侧画出开弧 $(-\\theta,\\theta)$。",
          },
          {
            signal: "$y\\in[a-\\theta,a+\\theta]$",
            triggeredModel: "同长闭弧 $[a-\\theta,a+\\theta]$",
            hiddenTrap: "闭弧必至少包含一个不落入开弧 $(-\\theta,\\theta)$ 的点。",
            firstAction: "用反证法说明等长闭弧无法完全落进开弧内部。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "将不等式与区间分别翻译为单位圆开弧与闭弧",
            scorePoint: "几何翻译",
            isDecisiveMove: true,
            motivation: "把抽象存在性证明转化为单位圆上两段等长圆弧的覆盖问题，一秒看穿命题真谛与开闭端点陷阱！",
            derivation:
              "$\\cos y>\\cos\\theta$ 对应单位圆开弧 $(-\\theta,\\theta)$（长 $2\\theta$），而 $y\\in[a-\\theta,a+\\theta]$ 对应闭弧（长 $2\\theta$）。",
          },
          {
            id: "alt-step-2",
            title: "等长闭弧不可能真包含于开弧得出结论",
            scorePoint: "逻辑收尾",
            derivation:
              "若闭弧全落入开弧，则两端点间距严格小于 $2\\theta$，与闭弧长 $2\\theta$ 矛盾。故必存在 $y\\in[a-\\theta,a+\\theta]$ 使 $\\cos y\\le\\cos\\theta$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "第 (1) 问求导得到 $f'(x)=5(\\sin 5x-\\sin x)$。在 $\\left[0,\\frac{\\pi}{4}\\right]$ 上，两个角的正弦相等除了 $5x=x$，别忘了还有哪一种互补关系？",
      },
      {
        level: 2,
        stage: "核心转化",
        prompt:
          "第 (2) 问如果不想在无限长的数轴上乱讨论，先用余弦的周期性与偶性把 $a$ 折叠到 $[0,\\pi]$ 内变成 $a_0$。比较 $a_0$ 和 $\\theta$ 的大小，在 $a_0\\ge\\theta$ 和 $a_0<\\theta$ 两种情况下分别直接取谁做 $y_0$？",
      },
      {
        level: 3,
        stage: "临界与细节防坑",
        prompt:
          "第 (3) 问要同时证明“$\\le 3\\sqrt{3}$ 可达”和“$<3\\sqrt{3}$ 不可能”。证明后半句时，把 $x$ 限制在 $[-\\frac{\\pi}{6},\\frac{\\pi}{6}]$ 上，看看内层角 $5x+\\varphi$ 扫过的区间正好对应第 (2) 问的哪个 $a$ 和哪个 $\\theta$？另外验证 $\\varphi=0$ 时，别忘了检查 $\\left(\\frac{\\pi}{4},\\pi\\right]$ 这一段！",
      },
      {
        level: 4,
        stage: "收尾自检",
        prompt:
          "检验数值大小：$\\frac{5\\sqrt{2}}{2}+1$ 约等于 $4.54$，确实严格小于 $3\\sqrt{3}\\approx 5.20$（平方对比：$3\\sqrt{3}>5$，而 $\\frac{5\\sqrt{2}}{2}+1<5\\Leftrightarrow 5\\sqrt{2}<8\\Leftrightarrow 50<64$）。",
      },
    ],
    microVariant: {
      title: "频率系数从 5 变为 3 的同构变式",
      statement:
        "把第 (3) 问中的函数 $5\\cos x-\\cos(5x+\\varphi)$ 改为 $3\\cos x-\\cos(3x+\\varphi)$，其余问题结构不变（求使它对 $x\\in\\mathbb{R}$ 恒 $\\le b$ 的最小 $b$）。",
      oralRequirement:
        "只需口述：第 (1) 问驻点会移到哪里？第 (3) 问套用第 (2) 问时，应该取哪个 $\\theta$ 和哪个 $x$ 的窗口区间？",
      referenceApproach:
        "求导得 $3(\\sin 3x-\\sin x)=0$，互补支 $3x=\\pi-x\\Rightarrow x=\\frac{\\pi}{4}$；此时窗口取 $x\\in\\left[-\\frac{\\pi}{4},\\frac{\\pi}{4}\\right]$，内层 $3x+\\varphi$ 扫过 $\\left[\\varphi-\\frac{3\\pi}{4},\\varphi+\\frac{3\\pi}{4}\\right]$，因此取 $a=\\varphi,\\,\\theta=\\frac{3\\pi}{4}$ 调用第 (2) 问即可得 $b_{\\min}=3\\cdot\\frac{\\sqrt{2}}{2}-\\left(-\\frac{\\sqrt{2}}{2}\\right)=2\\sqrt{2}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道压轴题三问环环相扣。我们先从第 (1) 问的导数 $f'(x)=5(\\sin 5x-\\sin x)$ 开始：在 $\\left[0,\\frac{\\pi}{4}\\right]$ 内，除 $x=0$ 外，满足 $\\sin 5x=\\sin x$ 的驻点 $x$ 是多少？",
    checkpoints: [
      {
        id: "q19-cp-1",
        title: "导数驻点与最大值",
        prompt:
          "请写出区间 $\\left(0,\\frac{\\pi}{4}\\right]$ 内的驻点 $x$，以及 $f(x)$ 的最大值。",
        expectedKeywords: ["π/6", "pi/6", "3√3", "3根号3", "30"],
        successFeedback: "找得很准！驻点在 $x=\\frac{\\pi}{6}$，最大值恰好是 $3\\sqrt{3}$。",
        diagnostics: {
          missed_condition:
            "题目区间是 $\\left[0,\\frac{\\pi}{4}\\right]$，所以 $5x$ 能跑到 $\\frac{5\\pi}{4}$，已经越过了 $\\frac{\\pi}{2}$！这说明 $5x$ 和 $x$ 可以互补，试着解 $5x+x=\\pi$？",
          wrong_model:
            "不用背和差化积公式，只要记住单位圆上纵坐标相同的两个角，要么终边相同，要么关于 $y$ 轴对称（和为 $\\pi+2k\\pi$）。",
          tool_conversion_stuck:
            "把 $\\sin 5x=\\sin x$ 拆成 $5x=\\pi-x$ 解出 $x$，再代回 $5\\cos x-\\cos 5x$ 就能算出最大值了。",
          calculation_slip:
            "代入 $x=\\frac{\\pi}{6}$ 时注意 $\\cos\\frac{5\\pi}{6}=-\\frac{\\sqrt{3}}{2}$，前面还有一个减号，负负得正！再加一遍？",
        },
      },
      {
        id: "q19-cp-2",
        title: "第 (2) 问归约策略",
        prompt:
          "第 (2) 问中 $a$ 可以在整个 $\\mathbb{R}$ 上变化。利用余弦函数的哪两个性质，可以先把 $a$ 折叠到 $[0,\\pi]$ 内变成 $a_0$？",
        expectedKeywords: ["周期", "偶", "对称", "2π", "单调"],
        successFeedback: "对！靠 $2\\pi$-周期性和偶性把 $a$ 折进 $[0,\\pi]$ 后，余弦严格递减，分类只剩两种。",
        diagnostics: {
          missed_condition:
            "注意区间 $[a-\\theta,a+\\theta]$ 是闭区间，且 $\\theta\\in(0,\\pi)$。先别急着代端点，想想 $\\cos$ 的周期和对称性怎么把任意 $a$ 搬进 $[0,\\pi]$？",
          wrong_model:
            "这里不需要求导，也不需要和差展开；在 $[0,\\pi]$ 上余弦函数就是单纯的单调递减曲线，比函数值就是比角的大小。",
          tool_conversion_stuck:
            "先通过加减 $2k\\pi$ 把 $a$ 挪进 $[-\\pi,\\pi]$，如果是负数就取相反数（利用偶函数），就能得到 $a_0\\in[0,\\pi]$ 了。",
          calculation_slip:
            "还原 $y=2k\\pi+\\varepsilon y_0$ 时检查一下距离：$|y-a|=|y_0-a_0|\\le\\theta$，所以确实落在 $[a-\\theta,a+\\theta]$ 里。",
        },
      },
      {
        id: "q19-cp-3",
        title: "第 (3) 问双向博弈中的可达性",
        prompt:
          "第 (3) 问求最小 $b$ 需要双向证明。先看一半：如果选 $\\varphi=0$，你在 $\\left[0,\\frac{\\pi}{4}\\right]$ 已知 $f(x)\\le 3\\sqrt{3}$，那在 $\\left(\\frac{\\pi}{4},\\pi\\right]$ 上怎么快速放缩证明 $f(x)<3\\sqrt{3}$？",
        expectedKeywords: ["放缩", "π/4", "pi/4", "1", "cos", "5√2", "4.75", "单调"],
        successFeedback: "非常干脆！利用 $\\cos x<\\frac{\\sqrt{2}}{2}$ 和 $-\\cos 5x\\le 1$ 放缩，立刻比 $3\\sqrt{3}$ 小。",
        diagnostics: {
          missed_condition:
            "千万别只检查 $\\left[0,\\frac{\\pi}{4}\\right]$ 就收工！因为第 (3) 问要求对全体 $x\\in\\mathbb{R}$ 恒成立，利用偶性和周期性至少要覆盖整个 $[0,\\pi]$。",
          wrong_model:
            "在 $\\left(\\frac{\\pi}{4},\\pi\\right]$ 上没必要把所有驻点都找出来再比较！只需要粗略上界放缩，证明它远远够不到 $3\\sqrt{3}$ 就行。",
          tool_conversion_stuck:
            "把两项拆开各自取上界：在 $\\left(\\frac{\\pi}{4},\\pi\\right]$ 上 $\\cos x$ 最大不超过 $\\cos\\frac{\\pi}{4}$，而 $-\\cos 5x$ 最大不超过 $1$，加起来比 $3\\sqrt{3}$ 大还是小？",
          calculation_slip:
            "比较 $\\frac{5\\sqrt{2}}{2}+1$ 和 $3\\sqrt{3}$ 时，两边放缩成有理数最稳：前者 $<\\frac{5\\times 1.5}{2}+1=4.75$，后者 $>5$（因为 $27>25$）。",
        },
      },
      {
        id: "q19-cp-4",
        title: "调用第 (2) 问封死下界",
        prompt:
          "最后一步：对任意 $\\varphi$，为了同时让 $5\\cos x\\ge\\frac{5\\sqrt{3}}{2}$ 且借用第 (2) 问让 $-\\cos(5x+\\varphi)\\ge\\frac{\\sqrt{3}}{2}$，应该取 $a$ 和 $\\theta$ 分别等于什么？",
        expectedKeywords: ["5π/6", "5pi/6", "φ", "phi", "varphi"],
        successFeedback: "完美合拢！取 $a=\\varphi,\\,\\theta=\\frac{5\\pi}{6}$，反推 $x_0=\\frac{y_0-\\varphi}{5}\\in\\left[-\\frac{\\pi}{6},\\frac{\\pi}{6}\\right]$，双下界相加就是 $3\\sqrt{3}$。",
        diagnostics: {
          missed_condition:
            "注意第 (2) 问要求 $\\theta\\in(0,\\pi)$，而且我们需要 $\\cos\\theta=-\\frac{\\sqrt{3}}{2}$，在 $(0,\\pi)$ 里唯一对应的角是哪一个？",
          wrong_model:
            "不要再试图对任意 $\\varphi$ 求导解方程了！第 (2) 问就是专门替你准备的引理：只要让内层角 $y=5x+\\varphi$ 在某个区间 $[a-\\theta,a+\\theta]$ 内活动即可。",
          tool_conversion_stuck:
            "让 $x\\in\\left[-\\frac{\\pi}{6},\\frac{\\pi}{6}\\right]$ 就能保住 $5\\cos x\\ge\\frac{5\\sqrt{3}}{2}$。乘以 $5$ 再加上 $\\varphi$，内层角 $5x+\\varphi$ 的中心和半宽分别是多少？",
          calculation_slip:
            "反解 $x_0$ 时别忘了除以 $5$：$y_0=5x_0+\\varphi\\Rightarrow x_0=\\frac{y_0-\\varphi}{5}$，于是 $|x_0|\\le\\frac{5\\pi/6}{5}=\\frac{\\pi}{6}$。",
        },
      },
    ],
    closingSummary: [
      "解 $\\sin A=\\sin B$ 类导数零点时，永远同时检查“同角差 $2k\\pi$”和“互补差 $2k\\pi$”两条分支，避免漏驻点。",
      "遇到任意实数 $a$ 上的余弦存在性证明，先用 $2\\pi$-周期性和偶性把 $a$ 折叠进 $[0,\\pi]$，利用单调性两行即可收尾。",
      "遇到双量词最值“$\\exists\\varphi\\forall x,\\,g(x,\\varphi)\\le b$”，用“选特殊 $\\varphi$ 证可达 + 借引理锁窗口证任意 $\\varphi$ 皆可突破”的双向界定破局。",
    ],
    variantQuestion:
      "如果把 $5\\cos x-\\cos(5x+\\varphi)$ 改为 $3\\cos x-\\cos(3x+\\varphi)$，请口述：第 (1) 问的驻点会移到哪里？第 (3) 问套用第 (2) 问时应该取哪组 $(a,\\theta)$？",
  },
};
