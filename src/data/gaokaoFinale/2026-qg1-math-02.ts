/**
 * @file src/data/gaokaoFinale/2026-qg1-math-02.ts
 * @description 2026 年全国一卷数学第 2 题（5 分，单选题 · 平面向量基本定理）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_02: FinaleProblem = {
  id: "2026-qg1-math-02",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 2,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "不共线向量基底下的线性表示系数唯一性",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 平面向量基本定理",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知平面向量 $\\vec{a},\\vec{b}$ 不共线，且 $2\\vec{a}+y\\vec{b}=x\\vec{a}-3\\vec{b}$，则（ ）",
    "A. $x=2,\\,y=-3$　　B. $x=-2,\\,y=3$　　C. $x=2,\\,y=3$　　D. $x=-2,\\,y=-3$",
  ].join("\n"),
  officialAnswer: "A. $x=2,\\,y=-3$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：由平面向量基本定理得 $x=2,\\,y=-3$，选 A。",
  deconstruction: {
    primaryMethodLabel: "平面向量基本定理",
    visualLinks: [
      {
        route: "/vector-basis",
        label: "平面向量基底实验室",
        usageTip: "拖动两基底向量的方向，验证只要不共线，任意向量的分解系数就唯一确定。",
      },
      {
        route: "/vector-linear",
        label: "向量线性运算实验室",
        usageTip: "对比平行四边形合成与数乘分解的几何意义。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "平面向量基本定理（基底唯一性）",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "若 $\\vec{a},\\vec{b}$ 不共线，则它们可作平面一组基底；任意向量分解为 $x_1\\vec{a}+y_1\\vec{b}=x_2\\vec{a}+y_2\\vec{b}$ 当且仅当 $x_1=x_2$ 且 $y_1=y_2$。",
          relatedRoute: "/vector-basis",
          relatedRouteLabel: "打开平面向量基底实验室",
        },
        {
          name: "向量共线定理与反证思想",
          textbookModule: "必修第二册 · 第六章 向量的线性运算",
          coreIdea:
            "移项得 $(x-2)\\vec{a}=(y+3)\\vec{b}$，若 $x-2\\neq 0$ 则 $\\vec{a},\\vec{b}$ 共线，与已知矛盾。",
          relatedRoute: "/vector-linear",
          relatedRouteLabel: "打开向量线性运算实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（不共线 → 基底）：将“不共线”翻译成两个向量线性独立，即可分别对齐系数。",
      ],
      disguises: [
        "符号干扰：右端是 $-3\\vec{b}$ 而非 $+3\\vec{b}$，四个选项只差正负号，粗心容易错选 C。",
      ],
    },
    conditionTable: [
      {
        signal: "平面向量 $\\vec{a},\\vec{b}$ 不共线",
        triggeredModel: "平面向量基本定理（基底分解唯一）",
        hiddenTrap: "若题目未写“不共线”，则不能直接令系数相等。",
        firstAction: "将 $\\{\\vec{a},\\vec{b}\\}$ 视为一组基底。",
      },
      {
        signal: "$2\\vec{a}+y\\vec{b}=x\\vec{a}-3\\vec{b}$",
        triggeredModel: "同类向量系数对应相等",
        hiddenTrap: "核对 $\\vec{b}$ 的系数是 $y$ 对 $-3$，不要漏负号。",
        firstAction: "列出 $x=2$ 与 $y=-3$，核对选项 A。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "移项并利用反证逻辑确认系数唯一",
        scorePoint: "核心依据",
        derivation:
          "由 $2\\vec{a}+y\\vec{b}=x\\vec{a}-3\\vec{b}$ 移项得 $(x-2)\\vec{a}=(y+3)\\vec{b}$。若 $x-2\\neq 0$，则 $\\vec{a}=\\frac{y+3}{x-2}\\vec{b}$，这表明 $\\vec{a}$ 与 $\\vec{b}$ 共线，与题意矛盾！",
      },
      {
        id: "step-2",
        title: "得出 $x,y$ 的值",
        scorePoint: "结果收尾",
        isDecisiveMove: true,
        motivation:
          "不共线的两个向量 $\\vec{a},\\vec{b}$ 构成平面的一组基底，对应系数必须同时为零。",
        derivation:
          "故 $x-2=0$ 且 $y+3=0$，解得 $x=2,\\,y=-3$。选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "特殊正交基底坐标化法",
        perspective: "平面坐标特值法",
        suitableFor: "objective-fast",
        timeSavingNote: "约 3 秒心算锁定答案，避免移项时写反符号。",
        keyIdea: "命题对任意不共线的 $\\vec{a},\\vec{b}$ 都成立，取最简单的单位正交基代入。",
        derivation:
          "令 $\\vec{a}=(1,0),\\,\\vec{b}=(0,1)$（显然不共线），则原等式化为 $(2,y)=(x,-3)$。由向量坐标相等立得 $x=2,\\,y=-3$。选 A。",
        prosAndCons:
          "优势是选填题极其直观、零符号混淆；边界是解答题不能用特值替代一般证明，仍需写明平面向量基本定理。",
        onion: {
          baseModels: [
            {
              name: "平面向量正交分解与坐标表示",
              textbookModule: "必修第二册 · 第六章 平面向量的坐标表示",
              coreIdea: "取标准正交基 $\\vec{i}=(1,0),\\,\\vec{j}=(0,1)$ 后，向量等式立刻变为横纵坐标分别相等。",
              relatedRoute: "/vector-basis",
              relatedRouteLabel: "打开平面向量基底实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（任意不共线 → 特取正交基）：全称结论对一切不共线向量成立，因此对 $(1,0),(0,1)$ 必成立。",
          ],
          disguises: [
            "抽象字母干扰：把 $\\vec{a},\\vec{b}$ 具体化为坐标轴单位向量后，符号正负一目了然。",
          ],
        },
        conditionTable: [
          {
            signal: "题设仅要求 $\\vec{a},\\vec{b}$ 不共线，无额外长度或夹角限制",
            triggeredModel: "特值正交基代入法",
            hiddenTrap: "特值必须严格满足题设“不共线”，不可取 $(1,0)$ 和 $(2,0)$。",
            firstAction: "令 $\\vec{a}=(1,0),\\,\\vec{b}=(0,1)$ 翻译等式。",
          },
          {
            signal: "坐标等式 $(2,y)=(x,-3)$",
            triggeredModel: "向量坐标相等充要条件",
            hiddenTrap: "仔细核对左右横纵顺序，别把 $x$ 和 $y$ 读反。",
            firstAction: "直接读出 $x=2,\\,y=-3$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "选取最简正交基底坐标化",
            scorePoint: "降维特化",
            isDecisiveMove: true,
            motivation: "选择题只需确定唯一答案，取相互垂直的单位向量可把抽象线性组合秒变坐标对。",
            derivation:
              "取不共线向量 $\\vec{a}=(1,0)$ 与 $\\vec{b}=(0,1)$，代入 $2\\vec{a}+y\\vec{b}=x\\vec{a}-3\\vec{b}$ 得 $(2,y)=(x,-3)$。",
          },
          {
            id: "alt1-step-2",
            title: "比对横纵坐标锁定答案",
            scorePoint: "结果收尾",
            derivation:
              "由两向量相等则横、纵坐标分别相等，得 $x=2,\\,y=-3$。选 A。",
          },
        ],
        visualLinks: [
          {
            route: "/vector-basis",
            label: "平面向量基底实验室",
            usageTip: "把基底调成直角正交状态，直观看到斜向基底与直角坐标分解完全一致。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "定理识别",
        prompt: "已知两个向量 $\\vec{a},\\vec{b}$ 不共线，它们能组成平面的什么？",
      },
      {
        level: 2,
        stage: "系数对齐",
        prompt: "在等式 $2\\vec{a}+y\\vec{b}=x\\vec{a}-3\\vec{b}$ 中，分别比较 $\\vec{a}$ 和 $\\vec{b}$ 前面的系数？",
      },
      {
        level: 3,
        stage: "符号检查",
        prompt: "确认 $\\vec{b}$ 右边的系数带着负号，所以 $y$ 是 $-3$ 还是 $3$？",
      },
    ],
    microVariant: {
      title: "将右端改为 $x\\vec{a}+(x-5)\\vec{b}$",
      statement:
        "已知 $\\vec{a},\\vec{b}$ 不共线，且 $2\\vec{a}+y\\vec{b}=x\\vec{a}+(x-5)\\vec{b}$。",
      oralRequirement: "只需口述：此时 $x$ 和 $y$ 的值分别是多少？",
      referenceApproach:
        "由系数对应相等得 $x=2$，再代入 $y=x-5=2-5=-3$。",
    },
  },
  coachScript: {
    openingMessage:
      "已知 $\\vec{a},\\vec{b}$ 不共线，它们就是平面的一组基底！把 $2\\vec{a}+y\\vec{b}=x\\vec{a}-3\\vec{b}$ 的系数一一对齐，得到 $x$ 和 $y$ 分别是多少？",
    checkpoints: [
      {
        id: "q02-26a-cp-1",
        title: "系数对齐求解",
        prompt: "根据基底表示唯一性，写出 $x,y$ 的值及选项。",
        expectedKeywords: ["2", "-3", "A"],
        successFeedback: "秒答！$x=2,\\,y=-3$，选 A！",
        diagnostics: {
          missed_condition: "前提“$\\vec{a},\\vec{b}$ 不共线”保证了系数唯一。",
          wrong_model: "移项后不能除以 $\\vec{a}$ 或 $\\vec{b}$，只能比较各自系数。",
          tool_conversion_stuck: "也可以直接代 $\\vec{a}=(1,0),\\vec{b}=(0,1)$ 变成 $(2,y)=(x,-3)$。",
          calculation_slip: "小心负号：左边是 $+y\\vec{b}$，右边是 $-3\\vec{b}$，所以 $y=-3$。",
        },
      },
    ],
    closingSummary: [
      "不共线的两个向量构成平面基底，线性组合相等等价于对应系数分别相等。",
      "选填题遇到一般基底，可放心代入 $(1,0)$ 和 $(0,1)$ 变成坐标一眼读答案。",
      "越是简单题越要看清每个系数自带的正负号。",
    ],
    variantQuestion:
      "若改为 $2\\vec{a}+y\\vec{b}=x\\vec{a}+(x-5)\\vec{b}$，请口述 $x,y$ 的值。",
  },
};
