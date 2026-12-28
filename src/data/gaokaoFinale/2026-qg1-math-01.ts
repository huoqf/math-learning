/**
 * @file src/data/gaokaoFinale/2026-qg1-math-01.ts
 * @description 2026 年全国一卷数学第 1 题（5 分，单选题 · 样本数据的中位数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_01: FinaleProblem = {
  id: "2026-qg1-math-01",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 1,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "样本数据的排序与中位数计算",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 中位数",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "样本数据 $6,8,4,5,12$ 的中位数为（ ）",
    "A. $5$　　B. $6$　　C. $8$　　D. $9$",
  ].join("\n"),
  officialAnswer: "B. $6$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：升序排列后为 $4,5,6,8,12$，正中间第 $3$ 个数是 $6$，选 B。",
  deconstruction: {
    primaryMethodLabel: "升序排列定位法",
    visualLinks: [
      {
        route: "/stat-sampling-features",
        label: "总体特征估计实验室",
        usageTip: "拖动或修改样本数据，观察中位数与平均数在极端值影响下的差异。",
      },
      {
        route: "/stat-percentile",
        label: "百分位数实验室",
        usageTip: "查看第 50 百分位数（中位数）在有序样本中的定位规则。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "样本数据的中位数定义",
          textbookModule: "必修第二册 · 第九章 统计",
          coreIdea:
            "将 $n$ 个数据按从小到大排列：当 $n$ 为奇数时，中位数为第 $\\frac{n+1}{2}$ 个数据。",
          relatedRoute: "/stat-sampling-features",
          relatedRouteLabel: "打开总体特征估计实验室",
        },
        {
          name: "百分位数视角（第 $50$ 百分位数）",
          textbookModule: "必修第二册 · 第九章 用样本估计总体",
          coreIdea:
            "中位数即第 $50$ 百分位数：对 $n=5$ 计算 $5\\times 50\\%=2.5$（非整数），向上取整取第 $3$ 个数据。",
          relatedRoute: "/stat-percentile",
          relatedRouteLabel: "打开百分位数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（无序数据 → 升序排列）：中位数只与位置顺序有关，必须先排大小再定位。",
      ],
      disguises: [
        "未排序陷阱：原题直接给的是 $6,8,4,5,12$，正中间看起来像 $4$，若误记定义或漏排次序容易错选。",
      ],
    },
    conditionTable: [
      {
        signal: "样本数据 $6,8,4,5,12$（共 $5$ 个）",
        triggeredModel: "奇数个数据的中位数",
        hiddenTrap: "数据未按大小排列，切忌直接抓原列表第 $3$ 个数。",
        firstAction: "先按从小到大排列得 $4,5,6,8,12$。",
      },
      {
        signal: "求中位数",
        triggeredModel: "取第 $\\frac{5+1}{2}=3$ 个数",
        hiddenTrap: "不要与平均数 $\\frac{4+5+6+8+12}{5}=7$ 混淆。",
        firstAction: "读出升序列表第 $3$ 个数据 $6$，锁定选项 B。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "将样本数据按从小到大排序",
        scorePoint: "基础动作",
        derivation:
          "将 $6,8,4,5,12$ 从小到大排列，得到有序样本数据：$4,\\,5,\\,6,\\,8,\\,12$。",
      },
      {
        id: "step-2",
        title: "定位正中间的数得到中位数",
        scorePoint: "结果收尾",
        isDecisiveMove: true,
        motivation:
          "共有 $5$ 个数据（奇数），中位数就是位置居中的第 $\\frac{5+1}{2}=3$ 个数，不是所有数的平均值。",
        derivation:
          "有序数据 $4,5,6,8,12$ 中第 $3$ 个数为 $6$，故该样本数据的中位数为 $6$。选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "极值配对划去法",
        perspective: "顺序统计与对称消去",
        suitableFor: "objective-fast",
        timeSavingNote: "约 5 秒出答案，无需在草稿纸完整重写排序列表。",
        keyIdea: "中位数不受首尾极值同时删除的影响，成对划去最小和最大值即可。",
        derivation:
          "从原数据 $6,8,4,5,12$ 中，第一轮划去最小值 $4$ 与最大值 $12$，余下 $6,8,5$；第二轮划去最小值 $5$ 与最大值 $8$，仅余 $6$，故中位数为 $6$。选 B。",
        prosAndCons:
          "优势是口算极快且不容易因抄写漏数出错；边界是仅适合数据量较小（如 $n\\le 7$）的选填题，数据多时仍应先排序。",
        onion: {
          baseModels: [
            {
              name: "中位数的去极值不变性",
              textbookModule: "必修第二册 · 第九章 统计",
              coreIdea: "同时去掉样本中的最大值与最小值，剩余数据的中位数保持不变。",
              relatedRoute: "/stat-sampling-features",
              relatedRouteLabel: "打开总体特征估计实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（有序位置 → 成对抵消）：把“找正中间”转化为“不断砍掉一头一尾”。",
          ],
          disguises: [
            "数据乱序误导：不写排序表直接划去最值，可避免抄漏或把原表第 $3$ 项 $4$ 当中位数。",
          ],
        },
        conditionTable: [
          {
            signal: "样本仅含 $5$ 个小整数（$n$ 为奇数且较小）",
            triggeredModel: "成对划去极值法",
            hiddenTrap: "每轮必须同时划去“一个最小”和“一个最大”，不能划两个大数或两个小数。",
            firstAction: "先划去最小 $4$ 与最大 $12$，缩小待看集合。",
          },
          {
            signal: "剩 $3$ 个数 $6,8,5$",
            triggeredModel: "再做一次对称消去",
            hiddenTrap: "划完第二轮只剩唯一一个数，直接作为中位数即可。",
            firstAction: "划去 $5$ 与 $8$，读出剩余的 $6$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "第一轮划去全局最小与最大值",
            scorePoint: "对称降维",
            derivation:
              "在 $6,8,4,5,12$ 中，最小值为 $4$，最大值为 $12$。同时划去后剩余样本为 $6,8,5$，中位数保持不变。",
          },
          {
            id: "alt1-step-2",
            title: "第二轮划去剩余极值锁定中位数",
            scorePoint: "秒杀收尾",
            isDecisiveMove: true,
            motivation: "利用去极值不变性免写完整排序表，降低粗心抄错的概率。",
            derivation:
              "在 $6,8,5$ 中再划去最小值 $5$ 与最大值 $8$，仅余 $6$，故中位数为 $6$。选 B。",
          },
        ],
        visualLinks: [
          {
            route: "/stat-sampling-features",
            label: "总体特征估计实验室",
            usageTip: "把最大值 $12$ 继续拉大，观察中位数纹丝不动而平均数被明显拉高。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "定义回顾",
        prompt: "求中位数之前，必须先对样本数据 $6,8,4,5,12$ 做什么处理？",
      },
      {
        level: 2,
        stage: "位置定位",
        prompt: "排好序得到 $4,5,6,8,12$ 后，共有 $5$ 个数，中位数是第几个数？",
      },
      {
        level: 3,
        stage: "防坑检查",
        prompt: "确认没有把中位数（$6$）误算成平均数（$7$），答案选哪个选项？",
      },
    ],
    microVariant: {
      title: "再加入一个数据 $10$",
      statement: "若在样本数据 $6,8,4,5,12$ 中再加入一个数据 $10$，共 $6$ 个数据。",
      oralRequirement: "只需口述：此时样本的中位数应该怎么算、结果是多少？",
      referenceApproach:
        "排序为 $4,5,6,8,10,12$，偶数个数据取中间两数平均：$\\frac{6+8}{2}=7$。",
    },
  },
  coachScript: {
    openingMessage:
      "送分题要稳拿！求 $6,8,4,5,12$ 的中位数，第一步该做什么？排完序后正中间的数是多少？",
    checkpoints: [
      {
        id: "q01-26a-cp-1",
        title: "排序并找中位数",
        prompt: "把 $6,8,4,5,12$ 从小到大排列，写出中位数及对应选项。",
        expectedKeywords: ["4,5,6,8,12", "6", "B"],
        successFeedback: "通关！排序得 $4,5,6,8,12$，第 $3$ 个数是 $6$，稳选 B！",
        diagnostics: {
          missed_condition: "别忘了先按从小到大排序，不能直接看原列表中间。",
          wrong_model: "中位数看位置顺序，不是求和除以 $5$（那是平均数 $7$）。",
          tool_conversion_stuck: "先划掉最小 $4$ 和最大 $12$，再划掉最小 $5$ 和最大 $8$，剩谁？",
          calculation_slip: "核对大小关系：$4<5<6<8<12$，第 $3$ 个是 $6$。",
        },
      },
    ],
    closingSummary: [
      "中位数只取决于大小顺序，动笔第一步永远是排序或成对划去极值。",
      "奇数个数据取正中间，偶数个数据取中间两个数的平均值。",
      "第一题越简单越要防惯性失误，写下结果后再扫一眼是否与平均数混淆。",
    ],
    variantQuestion:
      "如果再加入一个数据 $10$ 变成 $6$ 个数，请口述新的中位数是多少？",
  },
};
