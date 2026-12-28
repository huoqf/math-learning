/**
 * @file src/data/gaokaoFinale/2026-qg2-math-02.ts
 * @description 2026 年全国二卷数学第 2 题（5 分，单选题 · 集合交集运算）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_02: FinaleProblem = {
  id: "2026-qg2-math-02",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 2,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "有限集与根式方程集合的交集运算",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 集合运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页（网传 PDF 误排为第 3 题，已按《核心卷》纠偏为第 2 题）",
  stem: [
    "已知集合 $A=\\{0,1,3,6,9\\}$，$B=\\{x\\mid \\sqrt{x}=x\\}$，则 $A\\cap B=$（ ）",
    "A. $\\{0,1\\}$　　B. $\\{3,6\\}$　　C. $\\{0,1,9\\}$　　D. $\\{0,3,9\\}$",
  ].join("\n"),
  officialAnswer: "A. $\\{0,1\\}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页核对：网传 PDF 第 1 页将第 2 题与第 3 题对调，本题实为第 2 题。解得 $B=\\{0,1\\}$，故 $A\\cap B=\\{0,1\\}$，选 A。",
  deconstruction: {
    primaryMethodLabel: "方程求解法（化简集合 B 后求交集）",
    visualLinks: [
      {
        label: "集合与维恩图实验室",
        route: "/set",
        usageTip: "直观理解两集合交集与公共元素筛选。",
        isDedicatedAnimation: false,
      },
      {
        label: "幂函数图像实验室",
        route: "/function-power",
        usageTip: "对照 $y=\\sqrt{x}$ 与直线 $y=x$ 的两个交点 $(0,0)$、$(1,1)$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "集合的交集定义",
          textbookModule: "必修第一册 · 第一章 集合与常用逻辑用语",
          coreIdea: "$A\\cap B$ 由同时属于 $A$ 和 $B$ 的所有公共元素组成。",
          relatedRoute: "/set",
          relatedRouteLabel: "打开集合实验室",
        },
        {
          name: "根式方程定义域与平方求解",
          textbookModule: "必修第一册 · 第四章 幂函数",
          coreIdea: "$\\sqrt{x}=x$ 需满足 $x\\ge 0$，两边平方得 $x=x^2\\implies x(x-1)=0$，故 $x=0$ 或 $x=1$。",
          relatedRoute: "/function-power",
          relatedRouteLabel: "打开幂函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（描述法 → 列举法）：先解出 $B=\\{0,1\\}$，再与有限集 $A=\\{0,1,3,6,9\\}$ 取公共元素。",
      ],
      disguises: [
        "干扰项 C（$\\{0,1,9\\}$）：诱导把 $\\sqrt{9}=3$ 误当成 $\\sqrt{9}=9$。",
      ],
    },
    conditionTable: [
      {
        signal: "$B=\\{x\\mid\\sqrt{x}=x\\}$",
        triggeredModel: "根式方程求解（含非负约束）",
        hiddenTrap: "算术平方根 $\\sqrt{x}\\ge 0$，故解集必满足 $x\\ge 0$；本题解出 $0,1$ 均满足。",
        firstAction: "两边平方得 $x^2-x=0$，解得 $x=0$ 或 $x=1$。",
      },
      {
        signal: "求 $A\\cap B$，$A=\\{0,1,3,6,9\\}$",
        triggeredModel: "有限集取交集",
        hiddenTrap: "确保不漏掉 $0$（$\\sqrt{0}=0$ 成立）。",
        firstAction: "对比 $A$ 与 $B=\\{0,1\\}$ 写出交集 $\\{0,1\\}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求解集合 $B$ 的全部元素",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "将描述法集合化为列举法时，对 $\\sqrt{x}=x$ 平方得一元二次方程并检验非负性，立即得全部元素。",
        derivation:
          "由 $\\sqrt{x}=x$ 知 $x\\ge 0$。两边平方得 $x=x^2$，即 $x(x-1)=0$，解得 $x=0$ 或 $x=1$（均满足 $x\\ge 0$）。故 $B=\\{0,1\\}$。",
      },
      {
        id: "step-2",
        title: "与集合 $A$ 取交集",
        scorePoint: "收尾判断",
        derivation:
          "因 $A=\\{0,1,3,6,9\\}$，$B=\\{0,1\\}$，故 $A\\cap B=\\{0,1\\}$，选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-plug-graph",
        title: "元素逐一代入与幂函数交点法",
        perspective: "数形结合 · 代入筛选",
        suitableFor: "objective-fast",
        keyIdea:
          "无需解方程，直接把 $A$ 中的 $5$ 个元素代入 $\\sqrt{x}=x$ 检验，或看 $y=x^{1/2}$ 与 $y=x$ 的交点！",
        derivation:
          "在 $[0,+\\infty)$ 上分别验证 $A$ 中元素：$x=0$ 时 $\\sqrt{0}=0$（成立）；$x=1$ 时 $\\sqrt{1}=1$（成立）；$x=3,6,9$ 均有 $\\sqrt{x}<x$（不成立）。故交集仅含 $0,1$，选 A！",
        prosAndCons: "零变形步骤，直观防漏根。",
        visualLinks: [
          {
            label: "幂函数图像实验室",
            route: "/function-power",
            usageTip: "观察幂函数 $y=x^{1/2}$ 与直线 $y=x$ 的唯一两个交点。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "幂函数与直线的交点性质",
              textbookModule: "必修第一册 · 第四章 幂函数",
              coreIdea: "当 $x>1$ 时 $x^{1/2}<x$，两者仅在 $(0,0)$ 和 $(1,1)$ 相交。",
              relatedRoute: "/function-power",
              relatedRouteLabel: "打开幂函数实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（有限集 $A$ → 直接筛选）：$A$ 只有 $5$ 个数，直接验证比解方程更快。",
          ],
          disguises: [
            "容易误把完全平方数 $9$ 选进交集。",
          ],
        },
        conditionTable: [
          {
            signal: "$A=\\{0,1,3,6,9\\}$ 为小有限集",
            triggeredModel: "逐一代入验证",
            hiddenTrap: "$\\sqrt{9}=3\\neq 9$，不要见完全平方数就勾。",
            firstAction: "依次检验 $0,1,3,6,9$ 是否满足 $\\sqrt{x}=x$。",
          },
          {
            signal: "$y=\\sqrt{x}$ 与 $y=x$ 在 $[0,+\\infty)$ 比较",
            triggeredModel: "图像交点个数",
            hiddenTrap: "函数 $y=x^{1/2}$ 在 $(0,1)$ 上位于 $y=x$ 上方，在 $(1,+\\infty)$ 位于下方。",
            firstAction: "直接读出两个交点横坐标 $0,1$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "代入验证集合 $A$ 中各元素",
            scorePoint: "快捷筛选",
            isDecisiveMove: true,
            motivation: "利用交集元素必来自有限集 $A$ 的特点，逐一检验最省力。",
            derivation:
              "将 $0,1,3,6,9$ 代入 $\\sqrt{x}=x$：仅 $0$ 与 $1$ 满足等式；$3,6,9$ 均有 $\\sqrt{x}<x$。",
          },
          {
            id: "alt-step-2",
            title: "结合图像确认无其他公共元素",
            scorePoint: "结论锁定",
            derivation:
              "函数 $y=\\sqrt{x}$ 与 $y=x$ 仅在 $x=0,1$ 处相交，故 $A\\cap B=\\{0,1\\}$，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "解方程",
        prompt: "在 $x\\ge 0$ 下两边平方 $\\sqrt{x}=x$，能得到哪两个根？",
      },
      {
        level: 2,
        stage: "防漏检",
        prompt: "检验一下 $9$ 满足 $\\sqrt{9}=9$ 吗？不要被干扰项 C 迷惑！",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "将方程改为 $\\sqrt{x}\\le x$",
      statement: "将 $B$ 改为 $\\{x\\mid\\sqrt{x}\\le x\\}$，$A=\\{0,1,3,6,9\\}$ 不变。",
      oralRequirement: "只需口述：此时 $A\\cap B$ 等于什么？",
      referenceApproach: "$\\sqrt{x}\\le x$ 等价于 $x=0$ 或 $x\\ge 1$，故 $A$ 中全部元素都满足，$A\\cap B=A$。",
    },
  },
  coachScript: {
    openingMessage: "集合送分题！请先解出方程 $\\sqrt{x}=x$ 的全部实数根，写出集合 $B$，再与 $A$ 取交集。",
    checkpoints: [
      {
        id: "q02-26b-cp-1",
        title: "求集合 B 与交集",
        prompt: "集合 $B$ 是什么？最终 $A\\cap B$ 选哪个选项？",
        expectedKeywords: ["0,1", "{0,1}", "A"],
        successFeedback: "完全正确！$B=\\{0,1\\}$，故 $A\\cap B=\\{0,1\\}$，选 A！",
        diagnostics: {
          missed_condition: "别漏了 $x=0$，$\\sqrt{0}=0$ 是成立的。",
          wrong_model: "两边平方得 $x=x^2$，因式分解为 $x(x-1)=0$。",
          tool_conversion_stuck: "也可以直接把 $0,1,3,6,9$ 逐一代进 $\\sqrt{x}=x$ 验算。",
          calculation_slip: "$\\sqrt{9}=3\\neq 9$，所以 $9$ 不在集合 $B$ 里。",
        },
      },
    ],
    closingSummary: [
      "解根式方程 $\\sqrt{x}=x$ 平方后必须牢记 $x\\ge 0$ 检验。",
      "若另一集合是小有限集，逐一代入检验比解方程更稳更快。",
      "幂函数 $y=x^{1/2}$ 与 $y=x$ 仅在 $x=0$ 与 $x=1$ 处相交。",
    ],
    variantQuestion: "若把条件改为 $\\sqrt{x}\\le x$，请口述 $A\\cap B$ 会包含哪些元素？",
  },
};
