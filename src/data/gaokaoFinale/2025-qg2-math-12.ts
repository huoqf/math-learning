/**
 * @file src/data/gaokaoFinale/2025-qg2-math-12.ts
 * @description 2025 年全国二卷数学第 12 题（5 分，填空题 · 平面向量垂直与模长）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_12: FinaleProblem = {
  id: "2025-qg2-math-12",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "平面向量垂直坐标求解与投影模长等价转化",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 平面向量坐标运算",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages:
    "第 13–14 页（网传 PDF 误顺排为第 17 题，已按解析卷纠偏为第 12 题）",
  stem: "已知平面向量 $\\vec{a}=(x,1)$，$\\vec{b}=(x-1,2x)$，若 $\\vec{a}\\perp(\\vec{a}-\\vec{b})$，则 $|\\vec{a}|=\\underline{\\qquad}$。",
  officialAnswer: "$\\sqrt{2}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》第 10 页双源核对：解得 $x=1$，$\\vec{a}=(1,1)$，$|\\vec{a}|=\\sqrt{2}$；修正网传 PDF 第 13 页将本题顺排误标为第 17 题的题号笔误。",
  deconstruction: {
    primaryMethodLabel: "先求差向量坐标再垂直点积为零法",
    visualLinks: [
      {
        label: "向量数量积实验室",
        route: "/vector-dot-product",
        usageTip:
          "观察 $\\vec{a}=(1,1)$ 与 $\\vec{b}=(0,2)$ 满足 $\\vec{a}-\\vec{b}=(1,-1)\\perp\\vec{a}$。",
        isDedicatedAnimation: false,
      },
      {
        label: "向量线性运算实验室",
        route: "/vector-linear",
        usageTip:
          "可视化验证 $\\vec{b}$ 在 $\\vec{a}$ 方向上的投影恰好等于 $\\vec{a}$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "平面向量坐标减法、垂直充要条件与模长",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "$\\vec{a}\\perp(\\vec{a}-\\vec{b})\\iff \\vec{a}\\cdot(\\vec{a}-\\vec{b})=0$，求得 $x=1$ 后代入 $|\\vec{a}|=\\sqrt{x^2+1}$。",
          relatedRoute: "/vector-dot-product",
          relatedRouteLabel: "打开向量数量积实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（作差消 $x$）：$\\vec{a}-\\vec{b}=(x-(x-1),\\,1-2x)=(1,\\,1-2x)$，横坐标竟然直接变成常数 $1$！",
      ],
      disguises: [
        "审题防漏：题目最后问的是模长 $|\\vec{a}|=\\sqrt{2}$，不是参数 $x=1$！",
      ],
    },
    conditionTable: [
      {
        signal: "$\\vec{a}=(x,1)$，$\\vec{b}=(x-1,2x)$",
        triggeredModel: "向量减法坐标公式",
        hiddenTrap: "减法去括号注意变号：$x-(x-1)=+1$，别算成 $-1$。",
        firstAction: "先写出 $\\vec{a}-\\vec{b}=(1,\\,1-2x)$。",
      },
      {
        signal: "$\\vec{a}\\perp(\\vec{a}-\\vec{b})$，求 $|\\vec{a}|$",
        triggeredModel: "数量积为零 + 模长公式",
        hiddenTrap: "算出 $x=1$ 后务必代回 $|\\vec{a}|=\\sqrt{x^2+1}$。",
        firstAction: "列 $x\\cdot 1+1\\cdot(1-2x)=0$ 解出 $x=1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "计算差向量并用垂直条件解出 $x$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "作差后横坐标消去 $x$ 变成常数 $1$，点积方程秒降为一元一次方程。",
        derivation:
          "$\\vec{a}-\\vec{b}=(x-(x-1),\\,1-2x)=(1,\\,1-2x).$\n由 $\\vec{a}\\perp(\\vec{a}-\\vec{b})$ 得 $\\vec{a}\\cdot(\\vec{a}-\\vec{b})=0$，即\n$x\\cdot 1+1\\cdot(1-2x)=0\\implies 1-x=0\\implies x=1.$",
      },
      {
        id: "step-2",
        title: "代入 $x=1$ 求向量模长 $|\\vec{a}|$",
        scorePoint: "收尾计算",
        derivation:
          "当 $x=1$ 时，$\\vec{a}=(1,1)$，故 $|\\vec{a}|=\\sqrt{1^2+1^2}=\\sqrt{2}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-dot-distribute",
        title: "数量积分配律展开法（$|\\vec{a}|^2=\\vec{a}\\cdot\\vec{b}$）",
        perspective: "运算律 · 投影几何",
        suitableFor: "all",
        keyIdea:
          "不先作差，直接把 $\\vec{a}\\cdot(\\vec{a}-\\vec{b})=0$ 展开为 $|\\vec{a}|^2=\\vec{a}\\cdot\\vec{b}$，两端消去 $x^2$ 一行出解。",
        derivation:
          "由 $\\vec{a}\\perp(\\vec{a}-\\vec{b})$ 得 $\\vec{a}\\cdot(\\vec{a}-\\vec{b})=0\\iff |\\vec{a}|^2=\\vec{a}\\cdot\\vec{b}$。\n代入坐标得：\n$x^2+1=x(x-1)+2x=x^2+x.$\n两边消去 $x^2$ 立得 $x=1$，故 $|\\vec{a}|=\\sqrt{1^2+1^2}=\\sqrt{2}$。",
        prosAndCons:
          "零作差符号风险；同时揭示几何本质：$\\vec{b}$ 在 $\\vec{a}$ 方向上的投影向量恰为 $\\vec{a}$。",
        visualLinks: [
          {
            label: "向量数量积实验室",
            route: "/vector-dot-product",
            usageTip:
              "验证 $|\\vec{a}|^2=2$ 恰好等于 $\\vec{a}\\cdot\\vec{b}=1\\cdot 0+1\\cdot 2=2$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "数量积分配律与模平方",
              textbookModule: "必修第二册 · 平面向量数量积",
              coreIdea:
                "$\\vec{a}\\cdot(\\vec{a}-\\vec{b})=|\\vec{a}|^2-\\vec{a}\\cdot\\vec{b}=0$。",
              relatedRoute: "/vector-dot-product",
              relatedRouteLabel: "打开向量数量积实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（展开后消去 $x^2$）：左边 $x^2+1$，右边 $x^2+x$，一眼看出 $x=1$。",
          ],
          disguises: ["注意最终问的是 $|\\vec{a}|$ 而不是 $x$。"],
        },
        conditionTable: [
          {
            signal: "$\\vec{a}\\cdot(\\vec{a}-\\vec{b})=0$",
            triggeredModel: "分配律拆成 $|\\vec{a}|^2=\\vec{a}\\cdot\\vec{b}$",
            hiddenTrap: "别忘了右侧还要加 $1\\cdot 2x=2x$。",
            firstAction: "列 $x^2+1=x(x-1)+2x$。",
          },
          {
            signal: "求得 $x=1$",
            triggeredModel: "模长公式 $|\\vec{a}|=\\sqrt{x^2+1}$",
            hiddenTrap: "别把 $x=1$ 填进横线。",
            firstAction: "计算 $\\sqrt{1+1}=\\sqrt{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "展开垂直式得 $|\\vec{a}|^2=\\vec{a}\\cdot\\vec{b}$",
            scorePoint: "等价转化",
            isDecisiveMove: true,
            motivation:
              "利用分配律直接消掉二次项 $x^2$，避免差向量减法符号失误。",
            derivation: "$x^2+1=x(x-1)+2x=x^2+x\\implies x=1$。",
          },
          {
            id: "alt-step-2",
            title: "计算模长 $|\\vec{a}|$",
            scorePoint: "收尾计算",
            derivation: "$|\\vec{a}|=\\sqrt{x^2+1}=\\sqrt{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "算差向量",
        prompt:
          "先计算 $\\vec{a}-\\vec{b}=(x-(x-1),\\,1-2x)$，横坐标化简成什么？",
      },
      {
        level: 2,
        stage: "垂直方程",
        prompt: "利用 $\\vec{a}\\cdot(\\vec{a}-\\vec{b})=0$ 求出 $x$ 的值！",
      },
      {
        level: 3,
        stage: "防漏最后一步",
        prompt: "题干问的是 $|\\vec{a}|$ 而不是 $x$，代回模长公式得多少？",
      },
    ],
    microVariant: {
      title: "将垂直改为平行 $\\vec{a}\\parallel(\\vec{a}-\\vec{b})$",
      statement: "若将条件改为 $\\vec{a}\\parallel(\\vec{a}-\\vec{b})$。",
      oralRequirement: "只需口述：解出的 $x$ 是多少？此时 $|\\vec{a}|$ 呢？",
      referenceApproach:
        "交叉相乘 $x(1-2x)=1\\implies 2x^2-x+1=0$，判别式 $\\Delta=1-8=-7<0$，实数范围内无解！",
    },
  },
  coachScript: {
    openingMessage:
      "先算出 $\\vec{a}-\\vec{b}$ 的坐标，再用点积为零求出 $x$ 和模长 $|\\vec{a}|$ 吧！",
    checkpoints: [
      {
        id: "q12-25b-cp-1",
        title: "求 $x$ 与 $|\\vec{a}|$",
        prompt: "写出 $x$ 的值以及最终模长 $|\\vec{a}|$。",
        expectedKeywords: ["1", "√2"],
        successFeedback:
          "答对了！$x=1$，$\\vec{a}=(1,1)$，故 $|\\vec{a}|=\\sqrt{2}$！",
        diagnostics: {
          missed_condition: "题目最终问的是模长 $|\\vec{a}|$，不是参数 $x$。",
          wrong_model: "两向量垂直等价于对应坐标乘积之和为 $0$。",
          tool_conversion_stuck:
            "先写 $\\vec{a}-\\vec{b}=(1,\\,1-2x)$，再与 $(x,1)$ 做点积。",
          calculation_slip:
            "检查符号：$x-(x-1)=+1$，点积 $x+1-2x=0\\implies x=1$。",
        },
      },
    ],
    closingSummary: [
      "向量垂直 $\\vec{a}\\perp(\\vec{a}-\\vec{b})$ 等价于 $|\\vec{a}|^2=\\vec{a}\\cdot\\vec{b}$。",
      "作差后 $x$ 消去，方程瞬间退化为一次方程。",
      "填空题最后一眼务必核对设问对象：是 $|\\vec{a}|$ 而不是 $x$。",
    ],
    variantQuestion:
      "若把垂直改为平行 $\\vec{a}\\parallel(\\vec{a}-\\vec{b})$，实数 $x$ 还有解吗？",
  },
};
