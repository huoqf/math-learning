/**
 * @file src/data/gaokaoFinale/2026-qg2-math-19.ts
 * @description 2026 年全国二卷数学第 19 题（17 分，函数与导数 · 恒成立与端点分析）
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
    "(2) $m$ 的取值范围为 $[2\\ln 2,+\\infty)$；",
    "(3) $k$ 的最小值为 $-2$。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 18 页的 3 处排版笔误：① 第 (1) 问代入切线方程漏写负号（$b=2\\times 0+1$ 实为 $-2\\times 0+1=1$）；② 第 (2) 问同构移项误写为 $f(x+m)-(x-m)$（实为 $f(x+m)-(x+m)$）；③ 第 (3) 问代入特值误写为 $f(2x+2)$（实为 $f(2k+2)$）。第 (3) 问采用课标内两次构造导函数与放缩法完整证明。",
  deconstruction: {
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
          name: "同构移项与单调区间端点分析",
          textbookModule: "选择性必修第二册 · 第五章 导数在研究函数中的应用",
          coreIdea:
            "把 $f(x+m)-f(x)>m$ 改写成 $g(x+m)>g(x)$，其中 $g(x)=f(x)-x$，再利用 $g(x)$ 先减后增且 $g(0)=g(2\\ln 2)=1$ 锁定边界 $m\\ge 2\\ln 2$。",
          relatedRoute: "/constant-single",
          relatedRouteLabel: "打开单变量恒成立实验室",
        },
        {
          name: "超越函数放缩与必要性探路",
          textbookModule: "选择性必修第二册 · 第五章 导数的综合应用",
          coreIdea:
            "对 $f(x+k)+f(k-x)>2f(k)$ 先消去一次项 $ax+b$ 并同除 $e^k>0$，再通过构造辅助函数 $u(x)=h'(x)$ 判断其在 $x=0$ 附近的正负性。",
          relatedRoute: "/derivative-transcendental",
          relatedRouteLabel: "打开超越函数放缩实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（差分不等式 → 同构单函数）：第 (2) 问右侧的 $m$ 正好等于 $(x+m)-x$，拆开移项即得 $g(x+m)>g(x)$。",
        "接口 2（对称不等式 → 消线性项）：第 (3) 问中 $(x+k)+(k-x)-2k=0$，所有一次项 $ax$ 与常数项 $b$ 自动抵消，指数部分提取公共因子 $e^k>0$。",
        "接口 3（连续性放缩 → 必要性否定）：当 $k<-2$ 时不直接猜复杂特值，只需在 $(0,1]$ 上用基础不等式 $e^x-e^{-x}<4x$ 证出 $u'(x)<0$ 在原点右侧小区间成立，反推 $h(x)<0$ 矛盾。",
      ],
      disguises: [
        "隐藏同构：第 (2) 问的 $m$ 单独挂在右边，看似双变量不等式，其实是函数 $g(x)=xe^x-4x+1$ 向左平移的增量对比。",
        "端点陷阱：第 (2) 问求出的临界值 $m=2\\ln 2$ 是**闭区间** $[2\\ln 2,+\\infty)$！因为在 $x>0$ 时严格有 $x+m>2\\ln 2$，所以 $g(x+m)>g(2\\ln 2)=1>g(x)$ 在 $m=2\\ln 2$ 处依然严格成立。",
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
        triggeredModel: "同构构造 $g(x)=f(x)-x$",
        hiddenTrap: "必须分类讨论 $m<0$、$0\\le m<2\\ln 2$ 和 $m\\ge 2\\ln 2$，并检验端点 $m=2\\ln 2$ 是否取到。",
        firstAction: "改写为 $g(x+m)>g(x)$，求导 $g'(x)=(x+1)e^x-4$ 并找出零点 $x_0\\in(0,1)$。",
      },
      {
        signal: "$g(0)=1$，想找另一个使 $g(t)=1$ 的正数 $t$",
        triggeredModel: "解简单超越方程 $te^t-4t=0$",
        hiddenTrap: "不要盲目二分估算，常数项 $1$ 消掉后能直接提出公因式 $t$！",
        firstAction: "令 $te^t-4t=0\\,(t>0)$，约掉 $t$ 得 $e^t=4\\implies t=2\\ln 2$。",
      },
      {
        signal: "$x>0$ 时，$f(x+k)+f(k-x)>2f(k)$，求 $k_{\\min}$",
        triggeredModel: "消去线性项 + 两次构造导函数 + 小区间放缩",
        hiddenTrap: "要证明 $k=-2$ 为最小值，既要证 $k\\ge -2$ 时恒成立（充分性），又要证任意 $k<-2$ 都存在 $x>0$ 使不等式失败（必要性）。",
        firstAction: "消去 $ax+b$ 并除以 $e^k>0$，设 $h(x)=(k+x)e^x+(k-x)e^{-x}-2k$，计算 $h'(x)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由切点与斜率求 $a,b$",
        scorePoint: "约 3 分",
        derivation:
          "因为 $f'(x)=(x+1)e^x+a$，由切线方程 $y=-2x+1$ 得 $f'(0)=1+a=-2$，解得 $a=-3$。又切点 $(0,f(0))$ 在切线上，所以 $f(0)=b=-2\\times 0+1=1$。故 $a=-3,\\,b=1$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：同构为 $g(x+m)>g(x)$ 并讨论端点 $m=2\\ln 2$",
        scorePoint: "约 6 分",
        isDecisiveMove: true,
        motivation:
          "原不等式含 $x$ 和 $m$ 两个变量且 $x$ 分别藏在 $f(x+m)$ 与 $f(x)$ 中；注意到右边恰为 $(x+m)-x$，移项就能把 $x+m$ 与 $x$ 彻底分离到同构函数 $g(t)=f(t)-t$ 两侧，瞬间看出与 $g(0)=1$ 的关系。",
        derivation:
          "原不等式等价于 $f(x+m)-(x+m)>f(x)-x$。令 $g(x)=f(x)-x=xe^x-4x+1$，则当 $x>0$ 时需 $g(x+m)>g(x)$ 恒成立。\n求导得 $g'(x)=(x+1)e^x-4$。当 $x>0$ 时，$g'(x)$ 单调递增，且 $g'(0)=-3<0$，$g'(1)=2e-4>0$，故存在唯一 $x_0\\in(0,1)$ 使得 $g'(x_0)=0$。于是 $g(x)$ 在 $(0,x_0)$ 上单调递减，在 $(x_0,+\\infty)$ 上单调递增。又解 $g(t)=1$（即 $t(e^t-4)=0$）得正根 $t=2\\ln 2>1>x_0$。\n分类讨论如下：\n① 若 $m\\le 0$，取 $x=x_0-m\\ge x_0>0$，则 $x+m=x_0\\le x$。当 $m=0$ 时 $g(x)>g(x)$ 不成立；当 $m<0$ 时因 $g$ 在 $[x_0,+\\infty)$ 单调递增，有 $g(x_0)<g(x_0-m)$，矛盾。\n② 若 $0<m<2\\ln 2$，因 $g(m)<\\max\\{g(0),g(2\\ln 2)\\}=1$，由 $g$ 的连续性，当 $x>0$ 且充分接近 $0$ 时，$g(x)$ 无限接近 $g(0)=1$，$g(x+m)$ 无限接近 $g(m)<1$，故必存在 $x>0$ 使 $g(x+m)<g(x)$，矛盾。\n③ 若 $m\\ge 2\\ln 2$，对任意 $x>0$：若 $x\\in(0,x_0]$，则 $x+m>2\\ln 2$，故 $g(x+m)>g(2\\ln 2)=1=g(0)>g(x)$；若 $x>x_0$，则 $x+m>x>x_0$，由递增性得 $g(x+m)>g(x)$。\n综上，$m$ 的取值范围为 $[2\\ln 2,+\\infty)$。",
      },
      {
        id: "step-3",
        title: "第 (3) 问：消线性项后用辅助函数导数夹出 $k_{\\min}=-2$",
        scorePoint: "约 8 分",
        isDecisiveMove: true,
        motivation:
          "先把线性项 $ax+b$ 全部消掉并除以 $e^k>0$，函数立刻变得极其对称：$h(x)=(k+x)e^x+(k-x)e^{-x}-2k$ 且 $h(0)=0$。不断求导发现决定 $x=0$ 附近符号的系数正是 $k+2$，于是一眼锁定分界点 $k=-2$。",
        derivation:
          "代入 $f(x)=xe^x-3x+1$，因为 $(k+x)+(k-x)-2k=0$，所有一次项与常数项抵消，不等式等价于 $e^k\\left[(k+x)e^x+(k-x)e^{-x}-2k\\right]>0$。因 $e^k>0$，设 $h(x)=(k+x)e^x+(k-x)e^{-x}-2k$，只需研究 $x>0$ 时 $h(x)>0$ 恒成立的条件。\n注意到 $h(0)=0$，求导记 $u(x)=h'(x)=(k+x+1)e^x-(k-x+1)e^{-x}$，仍有 $u(0)=0$。再对 $u(x)$ 求导得：\n$u'(x)=(k+2)(e^x+e^{-x})+x(e^x-e^{-x}).$\n① 充分性（当 $k\\ge -2$ 时）：对任意 $x>0$，有 $e^x-e^{-x}>0$ 且 $e^x+e^{-x}>0$，所以 $u'(x)=(k+2)(e^x+e^{-x})+x(e^x-e^{-x})>0$。故 $u(x)=h'(x)$ 在 $(0,+\\infty)$ 单调递增，从而 $h'(x)>u(0)=0$，继而 $h(x)$ 在 $(0,+\\infty)$ 单调递增，得 $h(x)>h(0)=0$，满足题意。\n② 必要性（当 $k<-2$ 时）：先证对 $x\\in(0,1]$ 有 $e^x-e^{-x}<4x$。令 $w(x)=4x-e^x+e^{-x}$，则 $w(0)=0$，$w'(x)=4-(e^x+e^{-x})$；因 $x\\in(0,1]$ 时 $e^x+e^{-x}\\le e+e^{-1}<3.1<4$，故 $w'(x)>0$，即 $w(x)>0$，于是 $e^x-e^{-x}<4x$。\n记 $c=-(k+2)>0$，取 $\\delta=\\min\\left\\{1,\\,\\sqrt{\\frac{c}{2}}\\right\\}>0$。对任意 $x\\in(0,\\delta)$，利用 $e^x+e^{-x}>2$ 及 $e^x-e^{-x}<4x$，有：\n$u'(x)=-c(e^x+e^{-x})+x(e^x-e^{-x})<-2c+4x^2<-2c+4\\cdot\\frac{c}{2}=0.$\n故 $u(x)=h'(x)$ 在 $(0,\\delta)$ 单调递减，从而 $h'(x)<u(0)=0$，继而 $h(x)$ 在 $(0,\\delta)$ 单调递减，因此存在 $x\\in(0,\\delta)$ 使得 $h(x)<h(0)=0$，与题意矛盾！\n综上，$k$ 的最小值为 $-2$。",
        extensionNote:
          "在选填题里可用 $x$ 趋近 $0$ 时的局部展开（例如泰勒展开）快速预判 $h(x)\\approx (k+2)x^2$ 猜出临界值 $k=-2$，但大题解答必须严格按照上面的 $u'(x)$ 符号放缩来写，确保每一步都符合高中课标。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "第 (2) 问看着右边单独的 $m$，试着把它写成 $(x+m)-x$，把含 $x+m$ 的项全放左边、含 $x$ 的项全放右边，新函数 $g(t)$ 是什么？",
      },
      {
        level: 2,
        stage: "锁定临界点",
        prompt:
          "第 (2) 问求完 $g(x)=xe^x-4x+1$ 的先减后增区间后，算一算方程 $g(t)=g(0)=1$ 除了 $t=0$ 还有一个多大的正根？",
      },
      {
        level: 3,
        stage: "消元对称",
        prompt:
          "第 (3) 问把 $f(x+k)+f(k-x)-2f(k)$ 展开，一次项 $-3x$ 和常数项 $+1$ 去哪了？提走公因式 $e^k>0$ 后，对 $h(x)$ 和 $u(x)=h'(x)$ 分别求一次导，看看常数 $k+2$ 在哪里冒头？",
      },
      {
        level: 4,
        stage: "否定 $k<-2$",
        prompt:
          "当 $k<-2$ 时，$u'(x)=(k+2)(e^x+e^{-x})+x(e^x-e^{-x})$ 在 $x=0$ 处为负值。只需在 $(0,1]$ 上用 $e^x-e^{-x}<4x$ 放缩，就能找到一小段 $(0,\\delta)$ 让 $u'(x)<0$。",
      },
    ],
    microVariant: {
      title: "把第 (2) 问的右端常数改为 $2m$",
      statement:
        "如果把第 (2) 问的“当 $x>0$ 时，$f(x+m)-f(x)>m$”改为“当 $x>0$ 时，$f(x+m)-f(x)>2m$”（仍取 $a=-3,b=1$），其余条件不变。",
      oralRequirement:
        "只需口述：此时构造的同构函数 $g(t)$ 会变成什么？方程 $g(t)=g(0)$ 的正根会比 $2\\ln 2$ 大还是小？",
      referenceApproach:
        "构造 $g(t)=f(t)-2t=te^t-5t+1$；解 $g(t)=1$ 得 $e^t=5\\implies t=\\ln 5>\\ln 4=2\\ln 2$，故正根变大，$m$ 的取值范围变为 $[\\ln 5,+\\infty)$。",
    },
  },
  coachScript: {
    openingMessage:
      "假定你已由第 (1) 问切线条件算出了参数 $a,b$。直接进第 (2) 问：面对 $f(x+m)-f(x)>m$，怎么把右边的 $m$ 拆开移项，构造出一个只含单变量的函数 $g(t)$？",
    checkpoints: [
      {
        id: "q19-26b-cp-1",
        title: "同构构造 $g(x)$",
        prompt:
          "请写出你构造的新函数 $g(x)$，并解出方程 $g(t)=g(0)$ 的正根 $t$。",
        expectedKeywords: ["xe^x-4x+1", "f(x)-x", "2ln2", "ln4", "ln 4", "2 ln 2"],
        successFeedback: "非常准！$g(x)=xe^x-4x+1$，令 $g(t)=1$ 约掉 $t$ 得 $e^t=4$，正根就是 $t=2\\ln 2$。",
        diagnostics: {
          missed_condition:
            "注意 $x>0$，所以 $g(t)=g(0)$ 只要解 $t>0$ 的正根，不要漏掉端点值 $g(0)=1$。",
          wrong_model:
            "别直接对 $f(x+m)-f(x)$ 关于 $m$ 求导，先用 $m=(x+m)-x$ 把变量分离成同构式 $g(x+m)>g(x)$。",
          tool_conversion_stuck:
            "移项后两边变成 $f(x+m)-(x+m)>f(x)-x$，所以令 $g(x)=f(x)-x$。代进 $f(x)$ 化简看看？",
          calculation_slip:
            "代入 $a=-3$ 后，$f(x)-x=xe^x-3x+1-x=xe^x-4x+1$，不是 $-2x+1$。再解 $e^t=4$？",
        },
      },
      {
        id: "q19-26b-cp-2",
        title: "锁定 m 的闭区间端点",
        prompt:
          "为什么 $0<m<2\\ln 2$ 不行，而 $m=2\\ln 2$ 却刚好**可以**取到？",
        expectedKeywords: ["严格", "x+m>2ln2", "接近0", "连续", "递减", "闭区间"],
        successFeedback: "抓住精髓了！因为 $x>0$ 是开区间，所以 $m=2\\ln 2$ 时严格有 $x+m>2\\ln 2$，恒有 $g(x+m)>1>g(x)$。",
        diagnostics: {
          missed_condition:
            "盯紧题目范围是严格大于 $x>0$，不是 $x\\ge 0$！所以在 $x\\in(0,x_0]$ 时 $g(x)$ 严格小于 $g(0)=1$。",
          wrong_model:
            "判断 $0<m<2\\ln 2$ 时不用解复杂方程，只需让 $x$ 足够靠近 $0$，比较 $g(m)$ 和 $g(0)$ 的大小。",
          tool_conversion_stuck:
            "画个先减后增的草图：$g(0)=g(2\\ln 2)=1$。当 $0<m<2\\ln 2$ 时 $g(m)<1$，而 $x\\to 0^+$ 时 $g(x)\\to 1$，谁更大？",
          calculation_slip:
            "记住 $\\ln 4=2\\ln 2\\approx 1.386>1>x_0$，所以 $x+2\\ln 2$ 一定落在递增区间里。",
        },
      },
      {
        id: "q19-26b-cp-3",
        title: "第 (3) 问临界点 k=-2",
        prompt:
          "第 (3) 问消去线性项并同除 $e^k$ 得 $h(x)=(k+x)e^x+(k-x)e^{-x}-2k$。设 $u(x)=h'(x)$，写出 $u'(x)$ 并找出使 $u'(0)=0$ 的临界值 $k$。",
        expectedKeywords: ["k+2", "-2", "k=-2", "e^x+e^{-x}"],
        successFeedback: "全部打通！$u'(x)=(k+2)(e^x+e^{-x})+x(e^x-e^{-x})$，临界值是 $k=-2$，$k\\ge -2$ 时由 $u'(x)>0$ 两次递增，$k<-2$ 用小区间放缩否定。",
        diagnostics: {
          missed_condition:
            "注意 $h(0)=0$ 且 $u(0)=h'(0)=0$，所以只需判断 $u'(x)$ 在 $x>0$（尤其是 $0$ 右侧附近）的正负。",
          wrong_model:
            "先不用急着代特值凑矛盾，对 $u(x)=h'(x)$ 再求一次导把参数 $k$ 的系数单独露出来。",
          tool_conversion_stuck:
            "先算 $u(x)=h'(x)=(k+x+1)e^x-(k-x+1)e^{-x}$，再对两项分别用乘积求导合并同类项？",
          calculation_slip:
            "检查第二项求导：$-[(1)\\cdot(-e^{-x})+(k-x+1)(-e^{-x})]=(k-x+2)e^{-x}$！两项在 $x=0$ 相加是 $2(k+2)$。",
        },
      },
    ],
    closingSummary: [
      "遇到 $f(x+m)-f(x)>m$ 这类“增量大于常数”的题，第一反应是把常数拆成 $(x+m)-x$ 做同构分离。",
      "严格不等式在开区间 $x>0$ 上的恒成立，常会在临界点 $x=0$ 处因严格单调性而拿到**闭区间**端点。",
      "面对对称和式 $f(x+k)+f(k-x)>2f(k)$，先消线性项提公因式，再通过连续求导在原点附近锁定参数分界值。",
    ],
    variantQuestion:
      "如果把第 (2) 问右边的 $m$ 改为 $2m$，请口述：同构函数 $g(t)$ 变成什么？方程 $g(t)=g(0)$ 的正根会变成多少？",
  },
};
