/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-14.ts
 * @description 2024 年新课标 I 卷数学第 14 题（5 分，填空小压轴 · 卡片排列对决概率）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_14: FinaleProblem = {
  id: "2024-xkb1-math-14",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 14,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "四轮奇偶卡片随机对决甲得分不小于 2 的概率",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 排列对决计数",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: "甲、乙两人各有四张卡片，每张卡片上标有一个数字，甲的卡片上分别标有数字 $1,3,5,7$，乙的卡片上分别标有数字 $2,4,6,8$。两人进行四轮比赛，在每轮比赛中，两人各自从自己持有的卡片中随机选一张，并比较所选卡片上数字的大小，数字大的人得 $1$ 分，数字小的人得 $0$ 分，然后各自弃置此轮所选的卡片（弃置的卡片在此后的轮次中不能使用）。则四轮比赛后，甲的总得分不小于 $2$ 的概率为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{1}{2}$（或 $0.5$）。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并穷举全部 $4!=24$ 种匹配验算：甲得 $0$ 分有 $1$ 种，得 $1$ 分有 $11$ 种，得 $2$ 分有 $11$ 种，得 $3$ 分有 $1$ 种，故 $P(\\text{得分}\\ge 2)=\\frac{11+1}{24}=\\frac{1}{2}$。",
  deconstruction: {
    primaryMethodLabel: "固定甲序降维 + 按最大牌 8 锚定分类计数",
    visualLinks: [
      {
        label: "排列组合模型实验室",
        route: "/probability-counting",
        usageTip: "回顾固定一方顺序后全排列双射匹配计数法（$4!=24$）。",
        isDedicatedAnimation: false,
      },
      {
        label: "古典概型实验室",
        route: "/probability-classical",
        usageTip: "核验古典概型等可能性条件与分类不重不漏原则。",
        isDedicatedAnimation: false,
      },
      {
        label: "离散型分布与期望实验室",
        route: "/probability-distribution",
        usageTip:
          "对应另解中利用期望线性可加性 $E(X)=\\sum E(X_k)$ 避免分类枚举。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "对称固定顺序降维（总样本 $4!=24$）",
          textbookModule: "选择性必修第三册 · 第六章 计数原理",
          coreIdea:
            "甲和乙同时随机出牌等价于**固定甲按 $(1,3,5,7)$ 出牌**，乙随机排出一个 $2,4,6,8$ 的全排列，样本空间瞬间从 $576$ 降到 $24$！",
          relatedRoute: "/probability-counting",
          relatedRouteLabel: "打开排列组合模型实验室",
        },
        {
          name: "古典概型分类计数（按最大牌 8 锚定）",
          textbookModule: "必修第二册 · 第十章 概率",
          coreIdea:
            "因为乙的 $8$ 必胜、甲的 $1$ 必负，按 $8$ 面对甲的哪一张牌分成 $4$ 类，每一类只需看剩下 $3$ 张牌！",
          relatedRoute: "/probability-classical",
          relatedRouteLabel: "打开古典概型实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（双向随机 → 单向匹配）：四轮比赛的得分只与“哪张甲牌配哪张乙牌”的配对有关，固定甲为 $(1,3,5,7)$，总共只有 $24$ 种等可能配对。",
        "接口 2（锚定极值牌 $8$ → 极简枚举）：分类计数得 $5+4+2+1=12$ 种满足甲至少胜 $2$ 轮，直接得 $\\frac{12}{24}=\\frac{1}{2}$。",
      ],
      disguises: [
        "冗余过程干扰：虽然题面描述“每轮各抽一张弃置”，其实四轮顺序打乱不影响总分，本质就是一次随机双射配对。",
      ],
    },
    conditionTable: [
      {
        signal: "甲 $(1,3,5,7)$ 与乙 $(2,4,6,8)$ 逐轮无放回随机配对",
        triggeredModel: "固定甲序降维为 $4!=24$ 种排列",
        hiddenTrap:
          "不要傻算 $24\\times 24=576$；固定一方顺序后各配对依然等可能。",
        firstAction:
          "固定甲为 $(1,3,5,7)$，记乙的排列为 $(b_1,b_2,b_3,b_4)$，按 $b_i=8$ 的位置分类。",
      },
      {
        signal: "求四轮后甲的总得分不小于 $2$ 的概率",
        triggeredModel: "最大牌 $8$ 锚定分类 + 正难则反补集计数",
        hiddenTrap:
          "$8$ 对 $1$ 时只需排除唯一使甲得 $1$ 分的 $(4,6,2)$；其余三类剩余两张必须全胜。",
        firstAction:
          "按 $b_i=8$ 所在位置分 $4$ 类逐类计数，最后汇总除以 $24$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "固定甲出牌顺序将样本空间降为 $24$",
        scorePoint: "降维关键",
        derivation:
          "总得分只取决于四组配对关系，不妨固定甲的四张牌顺序为 $(1,3,5,7)$，乙的四张牌 $(2,4,6,8)$ 随机排列为 $(b_1,b_2,b_3,b_4)$，共有 $A_4^4=24$ 种等可能结果。注意甲的 $1$ 必负，乙的 $8$ 必胜，故甲最多得 $3$ 分。",
      },
      {
        id: "step-2",
        title: "按乙的 8 所在位置分四类精确计数",
        scorePoint: "胜负手收尾",
        isDecisiveMove: true,
        motivation:
          "把乙最大的牌 $8$ 当成锚点分成 $4$ 类：只有当 $8$ 对甲的 $1$ 时甲还可以输 $1$ 场（$6$ 种里排除全负的 $1$ 种）；其余 $3$ 类甲的 $1$ 和对上 $8$ 的那张已经输掉 $2$ 场，剩下两张必须全胜！",
        derivation:
          "记甲得分为 $S$，要求 $S\\ge 2$：\n1. **$b_1=8$（$8$ 对 $1$）**：余下 $(3,5,7)$ 对 $(2,4,6)$ 的 $6$ 种排列中，只需排除甲只赢 $1$ 轮的情况。逐一比对可知唯有 $(4,6,2)$ 让甲只赢 $7>2$（得 $1$ 分），其余 $5$ 种均满足 $S\\ge 2$，共 **$5$ 种**；\n2. **$b_2=8$（$8$ 对 $3$）**：甲已输 $1,3$ 两轮，需 $5>b_3$ 且 $7>b_4$，即 $b_3\\in\\{2,4\\}$（$2$ 种），余下 $2$ 牌任意排，共 $2\\times 2=$ **$4$ 种**；\n3. **$b_3=8$（$8$ 对 $5$）**：需 $3>b_2$ 且 $7>b_4$，必有 $b_2=2$，余下 $(4,6)$ 任意排，共 **$2$ 种**；\n4. **$b_4=8$（$8$ 对 $7$）**：需 $3>b_2$ 且 $5>b_3$，唯一满足 $b_2=2,\\,b_3=4,\\,b_1=6$，共 **$1$ 种**。\n总计 $5+4+2+1=12$ 种。故所求概率为 $P=\\frac{12}{24}=\\frac{1}{2}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-expectation-linearity",
        title: "期望线性可加性 + 极值概率方程法（零分类讨论！）",
        perspective: "概率期望 · 降维神技",
        suitableFor: "all",
        timeSavingNote: "呼应解析卷满分神解，零繁琐分类讨论！",
        keyIdea:
          "设第 $k$ 轮甲得分为 $X_k$，不管是否不放回，**每一轮的边缘分布完全一样**，$P(X_k=1)=\\frac{6}{16}=\\frac{3}{8}$！用期望线性可加性得 $E(X)=4\\times\\frac{3}{8}=\\frac{3}{2}$，结合仅有的唯一情形 $p_0=p_3=\\frac{1}{24}$ 两式相减秒出 $p_2+p_3=\\frac{1}{2}$！",
        derivation:
          "设四轮中甲的得分分别为 $X_1,X_2,X_3,X_4$，总得分 $X=X_1+X_2+X_3+X_4$，并记 $p_k=P(X=k)\\,(k=0,1,2,3)$。\n由对称性，任一轮甲乙出牌的 $4\\times 4=16$ 种配对等可能，甲获胜的配对有 $(3,2),(5,2),(5,4),(7,2),(7,4),(7,6)$ 共 $6$ 种，故 $E(X_k)=P(X_k=1)=\\frac{6}{16}=\\frac{3}{8}$。\n由期望的线性可加性得：\n$E(X)=\\sum_{k=1}^4 E(X_k)=4\\times\\frac{3}{8}=\\frac{3}{2}.$\n又甲得 $0$ 分只有唯一配对 $(1,2),(3,4),(5,6),(7,8)$，得 $3$ 分只有唯一配对 $(1,8),(3,2),(5,4),(7,6)$，故 $p_0=p_3=\\frac{1}{A_4^4}=\\frac{1}{24}$。\n联立总概率与期望定义式：\n$\\begin{cases}p_0+p_1+p_2+p_3=1,\\\\ p_1+2p_2+3p_3=\\frac{3}{2},\\end{cases}\\implies \\begin{cases}p_1+p_2=\\frac{11}{12},\\\\ p_1+2p_2=\\frac{11}{8}.\\end{cases}$\n两式相减得 $p_2=\\frac{11}{8}-\\frac{11}{12}=\\frac{11}{24}$。因此 $P(X\\ge 2)=p_2+p_3=\\frac{11}{24}+\\frac{1}{24}=\\frac{1}{2}$！",
        prosAndCons:
          "零枚举 $24$ 种排列，直接靠“期望可加性不要求变量独立”这一深刻性质一举破题，是 2024 高考最惊艳解法之一！",
        visualLinks: [
          {
            label: "离散型分布与期望实验室",
            route: "/probability-distribution",
            usageTip:
              "核验分布列 $p_0=\\frac{1}{24},\\,p_1=\\frac{11}{24},\\,p_2=\\frac{11}{24},\\,p_3=\\frac{1}{24}$ 的总和与期望 $\\frac{3}{2}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "期望线性可加性（无需独立！）",
              textbookModule: "选择性必修第三册 · 离散型随机变量的数字特征",
              coreIdea:
                "无论 $X_1,\\dots,X_4$ 是否独立，总有 $E(X_1+\\dots+X_4)=E(X_1)+\\dots+E(X_4)$。",
              relatedRoute: "/probability-distribution",
              relatedRouteLabel: "打开离散型分布与期望实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（仅 4 个未知数 $p_0,p_1,p_2,p_3$）：$p_0,p_3$ 显然唯一（各 $\\frac{1}{24}$），剩下两个未知数正好由总和 $=1$ 与期望 $=\\frac{3}{2}$ 唯一锁死！",
          ],
          disguises: ["题目没提“期望”二字，主动引入 $E(X)$ 是高阶降维视角。"],
        },
        conditionTable: [
          {
            signal: "四轮无放回随机配对，每轮甲胜概率均相同",
            triggeredModel: "期望可加性 $E(X)=4E(X_1)$",
            hiddenTrap: "期望线性性**不要求**各轮之间相互独立！",
            firstAction:
              "算出单轮胜率 $\\frac{6}{16}=\\frac{3}{8}$ 得 $E(X)=\\frac{3}{2}$。",
          },
          {
            signal: "总得分仅可能取 $0,1,2,3$",
            triggeredModel: "双极端唯一配对 + 二元方程组",
            hiddenTrap: "别漏记 $p_0=p_3=\\frac{1}{24}$。",
            firstAction:
              "联立 $p_1+p_2=\\frac{11}{12}$ 与 $p_1+2p_2=\\frac{11}{8}$ 相减得 $p_2$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用期望线性可加性直接算出 $E(X)=\\frac{3}{2}$",
            scorePoint: "期望降维",
            isDecisiveMove: true,
            motivation:
              "利用“期望可加性不依赖独立性”跳过所有排列分类，瞬间拿到第二个方程。",
            derivation:
              "每轮甲胜概率为 $\\frac{6}{16}=\\frac{3}{8}$，故 $E(X)=4\\times\\frac{3}{8}=\\frac{3}{2}$。",
          },
          {
            id: "alt-step-2",
            title: "结合 $p_0=p_3=\\frac{1}{24}$ 解出 $p_2+p_3$",
            scorePoint: "方程秒杀",
            derivation:
              "由 $p_1+p_2=\\frac{11}{12}$ 与 $p_1+2p_2=\\frac{11}{8}$ 相减得 $p_2=\\frac{11}{24}$，故 $P(X\\ge 2)=p_2+p_3=\\frac{1}{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "降维固定",
        prompt: "先固定甲按 $(1,3,5,7)$ 出牌，那么乙有多少种等可能的出牌排列？",
      },
      {
        level: 2,
        stage: "锚定大牌",
        prompt:
          "甲的 $1$ 一定输，乙的 $8$ 一定赢。当 $8$ 不配给 $1$ 时，甲已经输了两张牌，剩下的两张牌必须怎么赢？",
      },
      {
        level: 3,
        stage: "检查 8 对 1",
        prompt:
          "当 $8$ 对 $1$ 时，$(3,5,7)$ 对 $(2,4,6)$ 的 $6$ 种排列里，只有哪一种会让甲输掉两场（只得 $1$ 分）？",
      },
    ],
    microVariant: {
      title: "检查田忌赛马式对决（甲得 3 分）的概率",
      statement: "在原题条件下，求四轮后甲得到满分 $3$ 分的概率。",
      oralRequirement:
        "只需口述：甲得 $3$ 分时唯一的配对方案是什么？概率是多少？",
      referenceApproach:
        "唯一方案为 $8$ 对 $1$、$2$ 对 $3$、$4$ 对 $5$、$6$ 对 $7$（即乙为 $(8,2,4,6)$），故概率为 $\\frac{1}{24}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道排列概率填空题千万别去算 $576$ 种！先降维：固定甲出牌顺序为 $(1,3,5,7)$，乙的 $(2,4,6,8)$ 共有 $24$ 种排列。按乙的 $8$ 对上谁分 $4$ 类：如果 $8$ 对上甲的 $3,5,7$（后三类），甲至少赢 $2$ 轮分别有几种？",
    checkpoints: [
      {
        id: "q14-24a-cp-1",
        title: "后三类计数（8 对 3/5/7）",
        prompt:
          "当 $8$ 分别对上甲的 $3$、$5$、$7$ 时，甲剩下两张必须全胜，这三类各有多少种？",
        expectedKeywords: ["4", "2", "1", "7"],
        successFeedback:
          "完全正确！分别是 $4$ 种、$2$ 种、$1$ 种，合计 $7$ 种！",
        diagnostics: {
          missed_condition:
            "甲的 $1$ 必负，所以当 $8$ 对上 $3,5,7$ 时甲已经输了 $2$ 轮，剩下两轮必须全赢。",
          wrong_model:
            "逐个位置数：先保证小牌那轮乙出更小的牌，剩下的牌随便排。",
          tool_conversion_stuck:
            "$8$ 对 $3$ 时 $5$ 要赢只能配 $2$ 或 $4$（$2$ 种）；$8$ 对 $5$ 时 $3$ 要赢只能配 $2$（$1$ 种）。各自乘剩牌排列数？",
          calculation_slip:
            "$8$ 对 $3$ 有 $2\\times 2=4$ 种；$8$ 对 $5$ 有 $1\\times 2=2$ 种；$8$ 对 $7$ 只有 $(6,2,4,8)$ 这 $1$ 种。",
        },
      },
      {
        id: "q14-24a-cp-2",
        title: "第一类（8 对 1）与总概率",
        prompt:
          "当 $8$ 对上甲的 $1$ 时，$(3,5,7)$ 对 $(2,4,6)$ 的 $6$ 种排列里有几种满足甲得分 $\\ge 2$？最终概率是多少？",
        expectedKeywords: ["5", "12/24", "1/2", "0.5"],
        successFeedback:
          "通关！只排除 $(8,4,6,2)$ 这 $1$ 种，得 $5+7=12$ 种，概率 $\\frac{12}{24}=\\frac{1}{2}$！",
        diagnostics: {
          missed_condition:
            "当 $8$ 对 $1$ 时，甲剩下的 $(3,5,7)$ 至少赢 $2$ 场，只用反过来找甲输 $2$ 场的情况。",
          wrong_model:
            "正难则反：在 $6$ 种里挑出“$3$ 输给 $4$ 或 $6$，且 $5$ 输给 $6$”的唯一排列。",
          tool_conversion_stuck:
            "想让甲输掉 $3$ 和 $5$，只能让 $b_2=4,b_3=6,b_4=2$（即 $(8,4,6,2)$）。所以满足条件的有几种？",
          calculation_slip:
            "总计 $5+4+2+1=12$ 种，除以 $24$ 得 $\\frac{1}{2}$。",
        },
      },
    ],
    closingSummary: [
      "双方随机无放回配对时，永远先固定一方顺序，瞬间把 $n!\\times n!$ 降维成 $n!$。",
      "含大小比较的排列题，第一时间抓最大/最小极值牌（本题的 $8$ 和 $1$）当分类锚点。",
      "反面情况明显更少时（如 $8$ 对 $1$ 时仅 $1$ 种不满足），果断用补集计数。",
    ],
    variantQuestion: "在原题条件下，请口述甲得满分 $3$ 分的概率是多少？",
  },
};
