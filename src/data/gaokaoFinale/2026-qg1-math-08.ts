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
    primaryMethodLabel: "全集对称总和 + 补集做差",
    visualLinks: [
      {
        route: "/probability-distribution",
        label: "离散型分布与期望实验室",
        usageTip: "对比等可能抽样下“总和除以个数”与完整分布列加权求和的一致性。",
      },
      {
        route: "/vector3d-basis",
        label: "空间直角坐标系 3D 实验室",
        usageTip: "在三维空间中观察点 $P(1,1,1)$ 与对称点 $-P(-1,-1,-1)$ 的中心对称位置。",
      },
    ],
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
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "空间中心对称两两配对法",
        perspective: "几何中心对称",
        suitableFor: "objective-fast",
        timeSavingNote: "约 5 秒心算锁定 A，无需计算每一维出现 $16$ 次。",
        keyIdea: "全集 $U$ 关于原点中心对称，每对 $(A,-A)$ 的坐标和恰好抵消为 $0$。",
        derivation:
          "因为集合 $\\{-2,-1,1,2\\}$ 关于原点对称，所以全集 $U$ 中任意点 $A(x_1,x_2,x_3)$ 都有唯一的中心对称点 $-A(-x_1,-x_2,-x_3)\\in U$，且 $X(A)+X(-A)=0$。$64$ 个点恰好配成 $32$ 对。从 $U$ 中删去 $P(1,1,1)$ 后，其余 $31$ 对依然两两抵消为 $0$，唯一落单的是 $-P(-1,-1,-1)$，其取值 $X(-P)=-3$。故剩余 $63$ 个点的总和为 $-3$，$E(X)=\\frac{-3}{63}=-\\frac{1}{21}$。选 A。",
        prosAndCons:
          "优势是纯几何直觉、秒杀速度极快；边界是若被剔除的点不只一个，须逐个找出所有落单对称点再求和。",
        onion: {
          baseModels: [
            {
              name: "三维格点关于原点的中心对称配对",
              textbookModule: "选择性必修第一册 · 空间直角坐标系",
              coreIdea: "若点 $A$ 在 $U$ 内，则 $-A$ 也在 $U$ 内，且两者的坐标和恰好抵消为 $0$。",
              relatedRoute: "/vector3d-basis",
              relatedRouteLabel: "打开空间直角坐标系 3D 实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（删一个点 → 只有它的对称点落单）：不用算 $64$ 个点之和，直接盯住唯一没有伴侣的点 $-P$。",
          ],
          disguises: [
            "代数计数陷阱：很容易去数每个 $X$ 取值出现多少次，而中心对称配对把 $63$ 个点瞬间压缩成 $1$ 个点！",
          ],
        },
        conditionTable: [
          {
            signal: "坐标集合 $\\{-2,-1,1,2\\}$ 关于 $0$ 对称（且不含 $0$）",
            triggeredModel: "无不动点中心对称配对 $(A,-A)$",
            hiddenTrap: "因不含 $(0,0,0)$，没有点会与自己配对，$64$ 个点严格分成 $32$ 对。",
            firstAction: "将 $P(1,1,1)$ 与 $-P(-1,-1,-1)$ 配对。",
          },
          {
            signal: "剔除点 $P(1,1,1)$",
            triggeredModel: "剩余总和 = 落单点取值",
            hiddenTrap: "落单的是 $-P(-1,-1,-1)$，它的坐标和是 $-3$ 而不是 $+3$。",
            firstAction: "直接用 $-3$ 除以剩余点数 $63$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "将全集 $U$ 划分为 $32$ 对中心对称点",
            scorePoint: "对称配对",
            isDecisiveMove: true,
            motivation: "利用原点对称性两两抵消，省去分维度计数 $16$ 次的步骤。",
            derivation:
              "因为 $\\{-2,-1,1,2\\}$ 不含 $0$ 且关于原点对称，故 $U$ 中每一点 $A$ 与 $-A$ 互不相同且构成一对，共 $32$ 对，每对满足 $X(A)+X(-A)=0$。",
          },
          {
            id: "alt1-step-2",
            title: "找到唯一落单点 $-P$ 直接算出期望",
            scorePoint: "秒杀收尾",
            derivation:
              "删去 $P(1,1,1)$ 后，其余 $31$ 对依然总和为 $0$，唯一落单的点为 $-P(-1,-1,-1)$，其取值 $X(-P)=-3$。故 $E(X)=\\frac{-3}{63}=-\\frac{1}{21}$。选 A。",
          },
        ],
        visualLinks: [
          {
            route: "/vector3d-basis",
            label: "空间直角坐标系 3D 实验室",
            usageTip: "旋转三维视角观察 $P(1,1,1)$ 与 $-P(-1,-1,-1)$ 关于原点对称共线。",
          },
        ],
      },
      {
        id: "alt-2",
        title: "期望线性性与单维边际期望法",
        perspective: "期望可加性",
        suitableFor: "all",
        timeSavingNote: "将三维随机变量瞬间降为一维坐标计算，防漏算三维总和。",
        keyIdea: "期望的线性性质 $E(x_1+x_2+x_3)=E(x_1)+E(x_2)+E(x_3)$ 不要求三个分量相互独立！",
        derivation:
          "尽管剔除 $P(1,1,1)$ 后 $x_1,x_2,x_3$ 不再相互独立，但期望的线性性质依然成立，且由轮换对称性有 $E(x_1)=E(x_2)=E(x_3)$，故 $E(X)=3E(x_1)$。在 $\\Omega$ 的 $63$ 个点中，$x_1$ 取 $-2,-1,2$ 各有 $16$ 个点，取 $1$ 只有 $15$ 个点，因此\n$E(x_1)=\\frac{16(-2)+16(-1)+15(1)+16(2)}{63}=\\frac{-1}{63}.$\n于是 $E(X)=3E(x_1)=-\\frac{3}{63}=-\\frac{1}{21}$。选 A。",
        prosAndCons:
          "优势是深刻强化了“期望线性性不依赖独立性”这一高频观念，且当目标换成 $E(2x_1-x_2+3x_3)$ 时依然直接秒杀；边界是需注意计算边际频率时分母为 $63$。",
        onion: {
          baseModels: [
            {
              name: "数学期望的线性可加性质",
              textbookModule: "选择性必修第三册 · 第七章 随机变量的期望",
              coreIdea: "无论各分量是否独立，总有 $E(x_1+x_2+x_3)=E(x_1)+E(x_2)+E(x_3)$。",
              relatedRoute: "/probability-distribution",
              relatedRouteLabel: "打开离散型分布与期望实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（轮换对称 → $3E(x_1)$）：把三维随机变量和瞬间降维成单个坐标 $x_1$ 的边际期望。",
          ],
          disguises: [
            "独立性误区：很多同学误以为剔除一点后不独立就不能拆期望，其实只有方差需要独立性，期望永远可加！",
          ],
        },
        conditionTable: [
          {
            signal: "目标 $X=x_1+x_2+x_3$ 且 $P(1,1,1)$ 三分量相等",
            triggeredModel: "轮换对称 + 期望线性性",
            hiddenTrap: "切勿误把 $x_1$ 取 $1$ 的次数也写成 $16$（被删掉的 $P$ 的 $x_1$ 就是 $1$）。",
            firstAction: "写出 $E(X)=3E(x_1)$，单算 $x_1$ 的四个频数。",
          },
          {
            signal: "$x_1$ 取 $-2,-1,1,2$ 的频数为 $16,16,15,16$",
            triggeredModel: "边际期望计算",
            hiddenTrap: "分母是总频数 $16+16+15+16=63$。",
            firstAction: "算出 $E(x_1)=-\\frac{1}{63}$，再乘 $3$ 得 $-\\frac{1}{21}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "降维写出 $E(X)=3E(x_1)$",
            scorePoint: "期望拆分",
            isDecisiveMove: true,
            motivation: "期望线性性不要求分量独立，利用轮换对称只需计算一维坐标 $x_1$ 的分布列。",
            derivation:
              "由期望线性性质得 $E(X)=E(x_1)+E(x_2)+E(x_3)$；又因全集和被剔除点 $P(1,1,1)$ 关于三个坐标轴轮换对称，故 $E(x_1)=E(x_2)=E(x_3)$，即 $E(X)=3E(x_1)$。",
          },
          {
            id: "alt2-step-2",
            title: "统计 $x_1$ 边际分布并求出 $E(X)$",
            scorePoint: "结果收尾",
            derivation:
              "在 $\\Omega$ 的 $63$ 个点中，$x_1$ 取 $-2,-1,2$ 各有 $16$ 次，取 $1$ 共 $15$ 次，故 $E(x_1)=\\frac{-32-16+15+32}{63}=-\\frac{1}{63}$，从而 $E(X)=3\\times\\left(-\\frac{1}{63}\\right)=-\\frac{1}{21}$。选 A。",
          },
        ],
        visualLinks: [
          {
            route: "/probability-distribution",
            label: "离散型分布与期望实验室",
            usageTip: "观察微调单个取值概率后期望中心点的实时偏移。",
          },
        ],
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
