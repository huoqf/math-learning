/**
 * @file src/data/gaokaoFinale/2026-qg1-math-04.ts
 * @description 2026 年全国一卷数学第 4 题（5 分，单选题 · 导数几何意义与切线方程）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_04: FinaleProblem = {
  id: "2026-qg1-math-04",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 4,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "含对数项曲线在已知切点处的切线方程",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 切线方程",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "曲线 $y=5x+8\\ln x$ 在点 $(1,5)$ 处的切线方程为（ ）",
    "A. $y=3x+2$　　B. $y=5x$　　C. $y=8x-3$　　D. $y=13x-8$",
  ].join("\n"),
  officialAnswer: "D. $y=13x-8$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：$y'=5+\\frac{8}{x}$，切线斜率 $y'|_{x=1}=13$，切线方程 $y-5=13(x-1)$ 即 $y=13x-8$，选 D。",
  deconstruction: {
    primaryMethodLabel: "求导与点斜式通法",
    visualLinks: [
      {
        route: "/derivative",
        label: "导数与切线动态实验室",
        usageTip: "拖动切点位置观察切线斜率与导数值的实时同步，对比“在点切线”与“过点切线”。",
      },
      {
        route: "/function-logarithmic",
        label: "对数函数图像实验室",
        usageTip: "回顾 $y=\\ln x$ 在 $(1,0)$ 处的切线 $y=x-1$ 图像特征。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "导数的几何意义（切线斜率）",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "曲线 $y=f(x)$ 在切点 $(x_0,f(x_0))$ 处的切线斜率等于该点导数值 $k=f'(x_0)$。",
          relatedRoute: "/derivative",
          relatedRouteLabel: "打开导数与切线实验室",
        },
        {
          name: "基本初等函数导数公式",
          textbookModule: "选择性必修第二册 · 第五章 导数的计算",
          coreIdea:
            "$(x)'=1$，$(\\ln x)'=\\frac{1}{x}\\,(x>0)$。",
          relatedRoute: "/derivative-formulas",
          relatedRouteLabel: "打开导数公式实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（在点处 → 直接代入求斜率）：题目给的是“在点 $(1,5)$ 处”，已确认为切点，无需再设切点坐标。",
      ],
      disguises: [
        "求导漏项：容易误只算 $8\\ln x$ 的导数得 $8$（错选 C），或只保留一次项斜率 $5$（错选 B）。",
      ],
    },
    conditionTable: [
      {
        signal: "曲线 $y=5x+8\\ln x$",
        triggeredModel: "和差与数乘求导法则",
        hiddenTrap: "注意定义域 $x>0$，且两项都要分别求导再相加。",
        firstAction: "写出 $y'=5+\\frac{8}{x}$。",
      },
      {
        signal: "在点 $(1,5)$ 处的切线方程",
        triggeredModel: "点斜式直线方程",
        hiddenTrap: "先验证 $y(1)=5+8\\ln 1=5$ 确实在曲线上，再代 $x=1$ 算斜率。",
        firstAction: "算出 $k=5+8=13$，写出 $y-5=13(x-1)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求导并计算切点处的斜率",
        scorePoint: "求导计算",
        isDecisiveMove: true,
        motivation:
          "因为点 $(1,5)$ 在曲线上（$5\\times 1+8\\ln 1=5$），直接求导代入 $x=1$ 就能拿到切线斜率。",
        derivation:
          "函数 $y=5x+8\\ln x$ 的定义域为 $(0,+\\infty)$，导函数为 $y'=5+\\frac{8}{x}$。在点 $(1,5)$ 处的切线斜率为\n$k=y'|_{x=1}=5+\\frac{8}{1}=13.$",
      },
      {
        id: "step-2",
        title: "由点斜式化出切线方程",
        scorePoint: "结果收尾",
        derivation:
          "由点斜式得切线方程 $y-5=13(x-1)$，整理得 $y=13x-8$。选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "斜率单算秒选法",
        perspective: "选项结构特征",
        suitableFor: "objective-fast",
        timeSavingNote: "约 3 秒锁定 D，省去点斜式展开与移项。",
        keyIdea: "四个选项全部经过点 $(1,5)$，但斜率互不相同（$3,5,8,13$），因此只需算斜率。",
        derivation:
          "口算 $y'|_{x=1}=5+8=13$。对比四个选项的一次项系数 $3,5,8,13$，只有 D 项斜率为 $13$，立选 D。",
        prosAndCons:
          "优势是极速省时；边界是仅在各选项斜率互不重复时适用（若出现同斜率不同截距的干扰项，必须完整代入点 $(1,5)$ 检验）。",
        onion: {
          baseModels: [
            {
              name: "导数几何意义与选项斜率区分度",
              textbookModule: "选择性必修第二册 · 第五章 导数的几何意义",
              coreIdea: "四条候选直线斜率互异时，只需确定斜率 $k=f'(1)$ 即可唯一锁定直线。",
              relatedRoute: "/derivative",
              relatedRouteLabel: "打开导数与切线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（选项斜率全不同 → 省去截距计算）：先看选项差异，能省一步是一步。",
          ],
          disguises: [
            "冗余演算：即使算出斜率 $13$，很多同学仍惯性展开 $y-5=13(x-1)$，白耗时间。",
          ],
        },
        conditionTable: [
          {
            signal: "四个选项一次项系数为 $3,5,8,13$（互不相同）",
            triggeredModel: "只算斜率直接选",
            hiddenTrap: "若某题有两个选项斜率同为 $13$，必须再代 $(1,5)$ 验证截距。",
            firstAction: "口算 $y'=5+\\frac{8}{x}$ 在 $x=1$ 处的值。",
          },
          {
            signal: "$x=1$ 处 $y'=5+8=13$",
            triggeredModel: "比对选项斜率",
            hiddenTrap: "别漏掉一次项 $5x$ 的导数 $5$ 而误选 C。",
            firstAction: "直接对应斜率 $13$ 选 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "口算切点斜率 $k=y'|_{x=1}$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "先扫选项发现斜率 $3,5,8,13$ 互异，无需动笔算截距。",
            derivation:
              "由 $y=5x+8\\ln x$ 得 $y'=5+\\frac{8}{x}$，代入 $x=1$ 得 $k=5+8=13$。",
          },
          {
            id: "alt1-step-2",
            title: "直接比对选项锁定 D",
            scorePoint: "秒杀收尾",
            derivation:
              "唯一斜率为 $13$ 的选项为 D（$y=13x-8$），顺手代 $(1,5)$ 验证 $13\\times 1-8=5$ 无误。选 D。",
          },
        ],
        visualLinks: [
          {
            route: "/derivative",
            label: "导数与切线动态实验室",
            usageTip: "拖动切点观察斜率 $k$ 唯一决定切线倾斜方向。",
          },
        ],
      },
      {
        id: "alt-2",
        title: "熟知切线线性叠加法",
        perspective: "切线线性组合",
        suitableFor: "all",
        timeSavingNote: "无需显式写求导步骤，心算一步合并直线方程。",
        keyIdea: "在同一点 $x_0$ 处，函数线性组合 $af(x)+bg(x)$ 的切线就是对应切线的线性组合。",
        derivation:
          "直线 $y=5x$ 在 $x=1$ 处切线即自身 $y=5x$；熟知 $y=\\ln x$ 在 $(1,0)$ 处切线为 $y=x-1$。故 $y=5x+8\\ln x$ 在 $x=1$ 处切线为 $y=5x+8(x-1)=13x-8$。选 D。",
        prosAndCons:
          "优势是深化了对线性化近似的直觉理解，在压轴题的切线放缩（如 $e^x\\ge x+1$、$\\ln x\\le x-1$）中非常高频；边界是大题仍需写出求导公式以保证得分步骤完整。",
        onion: {
          baseModels: [
            {
              name: "熟知切线 $\\ln x$ 在 $x=1$ 处为 $y=x-1$",
              textbookModule: "选择性必修第二册 · 导数放缩核心模型",
              coreIdea: "线性叠加两函数在同一点的切线，所得直线恰好是和函数的切线。",
              relatedRoute: "/derivative-tangent-scaling",
              relatedRouteLabel: "打开切线放缩实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（和函数切线 = 切线之和）：$y=5x$ 的切线是自身，$8\\ln x$ 的切线是 $8(x-1)$，相加一步出结果。",
          ],
          disguises: [
            "割裂记忆：很多同学只背 $\\ln x\\le x-1$ 用来做大题放缩，没想到它就是 $x=1$ 处的切线。",
          ],
        },
        conditionTable: [
          {
            signal: "函数含 $\\ln x$ 且切点横坐标恰为 $x=1$",
            triggeredModel: "经典切线线性叠加",
            hiddenTrap: "切线放缩 $x-1$ 仅在 $x=1$ 处相切，换点则须重新求导。",
            firstAction: "把 $\\ln x$ 直接局部替换为 $x-1$。",
          },
          {
            signal: "一次项 $5x$ 与 $8(x-1)$ 叠加",
            triggeredModel: "合并同类项",
            hiddenTrap: "注意常数项是 $8\\times(-1)=-8$。",
            firstAction: "整理得 $y=13x-8$。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "写出各分量在 $x=1$ 处的切线方程",
            scorePoint: "切线拆解",
            isDecisiveMove: true,
            motivation: "利用求导的线性性把熟悉函数 $\\ln x$ 的切线 $y=x-1$ 直接拿来用。",
            derivation:
              "$y=5x$ 在 $x=1$ 处切线为 $y_1=5x$；$y=\\ln x$ 在 $(1,0)$ 处切线为 $y_2=x-1$。",
          },
          {
            id: "alt2-step-2",
            title: "线性叠加得原曲线切线",
            scorePoint: "结果收尾",
            derivation:
              "将两切线按系数 $1$ 与 $8$ 叠加，得 $y=5x+8(x-1)=13x-8$。选 D。",
          },
        ],
        visualLinks: [
          {
            route: "/derivative-tangent-scaling",
            label: "切线放缩与双切线卡位实验室",
            usageTip: "观察 $y=\\ln x$ 与 $y=x-1$ 在 $(1,0)$ 处的相切贴合关系。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "确认切点",
        prompt: "先验证点 $(1,5)$ 是否在曲线 $y=5x+8\\ln x$ 上？",
      },
      {
        level: 2,
        stage: "求导计算",
        prompt: "写出 $y=5x+8\\ln x$ 的导数 $y'$，再代入 $x=1$ 得到斜率 $k$。",
      },
      {
        level: 3,
        stage: "选项锁定",
        prompt: "对比四个选项的斜率 $3,5,8,13$，哪个选项符合？",
      },
    ],
    microVariant: {
      title: "将“在点 $(1,5)$ 处”改为在 $x=e$ 处",
      statement: "求曲线 $y=5x+8\\ln x$ 在点 $(e,5e+8)$ 处的切线方程。",
      oralRequirement: "只需口述：此时切线的斜率变成多少？",
      referenceApproach:
        "导数仍为 $y'=5+\\frac{8}{x}$，代 $x=e$ 得斜率 $k=5+\\frac{8}{e}$。",
    },
  },
  coachScript: {
    openingMessage:
      "先看“在点 $(1,5)$ 处”说明这是切点！写出 $y=5x+8\\ln x$ 的导数并代入 $x=1$，切线斜率是多少？",
    checkpoints: [
      {
        id: "q04-26a-cp-1",
        title: "求斜率与切线方程",
        prompt: "请给出 $y'|_{x=1}$ 的值以及对应的选项。",
        expectedKeywords: ["13", "13x-8", "D"],
        successFeedback: "通关！$y'|_{x=1}=5+8=13$，四个选项斜率互异，直接稳选 D！",
        diagnostics: {
          missed_condition: "题目给出“在点处”，所以直接代切点横坐标 $x=1$。",
          wrong_model: "求切线斜率就是算导数值 $f'(x_0)$。",
          tool_conversion_stuck: "分别求导：$(5x)'=5$，$(8\\ln x)'=\\frac{8}{x}$，相加后再代 $x=1$。",
          calculation_slip: "别漏掉 $5$ 或 $8$：$5+\\frac{8}{1}=13$。",
        },
      },
    ],
    closingSummary: [
      "看到“在某点处的切线”，直接求导代横坐标拿斜率，注意区分“过某点的切线”。",
      "选择题算完斜率后先扫一眼选项，斜率互异即可省下展开点斜式的时间。",
      "熟记 $y=\\ln x$ 在 $x=1$ 处切线是 $y=x-1$，线性叠加思维在放缩压轴题里很有用。",
    ],
    variantQuestion:
      "如果把切点换成 $x=e$ 处的点，请口述新的切线斜率是多少？",
  },
};
