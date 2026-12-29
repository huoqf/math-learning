/**
 * @file src/data/gaokaoFinale/2025-qg2-math-01.ts
 * @description 2025 年全国二卷数学第 1 题（5 分，单选题 · 样本平均数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_01: FinaleProblem = {
  id: "2025-qg2-math-01",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 1,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "样本数据平均数计算与基准值偏差抵消法",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 样本数字特征",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "样本数据 $2,8,14,16,20$ 的平均数为（ ）",
    "A. $8$　　B. $9$　　C. $12$　　D. $18$",
  ].join("\n"),
  officialAnswer: "C. $12$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》及本地 PDF 双源核对：$\\bar{x}=\\frac{2+8+14+16+20}{5}=\\frac{60}{5}=12$，选 C。",
  deconstruction: {
    primaryMethodLabel: "定义求和除以样本量通法",
    visualLinks: [
      {
        label: "样本数字特征实验室",
        route: "/stat-sampling-features",
        usageTip: "拖动数据点，观察样本平均数作为数据重心的位置变化。",
        isDedicatedAnimation: false,
      },
      {
        label: "百分位数与直方图实验室",
        route: "/stat-percentile",
        usageTip: "对比本组数据的平均数 $12$ 与中位数 $14$ 的偏态差异。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "样本平均数的定义公式",
          textbookModule: "必修第二册 · 第九章 统计",
          coreIdea:
            "样本 $x_1,x_2,\\dots,x_n$ 的平均数为 $\\bar{x}=\\frac{1}{n}\\sum_{i=1}^n x_i$，等于所有数据之和除以样本容量。",
          relatedRoute: "/stat-sampling-features",
          relatedRouteLabel: "打开样本数字特征实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（凑整求和 → 除以 $5$）：先将 $2+8=10$、$14+16=30$ 凑整，口算总和 $60$ 后除以 $5$ 得 $12$。",
      ],
      disguises: [
        "数据并非等差数列（$14$ 是中位数，$12$ 是平均数），切忌误把中位数 $14$ 当平均数。",
      ],
    },
    conditionTable: [
      {
        signal: "给出 $5$ 个具体数值 $2,8,14,16,20$",
        triggeredModel: "样本平均数定义 $\\bar{x}=\\frac{\\sum x_i}{n}$",
        hiddenTrap:
          "注意分母是数据个数 $5$，且各数并非对称分布，不能直接取中间项 $14$。",
        firstAction: "先凑整求和 $2+8+14+16+20=60$，再除以 $5$。",
      },
      {
        signal: "选项跨度大（$8,9,12,18$）",
        triggeredModel: "基准值偏差和为零检验",
        hiddenTrap: "选对平均数时，所有数据减去平均数的偏差总和必为 $0$。",
        firstAction: "以 $12$ 为基准检验正负偏差是否完全抵消。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "分组凑整计算样本总和",
        scorePoint: "第一步",
        derivation:
          "样本数据共 $5$ 个，凑整求和得 $2+8+14+16+20=10+30+20=60$。",
      },
      {
        id: "step-2",
        title: "除以样本容量 $5$ 得平均数",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "利用平均数定义公式直接求商，同时用数据中位数 $14$ 与左右偏态做快速合理性核验。",
        derivation: "$\\bar{x}=\\frac{60}{5}=12$，故选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-deviation-cancel",
        title: "基准值平移偏差抵消法",
        perspective: "数理本质 · 质心平衡",
        suitableFor: "objective-fast",
        timeSavingNote: "适用于大数或小数样本的心算速解。",
        keyIdea:
          "根据平均数的线性平移性质，猜选整十/中间选项 $12$ 作基准，只需检验各数与 $12$ 的偏差之和是否为 $0$。",
        derivation:
          "以选项 C 中的 $12$ 为基准值，计算各数据偏差：\n$2-12=-10,\\; 8-12=-4,\\; 14-12=+2,\\; 16-12=+4,\\; 20-12=+8.$\n偏差之和为 $(-10-4)+(2+4+8)=-14+14=0$，故平均数恰好为 $12$，选 C。",
        prosAndCons:
          "优势是不需大数相加，也能一眼理解平均数的“力学平衡点”意义；边界是选项值不整时不如直接求和干脆。",
        visualLinks: [
          {
            label: "样本数字特征实验室",
            route: "/stat-sampling-features",
            usageTip: "观察所有数据点到平均数的带符号离差之和恒为 $0$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "平均数的离差和为零性质",
              textbookModule: "必修第二册 · 第九章 统计",
              coreIdea: "$\\bar{x}=c\\iff \\sum_{i=1}^n (x_i-c)=0$。",
              relatedRoute: "/stat-sampling-features",
              relatedRouteLabel: "打开样本数字特征实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（选项代入 → 检验离差）：把选项 C 的 $12$ 当试探重心，偏差和归零即锁定答案。",
          ],
          disguises: ["正负号计算必须细心，尤其 $2-12=-10$ 别漏负号。"],
        },
        conditionTable: [
          {
            signal: "选择题选项已给出候选平均数",
            triggeredModel: "平移性质 $\\sum(x_i-c)=0$",
            hiddenTrap:
              "若偏差和不为 $0$，真实平均数为 $c+\\frac{\\sum(x_i-c)}{n}$。",
            firstAction: "取最靠近中间的选项 $c=12$ 逐项减出偏差。",
          },
          {
            signal: "核对偏差总和",
            triggeredModel: "正负分组配对抵消",
            hiddenTrap: "别遗漏中间的 $+2$。",
            firstAction: "算出 $-10-4+2+4+8=0$，直接选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "选取基准值 $c=12$ 并计算偏差",
            scorePoint: "平移降维",
            isDecisiveMove: true,
            motivation: "用离差和为零的本质把求和除法变成简单的正负抵消心算。",
            derivation: "各数据减去 $12$ 依次得到偏差：$-10,-4,+2,+4,+8$。",
          },
          {
            id: "alt-step-2",
            title: "求偏差之和判定平衡点",
            scorePoint: "锁定选项",
            derivation: "$-10-4+2+4+8=0$，说明 $12$ 恰为样本平均数，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "回忆公式",
        prompt: "样本平均数等于所有数据之和除以数据的哪个量？",
      },
      {
        level: 2,
        stage: "凑整求和",
        prompt: "试着把 $2+8$ 和 $14+16$ 先配对相加，总和是多少？",
      },
      {
        level: 3,
        stage: "核验防坑",
        prompt: "用算出的结果去减每个数据，正负偏差之和是否正好为 $0$？",
      },
    ],
    microVariant: {
      title: "每个数据都加 $3$ 并乘 $2$",
      statement: "若将这 $5$ 个数据同时变为 $y_i=2x_i+3$。",
      oralRequirement: "只需口述：新数据的平均数是多少？",
      referenceApproach:
        "利用线性性质 $\\bar{y}=2\\bar{x}+3=2\\times 12+3=27$。",
    },
  },
  coachScript: {
    openingMessage:
      "开胃基础题！把 $2,8,14,16,20$ 凑整相加再除以个数，平均数是多少？",
    checkpoints: [
      {
        id: "q01-25b-cp-1",
        title: "求和并除以样本量",
        prompt: "先报出总和，再写出平均数与选项。",
        expectedKeywords: ["60", "12", "C"],
        successFeedback: "秒对！总和 $60$ 除以 $5$ 得 $12$，选 C！",
        diagnostics: {
          missed_condition: "本组数据不是等差数列，不能直接取中间数 $14$。",
          wrong_model: "平均数是全部数据总和除以数据个数 $n$。",
          tool_conversion_stuck: "先配对算 $2+8=10$，$14+16=30$，再加上 $20$。",
          calculation_slip: "总和应为 $60$，$60\\div 5=12$。",
        },
      },
    ],
    closingSummary: [
      "平均数公式是总和除以个数，切忌误与中位数混淆。",
      "离差和为零 $\\sum(x_i-\\bar{x})=0$ 是平均数的心算核验利器。",
      "线性变换 $y_i=ax_i+b$ 时，新平均数为 $a\\bar{x}+b$。",
    ],
    variantQuestion: "若每个数据先乘 $2$ 再加 $3$，新样本平均数是多少？",
  },
};
