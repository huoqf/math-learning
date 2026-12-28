/**
 * @file src/data/gaokaoFinale/2026-qg2-math-14.ts
 * @description 2026 年全国二卷数学第 14 题（5 分，填空小压轴 · 正三棱锥外接球）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_14: FinaleProblem = {
  id: "2026-qg2-math-14",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 14,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "球内接正三棱锥的球心位置判定与底面面积计算",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 正三棱锥外接球",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 5 页",
  stem:
    "球 $O$ 的体积为 $4\\sqrt{3}\\pi$，$A,B,C,D$ 四点均在球 $O$ 的球面上，$\\triangle ABC$ 为等边三角形，$DA=DB=DC=\\sqrt{2}$，则 $\\triangle ABC$ 的面积为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{5\\sqrt{3}}{4}$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 5 页 1 处排版笔误：原式 $3=(\\sqrt{3}-\\sqrt{2-r^2})^2$ 漏写 $+r^2$，补齐为 $3=(\\sqrt{3}-\\sqrt{2-r^2})^2+r^2$ 后展开直接得 $2\\sqrt{3}\\sqrt{2-r^2}=2\\implies r^2=\\frac{5}{3}$，结果仍为 $\\frac{5\\sqrt{3}}{4}$。已与正式出版真题册《核心卷》第 2-1 页及 P016 逐字复核确认。",
  deconstruction: {
    primaryMethodLabel: "轴截面双勾股消元法（2Rh = l²）",
    visualLinks: [
      {
        label: "外接球模型实验室",
        route: "/solid-ball-models",
        usageTip: "3D 观察正三棱锥外接球球心位置与底面外接圆半径。",
        isDedicatedAnimation: false,
      },
      {
        label: "球体与截面实验室",
        route: "/solid-ball",
        usageTip: "理解截面圆半径 $r$、球心距 $d$ 与球半径 $R$ 的勾股关系。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "球体体积公式求半径 R",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "由 $V=\\frac{4}{3}\\pi R^3=4\\sqrt{3}\\pi$ 得 $R^3=3\\sqrt{3}=(\\sqrt{3})^3$，故 $R=\\sqrt{3}$。",
          relatedRoute: "/solid-ball",
          relatedRouteLabel: "打开球体与截面实验室",
        },
        {
          name: "正三棱锥外接球轴截面模型",
          textbookModule: "必修第二册 · 第八章 外接球模型",
          coreIdea:
            "因 $DA=DB=DC$ 且底面为正三角形，$D$ 在底面的射影为正中心 $O_1$，球心 $O$ 必在直线 $DO_1$ 上，构成 $\\mathrm{Rt}\\triangle OO_1A$。",
          relatedRoute: "/solid-ball-models",
          relatedRouteLabel: "打开外接球模型实验室",
        },
        {
          name: "正棱锥勾股关系与边长面积转化",
          textbookModule: "必修第二册 · 第八章 空间几何体",
          coreIdea:
            "记底面外接圆半径 $r$、高 $h$，则 $h^2+r^2=DA^2=2$ 且 $(R-h)^2+r^2=R^2$，两式相减一步算出 $h$（即圆幂关系 $2Rh=DA^2$）！",
          relatedRoute: "/solid-pyramid-derivation",
          relatedRouteLabel: "打开棱锥推导实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（侧棱长与球半径比 → 球心必在底面外）：因为正三棱锥高 $h<DA=\\sqrt{2}<\\sqrt{3}=R$，所以球心 $O$ 绝不可能落在线段 $DO_1$ 内部，必定落在 $DO_1$ 延长线上，$OO_1=R-h$！",
        "接口 2（消去 $h^2+r^2$ → 秒解高 $h$）：将 $(R-h)^2+r^2=R^2$ 展开，把 $h^2+r^2$ 整体换成 $DA^2=2$，瞬间得到 $2Rh=2$！",
      ],
      disguises: [
        "绝对值误区：写出 $OO_1=|R-h|$ 后不需要分类讨论两种情况，因为 $h<DA=\\sqrt{2}<\\sqrt{3}=R$，已经把符号锁死为 $OO_1=R-h$。",
      ],
    },
    conditionTable: [
      {
        signal: "球 $O$ 的体积为 $4\\sqrt{3}\\pi$",
        triggeredModel: "球体积公式求半径",
        hiddenTrap: "注意 $3\\sqrt{3}=(\\sqrt{3})^3$，别开错三次方根。",
        firstAction: "解 $\\frac{4}{3}\\pi R^3=4\\sqrt{3}\\pi$，得 $R=\\sqrt{3}$。",
      },
      {
        signal: "$\\triangle ABC$ 等边，$DA=DB=DC=\\sqrt{2}$",
        triggeredModel: "正三棱锥轴截面直角三角形",
        hiddenTrap: "记住高 $h<DA=\\sqrt{2}<R=\\sqrt{3}$，故 $OO_1=R-h$；等边三角形外接圆半径 $r=\\frac{\\sqrt{3}}{3}a$。",
        firstAction: "列双勾股：$h^2+r^2=2$ 与 $(R-h)^2+r^2=R^2$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求球半径 $R$ 并锁定球心在 $DO_1$ 延长线上",
        scorePoint: "基础一步",
        derivation:
          "由球体积公式 $\\frac{4}{3}\\pi R^3=4\\sqrt{3}\\pi$ 得 $R^3=3\\sqrt{3}$，故 $R=\\sqrt{3}$。\n因为 $DA=DB=DC=\\sqrt{2}$ 且 $\\triangle ABC$ 为等边三角形，点 $D$ 在平面 $ABC$ 上的射影为 $\\triangle ABC$ 的中心 $O_1$，球心 $O$ 必在直线 $DO_1$ 上。设高 $h=DO_1$，底面外接圆半径 $r=O_1A$，则 $h^2+r^2=DA^2=2$。因 $0<h<\\sqrt{2}<\\sqrt{3}=R$，球心 $O$ 必在线段 $DO_1$ 的延长线上（底面另一侧），即 $OO_1=R-h$。",
      },
      {
        id: "step-2",
        title: "双勾股消元秒求高 $h$ 与底面面积",
        scorePoint: "胜负手收尾",
        isDecisiveMove: true,
        motivation:
          "若把 $h=\\sqrt{2-r^2}$ 代入再平方，容易漏项算错；直接展开 $(R-h)^2+r^2=R^2$ 并把 $h^2+r^2$ 整体替换为 $DA^2=2$，无需根号一步算出 $h$！",
        derivation:
          "在 $\\mathrm{Rt}\\triangle OO_1A$ 中，由勾股定理得：\n$(R-h)^2+r^2=R^2\\implies R^2-2Rh+(h^2+r^2)=R^2\\implies 2Rh=DA^2.$\n代入 $R=\\sqrt{3},\\,DA^2=2$，得 $2\\sqrt{3}h=2\\implies h=\\frac{1}{\\sqrt{3}}$。\n从而 $r^2=2-h^2=2-\\frac{1}{3}=\\frac{5}{3}$。设等边 $\\triangle ABC$ 边长为 $a$，则 $r=\\frac{\\sqrt{3}}{3}a\\implies a^2=3r^2=5$。故\n$S_{\\triangle ABC}=\\frac{\\sqrt{3}}{4}a^2=\\frac{5\\sqrt{3}}{4}.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-diameter-projection",
        title: "球大圆直径射影定理（免设球心位置）",
        perspective: "平面几何 · 大圆截影",
        suitableFor: "objective-fast",
        keyIdea:
          "过 $D$ 与球心 $O$ 作球的大圆截面，交球面于另一点 $D'$，则 $\\angle DAD'=90^\\circ$，直接套射影定理两行算出 $h$ 与 $r^2$！",
        derivation:
          "在包含 $D,O,A$ 的大圆截面中，$DD'=2R=2\\sqrt{3}$ 为直径，故 $\\angle DAD'=90^\\circ$。\n由 $AO_1\\perp DD'$ 及直角三角形射影定理得：\n$DA^2=DO_1\\cdot DD'\\implies 2=h\\cdot 2\\sqrt{3}\\implies h=\\frac{1}{\\sqrt{3}}.$\n再由 $r^2=O_1A^2=DA^2-DO_1^2=2-\\frac{1}{3}=\\frac{5}{3}$，得等边三角形边长平方 $a^2=3r^2=5$，面积 $S=\\frac{\\sqrt{3}}{4}a^2=\\frac{5\\sqrt{3}}{4}$！",
        prosAndCons: "彻底免去判断球心在底面内侧还是外侧，直接用直径圆周角 $90^\\circ$ 一步出高。",
        visualLinks: [
          {
            label: "外接球模型实验室",
            route: "/solid-ball-models",
            usageTip: "在轴截面大圆内验证 $\\mathrm{Rt}\\triangle DAD'$ 的射影关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "直径所对圆周角为直角与射影定理",
              textbookModule: "必修第二册 · 第八章 外接球轴截面",
              coreIdea: "直径 $DD'=2R$ 所对直角三角形中，直角边平方等于它在斜边上的射影乘斜边。",
              relatedRoute: "/solid-ball-models",
              relatedRouteLabel: "打开外接球模型实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（空间 → 平面大圆）：把正三棱锥外接球压平为 $\\mathrm{Rt}\\triangle DAD'$，免除讨论球心位置。",
          ],
          disguises: [
            "无需先判 $OO_1=R-h$ 还是 $h-R$，射影定理对两者完全通用！",
          ],
        },
        conditionTable: [
          {
            signal: "正三棱锥内接于半径 $R=\\sqrt{3}$ 的球",
            triggeredModel: "大圆截面 $\\mathrm{Rt}\\triangle DAD'$",
            hiddenTrap: "直径是 $2R=2\\sqrt{3}$ 而不是 $R=\\sqrt{3}$。",
            firstAction: "写出射影定理 $DA^2=DO_1\\cdot 2R$。",
          },
          {
            signal: "求等边 $\\triangle ABC$ 面积",
            triggeredModel: "正弦定理 $a=2r\\sin 60^\\circ=\\sqrt{3}r$",
            hiddenTrap: "平方得 $a^2=3r^2$，别漏系数 $3$。",
            firstAction: "由 $r^2=\\frac{5}{3}$ 得 $a^2=5$，面积 $\\frac{5\\sqrt{3}}{4}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "构造大圆直径 $DD'$ 并套射影定理求高 $h$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用直径所对圆周角为直角，无需讨论球心落在棱锥内部还是外部，一行得出 $h$。",
            derivation:
              "由 $DA^2=DO_1\\cdot 2R$ 得 $2=2\\sqrt{3}h\\implies h=\\frac{1}{\\sqrt{3}}$。",
          },
          {
            id: "alt-step-2",
            title: "求底面外接圆半径平方并算面积",
            scorePoint: "收尾计算",
            derivation:
              "$r^2=DA^2-h^2=2-\\frac{1}{3}=\\frac{5}{3}$，$a^2=3r^2=5$，故 $S_{\\triangle ABC}=\\frac{\\sqrt{3}}{4}a^2=\\frac{5\\sqrt{3}}{4}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "先求半径",
        prompt:
          "由球的体积 $4\\sqrt{3}\\pi$ 先算出球半径 $R$，再和侧棱长 $DA=\\sqrt{2}$ 比一比大小：球心 $O$ 是在棱锥高 $DO_1$ 内部还是延长线上？",
      },
      {
        level: 2,
        stage: "双勾股消元",
        prompt:
          "设高 $h=DO_1$、底面外接圆半径 $r=O_1A$，写下 $h^2+r^2=2$ 和 $(R-h)^2+r^2=R^2$。把第二式展开后，别忘了 $R^2$ 会抵消！",
      },
      {
        level: 3,
        stage: "转化面积",
        prompt:
          "算出 $r^2=\\frac{5}{3}$ 后，利用等边三角形 $r=\\frac{\\sqrt{3}}{3}a$ 得到 $a^2=3r^2$，代入面积公式 $\\frac{\\sqrt{3}}{4}a^2$。",
      },
    ],
    microVariant: {
      title: "验证侧棱公式 2Rh = DA²",
      statement:
        "在任意正棱锥外接球中，记球半径为 $R$、高为 $h$、侧棱长为 $l$。",
      oralRequirement:
        "只需口述：为什么不管球心在 $DO_1$ 内部还是延长线上，恒有 $2Rh=l^2$？",
      referenceApproach:
        "因为 $OO_1^2=(R-h)^2=(h-R)^2=R^2-2Rh+h^2$，代入 $OO_1^2+r^2=R^2$ 与 $h^2+r^2=l^2$ 均化为 $2Rh=l^2$（即球直径上的射影定理 $l^2=h\\cdot 2R$）。",
    },
  },
  coachScript: {
    openingMessage:
      "正三棱锥外接球的黄金公式其实两行就能推出。先算第一步：球体积为 $4\\sqrt{3}\\pi$，球的半径 $R$ 是多少？",
    checkpoints: [
      {
        id: "q14-26b-cp-1",
        title: "求球半径 R",
        prompt:
          "由 $\\frac{4}{3}\\pi R^3=4\\sqrt{3}\\pi$ 求出的球半径 $R$ 是多少？",
        expectedKeywords: ["√3", "根号3"],
        successFeedback: "秒对！$R=\\sqrt{3}$，而且注意 $DA=\\sqrt{2}<\\sqrt{3}$，所以 $h<R$，球心一定在底面另一侧！",
        diagnostics: {
          missed_condition:
            "记住球的体积公式是 $\\frac{4}{3}\\pi R^3$，不是 $4\\pi R^2$。",
          wrong_model:
            "先约掉 $\\pi$ 和 $4$，直接解 $R^3=3\\sqrt{3}$。",
          tool_conversion_stuck:
            "$3\\sqrt{3}=(\\sqrt{3})^2\\cdot\\sqrt{3}=(\\sqrt{3})^3$，开三次方得多少？",
          calculation_slip:
            "核对一下：$(\\sqrt{3})^3=3\\sqrt{3}$，所以 $R=\\sqrt{3}$。",
        },
      },
      {
        id: "q14-26b-cp-2",
        title: "消元求高 h 与底面面积",
        prompt:
          "把 $(R-h)^2+r^2=R^2$ 展开并代入 $h^2+r^2=2$，算出的高 $h$ 和 $\\triangle ABC$ 面积各是多少？",
        expectedKeywords: ["1/√3", "√3/3", "5√3/4", "5/3"],
        successFeedback: "通关！$2Rh=2\\implies h=\\frac{1}{\\sqrt{3}}$，$r^2=\\frac{5}{3}$，$a^2=5$，面积 $\\frac{5\\sqrt{3}}{4}$！",
        diagnostics: {
          missed_condition:
            "注意 $a$ 是等边三角形边长，外接圆半径 $r=\\frac{\\sqrt{3}}{3}a$，所以 $a^2=3r^2$。",
          wrong_model:
            "不用把 $h$ 写成根式代进平方，直接展开 $(R-h)^2+r^2=R^2$ 把 $h^2+r^2$ 整体换成 $2$。",
          tool_conversion_stuck:
            "展开得 $2Rh=h^2+r^2=2$，代入 $R=\\sqrt{3}$ 解出 $h$，再用 $r^2=2-h^2$？",
          calculation_slip:
            "检查面积：$a^2=3\\times\\frac{5}{3}=5$，$S=\\frac{\\sqrt{3}}{4}a^2=\\frac{5\\sqrt{3}}{4}$。",
        },
      },
    ],
    closingSummary: [
      "正棱锥外接球永远先画轴截面直角三角形，列出双勾股 $h^2+r^2=l^2$ 与 $(R-h)^2+r^2=R^2$。",
      "把两式展开合并立刻得神公式 $2Rh=l^2$，全程零根号。",
      "等边三角形记住 $a^2=3r^2$，再套 $\\frac{\\sqrt{3}}{4}a^2$ 一步出面积。",
    ],
    variantQuestion:
      "在任意正棱锥外接球中，请口述为什么不管球心在 $DO_1$ 内部还是延长线上，恒有 $2Rh=l^2$？",
  },
};
