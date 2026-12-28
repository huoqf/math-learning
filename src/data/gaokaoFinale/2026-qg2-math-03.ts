/**
 * @file src/data/gaokaoFinale/2026-qg2-math-03.ts
 * @description 2026 年全国二卷数学第 3 题（5 分，单选题 · 向量模长平方与极化恒等式）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_03: FinaleProblem = {
  id: "2026-qg2-math-03",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 3,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "向量和差模长平方差与极化恒等式秒求数量积",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 平面向量数量积",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页（网传 PDF 误排为第 2 题且答案字母印错，已按《核心卷》纠偏）",
  stem: [
    "已知向量 $\\vec{a},\\vec{b}$ 满足 $|\\vec{a}+\\vec{b}|=1$，$|\\vec{a}-\\vec{b}|=\\sqrt{3}$，则 $\\vec{a}\\cdot\\vec{b}=$（ ）",
    "A. $\\frac{1}{2}$　　B. $\\frac{1}{3}$　　C. $-\\frac{1}{3}$　　D. $-\\frac{1}{2}$",
  ].join("\n"),
  officialAnswer: "D. $-\\frac{1}{2}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页核对并独立验算：网传 PDF 第 1 页将第 2 题与第 3 题题号对调，且答案字母误印。正确结果为 $\\vec{a}\\cdot\\vec{b}=\\frac{1-3}{4}=-\\frac{1}{2}$，选 D。",
  deconstruction: {
    primaryMethodLabel: "模长平方相减法（完全平方展开）",
    visualLinks: [
      {
        label: "向量数量积实验室",
        route: "/vector-dot-product",
        usageTip: "观察两向量夹角与数量积符号及大小关系。",
        isDedicatedAnimation: false,
      },
      {
        label: "极化恒等式实验室",
        route: "/vector-polarization-apollonius",
        usageTip: "动态演示平行四边形对角线平方差与数量积的等价关系。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "向量模长平方与数量积展开",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "$|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2$，$|\\vec{a}-\\vec{b}|^2=|\\vec{a}|^2-2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2$。",
          relatedRoute: "/vector-dot-product",
          relatedRouteLabel: "打开向量数量积实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（平方消元）：两式相减立刻消去未知的 $|\\vec{a}|^2$ 与 $|\\vec{b}|^2$，只剩下 $4\\vec{a}\\cdot\\vec{b}$！",
      ],
      disguises: [
        "系数易错：两式相减左边是 $4\\vec{a}\\cdot\\vec{b}$ 而不是 $2\\vec{a}\\cdot\\vec{b}$，别忘了除以 $4$。",
      ],
    },
    conditionTable: [
      {
        signal: "已知 $|\\vec{a}+\\vec{b}|=1$，$|\\vec{a}-\\vec{b}|=\\sqrt{3}$",
        triggeredModel: "平方展开两式相减（极化恒等式）",
        hiddenTrap: "分母是 $4$ 不是 $2$；且因为 $|\\vec{a}+\\vec{b}|<|\\vec{a}-\\vec{b}|$，夹角为钝角，点积必为负。",
        firstAction: "写出 $|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2=4\\vec{a}\\cdot\\vec{b}$。",
      },
      {
        signal: "求 $\\vec{a}\\cdot\\vec{b}$",
        triggeredModel: "符号先行预判",
        hiddenTrap: "排除正数选项 A、B，避免减反方向。",
        firstAction: "先由 $1^2-(\\sqrt{3})^2=-2<0$ 锁定负数，再除以 $4$ 得 $-\\frac{1}{2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "对两个模长条件分别平方",
        scorePoint: "转化第一步",
        derivation:
          "$|\\vec{a}+\\vec{b}|^2=|\\vec{a}|^2+2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2=1,$\n$|\\vec{a}-\\vec{b}|^2=|\\vec{a}|^2-2\\vec{a}\\cdot\\vec{b}+|\\vec{b}|^2=3.$",
      },
      {
        id: "step-2",
        title: "两式相减直接解出数量积",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "平方后 $|\\vec{a}|^2$ 和 $|\\vec{b}|^2$ 完全同号且系数为 $1$，直接相减一步消掉两个未知模长。",
        derivation:
          "上式减下式得 $4\\vec{a}\\cdot\\vec{b}=1-3=-2$，故 $\\vec{a}\\cdot\\vec{b}=-\\frac{1}{2}$，选 D。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-polar-geom",
        title: "极化恒等式与平行四边形几何法",
        perspective: "几何直观 · 公式秒杀",
        suitableFor: "objective-fast",
        keyIdea:
          "以 $\\vec{a},\\vec{b}$ 为邻边的平行四边形中，两条对角线分别是 $\\vec{a}+\\vec{b}$ 与 $\\vec{a}-\\vec{b}$，极化恒等式一行秒出 $-\\frac{1}{2}$！",
        derivation:
          "由向量极化恒等式：\n$\\vec{a}\\cdot\\vec{b}=\\frac{1}{4}\\left(|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2\\right)=\\frac{1}{4}(1-3)=-\\frac{1}{2}.$\n几何上，较短对角线为 $|\\vec{a}+\\vec{b}|=1$，说明两向量夹角为钝角，故点积必负，选 D。",
        prosAndCons: "考场 2 秒口算，且可与钝角几何直观互相校验。",
        visualLinks: [
          {
            label: "极化恒等式实验室",
            route: "/vector-polarization-apollonius",
            usageTip: "直观拖拽平行四边形顶点查看两对角线平方差与点积的联动。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "极化恒等式",
              textbookModule: "必修第二册 · 第六章 平面向量（拓展模型）",
              coreIdea: "$\\vec{a}\\cdot\\vec{b}=\\frac{1}{4}\\left(|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2\\right)$。",
              relatedRoute: "/vector-polarization-apollonius",
              relatedRouteLabel: "打开极化恒等式实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（对角线长 → 夹角钝锐）：$|\\vec{a}+\\vec{b}|<|\\vec{a}-\\vec{b}|$ 等价于夹角为钝角。",
          ],
          disguises: [
            "特值验证也可取 $\\vec{a}=(1,0),\\vec{b}=(-\\frac{1}{2},\\frac{\\sqrt{3}}{2})$ 快速复核。",
          ],
        },
        conditionTable: [
          {
            signal: "题干同时给出 $|\\vec{a}+\\vec{b}|$ 与 $|\\vec{a}-\\vec{b}|$",
            triggeredModel: "极化恒等式",
            hiddenTrap: "记住是“和平方减差平方”再除以 $4$，顺序写反会变正号。",
            firstAction: "直接写 $\\frac{1^2-(\\sqrt{3})^2}{4}$。",
          },
          {
            signal: "核验夹角为钝角",
            triggeredModel: "平行四边形对角线比较",
            hiddenTrap: "短对角线对应 $\\vec{a}+\\vec{b}$ 时夹角钝，点积负。",
            firstAction: "排除正数 A/B，确认 $-\\frac{1}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "识别平行四边形对角线结构",
            scorePoint: "模型识别",
            isDecisiveMove: true,
            motivation: "和向量与差向量正好是平行四边形的两条对角线，直接调用极化恒等式无需展开。",
            derivation:
              "因为 $|\\vec{a}+\\vec{b}|=1<\\sqrt{3}=|\\vec{a}-\\vec{b}|$，两向量夹角为钝角，故 $\\vec{a}\\cdot\\vec{b}<0$。",
          },
          {
            id: "alt-step-2",
            title: "代入极化恒等式口算收尾",
            scorePoint: "秒杀计算",
            derivation:
              "$\\vec{a}\\cdot\\vec{b}=\\frac{|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2}{4}=\\frac{1-3}{4}=-\\frac{1}{2}$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "平方消元",
        prompt: "把 $|\\vec{a}+\\vec{b}|^2=1$ 和 $|\\vec{a}-\\vec{b}|^2=3$ 写出来，两式相减剩下什么？",
      },
      {
        level: 2,
        stage: "符号校验",
        prompt: "因为 $|\\vec{a}+\\vec{b}|<|\\vec{a}-\\vec{b}|$，两向量的夹角是锐角还是钝角？",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "交换和与差的模长",
      statement: "若 $|\\vec{a}+\\vec{b}|=\\sqrt{3}$ 且 $|\\vec{a}-\\vec{b}|=1$。",
      oralRequirement: "只需口述：此时 $\\vec{a}\\cdot\\vec{b}$ 等于多少？夹角是什么角？",
      referenceApproach: "$\\frac{3-1}{4}=\\frac{1}{2}>0$，夹角为锐角。",
    },
  },
  coachScript: {
    openingMessage: "看到 $|\\vec{a}+\\vec{b}|$ 和 $|\\vec{a}-\\vec{b}|$ 同时出现，第一反应是平方相减（极化恒等式）。请算出 $\\vec{a}\\cdot\\vec{b}$ 等于多少？",
    checkpoints: [
      {
        id: "q03-26b-cp-1",
        title: "平方相减求数量积",
        prompt: "计算 $\\vec{a}\\cdot\\vec{b}$ 的值并给出选项。",
        expectedKeywords: ["-1/2", "-0.5", "D"],
        successFeedback: "秒对！$4\\vec{a}\\cdot\\vec{b}=1-3=-2$，故 $\\vec{a}\\cdot\\vec{b}=-\\frac{1}{2}$，选 D！",
        diagnostics: {
          missed_condition: "注意两式相减是 $2\\vec{a}\\cdot\\vec{b}-(-2\\vec{a}\\cdot\\vec{b})=4\\vec{a}\\cdot\\vec{b}$。",
          wrong_model: "直接对两个模长平方后相减，无需先求 $|\\vec{a}|$ 和 $|\\vec{b}|$。",
          tool_conversion_stuck: "算 $\\frac{1^2-(\\sqrt{3})^2}{4}$ 等于多少？",
          calculation_slip: "$1-3=-2$，再除以 $4$ 是 $-\\frac{1}{2}$，别忘了负号。",
        },
      },
    ],
    closingSummary: [
      "记住极化恒等式 $\\vec{a}\\cdot\\vec{b}=\\frac{1}{4}(|\\vec{a}+\\vec{b}|^2-|\\vec{a}-\\vec{b}|^2)$。",
      "也可直观记忆：$|\\vec{a}+\\vec{b}|<|\\vec{a}-\\vec{b}|$ 时夹角必为钝角，数量积为负。",
      "两式相减系数是 $4$ 而非 $2$，是本题唯一易错点。",
    ],
    variantQuestion: "若改为 $|\\vec{a}+\\vec{b}|=\\sqrt{3}$、$|\\vec{a}-\\vec{b}|=1$，请口述 $\\vec{a}\\cdot\\vec{b}$ 是多少？",
  },
};
