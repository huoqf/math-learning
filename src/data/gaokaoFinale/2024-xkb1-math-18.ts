/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-18.ts
 * @description 2024 年新课标 I 卷数学第 18 题（17 分，解答大题 · 中心对称与充要条件求参）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_18: FinaleProblem = {
  id: "2024-xkb1-math-18",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 18,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "对数分式函数中心对称性证明与充要条件含参求解",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 中心对称与充要条件求参",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "已知函数 $f(x)=\\ln\\frac{x}{2-x}+ax+b(x-1)^3$。",
    "(1) 若 $b=0$，且 $f'(x)\\ge 0$，求 $a$ 的最小值；",
    "(2) 证明：曲线 $y=f(x)$ 是中心对称图形；",
    "(3) 若 $f(x)>-2$ 当且仅当 $1<x<2$，求 $b$ 的取值范围。",
  ].join("\n"),
  officialAnswer: [
    "(1) $a$ 的最小值为 $-2$；",
    "(2) 见解析（证明对任意 $x\\in(0,2)$ 有 $f(x)+f(2-x)=2a$，故曲线关于点 $(1,a)$ 中心对称）；",
    "(3) $b$ 的取值范围为 $\\left[-\\frac{2}{3},+\\infty\\right)$（即 $b\\ge -\\frac{2}{3}$）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：第 (3) 问由连续性与中心对称先锁定 $f(1)=-2\\implies a=-2$，再通过换元 $t=x-1\\in(0,1)$ 严格证明充分性与必要性，得出 $b\\ge -\\frac{2}{3}$。",
  deconstruction: {
    primaryMethodLabel: "中心对称定 a=-2 + 平移奇函数 g(t) 充要双证",
    visualLinks: [
      {
        label: "函数对称性实验室",
        route: "/function-symmetry",
        usageTip: "观察曲线关于 $(1,a)$ 中心对称，平移后成为原点奇函数。",
        isDedicatedAnimation: false,
      },
      {
        label: "单变量恒成立实验室",
        route: "/constant-single",
        usageTip: "对应第 (1) 问 $f'(x)\\ge 0$ 恒成立求参数最小值 $-2$。",
        isDedicatedAnimation: false,
      },
      {
        label: "导数单调性与极值实验室",
        route: "/derivative-monotonicity",
        usageTip: "对比 $b=-\\frac{2}{3}$ 临界两侧导函数符号的变化。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "函数中心对称性定义与验证",
          textbookModule: "必修第一册 · 第三章 函数的奇偶性与对称性",
          coreIdea:
            "曲线 $y=f(x)$ 关于点 $(m,n)$ 中心对称等价于定义域关于 $x=m$ 对称且 $f(x)+f(2m-x)=2n$。",
          relatedRoute: "/function-symmetry",
          relatedRouteLabel: "打开函数对称性实验室",
        },
        {
          name: "导数恒成立与单变量最值",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "第 (1) 问 $f'(x)=\\frac{2}{x(2-x)}+a\\ge 0$，直接利用二次函数 $x(2-x)\\le 1$ 得 $a_{\\min}=-2$。",
          relatedRoute: "/constant-single",
          relatedRouteLabel: "打开单变量恒成立实验室",
        },
        {
          name: "导数符号分类与零点必要性探路",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "换元 $t=x-1\\in(0,1)$ 后 $g'(t)=t^2\\left(\\frac{2}{1-t^2}+3b\\right)$；若 $b<-\\frac{2}{3}$，显式构造 $t_0=\\sqrt{1+\\frac{2}{3b}}\\in(0,1)$ 证出小区间内 $g(t)<0$ 矛盾！",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（第 (2) 问对称性 → 锁定 $a=-2$）：题目说“$f(x)>-2$ 当且仅当 $1<x<2$”，由连续性得 $f(1)=-2$，而中心对称直接送出 $f(1)=a$，一秒锁定 $a=-2$！",
        "接口 2（中心平移 → 奇函数 $g(t)$）：令 $t=x-1$ 把对称中心 $(1,-2)$ 平移到原点，只需要在半区间 $t\\in(0,1)$ 证明 $g(t)>0$ 恒成立，另一半 $(-1,0)$ 自动由奇函数保证 $g(t)<0$！",
      ],
      disguises: [
        "漏证必要性陷阱：很多同学只写“当 $b\\ge -\\frac{2}{3}$ 时 $g'(t)>0$ 故成立”，却忘记证明当 $b<-\\frac{2}{3}$ 时一定存在 $t\\in(0,1)$ 使 $g(t)<0$（会被扣掉至少 $3$ 分）。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=\\ln\\frac{x}{2-x}+ax+b(x-1)^3$",
        triggeredModel: "定义域 $(0,2)$ + 对称中心 $(1,a)$",
        hiddenTrap: "验证中心对称前必须先交代定义域 $(0,2)$ 关于 $x=1$ 对称！",
        firstAction: "先写定义域 $(0,2)$，再算 $f(x)+f(2-x)$。",
      },
      {
        signal: "$f(x)>-2$ 当且仅当 $1<x<2$",
        triggeredModel: "连续性定 $a=-2$ + 平移奇函数 $g(t)$",
        hiddenTrap:
          "必须说明充分性（$b\\ge -\\frac{2}{3}\\implies$ 当且仅当 $1<x<2$）与必要性（$b<-\\frac{2}{3}$ 矛盾）。",
        firstAction:
          "先由 $f(1)=-2$ 得 $a=-2$，再令 $t=x-1$ 得 $g(t)=\\ln\\frac{1+t}{1-t}-2t+bt^3$ 并求导。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问与第 (2) 问：求 $a_{\\min}$ 并证中心对称",
        scorePoint: "约 8 分",
        derivation:
          "由 $\\frac{x}{2-x}>0$ 得定义域为 $(0,2)$。\n(1) 当 $b=0$ 时，$f(x)=\\ln x-\\ln(2-x)+ax$，求导得\n$f'(x)=\\frac{1}{x}+\\frac{1}{2-x}+a=\\frac{2}{x(2-x)}+a.$\n因 $x\\in(0,2)$，有 $x(2-x)=1-(x-1)^2\\le 1$（当 $x=1$ 时取等号），故 $\\frac{2}{x(2-x)}\\ge 2$。要使 $f'(x)\\ge 0$ 恒成立，需 $a\\ge -2$，因此 $a$ 的最小值为 $-2$。\n(2) 定义域 $(0,2)$ 关于 $x=1$ 对称（对任意 $x\\in(0,2)$，有 $2-x\\in(0,2)$）。且\n$f(x)+f(2-x)=\\left[\\ln\\frac{x}{2-x}+\\ln\\frac{2-x}{x}\\right]+a[x+(2-x)]+b\\left[(x-1)^3+(1-x)^3\\right]=0+2a+0=2a.$\n故曲线 $y=f(x)$ 关于点 $(1,a)$ 中心对称。",
      },
      {
        id: "step-2",
        title:
          "第 (3) 问：锁定 $a=-2$ 并严格证明充要条件 $b\\ge -\\frac{2}{3}$",
        scorePoint: "约 9 分",
        isDecisiveMove: true,
        motivation:
          "第 (2) 问就是为第 (3) 问搭的桥：由“当且仅当 $1<x<2$”及连续性立刻定出 $a=-2$；平移 $t=x-1$ 后 $g(t)$ 是奇函数，只需控制半区间 $(0,1)$ 上的导数 $g'(t)=t^2\\left(\\frac{2}{1-t^2}+3b\\right)$ 即可完成充分与必要双证！",
        derivation:
          "由题意知 $f(x)>-2$ 的解集为 $(1,2)$。当 $x\\in(1,2)$ 时 $f(x)>-2$，当 $x\\in(0,1]$ 时 $f(x)\\le -2$。由 $f(x)$ 在 $x=1$ 处连续，必有 $f(1)=-2$。而 $f(1)=\\ln 1+a+0=a$，故 $a=-2$。\n令 $t=x-1\\in(-1,1)$，构造 $g(t)=f(1+t)+2=\\ln\\frac{1+t}{1-t}-2t+bt^3$。由 (2) 知 $g(t)$ 是 $(-1,1)$ 上的奇函数（$g(-t)=-g(t)$）。于是原条件等价于：**当 $t\\in(0,1)$ 时 $g(t)>0$ 恒成立**（因奇函数自动保证 $t\\in(-1,0)$ 时 $g(t)<0$ 且 $g(0)=0$）。\n对 $g(t)$ 求导并通分：\n$g'(t)=\\frac{1}{1+t}+\\frac{1}{1-t}-2+3bt^2=\\frac{2}{1-t^2}-2+3bt^2=t^2\\left(\\frac{2}{1-t^2}+3b\\right).$\n① **充分性（当 $b\\ge -\\frac{2}{3}$ 时）**：对任意 $t\\in(0,1)$，因 $0<1-t^2<1$，有 $\\frac{2}{1-t^2}>2$，故 $\\frac{2}{1-t^2}+3b>2+3\\left(-\\frac{2}{3}\\right)=0$，从而 $g'(t)>0$。因此 $g(t)$ 在 $[0,1)$ 上严格递增，对 $t\\in(0,1)$ 有 $g(t)>g(0)=0$，满足题意。\n② **必要性（当 $b<-\\frac{2}{3}$ 时）**：此时 $-1<\\frac{2}{3b}<0$，令 $t_0=\\sqrt{1+\\frac{2}{3b}}\\in(0,1)$。对任意 $t\\in(0,t_0)$，有 $1-t^2>1-t_0^2=-\\frac{2}{3b}>0$，从而 $\\frac{2}{1-t^2}<-3b$，即 $g'(t)<0$。因此 $g(t)$ 在 $[0,t_0]$ 上严格递减，故 $g(t_0)<g(0)=0$，与题意矛盾！\n综上，$b$ 的取值范围为 $\\left[-\\frac{2}{3},+\\infty\\right)$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-direct-x-derivative",
        title: "原变量 $x$ 不换元直接求导分类讨论法",
        perspective: "直接通法 · 零换元衔接",
        suitableFor: "free-response-rigorous",
        keyIdea:
          "锁死 $a=-2$ 后直接保留原变量 $x$，把 $f'(x)$ 通分成 $(x-1)^2\\left(\\frac{2}{x(2-x)}+3b\\right)$，直接讨论导数在 $(0,2)$ 上的符号完成充分与必要双证。",
        derivation:
          "由题意得 $f(1)=-2\\implies a=-2$。此时 $f(x)=\\ln\\frac{x}{2-x}-2x+b(x-1)^3$，求导通分：\n$f'(x)=\\frac{2}{x(2-x)}-2+3b(x-1)^2=\\frac{2(x-1)^2}{x(2-x)}+3b(x-1)^2=(x-1)^2\\left[\\frac{2}{x(2-x)}+3b\\right].$\n1. **当 $b\\ge -\\frac{2}{3}$ 时**：因 $0<x(2-x)\\le 1$（仅在 $x=1$ 取等），故 $\\frac{2}{x(2-x)}+3b\\ge 2+3\\left(-\\frac{2}{3}\\right)=0$，且仅可能在 $x=1$ 处取零。从而 $f'(x)\\ge 0$ 且不恒为零，$f(x)$ 在 $(0,2)$ 上严格单调递增！结合 $f(1)=-2$，立得 $f(x)>-2\\iff 1<x<2$。\n2. **当 $b<-\\frac{2}{3}$ 时**：此时 $0<-\\frac{2}{3b}<1$，令 $x_0=1+\\sqrt{1+\\frac{2}{3b}}\\in(1,2)$。当 $x\\in(1,x_0)$ 时，$x(2-x)=1-(x-1)^2>1-(x_0-1)^2=-\\frac{2}{3b}$，故 $\\frac{2}{x(2-x)}+3b<0$，$f'(x)<0$。于是 $f(x)$ 在 $[1,x_0]$ 上严格递减，得 $f(x_0)<f(1)=-2$，与题意矛盾！\n综上，$b$ 的取值范围为 $\\left[-\\frac{2}{3},+\\infty\\right)$。",
        prosAndCons:
          "呼应解析卷第 23–24 页原变量通法，省去引入新函数 $g(t)$ 的步骤，并直接复用第 (1) 问的 $x(2-x)\\le 1$ 放缩。",
        visualLinks: [
          {
            label: "导数单调性与极值实验室",
            route: "/derivative-monotonicity",
            usageTip:
              "对比 $b=-\\frac{2}{3}$ 时 $f'(x)$ 恰好在 $x=1$ 处触零且其余全正。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "导数公因式提取与全局递增判定",
              textbookModule: "选择性必修第二册 · 导数与单调性",
              coreIdea:
                "直接复用第 (1) 问的 $x(2-x)=1-(x-1)^2\\le 1$ 化简 $f'(x)$。",
              relatedRoute: "/constant-single",
              relatedRouteLabel: "打开单变量恒成立实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$\\frac{2}{x(2-x)}-2=\\frac{2(x-1)^2}{x(2-x)}$）：直接与 $3b(x-1)^2$ 合并出公因式 $(x-1)^2$。",
          ],
          disguises: [
            "当 $b=-\\frac{2}{3}$ 时虽然 $f'(1)=0$，但只是孤立零点，$f(x)$ 依然严格递增！",
          ],
        },
        conditionTable: [
          {
            signal: "锁死 $a=-2$ 后求导 $f'(x)$",
            triggeredModel: "通分提取公因式 $(x-1)^2$",
            hiddenTrap: "$2-2x(2-x)=2(x-1)^2$，勿算错符号。",
            firstAction:
              "写出 $f'(x)=(x-1)^2\\left[\\frac{2}{x(2-x)}+3b\\right]$。",
          },
          {
            signal: "分 $b\\ge -\\frac{2}{3}$ 与 $b<-\\frac{2}{3}$ 讨论",
            triggeredModel: "充分性递增 + 必要性显式反例 $x_0$",
            hiddenTrap:
              "必证 $b<-\\frac{2}{3}$ 时存在 $x_0\\in(1,2)$ 使 $f(x_0)<-2$。",
            firstAction: "构造 $x_0=1+\\sqrt{1+\\frac{2}{3b}}$ 推出矛盾。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "不换元直接通分提取 $(x-1)^2$",
            scorePoint: "复用第(1)问",
            derivation:
              "锁定 $a=-2$ 后求导得 $f'(x)=(x-1)^2\\left[\\frac{2}{x(2-x)}+3b\\right]$。",
          },
          {
            id: "alt-step-2",
            title: "分两类完成充要双证",
            scorePoint: "严谨闭环",
            isDecisiveMove: true,
            motivation:
              "利用 $b\\ge -\\frac{2}{3}$ 全局递增直推充要，再构造 $x_0=1+\\sqrt{1+\\frac{2}{3b}}$ 严密否定 $b<-\\frac{2}{3}$。",
            derivation:
              "当 $b\\ge -\\frac{2}{3}$ 时 $f'(x)\\ge 0$（仅 $x=1$ 可取零），故严格递增得充要条件；当 $b<-\\frac{2}{3}$ 时在 $(1,x_0)$ 上 $f'(x)<0$ 得 $f(x_0)<-2$ 矛盾。故 $b\\ge -\\frac{2}{3}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1)/(2) 问提示",
        prompt:
          "求导时先把 $\\ln\\frac{x}{2-x}$ 拆成 $\\ln x-\\ln(2-x)$！验证中心对称时先写定义域 $(0,2)$，再算 $f(x)+f(2-x)$。",
      },
      {
        level: 2,
        stage: "衔接第 (3) 问",
        prompt:
          "条件“$f(x)>-2$ 当且仅当 $1<x<2$”告诉我们分界点 $x=1$ 处 $f(1)$ 必须等于多少？由此 $a$ 是多少？",
      },
      {
        level: 3,
        stage: "平移奇函数 + 双证",
        prompt:
          "令 $t=x-1$ 得奇函数 $g(t)=\\ln\\frac{1+t}{1-t}-2t+bt^3$，求导提出 $t^2$ 后，分别讨论 $b\\ge -\\frac{2}{3}$ 和 $b<-\\frac{2}{3}$！",
      },
    ],
    microVariant: {
      title: "检查当 $b=-1$ 时使 $g'(t)<0$ 的小区间边界",
      statement:
        "在 $g'(t)=t^2\\left(\\frac{2}{1-t^2}+3b\\right)$ 中取 $b=-1< -\\frac{2}{3}$。",
      oralRequirement:
        "只需口述：此时导数零点 $t_0$ 等于多少？在 $(0,t_0)$ 上 $g(t)$ 是正还是负？",
      referenceApproach:
        "解 $\\frac{2}{1-t^2}=3$ 得 $1-t^2=\\frac{2}{3}\\implies t_0=\\frac{\\sqrt{3}}{3}$；在 $(0,\\frac{\\sqrt{3}}{3})$ 上 $g'(t)<0$，故 $g(t)<g(0)=0$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道 2024 导数压轴题设计得非常优雅！前两问很快算出 $a_{\\min}=-2$ 且曲线关于点 $(1,a)$ 中心对称。进入第 (3) 问：由“$f(x)>-2$ 当且仅当 $1<x<2$”先确定参数 $a$ 等于多少？",
    checkpoints: [
      {
        id: "q18-24a-cp-1",
        title: "锁定 a=-2 与奇函数换元",
        prompt:
          "先确定 $a$ 的值，再令 $t=x-1$ 写出 $g(t)=f(1+t)+2$ 及其导数 $g'(t)$ 的因式分解式。",
        expectedKeywords: ["a=-2", "t^2", "2/(1-t^2)+3b", "3b"],
        successFeedback:
          "非常准！$a=-2$，且 $g'(t)=t^2\\left(\\frac{2}{1-t^2}+3b\\right)$！",
        diagnostics: {
          missed_condition:
            "因为 $f$ 连续且解集边界是 $x=1$，所以必有 $f(1)=-2$，而 $f(1)=a$。",
          wrong_model:
            "平移对称中心到原点：令 $t=x-1\\in(-1,1)$，把问题化为在 $(0,1)$ 上 $g(t)>0$ 恒成立。",
          tool_conversion_stuck:
            "计算 $\\frac{1}{1+t}+\\frac{1}{1-t}-2=\\frac{2}{1-t^2}-2=\\frac{2t^2}{1-t^2}$，再加上 $3bt^2$ 提公因子 $t^2$？",
          calculation_slip:
            "提出 $t^2$ 后括号里是 $\\frac{2}{1-t^2}+3b$，注意 $b$ 的系数是 $3$。",
        },
      },
      {
        id: "q18-24a-cp-2",
        title: "双证得出 b 的范围",
        prompt:
          "根据 $\\frac{2}{1-t^2}$ 在 $(0,1)$ 上的最小值（下界），$b$ 的取值范围是什么？若 $b<-\\frac{2}{3}$ 怎么举矛盾？",
        expectedKeywords: ["-2/3", "b>=-2/3", "[-2/3,+∞)", "t_0", "小于0"],
        successFeedback:
          "通关！$b\\ge -\\frac{2}{3}$ 时恒有 $g'(t)>0$；$b<-\\frac{2}{3}$ 时取 $t_0=\\sqrt{1+\\frac{2}{3b}}$ 得 $g(t_0)<0$ 矛盾！",
        diagnostics: {
          missed_condition:
            "别忘了答卷必须写出 $b<-\\frac{2}{3}$ 时的反例区间证明，否则会扣必要性分！",
          wrong_model:
            "当 $t\\in(0,1)$ 时 $0<1-t^2<1$，所以 $\\frac{2}{1-t^2}>2$，只需令 $2+3b\\ge 0$。",
          tool_conversion_stuck:
            "解 $2+3b\\ge 0$ 得 $b\\ge -\\frac{2}{3}$；当 $b<-\\frac{2}{3}$ 时令 $\\frac{2}{1-t_0^2}+3b=0$ 解出 $t_0$？",
          calculation_slip:
            "边界是 $b=-\\frac{2}{3}$（闭区间 $[-\\frac{2}{3},+\\infty)$），因为在 $t\\in(0,1)$ 上严格有 $\\frac{2}{1-t^2}>2$。",
        },
      },
    ],
    closingSummary: [
      "拆开对数分式 $\\ln\\frac{x}{2-x}=\\ln x-\\ln(2-x)$ 后，求导和验对称都变得极简。",
      "第 (2) 问证中心对称往往就是第 (3) 问的脚手架——直接锁定 $f(1)=a=-2$ 并平移成奇函数。",
      "遇到“当且仅当”的含参最值题，务必写全充分性（恒成立）与必要性（小区间矛盾）。",
    ],
    variantQuestion:
      "在 $g'(t)=t^2\\left(\\frac{2}{1-t^2}+3b\\right)$ 中若取 $b=-1$，请口述导数零点 $t_0$ 等于多少？",
  },
};
