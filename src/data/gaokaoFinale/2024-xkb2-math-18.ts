/**
 * @file src/data/gaokaoFinale/2024-xkb2-math-18.ts
 * @description 2024 年新课标 II 卷数学第 18 题（17 分，概率与统计 · 两阶段独立事件与期望决策）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB2_MATH_18: FinaleProblem = {
  id: "2024-xkb2-math-18",
  subject: "math",
  year: 2024,
  paper: "新课标II卷",
  questionNumber: 18,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "两阶段接力投篮的概率、满分概率比较与期望决策",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 两阶段独立事件与期望决策",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2024-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 9–10 页",
  stem: [
    "某投篮比赛分为两个阶段，每个参赛队由两名队员组成，比赛具体规则如下：第一阶段由参赛队中一名队员投篮 $3$ 次，若 $3$ 次都未投中，则该队被淘汰，比赛成绩为 $0$ 分；若至少投中一次，则该队进入第二阶段，由该队的另一名队员投篮 $3$ 次，每次投中得 $5$ 分，未投中得 $0$ 分。该队的比赛成绩为第二阶段的得分总和。某参赛队由甲、乙两名队员组成，设甲每次投中的概率为 $p$，乙每次投中的概率为 $q$，各次投中与否相互独立。",
    "(1) 若 $p=0.4$，$q=0.5$，甲参加第一阶段比赛，求甲、乙所在队的比赛成绩不少于 $5$ 分的概率；",
    "(2) 假设 $0<p<q$，",
    "(i) 为使得甲、乙所在队的比赛成绩为 $15$ 分的概率最大，应该由谁参加第一阶段比赛？",
    "(ii) 为使得甲、乙所在队的比赛成绩的数学期望最大，应该由谁参加第一阶段比赛？",
  ].join("\n"),
  officialAnswer: [
    "(1) $0.686$；",
    "(2) (i) 应该由甲参加第一阶段比赛；",
    "(ii) 应该由甲参加第一阶段比赛。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 9–10 页核对并独立验算：官方答案 (1) $0.686$、(2)(i) 甲、(2)(ii) 甲 正确；修正原 PDF 第 9 页将“比赛成绩为 $0$ 分”错印为“比赛成员为 $0$ 分”及第 10 页解析的严重 OCR 乱码（$0.6^3$ 错印为 $\\theta.\\sigma^2$、$15q$ 错印为 $159$、$p$ 与 $q$ 混淆），全部重构为严谨的作差因式分解推导。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "相互独立事件与对立事件概率",
          textbookModule: "必修第二册 · 第十章 概率",
          coreIdea:
            "“至少投中 $1$ 次”的反面是“$3$ 次全未中”，概率为 $1-(1-p)^3$；两阶段相互独立，直接相乘。",
          relatedRoute: "/probability-independence",
          relatedRouteLabel: "打开独立事件实验室",
        },
        {
          name: "二项分布期望与条件得分拆解",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "第二阶段得分等于 $5\\times$ 命中次数，若晋级（概率 $1-(1-p)^3$），其期望得分直接乘以 $E(5Z)=15q$。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开离散型分布与期望实验室",
        },
        {
          name: "作差因式分解判断正负",
          textbookModule: "必修第一册 · 第二章 不等式与代数变形",
          coreIdea:
            "面对对称双变量 $p,q$ 比较大小，统一利用 $1-(1-x)^3=x(3-3x+x^2)$ 提取公因式 $pq(q-p)$。",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开不等式比较实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（晋级阈值 $\\to$ 独立相乘）：比赛得分 $\\ge 5$ 等价于“第一阶段至少中 $1$ 次”且“第二阶段至少中 $1$ 次”，完全不必拆成 $5,10,15$ 三档相加。",
        "接口 2（弱者先上直觉 $\\to$ 代数实锤）：命中率更低的甲在第一阶段有 $3$ 次机会“只要中一次就过关”，而命中率更高的乙留到第二阶段能把每一次命中都变成实打实的 $5$ 分；两问作差都精准提取出正因子 $pq(q-p)$！",
      ],
      disguises: [
        "设问误导：直觉上很多人担心“弱者甲先上会被淘汰”，忘了“至少中 $1$ 次”对弱者提升极大（容错率高），而第二阶段“中几次算几分”才最需要强者兜底。",
      ],
    },
    conditionTable: [
      {
        signal: "第一阶段至少中 $1$ 次晋级，第二阶段中几次得几个 $5$ 分，求不少于 $5$ 分的概率",
        triggeredModel: "对立事件 + 相互独立事件乘法",
        hiddenTrap: "不要傻算 $P(X=5)+P(X=10)+P(X=15)$，那会把计算量放大三倍。",
        firstAction: "写 $P=[1-(1-p)^3][1-(1-q)^3]$，直接代入 $p=0.4,q=0.5$。",
      },
      {
        signal: "已知 $0<p<q$，分别比较“得 $15$ 分概率”与“数学期望”的最大出场顺序",
        triggeredModel: "作差因式分解（提取公因式 $pq(q-p)$）",
        hiddenTrap: "记得先说明 $0<p<q\\le 1$ 从而 $p+q<2<3$ 以及 $q+p(1-q)>0$；期望问里还要给出完整推导，不能只凭直觉写“甲”。",
        firstAction: "展开恒等式 $1-(1-x)^3=3x-3x^2+x^3=x(3-3x+x^2)$，分别做 $P_{\\text{甲}}-P_{\\text{乙}}$ 与 $E(X)-E(Y)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：用对立事件与独立乘法秒算不少于 $5$ 分概率",
        scorePoint: "约 4 分",
        derivation:
          "该队比赛成绩不少于 $5$ 分，等价于甲在第一阶段至少投中 $1$ 次，且乙在第二阶段至少投中 $1$ 次。\n因各次投中与否相互独立，所求概率为：\n$P=\\left[1-(1-0.4)^3\\right]\\left[1-(1-0.5)^3\\right]=(1-0.216)(1-0.125)=0.784\\times 0.875=0.686.$",
      },
      {
        id: "step-2",
        title: "第 (2)(i) 问：作差比较得 $15$ 分的概率（满分决策）",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "比较 $P_{\\text{甲}}=[1-(1-p)^3]q^3$ 与 $P_{\\text{乙}}=[1-(1-q)^3]p^3$ 时，如果直接硬展开六次式会彻底崩溃。但注意到 $1-(1-x)^3=x(3-3x+x^2)$，除以（或提出）$pq$ 后三次项 $p^2q^2$ 直接对消，只剩漂亮的一次/二次式！",
        derivation:
          "设甲参加第一阶段时得 $15$ 分的概率为 $P_{\\text{甲}}$，乙参加第一阶段时为 $P_{\\text{乙}}$，则\n$P_{\\text{甲}}=[1-(1-p)^3]q^3,\\qquad P_{\\text{乙}}=[1-(1-q)^3]p^3.$\n作差并利用 $1-(1-x)^3=x(3-3x+x^2)$ 得：\n$P_{\\text{甲}}-P_{\\text{乙}}=pq\\left[q^2(3-3p+p^2)-p^2(3-3q+q^2)\\right]$\n$=pq\\left[3(q^2-p^2)-3pq(q-p)+(p^2q^2-p^2q^2)\\right]$\n$=3pq(q-p)(p+q-pq).$\n因为 $0<p<q\\le 1$，所以 $pq>0$，$q-p>0$，且 $p+q-pq=q+p(1-q)>0$。\n故 $P_{\\text{甲}}>P_{\\text{乙}}$，为使成绩为 $15$ 分的概率最大，应由**甲**参加第一阶段比赛。",
      },
      {
        id: "step-3",
        title: "第 (2)(ii) 问：利用二项分布期望作差比较得分期望",
        scorePoint: "约 6 分",
        derivation:
          "设甲参加第一阶段时比赛成绩为 $X$，乙参加第一阶段时比赛成绩为 $Y$。$X$ 的可能取值为 $0,5,10,15$，其中对 $k=1,2,3$：\n$P(X=5k)=\\left[1-(1-p)^3\\right]C_3^k q^k(1-q)^{3-k}.$\n因此数学期望为\n$E(X)=\\left[1-(1-p)^3\\right]\\sum_{k=1}^3 5k\\cdot C_3^k q^k(1-q)^{3-k}=\\left[1-(1-p)^3\\right]\\cdot 5\\cdot 3q=15q\\left[1-(1-p)^3\\right].$\n同理可得 $E(Y)=15p\\left[1-(1-q)^3\\right]$。作差并同样展开：\n$E(X)-E(Y)=15pq\\left[(3-3p+p^2)-(3-3q+q^2)\\right]=15pq\\left[3(q-p)-(q^2-p^2)\\right]$\n$=15pq(q-p)(3-p-q).$\n因为 $0<p<q\\le 1$，有 $pq>0$，$q-p>0$，$p+q<2<3$（即 $3-p-q>0$），\n所以 $E(X)>E(Y)$。为使比赛成绩的数学期望最大，同样应由**甲**参加第一阶段比赛。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "正难则反",
        prompt:
          "比赛成绩不少于 $5$ 分，就是两人都没有“三次全空”。先分别写出甲、乙各自至少投中 $1$ 次的概率再相乘？",
      },
      {
        level: 2,
        stage: "因式分解核心",
        prompt:
          "展开 $1-(1-x)^3$ 你会得到 $x(3-3x+x^2)$。在比较 $P_{\\text{甲}}$ 与 $P_{\\text{乙}}$ 时，提出公因式 $pq$ 后，最高次项 $p^2q^2$ 会怎么样？",
      },
      {
        level: 3,
        stage: "期望化简",
        prompt:
          "第 (2)(ii) 问不必逐项硬算 $5P(X=5)+10P(X=10)+15P(X=15)$，把公因子 $[1-(1-p)^3]$ 提到求和号外面，里面就是二项分布 $B(3,q)$ 的期望的 $5$ 倍！",
      },
    ],
    microVariant: {
      title: "将“$3$ 次投篮”改为“$2$ 次投篮”检验结论是否不变",
      statement:
        "若两个阶段的投篮次数都由 $3$ 次改为 $2$ 次，仍设 $0<p<q$。",
      oralRequirement:
        "只需口述：此时比较数学期望的差 $E(X)-E(Y)$ 因式分解后还是“甲先更优”吗？",
      referenceApproach:
        "此时 $1-(1-x)^2=x(2-x)$，$E(X)=10q\\cdot p(2-p)$，作差得 $E(X)-E(Y)=10pq(2-p-2+q)=10pq(q-p)>0$，依然是命中率较低的甲参加第一阶段更优！",
    },
  },
  coachScript: {
    openingMessage:
      "这道两阶段投篮决策题非常贴近生活：“强手放第一关还是第二关？”先热身第 (1) 问：当 $p=0.4,q=0.5$ 时，比赛成绩不少于 $5$ 分的概率是多少？",
    checkpoints: [
      {
        id: "q18-24b-cp-1",
        title: "独立乘法求得分 $\\ge 5$ 概率",
        prompt:
          "请计算甲参加第一阶段时，该队成绩不少于 $5$ 分的概率（用小数或分数表示）。",
        expectedKeywords: ["0.686", "343/500", "0.784", "0.875"],
        successFeedback: "精准！$(1-0.6^3)(1-0.5^3)=0.784\\times 0.875=0.686$。",
        diagnostics: {
          missed_condition:
            "注意“不少于 $5$ 分”等价于第一阶段晋级（至少中 $1$ 次）且第二阶段至少中 $1$ 次。",
          wrong_model:
            "用对立事件“$1-$ 三次全未中”，再将两阶段概率直接相乘。",
          tool_conversion_stuck:
            "分别算 $1-0.6^3=1-0.216$ 和 $1-0.5^3=1-0.125$，再相乘？",
          calculation_slip:
            "提示分数更好算：$0.875=\\frac{7}{8}$，$0.784\\div 8=0.098$，$0.098\\times 7=0.686$！",
        },
      },
      {
        id: "q18-24b-cp-2",
        title: "满分概率作差因式分解",
        prompt:
          "设 $P_{\\text{甲}}=[1-(1-p)^3]q^3$，$P_{\\text{乙}}=[1-(1-q)^3]p^3$。利用 $1-(1-x)^3=x(3-3x+x^2)$ 作差后，应该由谁先上？",
        expectedKeywords: ["甲", "3pq", "p+q-pq"],
        successFeedback: "漂亮！$P_{\\text{甲}}-P_{\\text{乙}}=3pq(q-p)(p+q-pq)>0$，所以应该由甲先上！",
        diagnostics: {
          missed_condition:
            "记住条件 $0<p<q\\le 1$，因此 $q-p>0$ 且 $p+q-pq=q+p(1-q)>0$。",
          wrong_model:
            "提取公因子 $pq$ 后，$p^2q^2$ 项会恰好抵消，剩下平方差 $q^2-p^2$ 就能提 $(q-p)$。",
          tool_conversion_stuck:
            "展开 $pq[q^2(3-3p+p^2)-p^2(3-3q+q^2)]$，合并同类项后提取 $3(q-p)$？",
          calculation_slip:
            "检查最后括号里的符号：$3(q^2-p^2)-3pq(q-p)=3(q-p)(q+p-pq)$。",
        },
      },
      {
        id: "q18-24b-cp-3",
        title: "数学期望作差决策",
        prompt:
          "写出甲先上时的期望 $E(X)=15q[1-(1-p)^3]$，与 $E(Y)$ 作差因式分解后，谁先上能让期望更大？",
        expectedKeywords: ["甲", "3-p-q", "15pq"],
        successFeedback: "通关！$E(X)-E(Y)=15pq(q-p)(3-p-q)>0$，同样是由命中率较低的甲参加第一阶段！",
        diagnostics: {
          missed_condition:
            "别忘了说明 $0<p<q\\le 1$ 推出 $p+q<2<3$，所以 $3-p-q>0$。",
          wrong_model:
            "第二阶段得分服从 $5\\cdot B(3,q)$，期望为 $15q$，直接乘晋级概率 $[1-(1-p)^3]$ 即可。",
          tool_conversion_stuck:
            "提 $15pq$ 后算 $(3-3p+p^2)-(3-3q+q^2)=3(q-p)-(q^2-p^2)$，再提 $(q-p)$？",
          calculation_slip:
            "常数项 $3$ 相消，最终是 $15pq(q-p)(3-p-q)$，为正数故 $E(X)>E(Y)$。",
        },
      },
    ],
    closingSummary: [
      "两阶段独立接力中，“不少于一次得分”永远用对立事件乘积 $[1-(1-p)^n][1-(1-q)^m]$ 秒算。",
      "含三次幂概率比较大小时，优先使用 $1-(1-x)^3=x(3-3x+x^2)$ 提公因式消元。",
      "“弱者先闯关保容错、强者压轴赚高分”在满分概率和数学期望双指标下同时成立。",
    ],
    variantQuestion:
      "若每阶段投篮次数都改为 $2$ 次，请口述期望差 $E(X)-E(Y)$ 因式分解后是谁更优？",
  },
};
