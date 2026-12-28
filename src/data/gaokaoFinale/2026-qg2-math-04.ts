/**
 * @file src/data/gaokaoFinale/2026-qg2-math-04.ts
 * @description 2026 年全国二卷数学第 4 题（5 分，单选题 · 双曲线渐近线方程）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_04: FinaleProblem = {
  id: "2026-qg2-math-04",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 4,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "由双曲线顶点与一点坐标快速锁定渐近线斜率",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线性质",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1–2 页",
  stem: [
    "双曲线 $C:\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\,(a>0,b>0)$ 过点 $(1,0)$ 和 $\\left(\\frac{\\sqrt{7}}{2},3\\right)$，则其渐近线方程为（ ）",
    "A. $y=\\pm 3\\sqrt{2}x$　　B. $y=\\pm 2\\sqrt{3}x$　　C. $y=\\pm\\frac{\\sqrt{6}}{3}x$　　D. $y=\\pm\\frac{\\sqrt{2}}{6}x$",
  ].join("\n"),
  officialAnswer: "B. $y=\\pm 2\\sqrt{3}x$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 1–2 页交叉核对：代 $(1,0)$ 得 $a=1$，再代 $(\\frac{\\sqrt{7}}{2},3)$ 得 $\\frac{7}{4}-\\frac{9}{b^2}=1\\implies b^2=12\\implies b=2\\sqrt{3}$，渐近线为 $y=\\pm 2\\sqrt{3}x$，选 B。",
  deconstruction: {
    primaryMethodLabel: "待定系数法（先定顶点 a 再代点求 b）",
    visualLinks: [
      {
        label: "圆锥曲线性质实验室",
        route: "/conic-properties",
        usageTip: "调节双曲线实半轴 $a$ 与虚半轴 $b$，观察渐近线斜率 $\\pm\\frac{b}{a}$ 的变化。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "双曲线标准方程与渐近线公式",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "焦点在 $x$ 轴上的双曲线 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ 的右顶点为 $(a,0)$，渐近线方程为 $y=\\pm\\frac{b}{a}x$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开圆锥曲线性质实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（右顶点 → $a=1$）：点 $(1,0)$ 直接锁定 $a=1$，无需联立二元方程组。",
        "接口 2（代点 → 渐近线斜率）：求得 $b^2=12$ 后立刻代 $y=\\pm\\frac{b}{a}x$。",
      ],
      disguises: [
        "斜率写反陷阱：焦点在 $x$ 轴时渐近线是 $y=\\pm\\frac{b}{a}x$（本题 $b>a$），千万别写成 $\\pm\\frac{a}{b}x$（D/C 附近易混淆）。",
      ],
    },
    conditionTable: [
      {
        signal: "双曲线 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ 过点 $(1,0)$",
        triggeredModel: "双曲线顶点坐标特征",
        hiddenTrap: "因为 $a>0$，所以 $a=1$ 而不是 $\\pm 1$。",
        firstAction: "代入 $(1,0)$ 立即确定 $a^2=1$（即 $a=1$）。",
      },
      {
        signal: "过点 $\\left(\\frac{\\sqrt{7}}{2},3\\right)$",
        triggeredModel: "代入方程解 $b^2$",
        hiddenTrap: "平方 $\\left(\\frac{\\sqrt{7}}{2}\\right)^2=\\frac{7}{4}$，注意移项符号。",
        firstAction: "写出 $\\frac{7}{4}-\\frac{9}{b^2}=1$，解出 $b^2=12$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用点 $(1,0)$ 锁定实半轴 $a=1$",
        scorePoint: "第一步",
        derivation:
          "将 $(1,0)$ 代入 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$，得 $\\frac{1}{a^2}=1$。因 $a>0$，故 $a=1$。",
      },
      {
        id: "step-2",
        title: "代入第二点求 $b$ 并写出渐近线方程",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "已知 $a=1$ 后方程仅剩单未知数 $b^2$，代入第二点解出 $b=2\\sqrt{3}$ 即可直接写出渐近线。",
        derivation:
          "将 $\\left(\\frac{\\sqrt{7}}{2},3\\right)$ 与 $a=1$ 代入方程得：\n$\\frac{7}{4}-\\frac{9}{b^2}=1\\implies \\frac{9}{b^2}=\\frac{3}{4}\\implies b^2=12\\implies b=2\\sqrt{3}.$\n故渐近线方程为 $y=\\pm\\frac{b}{a}x=\\pm 2\\sqrt{3}x$，选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-slope-bound",
        title: "渐近线位置界定与斜率比值速判法",
        perspective: "数形结合 · 不等式估算",
        suitableFor: "objective-fast",
        keyIdea:
          "第一象限内双曲线上的点永远位于渐近线 $y=\\frac{b}{a}x$ 的**下方**，即 $\\frac{b}{a}>\\frac{y}{x}$！",
        derivation:
          "因点 $P\\left(\\frac{\\sqrt{7}}{2},3\\right)$ 在第一象限的双曲线上，由 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1>0$ 知渐近线斜率 $k=\\frac{b}{a}$ 必满足：\n$k>\\frac{y}{x}=\\frac{3}{\\frac{\\sqrt{7}}{2}}=\\frac{6}{\\sqrt{7}}=\\frac{6\\sqrt{7}}{7}\\approx 2.27.$\n立即排除 C（$\\frac{\\sqrt{6}}{3}\\approx 0.82$）和 D（$\\frac{\\sqrt{2}}{6}\\approx 0.24$）！再在 A（$3\\sqrt{2}$）与 B（$2\\sqrt{3}$）间快速代算 $b^2=12$ 得 $k=2\\sqrt{3}\\approx 3.46$，选 B。",
        prosAndCons: "用曲线位于渐近线下方的几何性质可瞬间砍掉一半选项并防写反 $\\frac{a}{b}$。",
        visualLinks: [
          {
            label: "圆锥曲线性质实验室",
            route: "/conic-properties",
            usageTip: "直观验证双曲线右支始终处于第一象限渐近线下方。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "双曲线与渐近线的上下位置关系",
              textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
              coreIdea: "第一象限内，双曲线上任意一点 $(x,y)$ 恒满足 $\\frac{y}{x}<\\frac{b}{a}$。",
              relatedRoute: "/conic-properties",
              relatedRouteLabel: "打开圆锥曲线性质实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（点的斜率 → 下界）：用 $\\frac{3}{\\sqrt{7}/2}\\approx 2.27$ 立刻排掉所有小于 $2$ 的斜率。",
          ],
          disguises: [
            "把 $\\frac{b}{a}$ 写反成 $\\frac{a}{b}$ 会误选小于 $1$ 的选项 C 或 D。",
          ],
        },
        conditionTable: [
          {
            signal: "第一象限内点 $\\left(\\frac{\\sqrt{7}}{2},3\\right)$ 在双曲线上",
            triggeredModel: "斜率下界 $\\frac{b}{a}>\\frac{y}{x}$",
            hiddenTrap: "只适合排除 C、D，区分 A、B 仍需代入 $a=1$ 精算。",
            firstAction: "口算 $\\frac{3}{\\sqrt{7}/2}=\\frac{6}{\\sqrt{7}}>2$。",
          },
          {
            signal: "区分 A（$3\\sqrt{2}$）与 B（$2\\sqrt{3}$）",
            triggeredModel: "等式右端 $1$ 对应 $\\frac{y^2}{b^2}=\\frac{x^2}{a^2}-1$",
            hiddenTrap: "不要近似估算，直接用 $\\frac{7}{4}-1=\\frac{3}{4}$ 算 $b^2$。",
            firstAction: "由 $\\frac{9}{b^2}=\\frac{3}{4}$ 得 $b^2=12$，锁定 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用渐近线上下位置排除 C、D",
            scorePoint: "几何速排",
            isDecisiveMove: true,
            motivation: "利用第一象限内双曲线位于渐近线下方这一视觉铁律，一秒防止 $\\frac{b}{a}$ 与 $\\frac{a}{b}$ 写反。",
            derivation:
              "由 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ 得 $\\frac{b}{a}>\\frac{y}{x}=\\frac{6}{\\sqrt{7}}>2$，立刻排除 C、D。",
          },
          {
            id: "alt-step-2",
            title: "精确对比 A 与 B",
            scorePoint: "精准收尾",
            derivation:
              "代 $a=1$ 得 $\\frac{b^2}{a^2}=\\frac{y^2}{x^2-1}=\\frac{9}{\\frac{7}{4}-1}=12$，故 $\\frac{b}{a}=2\\sqrt{3}$，选 B。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "定顶点",
        prompt: "点 $(1,0)$ 就是双曲线的右顶点，所以 $a$ 等于多少？",
      },
      {
        level: 2,
        stage: "求渐近线",
        prompt: "算出 $b^2=12$ 后，注意焦点在 $x$ 轴上的双曲线渐近线是 $y=\\pm\\frac{b}{a}x$。",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "求该双曲线的离心率",
      statement: "沿用本题双曲线 $C: x^2-\\frac{y^2}{12}=1$。",
      oralRequirement: "只需口述：离心率 $e$ 等于多少？",
      referenceApproach: "$c^2=a^2+b^2=1+12=13$，故 $e=\\frac{c}{a}=\\sqrt{13}$。",
    },
  },
  coachScript: {
    openingMessage: "双曲线过 $(1,0)$ 直接送出 $a=1$。把 $\\left(\\frac{\\sqrt{7}}{2},3\\right)$ 代入求出的 $b^2$ 和渐近线方程各是什么？",
    checkpoints: [
      {
        id: "q04-26b-cp-1",
        title: "求 b² 与渐近线方程",
        prompt: "写出 $b$ 的值和最终选择的选项。",
        expectedKeywords: ["2√3", "12", "B"],
        successFeedback: "全对！$b^2=12$ 即 $b=2\\sqrt{3}$，渐近线为 $y=\\pm 2\\sqrt{3}x$，选 B！",
        diagnostics: {
          missed_condition: "焦点在 $x$ 轴时渐近线是 $y=\\pm\\frac{b}{a}x$，不要倒成 $\\frac{a}{b}$。",
          wrong_model: "先代 $(1,0)$ 得 $a=1$，再把第二点代入解 $b^2$。",
          tool_conversion_stuck: "计算 $\\left(\\frac{\\sqrt{7}}{2}\\right)^2-\\frac{9}{b^2}=1$，即 $\\frac{9}{b^2}=\\frac{3}{4}$。",
          calculation_slip: "$b^2=\\frac{9\\times 4}{3}=12$，开方是 $2\\sqrt{3}$ 不是 $3\\sqrt{2}$。",
        },
      },
    ],
    closingSummary: [
      "双曲线过 $(a,0)$ 直接定实半轴，减少未知数。",
      "第一象限内双曲线永远位于渐近线 $y=\\frac{b}{a}x$ 下方，可快速排错防倒置。",
      "注意区分 $\\sqrt{12}=2\\sqrt{3}$ 与 $\\sqrt{18}=3\\sqrt{2}$。",
    ],
    variantQuestion: "沿用本题双曲线 $x^2-\\frac{y^2}{12}=1$，请口述它的离心率 $e$ 是多少？",
  },
};
