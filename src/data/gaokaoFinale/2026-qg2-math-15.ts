/**
 * @file src/data/gaokaoFinale/2026-qg2-math-15.ts
 * @description 2026 年全国二卷数学第 15 题（13 分，解答大题 · 频率分布直方图与二项分布）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_15: FinaleProblem = {
  id: "2026-qg2-math-15",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 15,
  totalScore: 13,
  category: "free-response",
  questionFormat: "free-response",
  title: "频率分布直方图四分位数、中位数与二项分布期望方差",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 统计图表与二项分布",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第三册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 10 页（网传 PDF 误排为第 16 题且直方图数据错误，已按《核心卷》P017 逐字纠偏）",
  stem: [
    "某工厂抽取一批电子元件进行检测，记录首次出现故障的时间（单位：天），得到频率分布直方图（组距为 $10$，横轴为 $345\\sim 425$，各组 $[345,355),[355,365),[365,375),[375,385),[385,395),[395,405),[405,415),[415,425]$ 的频率/组距依次为 $0.005,\\,0.010,\\,0.020,\\,0.025,\\,0.015,\\,0.015,\\,0.005,\\,0.005$）：",
    "(1) 求样本数据的第一四分位数（第 $25$ 百分位数）和中位数（假设各组数据在组内均匀分布）；",
    "(2) 用 $\\hat{p}$ 表示该批次电子元件首次出现故障时间小于 $365$ 天的概率估计值：",
    "(i) 求 $\\hat{p}$；",
    "(ii) 记随机变量 $X$ 为随机抽取 $100$ 个该批次电子元件中首次出现故障时间小于 $365$ 天的个数，且 $X\\sim B(100,\\hat{p})$，求 $E(X)$ 与 $D(X)$。",
  ].join("\n"),
  officialAnswer: [
    "(1) 第一四分位数为 $370$（天），中位数为 $381$（天）；",
    "(2)(i) $\\hat{p}=0.15$；",
    "(2)(ii) $E(X)=15$，$D(X)=12.75$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-2 页及答案册 P017 逐字核对：网传 PDF 误将本题排为第 16 题且伪造了直方图频率数据。按《核心卷》核验各组频率之和：$0.05+0.10+0.20+0.25+0.15+0.15+0.05+0.05=1.00$，第一四分位数 $365+\\frac{0.25-0.15}{0.020}=370$，中位数 $375+\\frac{0.50-0.35}{0.025}=381$，$\\hat{p}=0.15$，$E(X)=15$，$D(X)=12.75$。",
  deconstruction: {
    primaryMethodLabel: "累积频率线性插值与二项分布公式法",
    visualLinks: [
      {
        label: "百分位数与直方图实验室",
        route: "/stat-percentile",
        usageTip: "在直方图中拖动面积切分线，直观读取第 $25$ 百分位数与中位数。",
        isDedicatedAnimation: false,
      },
      {
        label: "离散分布与二项分布实验室",
        route: "/probability-distribution",
        usageTip: "调节 $n=100,p=0.15$ 观察二项分布期望 $np$ 与方差 $np(1-p)$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "频率分布直方图面积与百分位数",
          textbookModule: "必修第二册 · 第九章 统计",
          coreIdea:
            "每个矩形面积 = 频率 = 组距 $\\times$（频率/组距）；第 $p$ 百分位数就是使左侧累积面积恰为 $p$ 的横坐标。",
          relatedRoute: "/stat-percentile",
          relatedRouteLabel: "打开百分位数实验室",
        },
        {
          name: "二项分布的期望与方差",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "若 $X\\sim B(n,p)$，则 $E(X)=np$，$D(X)=np(1-p)$。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开分布列与期望实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（归一校验）：先算出各组频率并验算总和 $=1.00$，确保没读错纵轴数字。",
        "接口 2（概率估计 → 二项分布参数）：前两组的累积频率 $0.05+0.10=0.15$ 直接作为二项分布参数 $\\hat{p}$。",
      ],
      disguises: [
        "常见粗心：忘记乘组距 $10$ 直接把纵轴高度当成频率相加！",
      ],
    },
    conditionTable: [
      {
        signal: "组距为 $10$，各组频率/组距之和为 $0.100$",
        triggeredModel: "面积 = 组距 × 高度",
        hiddenTrap: "频率分布直方图的纵轴是“频率/组距”，不是“频率”。",
        firstAction: "先逐组乘 $10$ 写出频率：$0.05,0.10,0.20,0.25,0.15,0.15,0.05,0.05$。",
      },
      {
        signal: "求第 $25$ 百分位数与中位数（第 $50$ 百分位数）",
        triggeredModel: "累积频率定位区间 + 组内线性插值",
        hiddenTrap: "分别落在 $[365,375)$ 与 $[375,385)$ 内，用剩余面积除以矩形**高度**（而非频率）。",
        firstAction: "算 $365+\\frac{0.25-0.15}{0.020}$ 与 $375+\\frac{0.50-0.35}{0.025}$。",
      },
      {
        signal: "$X\\sim B(100,\\hat{p})$，求 $E(X),D(X)$",
        triggeredModel: "二项分布均值方差公式",
        hiddenTrap: "方差别漏乘 $(1-\\hat{p})=0.85$。",
        firstAction: "代入 $n=100,\\hat{p}=0.15$ 算 $np$ 与 $np(1-p)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：计算各组频率并求第一四分位数与中位数",
        scorePoint: "7 分",
        isDecisiveMove: true,
        motivation:
          "把纵轴全部乘以组距 $10$ 转化为面积（频率），再按累积面积跨过 $0.25$ 与 $0.50$ 的位置用矩形宽 $=\\frac{\\text{剩余面积}}{\\text{高度}}$ 一步定位！",
        derivation:
          "组距为 $10$，各组频率依次为 $0.05,\\,0.10,\\,0.20,\\,0.25,\\,0.15,\\,0.15,\\,0.05,\\,0.05$（合计 $1.00$）。\n前两组累积频率：$0.05+0.10=0.15<0.25$；前三组累积频率：$0.15+0.20=0.35>0.25$。\n故第一四分位数 $Q_1$ 位于 $[365,375)$ 内：\n$Q_1=365+\\frac{0.25-0.15}{0.020}=365+5=370.$\n又前三组累积频率 $0.35<0.50$，前四组累积频率 $0.35+0.25=0.60>0.50$，故中位数 $M$ 位于 $[375,385)$ 内：\n$M=375+\\frac{0.50-0.35}{0.025}=375+6=381.$",
      },
      {
        id: "step-2",
        title: "第 (2) 问：求 $\\hat{p}$ 与二项分布 $E(X),\\,D(X)$",
        scorePoint: "6 分",
        derivation:
          "(i) 首次故障时间小于 $365$ 天对应前两组 $[345,355)$ 与 $[355,365)$，故\n$\\hat{p}=0.05+0.10=0.15.$\n(ii) 因为 $X\\sim B(100,0.15)$，所以\n$E(X)=100\\times 0.15=15,\\qquad D(X)=100\\times 0.15\\times(1-0.15)=15\\times 0.85=12.75.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-ratio-bernoulli",
        title: "矩形底边比例切分法与两点分布叠加核验",
        perspective: "几何面积比 · 可加性验证",
        suitableFor: "all",
        keyIdea:
          "在组内均匀分布下，按“所需频率占该组频率之比”直接切分组距 $10$；把 $X$ 拆成 $100$ 个独立两点分布求和复核 $E(X),D(X)$！",
        derivation:
          "1. **比例切分求分位数**：\n- 在 $[365,375)$（频率 $0.20$）中需取 $0.25-0.15=0.10$，占该组的 $\\frac{0.10}{0.20}=\\frac{1}{2}$，故 $Q_1=365+10\\times\\frac{1}{2}=370$；\n- 在 $[375,385)$（频率 $0.25$）中需取 $0.50-0.35=0.15$，占该组的 $\\frac{0.15}{0.25}=\\frac{3}{5}$，故 $M=375+10\\times\\frac{3}{5}=381$。\n2. **独立两点分布叠加**：设第 $i$ 个元件小于 $365$ 天故障为 $X_i\\in\\{0,1\\}$，则 $P(X_i=1)=0.15$，$E(X_i)=0.15$，$D(X_i)=0.15\\times 0.85=0.1275$。因各元件独立，$E(X)=\\sum_{i=1}^{100} E(X_i)=15$，$D(X)=\\sum_{i=1}^{100} D(X_i)=12.75$。",
        prosAndCons: "比例法无小数点除法不易错位，两点分布叠加清晰揭示二项分布方差来源。",
        visualLinks: [
          {
            label: "抽样与统计特征实验室",
            route: "/stat-sampling-features",
            usageTip: "直观演示直方图组内等宽比例切分求分位数。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "同高矩形面积比等于底边比",
              textbookModule: "必修第二册 · 第九章 统计",
              coreIdea: "组内截取面积占整组面积比例等于截取长度占组距 $10$ 之比。",
              relatedRoute: "/stat-sampling-features",
              relatedRouteLabel: "打开统计特征实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（无小数除法）：$\\frac{0.10}{0.20}=\\frac{1}{2}$、$\\frac{0.15}{0.25}=\\frac{3}{5}$ 全化成最简整数比。",
          ],
          disguises: [
            "把 $0.15\\times 0.85$ 算错小数位数是本题高频失误。",
          ],
        },
        conditionTable: [
          {
            signal: "已知组频率与剩余所需频率",
            triggeredModel: "底边比例 = 频率比例",
            hiddenTrap: "必须先确定目标值所在的组左端点（$365$ 与 $375$）。",
            firstAction: "算出占比 $\\frac{1}{2}$ 与 $\\frac{3}{5}$，再乘以组距 $10$。",
          },
          {
            signal: "复核 $D(X)$ 数值量级",
            triggeredModel: "分数化算 $100\\times\\frac{3}{20}\\times\\frac{17}{20}$",
            hiddenTrap: "$100$ 与 $20\\times 20$ 约分为 $\\frac{51}{4}=12.75$。",
            firstAction: "确认 $E(X)=15,\\,D(X)=12.75$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用最简面积比切分组距 $10$ 得 $Q_1,M$",
            scorePoint: "几何速算",
            isDecisiveMove: true,
            motivation: "组内高相同，直接用剩余频率与该组频率之比乘组距 $10$，全程避免除以 $0.025$ 这类小数。",
            derivation:
              "$Q_1=365+10\\times\\frac{0.10}{0.20}=370$，$M=375+10\\times\\frac{0.15}{0.25}=381$。",
          },
          {
            id: "alt-step-2",
            title: "分数约分复核二项分布期望与方差",
            scorePoint: "稳健收尾",
            derivation:
              "$\\hat{p}=\\frac{3}{20}$，$E(X)=100\\times\\frac{3}{20}=15$，$D(X)=100\\times\\frac{3}{20}\\times\\frac{17}{20}=\\frac{51}{4}=12.75$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "算各组频率",
        prompt: "组距是 $10$，把每个纵轴高度乘以 $10$ 后检查所有频率加起来是不是等于 $1$？",
      },
      {
        level: 2,
        stage: "比例切分",
        prompt: "第一四分位数落在 $[365,375)$ 内，前面已累计 $0.15$，还差 $0.10$，占该组频率 $0.20$ 的一半！",
      },
      {
        level: 3,
        stage: "二项分布公式",
        prompt: "$X\\sim B(100,0.15)$ 的期望和方差公式分别是什么？",
      },
    ],
    microVariant: {
      title: "求第三四分位数（第 75 百分位数）",
      statement: "沿用本题直方图数据。",
      oralRequirement: "只需口述：第三四分位数落在哪一组？结果是多少？",
      referenceApproach: "前四组累计 $0.60$，前五组累计 $0.75$，恰好落在右端点 $395$（天）。",
    },
  },
  coachScript: {
    openingMessage: "统计大题最稳拿满分！先记住纵轴是“频率/组距”，乘组距 $10$ 后各组频率依次为 $0.05,0.10,0.20,0.25,\\dots$。由此算出第一四分位数和中位数各是多少？",
    checkpoints: [
      {
        id: "q15-26b-cp-1",
        title: "求第一四分位数与中位数",
        prompt: "分别写出 $Q_1$（第 $25$ 百分位数）和中位数 $M$。",
        expectedKeywords: ["370", "381"],
        successFeedback: "算得很准！$Q_1=365+10\\times\\frac{0.10}{0.20}=370$，$M=375+10\\times\\frac{0.15}{0.25}=381$。",
        diagnostics: {
          missed_condition: "务必先乘组距 $10$ 把纵轴高度变成频率，再累加到 $0.25$ 与 $0.50$。",
          wrong_model: "落在某一组内时，左端点加上“剩余频率除以该组高度”。",
          tool_conversion_stuck: "前三组累计 $0.35$，所以 $Q_1$ 在 $[365,375)$ 内，中位数在 $[375,385)$ 内。",
          calculation_slip: "$365+\\frac{0.10}{0.020}=370$，$375+\\frac{0.15}{0.025}=381$。",
        },
      },
      {
        id: "q15-26b-cp-2",
        title: "求概率估计值与二项分布数字特征",
        prompt: "写出 $\\hat{p}$、$E(X)$ 和 $D(X)$ 的值。",
        expectedKeywords: ["0.15", "15", "12.75"],
        successFeedback: "满分通关！$\\hat{p}=0.15$，$E(X)=15$，$D(X)=12.75$！",
        diagnostics: {
          missed_condition: "小于 $365$ 天包含 $[345,355)$ 与 $[355,365)$ 两组。",
          wrong_model: "二项分布公式为 $E(X)=np$，$D(X)=np(1-p)$。",
          tool_conversion_stuck: "把 $\\hat{p}=0.15$ 代入 $100\\times 0.15$ 和 $15\\times 0.85$。",
          calculation_slip: "$15\\times 0.85=15-2.25=12.75$。",
        },
      },
    ],
    closingSummary: [
      "直方图解题第一步永远是乘组距求频率并核验总和等于 $1$。",
      "百分位数按“剩余频率占该组频率之比 × 组距”计算可远离小数除法误差。",
      "二项分布方差记得用分数 $np(1-p)=100\\times\\frac{3}{20}\\times\\frac{17}{20}$ 复核。",
    ],
    variantQuestion: "沿用本题直方图，请口述第三四分位数（第 $75$ 百分位数）是多少？",
  },
};
