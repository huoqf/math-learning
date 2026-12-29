/**
 * @file src/data/gaokaoFinale/2025-qg2-math-04.ts
 * @description 2025 年全国二卷数学第 4 题（5 分，单选题 · 分式不等式）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_04: FinaleProblem = {
  id: "2025-qg2-math-04",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 4,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "分式不等式移项通分等价转化与定义域防坑",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 分式不等式",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "不等式 $\\frac{x-4}{x-1}\\ge 2$ 的解集是（ ）",
    "A. $\\{x\\mid -2\\le x\\le 1\\}$　　B. $\\{x\\mid x\\le -2\\}$　　C. $\\{x\\mid -2\\le x<1\\}$　　D. $\\{x\\mid x>1\\}$",
  ].join("\n"),
  officialAnswer: "C. $\\{x\\mid -2\\le x<1\\}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 2 页双源核对：题干 $\\frac{x-4}{x-1}\\ge 2$ 移项通分得 $\\frac{-x-2}{x-1}\\ge 0\\iff \\frac{x+2}{x-1}\\le 0$，解集为 $[-2,1)$，选 C；修正网传 PDF 第 2 页解析首行误将 $\\frac{x-4}{x-1}$ 印成 $\\frac{x+4}{x-1}$ 的笔误。",
  deconstruction: {
    primaryMethodLabel: "移项通分等价转化为整式不等式组",
    visualLinks: [
      {
        label: "不等式性质与二次不等式实验室",
        route: "/inequality-basic",
        usageTip: "观察二次函数 $y=(x+2)(x-1)$ 在 $[-2,1]$ 上位于 $x$ 轴下方。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数定义域实验室",
        route: "/function-domain",
        usageTip: "强化分母 $x-1\\neq 0$ 导致端点 $x=1$ 必须挖空的意识。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "分式不等式的等价转化",
          textbookModule: "必修第一册 · 第二章 一元二次函数、方程和不等式",
          coreIdea:
            "因为不知分母 $x-1$ 的正负，严禁直接乘过去！必须移项通分成 $\\frac{f(x)}{g(x)}\\le 0\\iff f(x)g(x)\\le 0$ 且 $g(x)\\neq 0$。",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开不等式实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（移项通分 → 同号变号）：$\\frac{x-4}{x-1}-2=\\frac{-x-2}{x-1}\\ge 0$ 两边同乘 $-1$ 得 $\\frac{x+2}{x-1}\\le 0$。",
        "接口 2（乘积小于零 + 分母非零）：$(x+2)(x-1)\\le 0$ 且 $x\\neq 1$，得出半闭半开区间 $[-2,1)$。",
      ],
      disguises: [
        "闭端点陷阱（选项 A）：把 $x=1$ 也包进闭区间 $[-2,1]$ 是分式不等式最高频失分点。",
      ],
    },
    conditionTable: [
      {
        signal: "分式不等式 $\\frac{x-4}{x-1}\\ge 2$",
        triggeredModel: "移项通分（右侧归零）",
        hiddenTrap: "切忌直接两边乘以 $x-1$，未知正负时会丢掉 $x<1$ 的整段解。",
        firstAction: "先写 $\\frac{x-4-2(x-1)}{x-1}\\ge 0$ 并化简分子。",
      },
      {
        signal: "出现等号 $\\ge$ 且分母含 $x-1$",
        triggeredModel: "不等式组 + 定义域挖空",
        hiddenTrap: "分子根 $-2$ 可取等（闭），分母根 $1$ 不可取等（开）。",
        firstAction: "转化为 $(x+2)(x-1)\\le 0$ 且 $x\\neq 1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "移项通分并把首项系数化正",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "因为不知道 $x-1$ 正负不能直接去分母，移项通分把右侧归零才能用商与积同号转化。",
        derivation:
          "$\\frac{x-4}{x-1}-2\\ge 0\\iff \\frac{x-4-2x+2}{x-1}\\ge 0\\iff \\frac{-x-2}{x-1}\\ge 0\\iff \\frac{x+2}{x-1}\\le 0.$",
      },
      {
        id: "step-2",
        title: "转化为整式不等式组并剔除分母零点",
        scorePoint: "核心防坑",
        derivation:
          "等价于 $(x+2)(x-1)\\le 0$ 且 $x-1\\neq 0$，解得 $-2\\le x<1$，即 $\\{x\\mid -2\\le x<1\\}$，选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-domain-test",
        title: "定义域排查 + 特值代入秒杀法",
        perspective: "选择题策略 · 边界排错",
        suitableFor: "objective-fast",
        timeSavingNote: "不用通分，5 秒内精准锁死 C。",
        keyIdea:
          "先用分母 $x\\neq 1$ 排除含 $1$ 的选项 A，再代最简整数 $x=0$ 与 $x=2$ 瞬间淘汰其余错误区间。",
        derivation:
          "第一步（定义域）：分母 $x-1\\neq 0\\implies x\\neq 1$，直接排除 A。\n第二步（代 $x=0$）：原式左端为 $\\frac{0-4}{0-1}=4\\ge 2$ 成立，故 $0$ 必须在解集内，直接排除 B（不含 $0$）和 D（不含 $0$）。\n仅剩 C，5 秒锁定答案！",
        prosAndCons:
          "选填题极快且几乎零计算失误；解答题必须书写移项通分的等价转化过程。",
        visualLinks: [
          {
            label: "函数定义域实验室",
            route: "/function-domain",
            usageTip: "养成看到分式第一反应划掉分母零点的条件反射。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "分式定义域与特值证伪",
              textbookModule: "必修第一册 · 第三章 函数的概念",
              coreIdea: "若某点满足原式却不在选项中，则该选项必错。",
              relatedRoute: "/function-domain",
              relatedRouteLabel: "打开函数定义域实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（分母零点排 A + 特值 $0$ 排 BD）：两步即可排除 3 个选项。",
          ],
          disguises: [
            "选 A 的同学多半是算对区间 $[-2,1)$ 却忘了检查分母能不能取 $1$。",
          ],
        },
        conditionTable: [
          {
            signal: "分母为 $x-1$，选项 A 含 $x\\le 1$",
            triggeredModel: "定义域排错",
            hiddenTrap: "$x=1$ 无意义。",
            firstAction: "划掉选项 A。",
          },
          {
            signal: "选项 B、D 均不包含 $x=0$",
            triggeredModel: "最简特值 $x=0$ 检验",
            hiddenTrap: "注意负负得正：$\\frac{-4}{-1}=4$。",
            firstAction: "代 $x=0$ 验证 $4\\ge 2$ 成立，划掉 B、D 锁 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用分母非零排除选项 A",
            scorePoint: "定义域秒排",
            derivation:
              "分母 $x-1\\neq 0$，即 $x\\neq 1$，排除含 $x=1$ 的选项 A。",
          },
          {
            id: "alt-step-2",
            title: "代入特值 $x=0$ 排除 B 与 D",
            scorePoint: "特值锁定",
            isDecisiveMove: true,
            motivation:
              "观察剩余选项 B/C/D，仅 C 包含最简整数 $0$，代一次即胜负已分。",
            derivation:
              "当 $x=0$ 时，左端 $\\frac{-4}{-1}=4\\ge 2$ 成立，排除不含 $0$ 的 B、D，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "防坑提醒",
        prompt: "能直接把 $x-1$ 乘到不等式右边吗？为什么？",
      },
      {
        level: 2,
        stage: "移项通分",
        prompt:
          "把 $2$ 移到左边通分，得到的分式 $\\frac{x+2}{x-1}$ 是 $\\le 0$ 还是 $\\ge 0$？",
      },
      {
        level: 3,
        stage: "核查端点",
        prompt: "$-2$ 和 $1$ 两个端点分别是实心闭还是空心开？",
      },
    ],
    microVariant: {
      title: "将 $\\ge 2$ 改为 $>2$",
      statement: "若将不等号改为严格大于 $\\frac{x-4}{x-1}>2$。",
      oralRequirement: "只需口述：解集和本题相比哪个端点变化了？",
      referenceApproach:
        "等价于 $(x+2)(x-1)<0$，解集变为开区间 $(-2,1)$，左端点 $-2$ 由闭变开。",
    },
  },
  coachScript: {
    openingMessage:
      "解分式不等式切忌直接去分母！先移项通分成右侧为 $0$ 的分式，解集是哪项？",
    checkpoints: [
      {
        id: "q04-25b-cp-1",
        title: "通分并确定开闭端点",
        prompt: "写出化简后的分式不等式和最终解集选项。",
        expectedKeywords: ["-2", "1", "C"],
        successFeedback:
          "严谨！$\\frac{x+2}{x-1}\\le 0$ 且 $x\\neq 1$，解得 $-2\\le x<1$，选 C！",
        diagnostics: {
          missed_condition:
            "分母 $x-1\\neq 0$，所以 $x=1$ 必须用严格小于号挖空。",
          wrong_model:
            "分母符号不确定时必须移项通分，转化为乘积 $(x+2)(x-1)\\le 0$。",
          tool_conversion_stuck:
            "左边减 $2$ 通分得 $\\frac{-x-2}{x-1}\\ge 0$，同乘 $-1$ 记得变号。",
          calculation_slip: "检查分子：$x-4-2(x-1)=-x-2$，负号变正后是 $x+2$。",
        },
      },
    ],
    closingSummary: [
      "分式不等式永远先移项通分让右边归零，严禁盲目去分母。",
      "乘积转化时必须补上分母非零，分子闭、分母开。",
      "选择题用定义域和 $x=0$ 即可 5 秒复核防错。",
    ],
    variantQuestion: "若将原题 $\\ge 2$ 改为严格大于 $>2$，解集的端点怎么变？",
  },
};
