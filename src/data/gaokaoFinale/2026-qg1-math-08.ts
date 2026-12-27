/**
 * @file src/data/gaokaoFinale/2026-qg1-math-08.ts
 * @description 2026 年全国一卷数学第 8 题（5 分，单选小压轴 · 对称性与期望）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_08: FinaleProblem = {
  id: "2026-qg1-math-08",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "空间格点集合剔除单点后的坐标和数学期望",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 对称性与期望",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 3–4 页",
  stem: [
    "设 $U=\\{(x_1,x_2,x_3)\\mid x_i\\in\\{-2,-1,1,2\\},\\,i=1,2,3\\}$ 为空间中 $64$ 个点构成的集合，点 $P(1,1,1)$，记样本空间 $\\Omega=\\complement_U\\{P\\}$。从 $\\Omega$ 中随机取一个点，定义随机变量 $X$ 如下：对 $\\Omega$ 中的每个点 $A(x_1,x_2,x_3)$，令 $X(A)=x_1+x_2+x_3$，则 $X$ 的数学期望为（ ）",
    "A. $-\\frac{1}{21}$　　B. $-\\frac{1}{63}$　　C. $0$　　D. $\\frac{1}{7}$",
  ].join("\n"),
  officialAnswer: "A. $-\\frac{1}{21}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：全集 $U$ 共 $4^3=64$ 个点，坐标和总和为 $0$，剔除 $P(1,1,1)$ 后剩余 $63$ 个点的总和为 $-3$，故 $E(X)=\\frac{-3}{63}=-\\frac{1}{21}$；已与《参考答案及评分建议》交叉复核确认选 A。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等可能抽样的数学期望定义",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "每个样本点被抽中的概率均为 $\\frac{1}{63}$，因此 $E(X)=\\frac{1}{63}\\sum_{A\\in\\Omega} X(A)$，不需要先列分布列。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开离散型分布与期望实验室",
        },
        {
          name: "补集思想与中心对称抵消",
          textbookModule: "必修第二册 · 第十章 概率",
          coreIdea:
            "集合 $\\{-2,-1,1,2\\}$ 关于原点对称，故 $U$ 中全部 $64$ 个点的总和为 $0$；剔除一点 $P(1,1,1)$ 后，剩余总和就是 $0-X(P)=-3$。",
          relatedRoute: "/probability-classical",
          relatedRouteLabel: "打开古典概型实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（空间点集 → 坐标和总和）：题目看似在三维空间抽点，其实随机变量 $X=x_1+x_2+x_3$ 是可加的，直接求 $\\sum X(A)$ 远比数每种取值有多少个点更快。",
        "接口 2（剔除单点 → 补集做差）：$\\sum_{A\\in\\Omega} X(A)=\\sum_{A\\in U} X(A)-X(P)$，瞬间避开繁琐的分类计数。",
      ],
      disguises: [
        "分布列陷阱：很多同学看到“求数学期望”就开始分类数 $X=-6,-5,\\dots,6$ 各有几个点，计算量大且极易漏数 $P(1,1,1)$。",
        "分母干扰：别忘了样本空间是剔除 $P$ 后的 $63$ 个点，而不是 $64$ 个点；且 $X(P)=1+1+1=3$ 不是 $1$（易误选 B）。",
      ],
    },
    conditionTable: [
      {
        signal: "$x_i\\in\\{-2,-1,1,2\\},\\,i=1,2,3$，共 $64$ 个点",
        triggeredModel: "对称集合求和为 $0$",
        hiddenTrap: "不需要展开枚举 $64$ 个点，每个坐标取值对称出现各 $16$ 次。",
        firstAction: "写出全集坐标总和 $\\sum_{A\\in U}(x_1+x_2+x_3)=0$。",
      },
      {
        signal: "剔除点 $P(1,1,1)$，$\\Omega=\\complement_U\\{P\\}$",
        triggeredModel: "补集做差求总和",
        hiddenTrap: "同时要更新两点：总和减去 $X(P)=3$，点数减为 $63$。",
        firstAction: "算 $\\sum_{A\\in\\Omega} X(A)=0-3=-3$，再除以 $63$ 得 $-\\frac{1}{21}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用对称性求全集 $U$ 上的总和",
        scorePoint: "核心一步",
        derivation:
          "因为集合 $U$ 中任意坐标 $x_i\\,(i=1,2,3)$ 取 $-2,-1,1,2$ 的次数相同（各 $4^2=16$ 次），所以每一维坐标之和为 $16\\times(-2-1+1+2)=0$。故全集上所有点的坐标总和为 $\\sum_{A\\in U} X(A)=0$。",
      },
      {
        id: "step-2",
        title: "补集剔除点 $P(1,1,1)$ 并直接计算期望",
        scorePoint: "秒杀收尾",
        isDecisiveMove: true,
        motivation:
          "若按常规列 $X$ 的分布列，要数出 $X$ 的全部 $11$ 个取值及对应点数，极其耗时；但因为是等可能抽样，期望就等于“剩余总和除以剩余个数”，只需用全集总和 $0$ 减去 $P$ 的贡献 $3$。",
        derivation:
          "样本空间 $\\Omega=\\complement_U\\{P\\}$ 共有 $64-1=63$ 个等可能样本点。点 $P(1,1,1)$ 对应的坐标和为 $X(P)=1+1+1=3$，因此 $\\sum_{A\\in\\Omega} X(A)=0-3=-3$。故\n$E(X)=\\frac{1}{63}\\sum_{A\\in\\Omega} X(A)=\\frac{-3}{63}=-\\frac{1}{21}.$\n选 A。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "求等可能样本空间上的期望，除了列分布列，还可以直接算什么？提示：每个点概率都是 $\\frac{1}{63}$。",
      },
      {
        level: 2,
        stage: "对称洞察",
        prompt:
          "先别剔除 $P(1,1,1)$！如果从完整全集 $U$ 的 $64$ 个点里计算 $x_1+x_2+x_3$ 的总和，结果是多少？",
      },
      {
        level: 3,
        stage: "收尾防坑",
        prompt:
          "剔除点 $P(1,1,1)$ 后，总和减少了多少？样本点总数变成了多少？千万别错选 B（$-\\frac{1}{63}$）。",
      },
    ],
    microVariant: {
      title: "将剔除点改为 $P(2,2,2)$",
      statement:
        "其余条件不变，把剔除的点由 $P(1,1,1)$ 改为 $P(2,2,2)$。",
      oralRequirement:
        "只需口述：此时 $X$ 的数学期望会变成多少？",
      referenceApproach:
        "$X(P)=2+2+2=6$，剩余总和为 $0-6=-6$，故 $E(X)=\\frac{-6}{63}=-\\frac{2}{21}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道单选小压轴千万别傻傻去数分布列！思考一下：既然 $\\Omega$ 中每个点被抽中的概率都是 $\\frac{1}{63}$，那 $E(X)$ 就等于“所有点 $X(A)$ 的总和除以 $63$”。先算完整集合 $U$ 的 $64$ 个点的总和是多少？",
    checkpoints: [
      {
        id: "q08-26a-cp-1",
        title: "对称求全集总和",
        prompt:
          "集合 $\\{-2,-1,1,2\\}$ 关于 $0$ 对称，全集 $U$ 中全部 $64$ 个点的 $x_1+x_2+x_3$ 总和是多少？",
        expectedKeywords: ["0", "零"],
        successFeedback: "秒答 $0$！对称集合里 $-2$ 和 $2$、$-1$ 和 $1$ 刚好两两抵消。",
        diagnostics: {
          missed_condition:
            "注意每个坐标 $x_i$ 都在 $\\{-2,-1,1,2\\}$ 中独立等可能取值。",
          wrong_model:
            "不需要分类讨论三个数的和，直接看每一维坐标各自相加的总和。",
          tool_conversion_stuck:
            "先只看 $x_1$：这 $64$ 个点里 $x_1$ 取 $-2,-1,1,2$ 各 $16$ 次，加起来是多少？",
          calculation_slip:
            "$-2+(-1)+1+2=0$，乘 $16$ 再乘 $3$ 维依然是 $0$。",
        },
      },
      {
        id: "q08-26a-cp-2",
        title: "补集做差求期望",
        prompt:
          "剔除点 $P(1,1,1)$ 后，剩余 $63$ 个点的 $X$ 总和是多少？最终 $E(X)$ 选哪个选项？",
        expectedKeywords: ["-3", "-1/21", "A"],
        successFeedback: "通关！总和是 $0-3=-3$，除以 $63$ 得 $-\\frac{1}{21}$，选 A！",
        diagnostics: {
          missed_condition:
            "别忘了题目剔除的是三维点 $P(1,1,1)$，它对 $x_1+x_2+x_3$ 的贡献是 $3$ 不是 $1$。",
          wrong_model:
            "不用重新枚举，用补集思想：剩余总和等于全集总和减去 $X(P)$。",
          tool_conversion_stuck:
            "先算 $X(P)=1+1+1=3$，再用 $0-3=-3$ 除以剩余点数 $63$ 并约分？",
          calculation_slip:
            "检查约分：$-\\frac{3}{63}=-\\frac{1}{21}$，注意别漏负号也别错用分母 $64$。",
        },
      },
    ],
    closingSummary: [
      "在等可能抽样下，数学期望直接等于“所有样本点取值总和除以样本总数”。",
      "遇到对称集合剔除少数点，第一时间用补集思想做差，绝对不要硬列分布列。",
      "扣减单个样本时记得同时核对“减去它对随机变量的贡献”和“分母点数减一”。",
    ],
    variantQuestion:
      "如果把剔除点改为 $P(2,2,2)$，请口述新的数学期望 $E(X)$ 是多少？",
  },
};
