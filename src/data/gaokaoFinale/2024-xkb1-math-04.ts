/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-04.ts
 * @description 2024 年新课标 I 卷数学第 4 题（5 分，单选题 · 两角和差余弦与正切）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_04: FinaleProblem = {
  id: "2024-xkb1-math-04",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 4,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "两角和差余弦展开与齐次比值秒杀法",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 恒等变换",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知 $\\cos(\\alpha+\\beta)=m$，$\\tan\\alpha\\tan\\beta=2$，则 $\\cos(\\alpha-\\beta)=$（ ）",
    "A. $-3m$　　B. $-\\frac{m}{3}$　　C. $\\frac{m}{3}$　　D. $3m$",
  ].join("\n"),
  officialAnswer: "A. $-3m$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 2–3 页双源核对：由 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$ 得 $\\cos(\\alpha-\\beta)=-3m$，选 A。",
  deconstruction: {
    primaryMethodLabel: "弦切互化整体代换法",
    visualLinks: [
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip:
          "对比 $\\cos(\\alpha+\\beta)$ 与 $\\cos(\\alpha-\\beta)$ 仅中间符号相反。",
        isDedicatedAnimation: false,
      },
      {
        label: "同角三角函数关系实验室",
        route: "/trig-identity",
        usageTip:
          "强化 $\\tan\\alpha\\tan\\beta=\\frac{\\sin\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta}$ 的弦切互化技巧。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "两角和差余弦公式与弦切互化",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "把 $\\tan\\alpha\\tan\\beta=2$ 翻译成 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$，视为关于两个积的整体代换。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（整体替换）：无需分别求 $\\alpha$ 和 $\\beta$，直接解出 $\\cos\\alpha\\cos\\beta=-m$ 与 $\\sin\\alpha\\sin\\beta=-2m$。",
      ],
      disguises: [
        "符号易错：$\\cos(\\alpha+\\beta)$ 展开是**减号**，$\\cos(\\alpha-\\beta)$ 展开是**加号**，写反就会误选 B 或 C。",
      ],
    },
    conditionTable: [
      {
        signal: "$\\tan\\alpha\\tan\\beta=2$",
        triggeredModel:
          "弦切互化 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$",
        hiddenTrap: "正切有意义隐含 $\\cos\\alpha\\cos\\beta\\neq 0$。",
        firstAction:
          "写出 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$。",
      },
      {
        signal: "已知 $\\cos(\\alpha+\\beta)=m$，求 $\\cos(\\alpha-\\beta)$",
        triggeredModel: "两角和差余弦公式",
        hiddenTrap: "牢记“余余正正，符号相反”。",
        firstAction:
          "代入 $\\cos\\alpha\\cos\\beta-2\\cos\\alpha\\cos\\beta=m$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "弦切互化代入 $\\cos(\\alpha+\\beta)=m$",
        scorePoint: "第一步",
        isDecisiveMove: true,
        motivation:
          "把 $\\cos\\alpha\\cos\\beta$ 与 $\\sin\\alpha\\sin\\beta$ 看成两个整体，代入 $\\tan\\alpha\\tan\\beta=2$ 立刻消元。",
        derivation:
          "由 $\\tan\\alpha\\tan\\beta=2$ 得 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$。\n代入 $\\cos(\\alpha+\\beta)=\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta=m$ 得：\n$-\\cos\\alpha\\cos\\beta=m\\implies \\cos\\alpha\\cos\\beta=-m,\\quad \\sin\\alpha\\sin\\beta=-2m.$",
      },
      {
        id: "step-2",
        title: "代入 $\\cos(\\alpha-\\beta)$ 得结果",
        scorePoint: "收尾计算",
        derivation:
          "$\\cos(\\alpha-\\beta)=\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta=-m+(-2m)=-3m$，选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-homogeneous-ratio",
        title: "齐次比值一步秒杀法",
        perspective: "齐次结构 · 比例消元",
        suitableFor: "objective-fast",
        timeSavingNote: "一行分式 3 秒出答案，免求中间量。",
        keyIdea:
          "直接把 $\\cos(\\alpha-\\beta)$ 与 $\\cos(\\alpha+\\beta)$ 作商，分子分母同除 $\\cos\\alpha\\cos\\beta$ 瞬间化成仅含 $\\tan\\alpha\\tan\\beta$ 的式子！",
        derivation:
          "若 $m=0$，则 $\\cos\\alpha\\cos\\beta=\\sin\\alpha\\sin\\beta$，与 $\\tan\\alpha\\tan\\beta=2$ 矛盾，故 $m\\neq 0$。作比值并上下同除 $\\cos\\alpha\\cos\\beta\\neq 0$：\n$\\frac{\\cos(\\alpha-\\beta)}{\\cos(\\alpha+\\beta)}=\\frac{\\cos\\alpha\\cos\\beta+\\sin\\alpha\\sin\\beta}{\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta}=\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}=\\frac{1+2}{1-2}=-3.$\n故 $\\cos(\\alpha-\\beta)=-3\\cos(\\alpha+\\beta)=-3m$，选 A。",
        prosAndCons:
          "零中间变量，结构极其优美，是高考“齐次化求比”的教科书范例。",
        visualLinks: [
          {
            label: "三角恒等变换实验室",
            route: "/trig-formulas",
            usageTip:
              "观察 $\\frac{\\cos(\\alpha-\\beta)}{\\cos(\\alpha+\\beta)}=\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "三角齐次分式切化公式",
              textbookModule: "必修第一册 · 第五章 三角恒等变换",
              coreIdea:
                "$\\frac{\\cos(\\alpha-\\beta)}{\\cos(\\alpha+\\beta)}=\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$。",
              relatedRoute: "/trig-formulas",
              relatedRouteLabel: "打开三角恒等变换实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（直接作商）：免去分别求出 $\\cos\\alpha\\cos\\beta$ 与 $\\sin\\alpha\\sin\\beta$。",
          ],
          disguises: ["注意分母是 $1-2=-1$，别算成 $2-1=+1$。"],
        },
        conditionTable: [
          {
            signal:
              "出现 $\\cos(\\alpha+\\beta)$、$\\cos(\\alpha-\\beta)$ 与 $\\tan\\alpha\\tan\\beta$",
            triggeredModel: "齐次作商同除 $\\cos\\alpha\\cos\\beta$",
            hiddenTrap: "正切有意义自动确保 $\\cos\\alpha\\cos\\beta\\neq 0$。",
            firstAction:
              "写出比值 $\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$。",
          },
          {
            signal: "代入 $\\tan\\alpha\\tan\\beta=2$",
            triggeredModel: "分式计算",
            hiddenTrap: "$\\frac{1+2}{1-2}=-3$。",
            firstAction: "乘回 $m$ 得 $-3m$，选 A。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "构造齐次比值并上下同除 $\\cos\\alpha\\cos\\beta$",
            scorePoint: "齐次秒杀",
            isDecisiveMove: true,
            motivation:
              "利用分子分母都是“余余”和“正正”的同阶齐次结构，直接把比值写成正切积。",
            derivation:
              "$\\frac{\\cos(\\alpha-\\beta)}{\\cos(\\alpha+\\beta)}=\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$。",
          },
          {
            id: "alt-step-2",
            title: "代入 $\\tan\\alpha\\tan\\beta=2$ 得结果",
            scorePoint: "收尾计算",
            derivation:
              "比值为 $\\frac{1+2}{1-2}=-3$，故 $\\cos(\\alpha-\\beta)=-3m$，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "展开公式",
        prompt:
          "把 $\\cos(\\alpha+\\beta)$ 和 $\\cos(\\alpha-\\beta)$ 都展开，哪一项是减号、哪一项是加号？",
      },
      {
        level: 2,
        stage: "弦切互化",
        prompt:
          "用 $\\tan\\alpha\\tan\\beta=2$ 得到 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$，代进 $\\cos(\\alpha+\\beta)=m$！",
      },
      {
        level: 3,
        stage: "齐次秒算",
        prompt:
          "试着直接算 $\\frac{\\cos(\\alpha-\\beta)}{\\cos(\\alpha+\\beta)}=\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$ 核对符号！",
      },
    ],
    microVariant: {
      title: "将 $\\tan\\alpha\\tan\\beta=2$ 改为 $\\frac{1}{2}$",
      statement:
        "若 $\\cos(\\alpha+\\beta)=m$，$\\tan\\alpha\\tan\\beta=\\frac{1}{2}$。",
      oralRequirement: "只需口述：此时 $\\cos(\\alpha-\\beta)$ 等于多少？",
      referenceApproach:
        "代入 $\\frac{1+1/2}{1-1/2}=3$，故 $\\cos(\\alpha-\\beta)=3m$。",
    },
  },
  coachScript: {
    openingMessage:
      "别去拆单角！把 $\\cos(\\alpha\\pm\\beta)$ 展开后，用 $\\tan\\alpha\\tan\\beta=2$ 整体代换或作比，答案是多少？",
    checkpoints: [
      {
        id: "q04-24a-cp-1",
        title: "求 $\\cos(\\alpha-\\beta)$",
        prompt: "写出展开比值或中间量，并给出最终选项。",
        expectedKeywords: ["-3m", "A"],
        successFeedback:
          "漂亮！$\\frac{1+2}{1-2}=-3$，故 $\\cos(\\alpha-\\beta)=-3m$，选 A！",
        diagnostics: {
          missed_condition:
            "正切乘积为 $2$ 隐含 $\\cos\\alpha\\cos\\beta\\neq 0$，可放心作齐次变形。",
          wrong_model:
            "将 $\\cos\\alpha\\cos\\beta$ 与 $\\sin\\alpha\\sin\\beta$ 当作整体，直接利用 $\\sin\\alpha\\sin\\beta=2\\cos\\alpha\\cos\\beta$。",
          tool_conversion_stuck:
            "用 $\\frac{\\cos(\\alpha-\\beta)}{\\cos(\\alpha+\\beta)}=\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$ 代入 $2$ 试试？",
          calculation_slip:
            "注意 $\\cos(\\alpha+\\beta)$ 中间是减号，所以分母是 $1-2=-1$，结果是 $-3m$。",
        },
      },
    ],
    closingSummary: [
      "见到 $\\cos(\\alpha\\pm\\beta)$ 与 $\\tan\\alpha\\tan\\beta$ 同框，立刻启动齐次比值 $\\frac{1+\\tan\\alpha\\tan\\beta}{1-\\tan\\alpha\\tan\\beta}$。",
      "牢记余弦和差公式“余余正正，符号相反”。",
      "整体代换免求单角是三角恒等变换的第一高频思维。",
    ],
    variantQuestion:
      "若将 $\\tan\\alpha\\tan\\beta$ 改为 $\\frac{1}{2}$，请口述 $\\cos(\\alpha-\\beta)$ 等于多少？",
  },
};
