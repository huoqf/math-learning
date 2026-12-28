/**
 * @file src/data/gaokaoFinale/2026-qg1-math-07.ts
 * @description 2026 年全国一卷数学第 7 题（5 分，单选题 · 一百零八塔分组等差数列与奇偶性）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_07: FinaleProblem = {
  id: "2026-qg1-math-07",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 7,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "一百零八塔两两配对成等差数列的公差判定",
  topic: "sequence",
  topicLabel: "数列综合 · 等差数列与奇偶性",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: [
    "一百零八塔位于宁夏回族自治区青铜峡市，以其独特的建筑格局和深远的历史文化闻名遐迩。该塔群共有 $108$ 座塔，依山势自上而下排成 $12$ 行，将第 $i$ 行中塔的座数记为 $a_i\\,(i=1,2,\\dots,12)$，其中 $a_1=1$，$a_2=a_3=3$，$a_4=a_5=5$，且 $a_6,a_7,\\dots,a_{12}$ 是一个首项为 $7$、公差为 $2$ 的等差数列。将 $a_1,a_2,\\dots,a_{12}$ 分为 $6$ 组，每组 $2$ 个数，使得每组的 $2$ 个数之和可构成一个项数为 $6$ 且公差为 $d\\,(d>0)$ 的等差数列，则 $d=$（ ）",
    "A. $2$　　B. $4$　　C. $6$　　D. $8$",
  ].join("\n"),
  officialAnswer: "B. $4$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》逐字复核并独立验算，修正重排版《数学一卷》中 $a_3=a_4=3,\\,a_6=a_7=5$ 等下标笔误；原题为 $a_1=1,\\,a_2=a_3=3,\\,a_4=a_5=5$ 且 $a_6,\\dots,a_{12}$ 为首项 $7$、公差 $2$ 的等差数列（总和 $1+3+3+5+5+7+9+11+13+15+17+19=108$），答案选 B（$d=4$）。",
  deconstruction: {
    primaryMethodLabel: "求和方程 + 界限筛选法",
    visualLinks: [
      {
        route: "/sequence-arithmetic",
        label: "等差数列求和实验室",
        usageTip: "动态验证前 $n$ 项和公式 $S_n=na_1+\\frac{n(n-1)}{2}d$ 与首尾配对守恒思想。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等差数列前 n 项和公式",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "把 $6$ 个配对和记作等差数列 $\\{b_k\\}$，由总和不变列方程 $6b_1+\\frac{6\\times 5}{2}d=108\\implies 2b_1+5d=36$。",
          relatedRoute: "/sequence-arithmetic",
          relatedRouteLabel: "打开等差数列实验室",
        },
        {
          name: "不等式估界与整除/奇偶性筛选",
          textbookModule: "必修第一册 · 第二章 不等式",
          coreIdea:
            "利用最小两数之和限制 $b_1\\ge 4$ 与全部 $a_i$ 为奇数推出的 $b_1$ 必为偶数，快速淘汰干扰项。",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开不等式与性质实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（分组配对 → 总和守恒）：不管怎么配对，$6$ 组之和的总和永远等于总塔数 $108$。",
        "接口 2（全为奇数 → 和必为偶数）：每一个 $a_i$ 都是奇数，因此两两配对之和 $b_k$ 必全为偶数。",
      ],
      disguises: [
        "试凑恐慌：很多同学看到“分 $6$ 组”就想直接凑对，其实先列出 $2b_1+5d=36$ 再用界限/奇偶性，几乎不用盲试。",
      ],
    },
    conditionTable: [
      {
        signal: "共 $108$ 座塔，分 $6$ 组之和构成公差为 $d$ 的等差数列",
        triggeredModel: "等差数列求和方程",
        hiddenTrap: "项数是 $6$ 不是 $12$，公式里是 $\\frac{6\\times 5}{2}=15$。",
        firstAction: "设分组后的等差数列为 $\\{b_k\\}$，列 $6b_1+15d=108$，化简为 $2b_1+5d=36$。",
      },
      {
        signal: "$12$ 项为 $1,3,3,5,5,7,9,11,13,15,17,19$",
        triggeredModel: "最小和估界 + 全奇数推偶性",
        hiddenTrap: "仅排除 C、D 后，还需验证 A（$d=2\\implies b_1=13$）与 B（$d=4\\implies b_1=8$）是否可行。",
        firstAction: "由 $b_1\\ge 1+3=4$ 得 $d\\le\\frac{28}{5}$，排除 C、D；再由两奇数和为偶数排除 $b_1=13$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "写出 12 项塔数并建立求和方程",
        scorePoint: "建模列式",
        derivation:
          "由题意知 $12$ 行塔数依次为：$1,3,3,5,5,7,9,11,13,15,17,19$（验证总和为 $108$）。设分为 $6$ 组后得到的递增等差数列为 $\\{b_k\\}\\,(k=1,2,\\dots,6)$，公差为 $d>0$，则总和满足\n$6b_1+\\frac{6\\times 5}{2}d=108\\implies 2b_1+5d=36.$",
      },
      {
        id: "step-2",
        title: "结合最小和范围与奇偶性锁定 $d=4$",
        scorePoint: "筛选验证",
        isDecisiveMove: true,
        motivation:
          "如果把四个选项盲目尝试配对会很慢；先用 $b_1\\ge 1+3=4$ 砍掉 C、D，再用奇偶性一刀排除 A，最后对 B 给出一组具体配对即可。",
        derivation:
          "因为任意两数之和不小于最小两数之和，故 $b_1\\ge 1+3=4$。代入 $2b_1+5d=36$ 得 $5d=36-2b_1\\le 28\\implies d\\le\\frac{28}{5}$，故排除 C($6$)、D($8$)。\n- 若 $d=2$，则 $b_1=\\frac{36-10}{2}=13$。但 $12$ 行塔数全为奇数，任意两奇数之和必为偶数，不可能等于 $13$，故排除 A；\n- 若 $d=4$，则 $b_1=\\frac{36-20}{2}=8$，等差数列为 $8,12,16,20,24,28$。可按如下配对实现：\n$(1,7)=8,\\,(3,9)=12,\\,(3,13)=16,\\,(5,15)=20,\\,(5,19)=24,\\,(11,17)=28.$\n全部符合题意。故选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "奇偶性与模 $4$ 整除一招秒杀法",
        perspective: "数论奇偶性分析",
        suitableFor: "objective-fast",
        timeSavingNote: "约 15 秒直接排除 A、C、D，无需逐一试配对。",
        keyIdea: "全奇数两两相加必为偶数，从而 $2b_1$ 是 $4$ 的倍数，迫使 $d$ 也是 $4$ 的倍数。",
        derivation:
          "全部 $12$ 个数均为奇数，故任意两数之和必为偶数，特别地首项 $b_1$ 为偶数，因此 $2b_1$ 能被 $4$ 整除。由求和方程 $5d=36-2b_1$ 可知，右边是 $4$ 的倍数，故 $5d$ 必为 $4$ 的倍数，即 $d$ 必为 $4$ 的倍数！直接排除 A($2$) 与 C($6$)。又若 $d=8$，则 $2b_1=36-40=-4<0$ 不可能，故唯一可能为 $d=4$。选 B。",
        prosAndCons:
          "优势是考场抢时间极强、连具体配对都可免写（作为单选题已锁定唯一解）；边界是解答题仍必须写出至少一组存在性配对来验证 $d=4$ 可达。",
        onion: {
          baseModels: [
            {
              name: "奇偶性分析与整除约束",
              textbookModule: "初中数论 & 高中数列综合",
              coreIdea: "两个奇数之和必为偶数，故 $2b_1$ 必被 $4$ 整除。",
              relatedRoute: "/sequence-arithmetic",
              relatedRouteLabel: "打开等差数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（全奇数 → $2b_1$ 为 $4$ 的倍数）：代入 $5d=36-2b_1$ 立即推出 $4\\mid d$。",
          ],
          disguises: [
            "忽视整体奇偶性：只看 $2b_1+5d=36$ 以为 $d$ 只要是偶数就行，其实 $b_1$ 自身也必须是偶数！",
          ],
        },
        conditionTable: [
          {
            signal: "$12$ 个塔数全部为奇数",
            triggeredModel: "和的奇偶性 $\\implies b_1$ 为偶数",
            hiddenTrap: "不要遗漏“偶数乘 $2$ 变成 $4$ 的倍数”这一隐藏倍数升级。",
            firstAction: "记 $b_1=2k$，将 $2b_1+5d=36$ 改写为 $5d=36-4k$。",
          },
          {
            signal: "选项 $d\\in\\{2,4,6,8\\}$ 且 $b_1>0$",
            triggeredModel: "模 $4$ 筛选 + 正性检查",
            hiddenTrap: "$d=8$ 虽然是 $4$ 的倍数，但会推出 $b_1=-2<0$ 矛盾。",
            firstAction: "排除 $2,6,8$，唯一锁定 $d=4$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "用全奇数性质推出 $d$ 必为 $4$ 的倍数",
            scorePoint: "奇偶升级",
            isDecisiveMove: true,
            motivation: "不需要动笔试凑任何两组配对，只需盯着方程 $5d=36-2b_1$ 的整除性就能砍掉大半选项。",
            derivation:
              "全部 $12$ 个数都是奇数，故任两组之和 $b_1$ 必为偶数，从而 $4\\mid 2b_1$。由 $5d=36-2b_1$ 知右端是 $4$ 的倍数，因 $\\gcd(5,4)=1$，必有 $4\\mid d$。直接排除 A($2$) 与 C($6$)。",
          },
          {
            id: "alt1-step-2",
            title: "排除负首项 $d=8$ 锁定 $d=4$",
            scorePoint: "秒杀收尾",
            derivation:
              "若 $d=8$，则 $2b_1=36-40=-4\\implies b_1=-2<0$，与塔数为正矛盾。故唯一解为 $d=4$。选 B。",
          },
        ],
        visualLinks: [
          {
            route: "/sequence-arithmetic",
            label: "等差数列求和实验室",
            usageTip: "观察等差数列公差与首项在总和固定时的线性反比关系。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "总和列式",
        prompt: "不管怎么分成 $6$ 组，这 $6$ 个组和加起来一定等于多少？据此列出 $b_1$ 和 $d$ 的方程。",
      },
      {
        level: 2,
        stage: "缩小范围",
        prompt: "最小的两数之和至少是 $1+3=4$，代入 $2b_1+5d=36$ 后哪两个选项直接出局？",
      },
      {
        level: 3,
        stage: "奇偶秒杀",
        prompt: "把 $d=2$ 代进方程算出 $b_1=13$，观察这 $12$ 个数的奇偶性，能凑出奇数 $13$ 吗？",
      },
    ],
    microVariant: {
      title: "检查 $d=4$ 时是否存在另一种首尾配对",
      statement:
        "在数列 $1,3,3,5,5,7,9,11,13,15,17,19$ 中，目标和为 $8,12,16,20,24,28$。",
      oralRequirement:
        "只需口述：若改用 $(1,7)=8$ 与 $(3,17)=20$，能否完成全部配对？或者把 $(5,15)=20$ 换成 $(3,17)=20$ 后是否仍能配完？",
      referenceApproach:
        "把 $(3,13)=16$ 和 $(5,15)=20$ 与 $(11,17)=28$ 调整需保和不变；例如用 $(3,17)=20$、$(5,11)=16$、$(13,15)=28$ 同样能配出 $8,12,16,20,24,28$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道文化背景题千万别一上来就瞎凑配对！先利用总和不变列出 $6$ 项等差数列的求和方程：$6b_1+15d=108$ 化简后是什么？",
    checkpoints: [
      {
        id: "q07-26a-cp-1",
        title: "列求和方程并缩范围",
        prompt: "写出化简后的方程，并说明代入哪个选项会撞上奇偶性矛盾？",
        expectedKeywords: ["2b_1+5d=36", "奇数", "偶数", "13", "4", "B"],
        successFeedback: "通关！$2b_1+5d=36$ 加上 $b_1$ 必为偶数，直接锁死 $d$ 是 $4$ 的倍数，唯一解 $d=4$，选 B！",
        diagnostics: {
          missed_condition: "注意 $12$ 个数全为奇数，所以每组两数之和必为偶数。",
          wrong_model: "先别急着凑分组，先用总和 $108$ 建立 $b_1$ 与 $d$ 的等式。",
          tool_conversion_stuck: "等式两边同时除以 $3$ 得 $2b_1+5d=36$，再看 $d=2,4,6,8$ 对应的 $b_1$ 是否合理？",
          calculation_slip: "核对 $d=6$ 时 $2b_1=6\\implies b_1=3<4$，最小和至少 $1+3=4$；$d=2$ 时 $b_1=13$ 是奇数不可能。",
        },
      },
    ],
    closingSummary: [
      "遇到“分组配对成等差数列”，第一步永远是用总和不变列 $b_1$ 与 $d$ 的方程。",
      "全奇数两两相加必为偶数，利用奇偶性和模 $4$ 整除能瞬间砍掉一半以上选项。",
      "考场若为大题或有时间复核，别忘了给出一组具体配对证明存在性。",
    ],
    variantQuestion:
      "如果已知 $12$ 个数都是偶数，其余不变，那我们刚才的奇偶性论证还能直接排除 $d=2$ 吗？",
  },
};
