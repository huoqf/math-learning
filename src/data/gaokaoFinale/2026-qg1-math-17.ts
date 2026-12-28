/**
 * @file src/data/gaokaoFinale/2026-qg1-math-17.ts
 * @description 2026 年全国一卷数学第 17 题（15 分，解答大题 · 截尾几何分布与条件概率无记忆性）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_17: FinaleProblem = {
  id: "2026-qg1-math-17",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 17,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "有限次投篮停止次数的分布列与无记忆性证明",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 截尾几何分布与条件概率",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 12–13 页",
  stem: [
    "设整数 $N\\ge 2$。某同学用一个球进行投篮练习，至多投篮 $N$ 次，当且仅当投中 $1$ 次时或 $N$ 次均未投中时，停止练习。设该同学每次投中的概率为 $p\\,(0<p<1)$，各次投中与否相互独立。记 $X$ 为停止练习时该同学的投篮次数。",
    "(1) 当 $N=4,\\,p=\\frac{1}{3}$ 时，求 $X$ 的分布列；",
    "(2) 设 $k,m$ 均为自然数。",
    "(i) 当 $k\\le N-1$ 时，求 $P(X>k)$；",
    "(ii) 当 $k+m\\le N-1$ 时，证明：$P(X>k+m\\mid X>k)=P(X>m)$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $X$ 的可能取值为 $1,2,3,4$，分布列为：$P(X=1)=\\frac{1}{3}$，$P(X=2)=\\frac{2}{9}$，$P(X=3)=\\frac{4}{27}$，$P(X=4)=\\frac{8}{27}$；",
    "(2)(i) $P(X>k)=(1-p)^k$；",
    "(2)(ii) 见解析（利用事件包含关系 $\\{X>k+m\\}\\subseteq\\{X>k\\}$ 与条件概率公式直接约分得证）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：第 (1) 问概率总和 $\\frac{9+6+4+8}{27}=\\frac{27}{27}=1$，且 $X=4$ 包含“前 $3$ 次未中、第 $4$ 次无论中与否”两类情况。已与《参考答案及评分建议》双源交叉复核，答案与采分点（6 分 + 3 分 + 6 分）完全吻合。",
  deconstruction: {
    primaryMethodLabel: "尾事件直接翻译法",
    visualLinks: [
      {
        route: "/probability-distribution",
        label: "离散型分布与期望实验室",
        usageTip: "核对有限截尾停止规则下所有取值概率之和恒等于 $1$。",
      },
      {
        route: "/probability-bayes",
        label: "条件概率实验室",
        usageTip: "直观理解事件包含 $\\{X>k+m\\}\\subseteq\\{X>k\\}$ 时的条件概率化简。",
      },
      {
        route: "/sequence-geometric",
        label: "等比数列求和实验室",
        usageTip: "对照另解中用等比尾和复核 $P(X>k)=(1-p)^k$ 的代数推导。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "离散型随机变量分布列与归一性",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "明确终止规则：$X=i\\,(i<N)$ 必须前 $i-1$ 次未中且第 $i$ 次命中；而边界 $X=N$ 只需前 $N-1$ 次均未中。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开离散型分布与期望实验室",
        },
        {
          name: "相互独立事件乘法公式",
          textbookModule: "必修第二册 · 第十章 概率",
          coreIdea:
            "事件 $\\{X>k\\}$ 恰好等价于“前 $k$ 次均未投中”，直接得 $(1-p)^k$。",
          relatedRoute: "/probability-independence",
          relatedRouteLabel: "打开独立事件实验室",
        },
        {
          name: "条件概率定义与事件包含关系",
          textbookModule: "选择性必修第三册 · 第七章 条件概率",
          coreIdea:
            "当 $B\\subseteq A$ 时 $P(B\\cap A)=P(B)$，直接代入 $P(B\\mid A)=\\frac{P(B)}{P(A)}$ 即可。",
          relatedRoute: "/probability-bayes",
          relatedRouteLabel: "打开条件概率与贝叶斯实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（停止规则 → 边界值 $X=N$）：第 (1) 问最大失分点在 $X=4$——因为“$4$ 次均未中”也要停，所以第 $4$ 次不用再乘 $p$ 或 $1-p$，直接是 $\\left(\\frac{2}{3}\\right)^3=\\frac{8}{27}$！",
        "接口 2（尾事件翻译 → 幂函数）：$X>k$ 就是“前 $k$ 次都未中”，直接绕开冗长的求和 $\\sum_{j=k+1}^N P(X=j)$。",
      ],
      disguises: [
        "边界限制提醒：题干专门注明 $k\\le N-1$ 和 $k+m\\le N-1$，正是为了保证 $X>k$ 与 $X>k+m$ 的概率严格非零且不会越界到 $N$ 次以后。",
      ],
    },
    conditionTable: [
      {
        signal: "至多投 $4$ 次，投中 $1$ 次或 $4$ 次均未中停止",
        triggeredModel: "分布列 + 尾边界合并",
        hiddenTrap: "千万别把 $P(X=4)$ 写成 $\\left(\\frac{2}{3}\\right)^3\\cdot\\frac{1}{3}$ 而漏掉全不中的 $\\left(\\frac{2}{3}\\right)^4$！",
        firstAction: "写全 $P(X=1),P(X=2),P(X=3)$ 后，直接算 $P(X=4)=\\left(\\frac{2}{3}\\right)^3$ 并验总和为 $1$。",
      },
      {
        signal: "$k\\le N-1$，求 $P(X>k)$",
        triggeredModel: "事件等价翻译 + 独立乘法",
        hiddenTrap: "不要去求和 $P(X=k+1)+\\dots+P(X=N)$；自然数 $k$ 含 $k=0$（此时 $(1-p)^0=1$ 同样成立）。",
        firstAction: "指出 $\\{X>k\\}$ 等价于“前 $k$ 次均未投中”，写下 $P(X>k)=(1-p)^k$。",
      },
      {
        signal: "$k+m\\le N-1$，证明 $P(X>k+m\\mid X>k)=P(X>m)$",
        triggeredModel: "条件概率定义 + 包含关系",
        hiddenTrap: "必须写明因 $m\\ge 0$ 有 $\\{X>k+m\\}\\subseteq\\{X>k\\}$，以及 $0<p<1\\implies P(X>k)>0$。",
        firstAction: "写 $\\frac{P[(X>k+m)\\cap(X>k)]}{P(X>k)}=\\frac{P(X>k+m)}{P(X>k)}$ 并代入第 (i) 问。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：写出 $X=1,2,3,4$ 的分布列并校验归一性",
        scorePoint: "6 分（评分建议：取值 1 + 概率 3 + 分布列 2）",
        derivation:
          "当 $N=4,\\,p=\\frac{1}{3}$ 时，$X$ 的所有可能取值为 $1,2,3,4$，未投中的概率为 $1-p=\\frac{2}{3}$。\n- $P(X=1)=\\frac{1}{3}$；\n- $P(X=2)=\\frac{2}{3}\\times\\frac{1}{3}=\\frac{2}{9}$；\n- $P(X=3)=\\left(\\frac{2}{3}\\right)^2\\times\\frac{1}{3}=\\frac{4}{27}$；\n- $P(X=4)$ 表示前 $3$ 次均未投中（第 $4$ 次投中或未中均停止），故 $P(X=4)=\\left(\\frac{2}{3}\\right)^3=\\frac{8}{27}$。\n校验概率之和：$\\frac{1}{3}+\\frac{2}{9}+\\frac{4}{27}+\\frac{8}{27}=\\frac{9+6+4+8}{27}=1$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：直接翻译尾事件并证明无记忆性",
        scorePoint: "9 分（评分建议：(i) 3 分 + (ii) 6 分）",
        isDecisiveMove: true,
        motivation:
          "若从分布列逐项累加求 $P(X>k)$，要写等比求和还要单独处理最后一项 $P(X=N)$；其实从实际含义看，$X>k$ 就是“前 $k$ 次一次都没中”，一行直接出答案。",
        derivation:
          "(i) 当 $k\\le N-1$ 时，事件 $\\{X>k\\}$ 表示练习在第 $k$ 次结束时仍未停止，这等价于“前 $k$ 次均未投中”。（特别地，当 $k=0$ 时 $P(X>0)=1=(1-p)^0$。）由各次投篮相互独立，得\n$P(X>k)=(1-p)^k.$\n(ii) 当 $k+m\\le N-1$ 时，因为 $m\\ge 0$，所以 $\\{X>k+m\\}\\subseteq\\{X>k\\}$，从而 $\\{X>k+m\\}\\cap\\{X>k\\}=\\{X>k+m\\}$。又因 $0<p<1$，$P(X>k)=(1-p)^k>0$。由条件概率公式及 (i) 得：\n$P(X>k+m\\mid X>k)=\\frac{P[(X>k+m)\\cap(X>k)]}{P(X>k)}=\\frac{P(X>k+m)}{P(X>k)}=\\frac{(1-p)^{k+m}}{(1-p)^k}=(1-p)^m=P(X>m).$\n（因 $m\\le k+m\\le N-1$，最后一步直接适用 (i)。）证毕。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "分布列等比求和验证法（针对第 (2)(i) 问）",
        perspective: "数列求和与分布列定义",
        suitableFor: "free-response-rigorous",
        keyIdea: "先写出一般参数 $N,p$ 下的分布列，再对 $j=k+1,\\dots,N$ 累加尾概率，与事件直接翻译法互证。",
        derivation:
          "由题意得一般分布列：$P(X=j)=(1-p)^{j-1}p\\,(1\\le j\\le N-1)$，且 $P(X=N)=(1-p)^{N-1}$。当 $0\\le k\\le N-1$ 时，\n$P(X>k)=\\sum_{j=k+1}^{N-1}(1-p)^{j-1}p+(1-p)^{N-1}.$\n前 $N-1-k$ 项构成首项为 $(1-p)^k p$、公比为 $1-p$ 的等比数列（当 $k=N-1$ 时该和为空，值为 $0$），求和得\n$p\\cdot\\frac{(1-p)^k[1-(1-p)^{N-1-k}]}{1-(1-p)}+(1-p)^{N-1}=(1-p)^k-(1-p)^{N-1}+(1-p)^{N-1}=(1-p)^k.$\n与事件直接翻译法完全一致。",
        prosAndCons:
          "优势是纯代数化、能同时练习含参分布列与等比求和防错（可用来复核第 (1) 问和第 (2)(i) 问）；边界是步骤明显长于“前 $k$ 次均未中”的事件翻译法，考场首选主解法。",
        onion: {
          baseModels: [
            {
              name: "含参分布列与等比数列前 n 项和",
              textbookModule: "选择性必修二 & 选择性必修三",
              coreIdea: "将事件 $X>k$ 拆解为互斥基本事件 $X=k+1,\\dots,N$ 并做等比求和。",
              relatedRoute: "/sequence-geometric",
              relatedRouteLabel: "打开等比数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（等比尾和 + 边界合并项）：前 $N-1-k$ 项等比求和后产生的负尾项 $-(1-p)^{N-1}$ 正好与边界项 $+(1-p)^{N-1}$ 抵消！",
          ],
          disguises: [
            "漏算最后一项 $P(X=N)$：若把最后一项也误乘 $p$，求和就无法消出干净的 $(1-p)^k$。",
          ],
        },
        conditionTable: [
          {
            signal: "求一般 $k\\le N-1$ 时的 $P(X>k)$",
            triggeredModel: "分布列尾项累加",
            hiddenTrap: "当 $k=N-1$ 时求和部分为空，仅剩最后一项 $P(X=N)=(1-p)^{N-1}$。",
            firstAction: "先写清 $1\\le j\\le N-1$ 与 $j=N$ 两段通式。",
          },
          {
            signal: "等比项公比为 $1-p$，首项为 $(1-p)^k p$",
            triggeredModel: "等比求和公式",
            hiddenTrap: "分母是 $1-(1-p)=p$，恰好与首项因子 $p$ 约掉。",
            firstAction: "合并求和项与 $(1-p)^{N-1}$ 消去尾项。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "写出一般参数 $N,p$ 下的分布列",
            scorePoint: "分布列通式",
            derivation:
              "对 $1\\le j\\le N-1$，有 $P(X=j)=(1-p)^{j-1}p$；对边界 $j=N$，表示前 $N-1$ 次均未投中，故 $P(X=N)=(1-p)^{N-1}$。",
          },
          {
            id: "alt1-step-2",
            title: "等比尾和相消得到 $P(X>k)=(1-p)^k$",
            scorePoint: "求和互证",
            isDecisiveMove: true,
            motivation: "代数尾和与尾事件含义翻译得出完全一致的结论，是考场检查分布列是否写错的绝佳手段。",
            derivation:
              "$P(X>k)=\\sum_{j=k+1}^{N-1}(1-p)^{j-1}p+(1-p)^{N-1}=p\\cdot\\frac{(1-p)^k[1-(1-p)^{N-1-k}]}{p}+(1-p)^{N-1}=(1-p)^k$。",
          },
        ],
        visualLinks: [
          {
            route: "/sequence-geometric",
            label: "等比数列求和实验室",
            usageTip: "拖动公比 $q=1-p\\in(0,1)$ 观察尾项衰减与首项相消结构。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "边界防坑",
        prompt:
          "第 (1) 问算完 $P(X=1),P(X=2),P(X=3)$ 后，检查一下 $X=4$ 包含哪两种结局？概率之和是否恰好等于 $1$？",
      },
      {
        level: 2,
        stage: "事件翻译",
        prompt:
          "别去累加分布列！用大白话翻译：当 $k\\le N-1$ 时，“投篮次数严格大于 $k$”意味着前 $k$ 次投篮的结果必须是什么？",
      },
      {
        level: 3,
        stage: "严谨收尾",
        prompt:
          "证明 $P(X>k+m\\mid X>k)=P(X>m)$ 时，写出分子里的交集化简，别忘补充 $P(X>k)>0$ 和 $m\\le N-1$ 两个小前提。",
      },
    ],
    microVariant: {
      title: "检查若去掉 $k+m\\le N-1$ 的限制会发生什么",
      statement:
        "设 $N=4$，$k=2$，$m=2$（此时 $k+m=4>N-1$）。",
      oralRequirement:
        "只需口述：此时左边 $P(X>4\\mid X>2)$ 与右边 $P(X>2)$ 还相等吗？",
      referenceApproach:
        "不相等！因为至多投 $4$ 次，所以左边 $P(X>4\\mid X>2)=0$，而右边 $P(X>2)=(1-p)^2>0$，截尾处无记忆性失效。",
    },
  },
  coachScript: {
    openingMessage:
      "这道概率大题非常友好，唯一容易丢分的是第 (1) 问的边界 $X=4$。先写出来：当 $N=4,p=\\frac{1}{3}$ 时，$P(X=1),P(X=2),P(X=3),P(X=4)$ 分别是多少？",
    checkpoints: [
      {
        id: "q17-26a-cp-1",
        title: "写出分布列并验和",
        prompt:
          "请写出 $X=1,2,3,4$ 对应的四个概率（重点检查 $P(X=4)$）。",
        expectedKeywords: ["1/3", "2/9", "4/27", "8/27"],
        successFeedback: "完全正确！$\\frac{1}{3}+\\frac{2}{9}+\\frac{4}{27}+\\frac{8}{27}=1$，稳稳拿到前 $6$ 分！",
        diagnostics: {
          missed_condition:
            "看清停止条件：投中 $1$ 次停止，或者 **$4$ 次均未中**也停止！",
          wrong_model:
            "这是有限次截尾的独立重复试验，$X=4$ 包含了“第 4 次中”与“第 4 次不中”两种情形。",
          tool_conversion_stuck:
            "算完 $X=1,2,3$ 后，直接用 $1-P(X=1)-P(X=2)-P(X=3)$ 或者算“前 $3$ 次均未中”？",
          calculation_slip:
            "核对一下：$\\left(\\frac{2}{3}\\right)^3=\\frac{8}{27}$，不是 $\\frac{8}{81}$。",
        },
      },
      {
        id: "q17-26a-cp-2",
        title: "尾事件与无记忆性",
        prompt:
          "当 $k\\le N-1$ 时，$P(X>k)$ 等于什么？代入条件概率公式怎么证明 $P(X>k+m\\mid X>k)=P(X>m)$？",
        expectedKeywords: ["(1-p)^k", "(1-p)^m", "包含", "约分", "交集"],
        successFeedback: "通关！用事件包含 $\\{X>k+m\\}\\subseteq\\{X>k\\}$ 化简交集再约去 $(1-p)^k$，15 分满分到手！",
        diagnostics: {
          missed_condition:
            "记得顺手说明 $0<p<1\\implies P(X>k)>0$，以及 $m\\le k+m\\le N-1$。",
          wrong_model:
            "不需要对 $P(X=j)$ 做等比求和，直接从题意翻译 $\\{X>k\\}$ 就是“前 $k$ 次均未投中”。",
          tool_conversion_stuck:
            "写出 $\\frac{P[(X>k+m)\\cap(X>k)]}{P(X>k)}$，因为 $m\\ge 0$，分子的交集其实就是哪一个事件？",
          calculation_slip:
            "同底数幂相除：$\\frac{(1-p)^{k+m}}{(1-p)^k}=(1-p)^m$，恰好等于 $P(X>m)$。",
        },
      },
    ],
    closingSummary: [
      "有上限次数 $N$ 的停止试验，最后一个取值 $P(X=N)$ 永远等于“前 $N-1$ 次均未停止”的概率。",
      "算完分布列立刻把概率相加验一次 $1$，能瞬间抓出漏项。",
      "遇到 $P(X>k)$ 优先按实际含义直接翻译，比累加分布列快十倍。",
    ],
    variantQuestion:
      "在 $N=4$ 下如果取 $k=2,m=2$，请口述 $P(X>4\\mid X>2)$ 和 $P(X>2)$ 还相等吗？",
  },
};
