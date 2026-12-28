/**
 * @file src/data/gaokaoFinale/2026-qg2-math-07.ts
 * @description 2026 年全国二卷数学第 7 题（5 分，单选题 · 三角二倍角化简求值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_07: FinaleProblem = {
  id: "2026-qg2-math-07",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 7,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "二倍角方程锁第二象限正切值与齐次化妙求分式",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 恒等变换",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 3–4 页（网传 PDF 误排为第 8 题，已按《核心卷》纠偏为第 7 题）",
  stem: [
    "已知 $\\alpha$ 为第二象限角，且 $3\\sin 2\\alpha\\cos\\alpha=8\\sin\\alpha\\cos 2\\alpha$，则 $\\frac{1+\\sin\\alpha}{2-\\cos\\alpha}=$（ ）",
    "A. $\\frac{3}{4}$　　B. $\\frac{3}{5}$　　C. $\\frac{1}{2}$　　D. $\\frac{5}{12}$",
  ].join("\n"),
  officialAnswer: "C. $\\frac{1}{2}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页核对并独立验算：网传 PDF 第 3 页将第 7 题与第 8 题对调，本题实为第 7 题。由 $\\sin\\alpha\\neq 0$ 消去 $\\sin\\alpha$ 得 $6\\cos^2\\alpha=8(2\\cos^2\\alpha-1)\\implies \\cos^2\\alpha=\\frac{4}{5}$，第二象限得 $\\cos\\alpha=-\\frac{2\\sqrt{5}}{5},\\sin\\alpha=\\frac{\\sqrt{5}}{5}$，代入得 $\\frac{1}{2}$，选 C。",
  deconstruction: {
    primaryMethodLabel: "二倍角展开消元法",
    visualLinks: [
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip: "回顾 $\\sin 2\\alpha$ 与 $\\cos 2\\alpha$ 的降幂与升幂恒等变换。",
        isDedicatedAnimation: false,
      },
      {
        label: "三角函数线实验室",
        route: "/trig-lines",
        usageTip: "在单位圆第二象限验证 $\\sin\\alpha>0,\\cos\\alpha<0$ 与 $\\tan\\alpha=-\\frac{1}{2}$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "二倍角公式与象限符号判定",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "$\\sin 2\\alpha=2\\sin\\alpha\\cos\\alpha$，$\\cos 2\\alpha=2\\cos^2\\alpha-1$；第二象限角满足 $\\sin\\alpha>0$、$\\cos\\alpha<0$。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（约去 $\\sin\\alpha$ → 一元二次方程）：因为 $\\alpha$ 是第二象限角，必有 $\\sin\\alpha>0$，故可安全约去 $\\sin\\alpha$。",
        "接口 2（巧消无理数）：代入 $\\sin\\alpha=\\frac{\\sqrt{5}}{5}$、$\\cos\\alpha=-\\frac{2\\sqrt{5}}{5}$ 后，分子分母恰满足 $2\\sin\\alpha+\\cos\\alpha=0$，直接约分成 $\\frac{1}{2}$！",
      ],
      disguises: [
        "符号易错：开方得 $\\cos\\alpha=\\pm\\frac{2\\sqrt{5}}{5}$ 时，必须结合第二象限舍去正值取 $-\\frac{2\\sqrt{5}}{5}$。",
      ],
    },
    conditionTable: [
      {
        signal: "$\\alpha$ 为第二象限角",
        triggeredModel: "正弦为正、余弦为负（且均非零）",
        hiddenTrap: "一方面保证可以约去 $\\sin\\alpha$，另一方面决定 $\\cos\\alpha<0$。",
        firstAction: "标出 $\\sin\\alpha>0,\\,\\cos\\alpha<0$。",
      },
      {
        signal: "$3\\sin 2\\alpha\\cos\\alpha=8\\sin\\alpha\\cos 2\\alpha$",
        triggeredModel: "二倍角公式统一为 $\\cos\\alpha$",
        hiddenTrap: "选用 $\\cos 2\\alpha=2\\cos^2\\alpha-1$ 而非 $1-2\\sin^2\\alpha$，一步出 $\\cos^2\\alpha$。",
        firstAction: "展开为 $6\\sin\\alpha\\cos^2\\alpha=8\\sin\\alpha(2\\cos^2\\alpha-1)$ 并约去 $\\sin\\alpha$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "二倍角展开并求出 $\\sin\\alpha$ 与 $\\cos\\alpha$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "将 $\\sin 2\\alpha$ 和 $\\cos 2\\alpha$ 统一化成含 $\\sin\\alpha\\cos^2\\alpha$ 与 $\\sin\\alpha$ 的式子，利用第二象限 $\\sin\\alpha\\neq 0$ 约分立刻算出 $\\cos^2\\alpha=\\frac{4}{5}$。",
        derivation:
          "由二倍角公式得 $6\\sin\\alpha\\cos^2\\alpha=8\\sin\\alpha(2\\cos^2\\alpha-1)$。因 $\\alpha$ 为第二象限角，$\\sin\\alpha>0$，两边同除以 $\\sin\\alpha$ 得：\n$6\\cos^2\\alpha=16\\cos^2\\alpha-8\\implies 10\\cos^2\\alpha=8\\implies \\cos^2\\alpha=\\frac{4}{5}.$\n又 $\\cos\\alpha<0,\\,\\sin\\alpha>0$，故 $\\cos\\alpha=-\\frac{2\\sqrt{5}}{5}$，$\\sin\\alpha=\\sqrt{1-\\frac{4}{5}}=\\frac{\\sqrt{5}}{5}$。",
      },
      {
        id: "step-2",
        title: "代入目标分式化简求值",
        scorePoint: "收尾计算",
        derivation:
          "$\\frac{1+\\sin\\alpha}{2-\\cos\\alpha}=\\frac{1+\\frac{\\sqrt{5}}{5}}{2+\\frac{2\\sqrt{5}}{5}}=\\frac{1+\\frac{\\sqrt{5}}{5}}{2\\left(1+\\frac{\\sqrt{5}}{5}\\right)}=\\frac{1}{2}.$\n故选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-tan-factor",
        title: "正切关系 $2\\sin\\alpha=-\\cos\\alpha$ 零根号秒杀法",
        perspective: "整体代换 · 零根号消元",
        suitableFor: "objective-fast",
        keyIdea:
          "算出 $\\cos^2\\alpha=\\frac{4}{5},\\,\\sin^2\\alpha=\\frac{1}{5}$ 后，直接得 $\\tan\\alpha=-\\frac{1}{2}$，即 $\\cos\\alpha=-2\\sin\\alpha$，代入分式瞬间约分！",
        derivation:
          "由 $\\cos^2\\alpha=\\frac{4}{5}$ 得 $\\sin^2\\alpha=\\frac{1}{5}$。结合第二象限符号知 $\\tan\\alpha=-\\frac{1}{2}$，即 $\\cos\\alpha=-2\\sin\\alpha$。直接代入分母：\n$\\frac{1+\\sin\\alpha}{2-\\cos\\alpha}=\\frac{1+\\sin\\alpha}{2-(-2\\sin\\alpha)}=\\frac{1+\\sin\\alpha}{2(1+\\sin\\alpha)}=\\frac{1}{2}!$\n全程不用开任何根号，选 C。",
        prosAndCons: "比求出 $\\pm\\frac{2\\sqrt{5}}{5}$ 再约分更简洁，零无理数运算。",
        visualLinks: [
          {
            label: "三角恒等式实验室",
            route: "/trig-identity",
            usageTip: "复习 $\\tan\\alpha$ 与 $\\sin\\alpha,\\cos\\alpha$ 的比例代换技巧。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "正切商数关系与整体约分",
              textbookModule: "必修第一册 · 第五章 三角函数",
              coreIdea: "若已知 $\\cos\\alpha=k\\sin\\alpha$，先代入非齐次分式常可直接提取公因式约分。",
              relatedRoute: "/trig-identity",
              relatedRouteLabel: "打开三角恒等式实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（比值关系 → 公因式）：$2-\\cos\\alpha=2+2\\sin\\alpha=2(1+\\sin\\alpha)$。",
          ],
          disguises: [
            "习惯性求出带 $\\sqrt{5}$ 的具体值反而容易看错符号。",
          ],
        },
        conditionTable: [
          {
            signal: "求得 $\\cos^2\\alpha=\\frac{4}{5}$",
            triggeredModel: "商数关系 $\\tan^2\\alpha=\\frac{\\sin^2\\alpha}{\\cos^2\\alpha}$",
            hiddenTrap: "第二象限 $\\tan\\alpha<0$，故 $\\tan\\alpha=-\\frac{1}{2}$。",
            firstAction: "写下 $\\cos\\alpha=-2\\sin\\alpha$。",
          },
          {
            signal: "分式 $\\frac{1+\\sin\\alpha}{2-\\cos\\alpha}$",
            triggeredModel: "整体代换提取公因式",
            hiddenTrap: "分母 $2-(-2\\sin\\alpha)=2(1+\\sin\\alpha)$ 恰好约掉 $1+\\sin\\alpha>0$。",
            firstAction: "直接约出 $\\frac{1}{2}$，选 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "由 $\\cos^2\\alpha=\\frac{4}{5}$ 直接写出比例 $\\cos\\alpha=-2\\sin\\alpha$",
            scorePoint: "整体转化",
            isDecisiveMove: true,
            motivation: "观察分式常数比 $1:2$，先用正切比例消去 $\\cos\\alpha$，可彻底免去带根号计算。",
            derivation:
              "由 $\\cos^2\\alpha=\\frac{4}{5}$ 与 $\\sin^2\\alpha=\\frac{1}{5}$，结合第二象限知 $\\cos\\alpha=-2\\sin\\alpha$。",
          },
          {
            id: "alt-step-2",
            title: "代入分母提取公因式秒约",
            scorePoint: "秒杀收尾",
            derivation:
              "$\\frac{1+\\sin\\alpha}{2-\\cos\\alpha}=\\frac{1+\\sin\\alpha}{2+2\\sin\\alpha}=\\frac{1}{2}$，选 C。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "二倍角展开",
        prompt: "把 $\\sin 2\\alpha$ 换成 $2\\sin\\alpha\\cos\\alpha$，$\\cos 2\\alpha$ 换成 $2\\cos^2\\alpha-1$，能约掉什么？",
      },
      {
        level: 2,
        stage: "巧约公因式",
        prompt: "算出 $\\cos\\alpha=-2\\sin\\alpha$ 后直接代进分母 $2-\\cos\\alpha$，分子分母出现了什么相同因式？",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "若 $\\alpha$ 改为第三象限角",
      statement: "保持 $3\\sin 2\\alpha\\cos\\alpha=8\\sin\\alpha\\cos 2\\alpha$ 不变，将 $\\alpha$ 改为第三象限角。",
      oralRequirement: "只需口述：此时 $\\tan\\alpha$ 是多少？分式结果还会是 $\\frac{1}{2}$ 吗？",
      referenceApproach: "第三象限 $\\tan\\alpha=+\\frac{1}{2}$，即 $\\cos\\alpha=2\\sin\\alpha$，此时分式变为 $\\frac{1+\\sin\\alpha}{2-2\\sin\\alpha}$，结果不再是 $\\frac{1}{2}$（需代入 $\\sin\\alpha=-\\frac{\\sqrt{5}}{5}$ 算得 $\\frac{5-\\sqrt{5}}{10+2\\sqrt{5}}=\\frac{3-\\sqrt{5}}{4}$）。",
    },
  },
  coachScript: {
    openingMessage: "看到 $\\sin 2\\alpha$ 和 $\\cos 2\\alpha$ 同时出现，先展开并约掉第二象限必不为零的 $\\sin\\alpha$。求出的 $\\cos^2\\alpha$ 是多少？",
    checkpoints: [
      {
        id: "q07-26b-cp-1",
        title: "二倍角化简求 cos²α",
        prompt: "写出 $\\cos^2\\alpha$ 的值和最终分式结果。",
        expectedKeywords: ["4/5", "1/2", "C"],
        successFeedback: "漂亮！$\\cos^2\\alpha=\\frac{4}{5}$，第二象限给出 $\\cos\\alpha=-2\\sin\\alpha$，分式秒约得 $\\frac{1}{2}$，选 C！",
        diagnostics: {
          missed_condition: "第二象限角满足 $\\sin\\alpha>0,\\,\\cos\\alpha<0$，所以可约去 $\\sin\\alpha$。",
          wrong_model: "使用 $\\cos 2\\alpha=2\\cos^2\\alpha-1$，让等式只剩下 $\\cos^2\\alpha$。",
          tool_conversion_stuck: "化简 $6\\cos^2\\alpha=8(2\\cos^2\\alpha-1)$ 得到 $10\\cos^2\\alpha=8$。",
          calculation_slip: "算出 $\\cos\\alpha=-\\frac{2\\sqrt{5}}{5},\\sin\\alpha=\\frac{\\sqrt{5}}{5}$ 后分母正好是分子的 $2$ 倍。",
        },
      },
    ],
    closingSummary: [
      "遇 $\\sin 2\\alpha$ 与 $\\cos 2\\alpha$ 混合方程，优先统一化成余弦或正弦的单函数。",
      "若已知 $\\cos\\alpha=k\\sin\\alpha$，代入分式常能直接提取公因式避免根号计算。",
      "涉及约去 $\\sin\\alpha$ 或开方取号时，必须写清象限依据。",
    ],
    variantQuestion: "如果 $\\alpha$ 改为第三象限角，请口述 $\\tan\\alpha$ 变成多少？",
  },
};
