/**
 * @file src/data/gaokaoFinale/2023-xkb2-math-16.ts
 * @description 2023 年新课标 II 卷数学第 16 题（5 分，填空小压轴 · 三角函数水平弦长与相位求值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB2_MATH_16: FinaleProblem = {
  id: "2023-xkb2-math-16",
  subject: "math",
  year: 2023,
  paper: "新课标II卷",
  questionNumber: 16,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "正弦曲线水平弦长定周期与递增零点定相位",
  topic: "trigonometry-vector",
  topicLabel: "三角函数 · 水平弦长与相位求值",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2023-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem:
    "已知函数 $f(x)=\\sin(\\omega x+\\varphi)\\,(\\omega>0)$，$A,B$ 是直线 $y=\\frac{1}{2}$ 与曲线 $y=f(x)$ 在同一波峰两侧的两个相邻交点（$A$ 在上升段、$B$ 在下降段，且曲线在点 $B$ 右侧紧邻的波谷后于 $x=\\frac{2\\pi}{3}$ 处由负变正穿过 $x$ 轴）。若 $|AB|=\\frac{\\pi}{6}$，则 $f(\\pi)=\\underline{\\qquad}$。",
  officialAnswer: "$-\\frac{\\sqrt{3}}{2}$。",
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 3 页图像核对并独立验算：同一波峰两侧 $y=\\frac{1}{2}$ 的相位差为 $\\frac{2\\pi}{3}$，故 $\\omega=4$、$T=\\frac{\\pi}{2}$；由递增零点 $\\left(\\frac{2\\pi}{3},0\\right)$ 得 $\\varphi=2k\\pi-\\frac{8\\pi}{3}$，从而 $f(\\pi)=\\sin\\left(4\\pi-\\frac{8\\pi}{3}\\right)=\\sin\\frac{4\\pi}{3}=-\\frac{\\sqrt{3}}{2}$。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "正弦函数图像伸缩与周期公式",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "把 $y=\\frac{1}{2}$ 在标准正弦曲线同一波峰两侧的相位差 $\\frac{5\\pi}{6}-\\frac{\\pi}{6}=\\frac{2\\pi}{3}$ 映射回 $x$ 轴，直接由 $\\omega|AB|=\\frac{2\\pi}{3}$ 锁出 $\\omega=4$。",
          relatedRoute: "/trig-transform",
          relatedRouteLabel: "打开三角函数图像变换实验室",
        },
        {
          name: "五点作图关键零点与诱导公式",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "从负到正穿过 $x$ 轴的零点对应相位 $2k\\pi$（而非 $\\pi+2k\\pi$），利用整体相位差算 $f(\\pi)$ 甚至不用挑具体 $\\varphi$！",
          relatedRoute: "/trig-identity",
          relatedRouteLabel: "打开诱导公式与对称实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（弦长 $|AB|$ $\\to$ 角频率 $\\omega$）：同一波峰处满足 $\\sin t=\\frac{1}{2}$ 的两角为 $\\frac{\\pi}{6}$ 和 $\\frac{5\\pi}{6}$，相位跨度 $\\frac{2\\pi}{3}=\\frac{1}{3}\\cdot 2\\pi$，即 $|AB|=\\frac{T}{3}$！",
        "接口 2（零点差值 $\\to$ 整体求值）：已知 $x_0=\\frac{2\\pi}{3}$ 是递增零点（相位 $2k\\pi$），直接算 $\\omega\\left(\\pi-\\frac{2\\pi}{3}\\right)=4\\cdot\\frac{\\pi}{3}=\\frac{4\\pi}{3}$，立刻得 $f(\\pi)=\\sin\\frac{4\\pi}{3}=-\\frac{\\sqrt{3}}{2}$！",
      ],
      disguises: [
        "相位多值陷阱：不少同学分不清“由负变正穿过 $x$ 轴”对应的相位是 $2k\\pi$ 还是 $\\pi+2k\\pi$；若误用 $\\pi+2k\\pi$，答案会直接反号变成 $+\\frac{\\sqrt{3}}{2}$！",
      ],
    },
    conditionTable: [
      {
        signal: "$y=\\frac{1}{2}$ 与 $y=\\sin(\\omega x+\\varphi)$ 在同一波峰两侧交于 $A,B$，$|AB|=\\frac{\\pi}{6}$",
        triggeredModel: "标准相位差 $\\Delta(\\omega x+\\varphi)=\\frac{2\\pi}{3}$",
        hiddenTrap: "切勿把 $|AB|$ 误当成半周期 $\\frac{T}{2}$；只有在 $y=0$ 处相邻两交点才相距 $\\frac{T}{2}$，在 $y=\\frac{1}{2}$ 处相距 $\\frac{T}{3}$。",
        firstAction: "写出 $\\frac{5\\pi}{6}-\\frac{\\pi}{6}=\\frac{2\\pi}{3}$，列方程 $\\omega\\cdot\\frac{\\pi}{6}=\\frac{2\\pi}{3}$ 解出 $\\omega=4$。",
      },
      {
        signal: "曲线在 $x=\\frac{2\\pi}{3}$ 处由负变正穿过 $x$ 轴，求 $f(\\pi)$",
        triggeredModel: "递增零点相位为 $2k\\pi$ + 周期平移求值",
        hiddenTrap: "注意必须看清图像在 $\\left(\\frac{2\\pi}{3},0\\right)$ 处是**上升**的（递增零点），对应相位 $2k\\pi$。",
        firstAction: "直接用整体相位差：$f(\\pi)=\\sin\\left[\\omega\\left(\\pi-\\frac{2\\pi}{3}\\right)+2k\\pi\\right]=\\sin\\frac{4\\pi}{3}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由同一波峰两侧弦长 $|AB|=\\frac{\\pi}{6}$ 锁定 $\\omega=4$",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "设 $t=\\omega x+\\varphi$，不需要管 $\\varphi$ 是多少，因为平移不改变水平弦长 $|AB|$！同一波峰两侧高度为 $\\frac{1}{2}$ 的两标准角是 $\\frac{\\pi}{6}$ 和 $\\frac{5\\pi}{6}$，相位差就是 $\\frac{2\\pi}{3}$。",
        derivation:
          "因为 $A,B$ 位于直线 $y=\\frac{1}{2}$ 与正弦曲线同一波峰两侧（$A$ 在上升段，$B$ 在下降段），对应的相位满足\n$\\omega x_A+\\varphi=\\frac{\\pi}{6}+2k_1\\pi,\\qquad \\omega x_B+\\varphi=\\frac{5\\pi}{6}+2k_1\\pi.$\n两式相减得 $\\omega(x_B-x_A)=\\frac{5\\pi}{6}-\\frac{\\pi}{6}=\\frac{2\\pi}{3}$。\n已知 $|AB|=x_B-x_A=\\frac{\\pi}{6}$，故\n$\\omega=\\frac{\\frac{2\\pi}{3}}{\\frac{\\pi}{6}}=4.$\n（最小正周期 $T=\\frac{2\\pi}{4}=\\frac{\\pi}{2}$，验证 $|AB|=\\frac{\\pi}{6}=\\frac{T}{3}$。）",
      },
      {
        id: "step-2",
        title: "利用递增零点 $\\left(\\frac{2\\pi}{3},0\\right)$ 整体相位求 $f(\\pi)$",
        scorePoint: "收尾得解",
        derivation:
          "由题意知曲线在 $x=\\frac{2\\pi}{3}$ 处由负变正穿过 $x$ 轴（即递增零点），故存在 $k\\in\\mathbb{Z}$ 使\n$4\\cdot\\frac{2\\pi}{3}+\\varphi=2k\\pi\\implies \\varphi=2k\\pi-\\frac{8\\pi}{3}.$\n（校验：取 $k=1$ 得 $\\varphi=-\\frac{2\\pi}{3}$，此时 $f(0)=-\\frac{\\sqrt{3}}{2}<0$ 且正在下降，与原图一致。）\n因此\n$f(\\pi)=\\sin\\left(4\\pi+\\varphi\\right)=\\sin\\left(4\\pi+2k\\pi-\\frac{8\\pi}{3}\\right)=\\sin\\frac{4\\pi}{3}=-\\frac{\\sqrt{3}}{2}.$",
        extensionNote:
          "更简洁的周期平移检验：$\\pi-\\frac{2\\pi}{3}=\\frac{\\pi}{3}$，而周期 $T=\\frac{\\pi}{2}$，故 $f(\\pi)=f\\left(\\frac{2\\pi}{3}+\\frac{\\pi}{3}\\right)=\\sin\\left(4\\cdot\\frac{\\pi}{3}\\right)=\\sin\\frac{4\\pi}{3}=-\\frac{\\sqrt{3}}{2}$。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "看懂弦长相位差",
        prompt:
          "在标准曲线 $y=\\sin t$ 上，同一波峰两侧满足 $\\sin t=\\frac{1}{2}$ 的两个角分别是多少？它们的差是多少？",
      },
      {
        level: 2,
        stage: "算出角频率 $\\omega$",
        prompt:
          "相位差 $\\frac{2\\pi}{3}$ 等于 $\\omega|AB|=\\omega\\cdot\\frac{\\pi}{6}$，由此算出 $\\omega$ 和周期 $T$ 各是多少？",
      },
      {
        level: 3,
        stage: "整体相位算 $f(\\pi)$",
        prompt:
          "递增零点 $\\frac{2\\pi}{3}$ 对应相位 $2k\\pi$，直接算 $\\omega\\left(\\pi-\\frac{2\\pi}{3}\\right)$ 的正弦值即可得 $f(\\pi)$！",
      },
    ],
    microVariant: {
      title: "将直线 $y=\\frac{1}{2}$ 改为 $y=\\frac{\\sqrt{2}}{2}$",
      statement:
        "保持同一波峰两侧与递增零点 $x=\\frac{2\\pi}{3}$ 不变，若 $y=\\frac{\\sqrt{2}}{2}$ 截同一波峰的弦长 $|AB|=\\frac{\\pi}{8}$。",
      oralRequirement:
        "只需口述：此时相位差是多少？解出的 $\\omega$ 等于多少？",
      referenceApproach:
        "两标准角为 $\\frac{\\pi}{4}$ 与 $\\frac{3\\pi}{4}$，相位差为 $\\frac{\\pi}{2}$，由 $\\omega\\cdot\\frac{\\pi}{8}=\\frac{\\pi}{2}$ 得 $\\omega=4$，与原题相同！",
    },
  },
  coachScript: {
    openingMessage:
      "这道三角函数图像填空题不用硬求唯一 $\\varphi$，抓住“相位差”两步就能算出来！先看直线 $y=\\frac{1}{2}$ 与同一波峰的两交点 $A,B$：标准角分别是 $\\frac{\\pi}{6}$ 和 $\\frac{5\\pi}{6}$，据此算出 $\\omega$ 等于多少？",
    checkpoints: [
      {
        id: "q16-23b-cp-1",
        title: "由弦长 $|AB|$ 求 $\\omega$",
        prompt:
          "请写出两交点的相位差，以及由 $|AB|=\\frac{\\pi}{6}$ 解出的 $\\omega$ 值。",
        expectedKeywords: ["2π/3", "4", "ω=4", "pi/2"],
        successFeedback: "精准！相位差为 $\\frac{2\\pi}{3}$，故 $\\omega=\\frac{2\\pi/3}{\\pi/6}=4$，周期 $T=\\frac{\\pi}{2}$。",
        diagnostics: {
          missed_condition:
            "记住 $A,B$ 是在**同一波峰两侧**的交点，不是跨越波谷的两个交点。",
          wrong_model:
            "水平平移 $\\varphi$ 不影响弦长，直接列 $\\omega|AB|=\\frac{5\\pi}{6}-\\frac{\\pi}{6}$。",
          tool_conversion_stuck:
            "计算 $\\frac{5\\pi}{6}-\\frac{\\pi}{6}=\\frac{2\\pi}{3}$，再除以 $\\frac{\\pi}{6}$？",
          calculation_slip:
            "$\\frac{2\\pi}{3}\\div\\frac{\\pi}{6}=\\frac{2}{3}\\times 6=4$。",
        },
      },
      {
        id: "q16-23b-cp-2",
        title: "利用递增零点求 $f(\\pi)$",
        prompt:
          "已知 $x=\\frac{2\\pi}{3}$ 是由负变正的递增零点（相位 $2k\\pi$），请算出 $f(\\pi)$ 的值。",
        expectedKeywords: ["-√3/2", "4π/3", "-根号3/2"],
        successFeedback: "通关！相位推进 $4\\left(\\pi-\\frac{2\\pi}{3}\\right)=\\frac{4\\pi}{3}$，故 $f(\\pi)=\\sin\\frac{4\\pi}{3}=-\\frac{\\sqrt{3}}{2}$！",
        diagnostics: {
          missed_condition:
            "务必留意是“由负变正”穿过 $x$ 轴，对应相位 $2k\\pi$ 而不是 $\\pi+2k\\pi$。",
          wrong_model:
            "不需要纠结 $\\varphi$ 的具体值，直接用 $f(\\pi)=\\sin\\left[4\\left(\\pi-\\frac{2\\pi}{3}\\right)\\right]$。",
          tool_conversion_stuck:
            "先算 $\\pi-\\frac{2\\pi}{3}=\\frac{\\pi}{3}$，乘 $4$ 得 $\\frac{4\\pi}{3}$，它是第几象限角？",
          calculation_slip:
            "$\\frac{4\\pi}{3}$ 在第三象限，正弦为负：$\\sin\\frac{4\\pi}{3}=-\\sin\\frac{\\pi}{3}=-\\frac{\\sqrt{3}}{2}$。",
        },
      },
    ],
    closingSummary: [
      "正弦曲线与水平线 $y=m$ 同一波峰两侧交点的弦长满足 $\\omega|AB|=\\pi-2\\arcsin m$（本题 $m=\\frac{1}{2}$ 即 $\\frac{2\\pi}{3}$）。",
      "图像零点必须先分辨上升（相位 $2k\\pi$）还是下降（相位 $\\pi+2k\\pi$），防止最后正负反号。",
      "求 $f(x_0)$ 时善用“相对已知关键点的相位差 $\\omega(x_0-x_k)$”，绕开选定 $\\varphi$ 的繁琐步骤。",
    ],
    variantQuestion:
      "若改用直线 $y=\\frac{\\sqrt{2}}{2}$ 截同一波峰且 $|AB|=\\frac{\\pi}{8}$，请口述 $\\omega$ 等于多少？",
  },
};
