/**
 * @file src/data/gaokaoFinale/2026-qg2-math-19.ts
 * @description 2026 年全国二卷数学第 19 题（17 分，函数与导数 · 恒成立与端点效应）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_19: FinaleProblem = {
  id: "2026-qg2-math-19",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 19,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "指数乘幂函数切线、平移恒成立与对称不等式最值",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 恒成立与端点分析",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 17–19 页",
  stem: [
    "已知函数 $f(x)=xe^x+ax+b$，曲线 $y=f(x)$ 在点 $(0,f(0))$ 处的切线方程为 $y=-2x+1$。",
    "(1) 求 $a,b$；",
    "(2) 当 $x>0$ 时，$f(x+m)-f(x)>m$，求 $m$ 的取值范围；",
    "(3) 当 $x>0$ 时，$f(x+k)+f(k-x)>2f(k)$，求 $k$ 的最小值。",
  ].join("\n"),
  officialAnswer: [
    "(1) $a=-3,\\,b=1$；",
    "(2) $m$ 的取值范围为 $[2\\ln 2,+\\infty)$（即 $[\\ln 4,+\\infty)$）；",
    "(3) $k$ 的最小值为 $-2$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-2 页及 P020–021 逐字复核并独立验算：修正网传 PDF 第 18 页的 3 处排版笔误（切线代入漏负号、同构移项符号笔误及特值笔误）；第 (2)(3) 问已升级为更简洁的同构差函数 $h(x)$ 与提公因式 $F(x)$ 证明，全程符合 2019 课标。",
  deconstruction: {
    primaryMethodLabel: "同构差函数 h(x) + 提公因式端点导数法",
    visualLinks: [
      {
        label: "单变量恒成立实验室",
        route: "/constant-single",
        usageTip: "回顾端点效应与单调性判定恒成立参数的典型模型。",
        isDedicatedAnimation: false,
      },
      {
        label: "超越函数放缩实验室",
        route: "/derivative-transcendental",
        usageTip: "直观观察 $xe^x$ 组合曲线的凹凸趋势与切线放缩。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "导数的几何意义与切线方程",
          textbookModule: "选择性必修第二册 · 第五章 导数的概念及其意义",
          coreIdea:
            "切线同时满足两件事：斜率相等 $f'(0)=-2$ 与切点在切线上 $f(0)=-2\\cdot 0+1=1$。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "同构移项与单调差函数端点法",
          textbookModule: "选择性必修第二册 · 第五章 导数在研究函数中的应用",
          coreIdea:
            "改写为 $h(x)=g(x+m)-g(x)>0$（其中 $g(x)=f(x)-x$），因 $g'(x)$ 递增得 $h'(x)>0$，直接等价于端点 $h(0)=m(e^m-4)\\ge 0$。",
          relatedRoute: "/constant-single",
          relatedRouteLabel: "打开单变量恒成立实验室",
        },
        {
          name: "消线性项提公因式与必要性探路",
          textbookModule: "选择性必修第二册 · 第五章 导数的综合应用",
          coreIdea:
            "对 $f(x+k)+f(k-x)>2f(k)$ 消去 $ax+b$ 并同乘 $e^{x-k}>0$，提取正因子 $(e^x-1)$ 后降维为 $F(x)=x(e^x+1)+k(e^x-1)>0$，由 $F'(0)=k+2$ 一眼锁定临界值 $k=-2$。",
          relatedRoute: "/derivative-transcendental",
          relatedRouteLabel: "打开超越函数放缩实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（差分不等式 → 同构差函数）：第 (2) 问右侧的 $m=(x+m)-x$，移项构造 $h(x)=g(x+m)-g(x)$，利用 $g'(x)$ 单调递增一秒推出 $h(x)$ 单调递增！",
        "接口 2（对称不等式 → 提正因子降维）：第 (3) 问消去线性项并同乘 $e^{x-k}>0$，惊现公共因子 $(e^x-1)>0$，瞬间把双指数式化成超清爽的 $F(x)=x(e^x+1)+k(e^x-1)$！",
        "接口 3（端点导数 → 临界分界）：$F(0)=0$ 且 $F'(0)=k+2$，必要性只需在 $(0,-k-2)$ 上一步推导出 $F(x)<0$ 矛盾，无需任何复杂放缩。",
      ],
      disguises: [
        "隐藏同构：第 (2) 问的 $m$ 单独挂在右边，看似双变量不等式，其实是函数 $g(x)=xe^x-4x+1$ 向左平移的增量对比。",
        "端点陷阱：第 (2) 问求出的临界值 $m=2\\ln 2$ 是**闭区间** $[2\\ln 2,+\\infty)$！因 $h(x)$ 在 $[0,+\\infty)$ 严格递增，当 $h(0)=0$ 时对一切 $x>0$ 仍有 $h(x)>h(0)=0$。",
      ],
    },
    conditionTable: [
      {
        signal: "曲线在 $(0,f(0))$ 处切线为 $y=-2x+1$",
        triggeredModel: "导数几何意义双等式",
        hiddenTrap: "别忘了 $f(0)=b$ 也要满足切线方程，只用斜率求不出 $b$。",
        firstAction: "求导 $f'(x)=(x+1)e^x+a$，由 $f'(0)=1+a=-2$ 与 $f(0)=b=1$ 解出 $a,b$。",
      },
      {
        signal: "$x>0$ 时，$f(x+m)-f(x)>m$",
        triggeredModel: "同构构造 $g(x)=f(x)-x$ 与差函数 $h(x)=g(x+m)-g(x)$",
        hiddenTrap: "必须先排除 $m\\le 0$，再在 $m>0$ 下利用 $g'(x)$ 递增推出 $h'(x)>0$，等价转化为 $h(0)\\ge 0$。",
        firstAction: "求导 $g'(x)=(x+1)e^x-4$，证明 $g'(x)$ 在 $(0,+\\infty)$ 递增后分类 $m\\le 0$ 与 $m>0$。",
      },
      {
        signal: "$x>0$ 时，$f(x+k)+f(k-x)>2f(k)$，求 $k_{\\min}$",
        triggeredModel: "消线性项 + 提正因子 $(e^x-1)$ + 端点求导",
        hiddenTrap: "同除 $e^k>0$ 后再乘 $e^x>0$ 才会出现 $(e^x-1)$ 公因式，否则 $e^x$ 与 $e^{-x}$ 混在一起计算量大。",
        firstAction: "化简为 $F(x)=x(e^x+1)+k(e^x-1)>0$，算 $u(x)=F'(x)=(x+k+1)e^x+1$ 与 $u'(x)=(x+k+2)e^x$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由切点与斜率求 $a,b$",
        scorePoint: "3 分",
        derivation:
          "因为 $f'(x)=(x+1)e^x+a$，由切线方程 $y=-2x+1$ 得 $f'(0)=1+a=-2$，解得 $a=-3$。又切点 $(0,f(0))$ 在切线上，所以 $f(0)=b=-2\\times 0+1=1$。故 $a=-3,\\,b=1$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：同构差函数 $h(x)$ 单调性秒定 $[2\\ln 2,+\\infty)$",
        scorePoint: "7 分",
        isDecisiveMove: true,
        motivation:
          "原不等式含 $x$ 和 $m$ 两个变量；把右侧 $m$ 拆为 $(x+m)-x$ 后构造 $g(x)=f(x)-x$ 与差函数 $h(x)=g(x+m)-g(x)$。因 $g'(x)$ 严格递增，$m>0$ 时 $h(x)$ 自动递增，恒成立问题一行变成 $h(0)\\ge 0$！",
        derivation:
          "原不等式等价于 $f(x+m)-(x+m)>f(x)-x$。令 $g(x)=f(x)-x=xe^x-4x+1$，则当 $x>0$ 时需 $g(x+m)>g(x)$ 恒成立。\n求导得 $g'(x)=(x+1)e^x-4$。再记 $p(x)=g'(x)$，则 $p'(x)=(x+2)e^x$，故 $g'(x)$ 在 $(-2,+\\infty)$ 上严格递增。又 $g'(0)=-3<0,\\,g'(1)=2e-4>0$，故存在唯一 $x_0\\in(0,1)$ 使 $g'(x_0)=0$；从而 $g(x)$ 在 $(-2,x_0)$ 上单调递减，在 $(x_0,+\\infty)$ 上单调递增。\n① 若 $m\\le 0$：取 $x=x_0-m\\ge x_0>0$，则 $x+m=x_0\\le x$。当 $m=0$ 时 $g(x)>g(x)$ 不成立；当 $m<0$ 时因 $g$ 在 $[x_0,+\\infty)$ 递增，有 $g(x_0)<g(x_0-m)$，矛盾。\n② 若 $m>0$：构造 $h(x)=g(x+m)-g(x)\\,(x\\ge 0)$，则 $h'(x)=g'(x+m)-g'(x)$。因 $x+m>x\\ge 0$ 且 $g'(x)$ 在 $(0,+\\infty)$ 上严格递增，故 $h'(x)>0$，于是 $h(x)$ 在 $[0,+\\infty)$ 上严格递增。\n因此“对任意 $x>0$ 均有 $h(x)>0$”等价于端点条件\n$h(0)=g(m)-g(0)=me^m-4m=m(e^m-4)\\ge 0.$\n因 $m>0$，解得 $e^m\\ge 4$，即 $m\\ge\\ln 4=2\\ln 2$。综上，$m$ 的取值范围为 $[2\\ln 2,+\\infty)$。",
      },
      {
        id: "step-3",
        title: "第 (3) 问：提正因子 $(e^x-1)$ 降维并由 $F'(0)=k+2$ 锁定 $k_{\\min}=-2$",
        scorePoint: "7 分",
        isDecisiveMove: true,
        motivation:
          "消去线性项后先乘 $e^{x-k}>0$ 消掉负指数 $e^{-x}$，立刻露出公共因子 $(e^x-1)>0$！化简出的 $F(x)=x(e^x+1)+k(e^x-1)$ 满足 $F(0)=0$ 且 $F'(0)=k+2$，必要性两行即可否定 $k<-2$。",
        derivation:
          "代入 $f(x)=xe^x-3x+1$，一次项与常数项抵消，不等式等价于\n$(x+k)e^{x+k}+(k-x)e^{k-x}>2ke^k.$\n两边同乘 $e^{x-k}>0$ 并移项合并，得\n$x(e^{2x}-1)+k(e^{2x}-2e^x+1)>0\\iff (e^x-1)\\left[x(e^x+1)+k(e^x-1)\\right]>0.$\n因 $x>0$ 时 $e^x-1>0$，设 $F(x)=x(e^x+1)+k(e^x-1)$，问题等价于 $x>0$ 时 $F(x)>0$ 恒成立。\n注意到 $F(0)=0$，求导记 $u(x)=F'(x)=(x+k+1)e^x+1$（有 $u(0)=k+2$），再求导得 $u'(x)=(x+k+2)e^x$。\n① **必要性（否定 $k<-2$）**：此时 $-k-2>0$。当 $x\\in(0,-k-2)$ 时，$x+k+2<0$，故 $u'(x)<0$，从而 $u(x)=F'(x)$ 在 $[0,-k-2)$ 上严格递减，有 $F'(x)<u(0)=k+2<0$。于是 $F(x)$ 在 $[0,-k-2)$ 上严格递减，得 $F(x)<F(0)=0$，矛盾！\n② **充分性（证明 $k\\ge -2$）**：因 $x>0$ 时 $e^x-1>0$，有\n$F(x)=x(e^x+1)+k(e^x-1)\\ge x(e^x+1)-2(e^x-1)=(x-2)e^x+x+2.$\n记 $G(x)=(x-2)e^x+x+2$，则 $G(0)=0$；记 $v(x)=G'(x)=(x-1)e^x+1$，则 $v(0)=0$ 且 $v'(x)=xe^x>0\\,(x>0)$。故 $G'(x)>v(0)=0$，从而 $G(x)>G(0)=0$，即 $F(x)\\ge G(x)>0$ 恒成立。\n综上，$k$ 的最小值为 $-2$。",
        extensionNote:
          "在选填题里可用 $x$ 趋近 $0$ 时的局部展开快速预判 $F(x)\\approx (k+2)x$ 猜出临界值 $k=-2$，大题解答按上面的 $u'(x)$ 与放缩 $G(x)$ 来写，全过程完全处于 2019 课标范围内。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-midpoint-symmetry",
        title: "直接求导放缩验证第 (3) 问的另一视角",
        perspective: "等价转化 · 切线放缩",
        suitableFor: "all",
        keyIdea:
          "将第 (3) 问的 $F(x)>0$ 参变分离为 $k>-\\frac{x(e^x+1)}{e^x-1}$，只需证明 $\\eta(x)=x-\\frac{2(e^x-1)}{e^x+1}>0$，求导瞬间出现完全平方 $(e^x-1)^2>0$，一行全局通杀！",
        derivation:
          "因 $x>0$ 时 $e^x-1>0$，原式 $F(x)=x(e^x+1)+k(e^x-1)>0$ 等价于 $k>-\\frac{x(e^x+1)}{e^x-1}$ 对任意 $x>0$ 恒成立。\n充分性只需证当 $k=-2$ 时 $\\frac{x(e^x+1)}{e^x-1}>2$，即 $x>\\frac{2(e^x-1)}{e^x+1}$。\n构造函数 $\\eta(x)=x-\\frac{2(e^x-1)}{e^x+1}\\,(x\\ge 0)$，则 $\\eta(0)=0$，求导得：\n$\\eta'(x)=1-2\\cdot\\frac{e^x(e^x+1)-(e^x-1)e^x}{(e^x+1)^2}=1-\\frac{4e^x}{(e^x+1)^2}=\\frac{(e^x-1)^2}{(e^x+1)^2}>0\\quad(x>0).$\n故 $\\eta(x)$ 在 $[0,+\\infty)$ 上严格递增，对一切 $x>0$ 有 $\\eta(x)>\\eta(0)=0$，即 $\\frac{x(e^x+1)}{e^x-1}>2$ 恒成立！",
        prosAndCons: "比起对 $G(x)=(x-2)e^x+x+2$ 两次求导，参变分离后的 $\\eta'(x)=\\frac{(e^x-1)^2}{(e^x+1)^2}>0$ 全程零分类讨论、一步到底！",
        visualLinks: [
          {
            label: "超越函数放缩实验室",
            route: "/derivative-transcendental",
            usageTip: "直观对比 $e^x$ 与各阶多项式逼近曲线的大小关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "导数证明经典指数不等式 $e^x>1+x$",
              textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
              coreIdea: "通过逐层求导比较指数函数与多项式函数的大小，判断乘积符号。",
              relatedRoute: "/derivative-transcendental",
              relatedRouteLabel: "打开超越函数放缩实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（分段验证）：对 $x\\ge 2$ 直接由正项相加得 $G(x)>0$；对 $0<x<2$ 改用对数单调性比较。",
          ],
          disguises: [
            "放缩防错：乘以负因子 $(x-2)<0$ 时不等号必须**反向**，千万不可顺手放大！",
          ],
        },
        conditionTable: [
          {
            signal: "证明 $x>0$ 时 $G(x)=(x-2)e^x+x+2>0$",
            triggeredModel: "分段讨论（$x\\ge 2$ 与 $0<x<2$）",
            hiddenTrap: "$x-2$ 在 $x=2$ 处变号，放缩前必须先看系数正负。",
            firstAction: "先秒证 $x\\ge 2$ 时两非负项与正数相加必正。",
          },
          {
            signal: "处理 $0<x<2$ 区间",
            triggeredModel: "改写为 $x>2\\cdot\\frac{e^x-1}{e^x+1}$ 求导证明",
            hiddenTrap: "设 $\\eta(x)=x-2\\frac{e^x-1}{e^x+1}$，求导得 $\\eta'(x)=1-\\frac{4e^x}{(e^x+1)^2}=\\frac{(e^x-1)^2}{(e^x+1)^2}>0$！",
            firstAction: "由 $\\eta(0)=0$ 且 $\\eta'(x)>0$ 一步全局通杀（涵盖所有 $x>0$）！",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "参变分离改写目标不等式为 $\\frac{x(e^x+1)}{e^x-1}>2$",
            scorePoint: "对称变形",
            derivation:
              "因 $x>0$ 时 $e^x-1>0$，原式 $F(x)=x(e^x+1)+k(e^x-1)>0$ 等价于 $k>-\\frac{x(e^x+1)}{e^x-1}$ 恒成立。",
          },
          {
            id: "alt-step-2",
            title: "构造完全平方导数 $\\eta'(x)=\\frac{(e^x-1)^2}{(e^x+1)^2}>0$ 秒证",
            scorePoint: "神级放缩",
            isDecisiveMove: true,
            motivation: "将目标移项为 $\\eta(x)=x-\\frac{2(e^x-1)}{e^x+1}>0$，求导后惊现完全平方 $(e^x-1)^2>0$，全程零分类讨论！",
            derivation:
              "设 $\\eta(x)=x-\\frac{2(e^x-1)}{e^x+1}\\,(x\\ge 0)$，则 $\\eta(0)=0$，且\n$\\eta'(x)=1-\\frac{4e^x}{(e^x+1)^2}=\\frac{(e^x-1)^2}{(e^x+1)^2}>0\\quad(x>0).$\n故 $\\eta(x)>\\eta(0)=0$，即 $\\frac{x(e^x+1)}{e^x-1}>2$ 恒成立，充分性一行收尾！",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "第 (2) 问把右侧 $m$ 拆成 $(x+m)-x$，构造 $g(x)=f(x)-x$。在 $m>0$ 时，设差函数 $h(x)=g(x+m)-g(x)$，它的导数 $h'(x)$ 符号如何？",
      },
      {
        level: 2,
        stage: "锁定闭区间端点",
        prompt:
          "既然 $h(x)$ 在 $[0,+\\infty)$ 上严格递增，那么 $x>0$ 时 $h(x)>0$ 恒成立等价于 $h(0)\\ge 0$。解出 $m(e^m-4)\\ge 0$（$m>0$）得什么？",
      },
      {
        level: 3,
        stage: "提公因式降维",
        prompt:
          "第 (3) 问消去线性项后，两边同乘 $e^{x-k}>0$ 消掉负指数 $e^{-x}$，能不能提取出正因子 $(e^x-1)$？",
      },
      {
        level: 4,
        stage: "端点导数夹临界值",
        prompt:
          "对 $F(x)=x(e^x+1)+k(e^x-1)$ 求导得 $F'(0)=k+2$。当 $k<-2$ 时，在哪段小区间 $(0,?)$ 上能一步推出 $F'(x)<0$？",
      },
    ],
    microVariant: {
      title: "把第 (2) 问的右端常数改为 $2m$",
      statement:
        "如果把第 (2) 问的“当 $x>0$ 时，$f(x+m)-f(x)>m$”改为“当 $x>0$ 时，$f(x+m)-f(x)>2m$”（仍取 $a=-3,b=1$），其余条件不变。",
      oralRequirement:
        "只需口述：此时构造的同构函数 $g(t)$ 会变成什么？方程 $g(t)=g(0)$ 的正根会比 $2\\ln 2$ 大还是小？",
      referenceApproach:
        "构造 $g(t)=f(t)-2t=te^t-5t+1$；端点条件 $h(0)=m(e^m-5)\\ge 0$，故 $m\\ge\\ln 5>\\ln 4=2\\ln 2$，取值范围变为 $[\\ln 5,+\\infty)$。",
    },
  },
  coachScript: {
    openingMessage:
      "假定你已由第 (1) 问切线条件算出了 $a=-3,b=1$。直接进第 (2) 问：把右边的 $m$ 拆成 $(x+m)-x$ 后构造 $g(x)=f(x)-x$，再设 $h(x)=g(x+m)-g(x)$，当 $m>0$ 时 $h(x)$ 的单调性如何？",
    checkpoints: [
      {
        id: "q19-26b-cp-1",
        title: "同构构造 g(x) 与 h(x)",
        prompt:
          "写出 $g(x)$ 的解析式，并用 $g'(x)$ 递增说明 $m>0$ 时 $h(x)=g(x+m)-g(x)$ 在 $[0,+\\infty)$ 上递增，解出 $m$ 的范围。",
        expectedKeywords: ["xe^x-4x+1", "f(x)-x", "2ln2", "ln4", "ln 4", "2 ln 2"],
        successFeedback: "非常准！$h(x)$ 严格递增等价于 $h(0)=m(e^m-4)\\ge 0$，故 $m\\ge\\ln 4=2\\ln 2$。",
        diagnostics: {
          missed_condition:
            "注意 $m>0$ 时才有 $x+m>x\\ge 0$，所以要先单独排除 $m\\le 0$。",
          wrong_model:
            "把常数拆成 $m=(x+m)-x$，构造 $h(x)=g(x+m)-g(x)$ 后求导比较 $g'(x+m)$ 与 $g'(x)$。",
          tool_conversion_stuck:
            "$h'(x)=g'(x+m)-g'(x)$，而 $g'(x)=(x+1)e^x-4$ 在 $(0,+\\infty)$ 严格递增，所以 $h'(x)$ 正还是负？",
          calculation_slip:
            "代入 $a=-3$ 后 $g(x)=xe^x-4x+1$，$h(0)=g(m)-g(0)=me^m-4m=m(e^m-4)$。",
        },
      },
      {
        id: "q19-26b-cp-2",
        title: "确认 m=2ln2 为闭区间端点",
        prompt:
          "为什么 $m=2\\ln 2$（此时 $h(0)=0$）也能满足“对任意 $x>0$，$h(x)>0$”？",
        expectedKeywords: ["严格递增", "递增", "h(0)=0", "闭区间", "严格"],
        successFeedback: "抓住精髓了！因为 $h(x)$ 在 $[0,+\\infty)$ 上严格递增，只要 $x>0$ 就有 $h(x)>h(0)=0$，所以闭区间端点可以取到！",
        diagnostics: {
          missed_condition:
            "盯紧题目范围是严格大于 $x>0$，不包括 $x=0$！",
          wrong_model:
            "不需要再做极端趋近分析，直接利用刚证出的“$h(x)$ 在 $[0,+\\infty)$ 严格递增”。",
          tool_conversion_stuck:
            "当 $m=2\\ln 2$ 时 $h(0)=0$，那么对于任意严格大于 $0$ 的 $x$，$h(x)$ 与 $h(0)$ 谁大？",
          calculation_slip:
            "核对一下：$e^{2\\ln 2}=e^{\\ln 4}=4$，所以 $h(0)=2\\ln 2\\cdot(4-4)=0$。",
        },
      },
      {
        id: "q19-26b-cp-3",
        title: "第 (3) 问提公因式锁定 k=-2",
        prompt:
          "第 (3) 问消去线性项并同乘 $e^{x-k}$ 提走 $(e^x-1)>0$ 得 $F(x)=x(e^x+1)+k(e^x-1)$。算 $F'(0)$ 并指出 $k$ 的最小值。",
        expectedKeywords: ["k+2", "-2", "k=-2"],
        successFeedback: "全部打通！$F'(0)=k+2$，当 $k<-2$ 在 $(0,-k-2)$ 上 $F(x)<0$ 矛盾；$k\\ge -2$ 时 $F(x)\\ge G(x)>0$，最小值为 $-2$！",
        diagnostics: {
          missed_condition:
            "注意 $F(0)=0$，所以当 $F'(0)=k+2<0$ 时在原点右侧必有一小段使 $F(x)<0$。",
          wrong_model:
            "先求 $u(x)=F'(x)=(x+k+1)e^x+1$，再求 $u'(x)=(x+k+2)e^x$，看它什么时候小于 $0$。",
          tool_conversion_stuck:
            "令 $u'(x)=(x+k+2)e^x<0$，解出的 $x$ 区间就是 $(0,-k-2)$！在此区间上 $F'(x)<u(0)<0$。",
          calculation_slip:
            "$F(x)=x(e^x+1)+k(e^x-1)$ 求导得 $F'(x)=(e^x+1)+xe^x+ke^x=(x+k+1)e^x+1$，代 $x=0$ 得 $k+2$。",
        },
      },
    ],
    closingSummary: [
      "遇 $f(x+m)-f(x)>m$ 这类“增量大于常数”的题，拆出同构差函数 $h(x)=g(x+m)-g(x)$ 可直接把恒成立化归为 $h(0)\\ge 0$。",
      "因 $h(x)$ 在 $[0,+\\infty)$ 严格递增，开区间 $x>0$ 上的严格不等式刚好允许端点取等 $h(0)=0$。",
      "对称指数不等式先消线性项并乘 $e^{x-k}$ 提取正因子 $(e^x-1)$，端点导数 $F'(0)$ 会立刻暴露临界值。",
    ],
    variantQuestion:
      "如果把第 (2) 问右边的 $m$ 改为 $2m$，请口述：$h(0)\\ge 0$ 会把 $m$ 的范围变成什么？",
  },
};
