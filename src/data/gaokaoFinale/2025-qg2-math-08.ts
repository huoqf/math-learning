/**
 * @file src/data/gaokaoFinale/2025-qg2-math-08.ts
 * @description 2025 年全国二卷数学第 8 题（5 分，单选题 · 二倍角与两角差正弦）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_08: FinaleProblem = {
  id: "2025-qg2-math-08",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "半角余弦升倍角与两角差正弦展开求值",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 恒等变换",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "已知 $0<\\alpha<\\pi$，$\\cos\\frac{\\alpha}{2}=\\frac{\\sqrt{5}}{5}$，则 $\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)=$（ ）",
    "A. $\\frac{\\sqrt{2}}{10}$　　B. $\\frac{\\sqrt{2}}{5}$　　C. $\\frac{3\\sqrt{2}}{10}$　　D. $\\frac{7\\sqrt{2}}{10}$",
  ].join("\n"),
  officialAnswer: "D. $\\frac{7\\sqrt{2}}{10}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 4–5 页双源核对：由 $\\cos\\alpha=-\\frac{3}{5},\\,\\sin\\alpha=\\frac{4}{5}$ 得 $\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)=\\frac{7\\sqrt{2}}{10}$，选 D；修正网传 PDF 第 4 页解析首行误写 $0<\\alpha<\\frac{\\pi}{2}$ 的笔误（应为 $0<\\frac{\\alpha}{2}<\\frac{\\pi}{2}$，且 $\\alpha\\in\\left(\\frac{\\pi}{2},\\pi\\right)$）。",
  deconstruction: {
    primaryMethodLabel: "余弦二倍角降次求 cosα + 两角差正弦展开",
    visualLinks: [
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip:
          "动态核对二倍角 $\\cos\\alpha=2\\cos^2\\frac{\\alpha}{2}-1$ 与两角差正弦公式。",
        isDedicatedAnimation: false,
      },
      {
        label: "同角三角函数关系实验室",
        route: "/trig-identity",
        usageTip: "观察第二象限角 $\\alpha$ 的正弦为正、余弦为负。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "二倍角余弦公式与同角关系",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "$\\cos\\alpha=2\\cos^2\\frac{\\alpha}{2}-1=-\\frac{3}{5}$，再由 $0<\\alpha<\\pi$ 得 $\\sin\\alpha=\\sqrt{1-\\cos^2\\alpha}=\\frac{4}{5}$。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（半角 → 整角）：用余弦二倍角直接把 $\\cos\\frac{\\alpha}{2}$ 升成 $\\cos\\alpha=-\\frac{3}{5}$。",
        "接口 2（差角展开 → 负负得正）：$\\sin\\alpha\\cos\\frac{\\pi}{4}-\\cos\\alpha\\sin\\frac{\\pi}{4}=\\frac{\\sqrt{2}}{2}\\left(\\frac{4}{5}-\\left(-\\frac{3}{5}\\right)\\right)=\\frac{7\\sqrt{2}}{10}$。",
      ],
      disguises: [
        "符号陷阱：因为 $\\cos\\alpha=-\\frac{3}{5}<0$，展开减法后是 $\\frac{4}{5}+\\frac{3}{5}=\\frac{7}{5}$ 而不是 $\\frac{4}{5}-\\frac{3}{5}=\\frac{1}{5}$（选项 A 正是漏负号诱饵！）。",
      ],
    },
    conditionTable: [
      {
        signal:
          "已知 $0<\\alpha<\\pi$ 且 $\\cos\\frac{\\alpha}{2}=\\frac{\\sqrt{5}}{5}$",
        triggeredModel:
          "二倍角公式 $\\cos\\alpha=2\\cos^2\\frac{\\alpha}{2}-1$",
        hiddenTrap:
          "算得 $\\cos\\alpha=-\\frac{3}{5}<0$，说明 $\\alpha$ 实际在第二象限 $\\left(\\frac{\\pi}{2},\\pi\\right)$。",
        firstAction:
          "先算 $\\cos\\alpha=-\\frac{3}{5}$，再由 $\\sin\\alpha>0$ 算 $\\sin\\alpha=\\frac{4}{5}$。",
      },
      {
        signal: "求 $\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)$",
        triggeredModel: "两角差的正弦公式",
        hiddenTrap: "减号遇到负余弦 $\\cos\\alpha=-\\frac{3}{5}$ 变加号。",
        firstAction:
          "代入 $\\frac{\\sqrt{2}}{2}(\\sin\\alpha-\\cos\\alpha)$ 得 $\\frac{7\\sqrt{2}}{10}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用余弦二倍角与同角关系求 $\\cos\\alpha,\\sin\\alpha$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "直接把半角升成整角 $\\alpha$，锁定 $\\cos\\alpha=-\\frac{3}{5}$ 的负号是避开诱饵 A 的关键。",
        derivation:
          "$\\cos\\alpha=2\\cos^2\\frac{\\alpha}{2}-1=2\\times\\frac{1}{5}-1=-\\frac{3}{5}.$\n因为 $0<\\alpha<\\pi$，所以 $\\sin\\alpha>0$，故 $\\sin\\alpha=\\sqrt{1-\\left(-\\frac{3}{5}\\right)^2}=\\frac{4}{5}$。",
      },
      {
        id: "step-2",
        title: "代入两角差正弦公式求值",
        scorePoint: "收尾计算",
        derivation:
          "$\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)=\\sin\\alpha\\cos\\frac{\\pi}{4}-\\cos\\alpha\\sin\\frac{\\pi}{4}=\\frac{\\sqrt{2}}{2}\\left[\\frac{4}{5}-\\left(-\\frac{3}{5}\\right)\\right]=\\frac{7\\sqrt{2}}{10},$ 选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-half-angle-tangent",
        title: "半角正切齐次化法（$\\tan\\frac{\\alpha}{2}=2$）",
        perspective: "代数结构 · 正切有理化",
        suitableFor: "all",
        keyIdea:
          "由 $0<\\frac{\\alpha}{2}<\\frac{\\pi}{2}$ 立得 $\\sin\\frac{\\alpha}{2}=\\frac{2\\sqrt{5}}{5}$、$\\tan\\frac{\\alpha}{2}=2$，利用齐次式同时写出 $\\sin\\alpha$ 与 $\\cos\\alpha$，零根号验算。",
        derivation:
          "因为 $0<\\alpha<\\pi$，所以 $0<\\frac{\\alpha}{2}<\\frac{\\pi}{2}$，从而 $\\sin\\frac{\\alpha}{2}=\\sqrt{1-\\frac{1}{5}}=\\frac{2\\sqrt{5}}{5}$，故 $\\tan\\frac{\\alpha}{2}=2$。\n利用正切齐次变形：\n$\\sin\\alpha=\\frac{2\\tan\\frac{\\alpha}{2}}{1+\\tan^2\\frac{\\alpha}{2}}=\\frac{4}{5},\\qquad \\cos\\alpha=\\frac{1-\\tan^2\\frac{\\alpha}{2}}{1+\\tan^2\\frac{\\alpha}{2}}=\\frac{1-4}{1+4}=-\\frac{3}{5}.$\n代入两角差正弦公式得 $\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)=\\frac{\\sqrt{2}}{2}\\left(\\frac{4}{5}+\\frac{3}{5}\\right)=\\frac{7\\sqrt{2}}{10}$，选 D。",
        prosAndCons:
          "优势是不需先判断 $\\sin\\alpha$ 象限（$\\tan\\frac{\\alpha}{2}=2$ 直接同时给出正弦与余弦符号），非常适合交叉验证。",
        visualLinks: [
          {
            label: "三角恒等变换实验室",
            route: "/trig-formulas",
            usageTip:
              "对比半角直角边 $1:2:\\sqrt{5}$ 与整角勾股数组 $3:4:5$ 的对应关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "同角正余弦与半角正切的齐次关系",
              textbookModule: "必修第一册 · 第五章 三角恒等变换",
              coreIdea:
                "$\\sin\\alpha=\\frac{2t}{1+t^2},\\;\\cos\\alpha=\\frac{1-t^2}{1+t^2}$（其中 $t=\\tan\\frac{\\alpha}{2}$）。",
              relatedRoute: "/trig-formulas",
              relatedRouteLabel: "打开三角恒等变换实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（半角 $1:2:\\sqrt{5}$ → 整角 $3:4:5$）：直接算出 $\\sin\\alpha=\\frac{4}{5},\\,\\cos\\alpha=-\\frac{3}{5}$。",
          ],
          disguises: [
            "注意到 $\\alpha\\in\\left(\\frac{\\pi}{2},\\pi\\right)$，因此 $\\alpha-\\frac{\\pi}{4}\\in\\left(\\frac{\\pi}{4},\\frac{3\\pi}{4}\\right)$，其正弦必大于 $\\frac{\\sqrt{2}}{2}=\\frac{5\\sqrt{2}}{10}$，也可直接秒排 A、B、C！",
          ],
        },
        conditionTable: [
          {
            signal:
              "已知 $0<\\frac{\\alpha}{2}<\\frac{\\pi}{2}$ 与 $\\cos\\frac{\\alpha}{2}=\\frac{\\sqrt{5}}{5}$",
            triggeredModel: "半角正切 $t=\\tan\\frac{\\alpha}{2}=2$",
            hiddenTrap: "$1+t^2=5$，$1-t^2=-3$。",
            firstAction:
              "写出 $\\sin\\alpha=\\frac{4}{5},\\,\\cos\\alpha=-\\frac{3}{5}$。",
          },
          {
            signal: "角范围反推 $\\alpha-\\frac{\\pi}{4}$",
            triggeredModel: "单调性与区间值域核验",
            hiddenTrap:
              "$\\alpha-\\frac{\\pi}{4}\\in\\left(\\frac{\\pi}{4},\\frac{3\\pi}{4}\\right)\\implies \\sin>\\frac{\\sqrt{2}}{2}$。",
            firstAction: "秒排 A/B/C，双保险锁定 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "求出半角正切 $t=\\tan\\frac{\\alpha}{2}=2$",
            scorePoint: "齐次化起点",
            isDecisiveMove: true,
            motivation:
              "利用直角边比 $1:2:\\sqrt{5}$ 把无理半角转成整数正切 $t=2$。",
            derivation:
              "由 $0<\\frac{\\alpha}{2}<\\frac{\\pi}{2}$ 得 $\\sin\\frac{\\alpha}{2}=\\frac{2\\sqrt{5}}{5}$，故 $t=\\tan\\frac{\\alpha}{2}=2$。",
          },
          {
            id: "alt-step-2",
            title: "同步算出 $\\sin\\alpha,\\cos\\alpha$ 并代入差角公式",
            scorePoint: "收尾锁定",
            derivation:
              "$\\sin\\alpha=\\frac{2t}{1+t^2}=\\frac{4}{5}$，$\\cos\\alpha=\\frac{1-t^2}{1+t^2}=-\\frac{3}{5}$，代入得 $\\frac{7\\sqrt{2}}{10}$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "升倍角",
        prompt:
          "已知 $\\cos\\frac{\\alpha}{2}$，用哪个二倍角公式可以直接算出 $\\cos\\alpha$？",
      },
      {
        level: 2,
        stage: "判象限",
        prompt:
          "算出 $\\cos\\alpha=-\\frac{3}{5}<0$ 后，结合 $0<\\alpha<\\pi$，$\\sin\\alpha$ 是正是负？",
      },
      {
        level: 3,
        stage: "防坑展开",
        prompt:
          "代入 $\\sin\\alpha\\cos\\frac{\\pi}{4}-\\cos\\alpha\\sin\\frac{\\pi}{4}$ 时，注意负负得正！",
      },
    ],
    microVariant: {
      title: "改为求 $\\cos\\left(\\alpha-\\frac{\\pi}{4}\\right)$",
      statement:
        "沿用本题 $\\cos\\alpha=-\\frac{3}{5},\\,\\sin\\alpha=\\frac{4}{5}$。",
      oralRequirement:
        "只需口述：$\\cos\\left(\\alpha-\\frac{\\pi}{4}\\right)$ 的值是多少？",
      referenceApproach:
        "$\\frac{\\sqrt{2}}{2}(\\cos\\alpha+\\sin\\alpha)=\\frac{\\sqrt{2}}{2}\\left(-\\frac{3}{5}+\\frac{4}{5}\\right)=\\frac{\\sqrt{2}}{10}$。",
    },
  },
  coachScript: {
    openingMessage:
      "先用余弦二倍角求出 $\\cos\\alpha$，再注意符号展开 $\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)$！",
    checkpoints: [
      {
        id: "q08-25b-cp-1",
        title: "升角并计算两角差正弦",
        prompt: "写出 $\\cos\\alpha$、$\\sin\\alpha$ 以及最终选项。",
        expectedKeywords: ["-3/5", "4/5", "D"],
        successFeedback:
          "精准！$\\cos\\alpha=-\\frac{3}{5},\\,\\sin\\alpha=\\frac{4}{5}$，展开得 $\\frac{7\\sqrt{2}}{10}$，选 D！",
        diagnostics: {
          missed_condition:
            "算得 $\\cos\\alpha=-\\frac{3}{5}<0$ 后别忘 $\\alpha$ 在第二象限，$\\sin\\alpha=+\\frac{4}{5}$。",
          wrong_model:
            "用 $\\cos\\alpha=2\\cos^2\\frac{\\alpha}{2}-1$ 把半角升成整角。",
          tool_conversion_stuck:
            "两角差正弦是 $\\frac{\\sqrt{2}}{2}(\\sin\\alpha-\\cos\\alpha)$。",
          calculation_slip:
            "$\\frac{4}{5}-\\left(-\\frac{3}{5}\\right)=\\frac{7}{5}$，别算成 $\\frac{1}{5}$。",
        },
      },
    ],
    closingSummary: [
      "半角余弦升整角首选 $\\cos\\alpha=2\\cos^2\\frac{\\alpha}{2}-1$。",
      "展开差角公式时盯紧负负得正，避免落入选项 A 诱饵。",
      "由 $\\alpha\\in\\left(\\frac{\\pi}{2},\\pi\\right)$ 可反推 $\\sin\\left(\\alpha-\\frac{\\pi}{4}\\right)>\\frac{\\sqrt{2}}{2}$ 一眼锁 D。",
    ],
    variantQuestion:
      "沿用本题 $\\alpha$，请口述 $\\cos\\left(\\alpha-\\frac{\\pi}{4}\\right)$ 等于多少？",
  },
};
