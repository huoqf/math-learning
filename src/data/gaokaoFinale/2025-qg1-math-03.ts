/**
 * @file src/data/gaokaoFinale/2025-qg1-math-03.ts
 * @description 2025 年全国一卷数学第 3 题（5 分，单选题 · 双曲线离心率）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_03: FinaleProblem = {
  id: "2025-qg1-math-03",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 3,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "由双曲线虚实轴长倍数关系速求离心率",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线性质",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "若双曲线 $C$ 的虚轴长是实轴长的 $\\sqrt{7}$ 倍，则 $C$ 的离心率为（ ）",
    "A. $\\sqrt{2}$　　B. $2$　　C. $\\sqrt{7}$　　D. $2\\sqrt{2}$",
  ].join("\n"),
  officialAnswer: "D. $2\\sqrt{2}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$2b=\\sqrt{7}\\cdot 2a\\implies \\frac{b}{a}=\\sqrt{7}$，故 $e=\\sqrt{1+(\\frac{b}{a})^2}=\\sqrt{1+7}=2\\sqrt{2}$，选 D。",
  deconstruction: {
    primaryMethodLabel: "离心率与虚实轴比值公式法",
    visualLinks: [
      {
        label: "圆锥曲线性质实验室",
        route: "/conic-properties",
        usageTip: "调节双曲线 $a,b$ 观察特征直角三角形与离心率 $e$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "双曲线基本量关系与离心率",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "双曲线满足 $c^2=a^2+b^2$，故离心率 $e=\\frac{c}{a}=\\sqrt{1+\\left(\\frac{b}{a}\\right)^2}$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开圆锥曲线性质实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（轴长比 → 半轴比）：虚轴长 $2b$、实轴长 $2a$，消去 $2$ 得 $\\frac{b}{a}=\\sqrt{7}$。",
      ],
      disguises: [
        "与椭圆混淆：双曲线是 $c^2=a^2+b^2$（加号），切勿错算成 $\\sqrt{7-1}$。",
      ],
    },
    conditionTable: [
      {
        signal: "虚轴长是实轴长的 $\\sqrt{7}$ 倍",
        triggeredModel: "$2b=\\sqrt{7}\\cdot 2a\\implies b=\\sqrt{7}a$",
        hiddenTrap: "无论焦点在 $x$ 轴还是 $y$ 轴，结论完全相同。",
        firstAction: "写下 $\\frac{b}{a}=\\sqrt{7}$。",
      },
      {
        signal: "求离心率 $e$",
        triggeredModel: "$e=\\sqrt{1+\\left(\\frac{b}{a}\\right)^2}$",
        hiddenTrap: "双曲线必有 $e>1$，别漏加 $1$ 误选 C（$\\sqrt{7}$）。",
        firstAction: "计算 $\\sqrt{1+7}=\\sqrt{8}=2\\sqrt{2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "翻译轴长倍数关系为 $\\frac{b}{a}=\\sqrt{7}$",
        scorePoint: "第一步",
        derivation:
          "设双曲线实半轴为 $a$、虚半轴为 $b$、半焦距为 $c$。由题意 $2b=\\sqrt{7}\\cdot 2a$，得 $\\frac{b}{a}=\\sqrt{7}$。",
      },
      {
        id: "step-2",
        title: "代入离心率公式求解",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "直接利用双曲线恒等式 $c^2=a^2+b^2$ 消去 $a,b$，一步算出 $e=2\\sqrt{2}$。",
        derivation:
          "$e=\\frac{c}{a}=\\sqrt{\\frac{a^2+b^2}{a^2}}=\\sqrt{1+\\left(\\frac{b}{a}\\right)^2}=\\sqrt{1+7}=2\\sqrt{2}.$\n故选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-unit-triangle",
        title: "赋值 $a=1$ 特征直角三角形法",
        perspective: "几何直观 · 赋值速算",
        suitableFor: "objective-fast",
        keyIdea:
          "直接设 $a=1$、$b=\\sqrt{7}$，双曲线特征直角三角形两直角边为 $1,\\sqrt{7}$，斜边 $c=\\sqrt{8}=2\\sqrt{2}$ 就是离心率！",
        derivation:
          "因离心率只与形状有关，不妨设 $a=1$，则 $b=\\sqrt{7}$。在以实半轴 $a$ 与虚半轴 $b$ 为直角边的特征直角三角形中，斜边为半焦距：\n$c=\\sqrt{a^2+b^2}=\\sqrt{1+7}=2\\sqrt{2}.$\n于是 $e=\\frac{c}{1}=2\\sqrt{2}$，选 D！",
        prosAndCons: "零分式、零平方比值，口算 2 秒出解。",
        visualLinks: [
          {
            label: "圆锥曲线性质实验室",
            route: "/conic-properties",
            usageTip: "直观查看双曲线的 $(a,b,c)$ 特征直角三角形。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "双曲线 (a,b,c) 特征直角三角形",
              textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
              coreIdea: "双曲线中 $c$ 是斜边，$a,b$ 是两直角边。",
              relatedRoute: "/conic-properties",
              relatedRouteLabel: "打开圆锥曲线性质实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（齐次性 → 设 $a=1$）：设实半轴为 $1$ 后，斜边 $c$ 在数值上直接等于 $e$。",
          ],
          disguises: [
            "切记椭圆是 $a$ 当斜边，双曲线是 $c$ 当斜边。",
          ],
        },
        conditionTable: [
          {
            signal: "仅给出比例 $b/a=\\sqrt{7}$",
            triggeredModel: "特值赋值 $a=1,b=\\sqrt{7}$",
            hiddenTrap: "赋值不影响离心率。",
            firstAction: "画直角边 $1$ 与 $\\sqrt{7}$。",
          },
          {
            signal: "求斜边 $c$",
            triggeredModel: "勾股定理",
            hiddenTrap: "$\\sqrt{8}$ 需化简为 $2\\sqrt{2}$。",
            firstAction: "读出 $e=c=2\\sqrt{2}$，选 D。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "设特值 $a=1,\\,b=\\sqrt{7}$",
            scorePoint: "赋值简化",
            derivation: "利用离心率与缩放无关，取 $a=1,b=\\sqrt{7}$。",
          },
          {
            id: "alt-step-2",
            title: "勾股定理直接求出斜边 $c=e$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "双曲线中斜边为 $c$，当 $a=1$ 时 $c$ 恰好等于离心率 $e$。",
            derivation: "$e=c=\\sqrt{1^2+(\\sqrt{7})^2}=\\sqrt{8}=2\\sqrt{2}$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "关系", prompt: "双曲线中 $a,b,c$ 谁最大？写出勾股等式。" },
      { level: 2, stage: "赋值", prompt: "设 $a=1,b=\\sqrt{7}$，斜边 $c$ 是多少？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "求该双曲线的渐近线斜率",
      statement: "沿用焦点在 $x$ 轴上且 $b/a=\\sqrt{7}$。",
      oralRequirement: "只需口述：渐近线方程是什么？",
      referenceApproach: "$y=\\pm\\sqrt{7}x$。",
    },
  },
  coachScript: {
    openingMessage: "双曲线虚轴长是实轴长的 $\\sqrt{7}$ 倍，即 $\\frac{b}{a}=\\sqrt{7}$。套用离心率公式算出 $e$ 是多少？",
    checkpoints: [
      {
        id: "q03-25a-cp-1",
        title: "求双曲线离心率",
        prompt: "写出离心率 $e$ 的值及对应选项。",
        expectedKeywords: ["2√2", "√8", "D"],
        successFeedback: "秒对！$e=\\sqrt{1+7}=\\sqrt{8}=2\\sqrt{2}$，选 D！",
        diagnostics: {
          missed_condition: "双曲线是 $c^2=a^2+b^2$，别漏加 $1$ 误选 $\\sqrt{7}$。",
          wrong_model: "直接用 $e=\\sqrt{1+(b/a)^2}$ 或赋值 $a=1,b=\\sqrt{7}$。",
          tool_conversion_stuck: "计算 $\\sqrt{1+(\\sqrt{7})^2}=\\sqrt{8}$。",
          calculation_slip: "$\\sqrt{8}=2\\sqrt{2}$，不是 $2$。",
        },
      },
    ],
    closingSummary: [
      "记住双曲线 $e=\\sqrt{1+(b/a)^2}$，且 $e>1$ 恒成立。",
      "比例类离心率题赋值 $a=1$ 可让斜边 $c$ 直接等于 $e$。",
      "区分椭圆（$a$ 最大）与双曲线（$c$ 最大）。",
    ],
    variantQuestion: "若该双曲线焦点在 $x$ 轴上，请口述它的渐近线方程是什么？",
  },
};
