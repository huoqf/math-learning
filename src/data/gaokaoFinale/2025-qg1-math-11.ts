/**
 * @file src/data/gaokaoFinale/2025-qg1-math-11.ts
 * @description 2025 年全国一卷数学第 11 题（6 分，多选小压轴 · 三角恒等变换与解三角形）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_11: FinaleProblem = {
  id: "2025-qg1-math-11",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 11,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "三角二倍角降幂锁直角与三角形边长正弦和",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 恒等变换与解三角形",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 必修第二册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 6–7 页",
  stem: [
    "已知 $\\triangle ABC$ 的内角 $A,B,C$ 满足 $\\cos 2A+\\cos 2B+2\\sin C=2$，$S_{\\triangle ABC}=\\frac{1}{4}$，$\\cos A\\cos B\\sin C=\\frac{1}{4}$，则（ ）",
    "A. $\\sin C=\\sin^2 A+\\sin^2 B$",
    "B. $AC^2+BC^2=3$",
    "C. $AB=\\sqrt{2}$",
    "D. $\\sin A+\\sin B=\\frac{\\sqrt{6}}{2}$",
  ].join("\n"),
  officialAnswer: "ACD。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：反证法严密锁死 $A+B=\\frac{\\pi}{2}$（即 $C=\\frac{\\pi}{2}$），再由面积公式解得 $AB=\\sqrt{2}$、$AC^2+BC^2=2$、$\\sin A+\\sin B=\\frac{\\sqrt{6}}{2}$。",
  deconstruction: {
    primaryMethodLabel: "二倍角降幂 + 锐角反证锁定直角 C=π/2",
    visualLinks: [
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip: "巩固二倍角余弦降幂与两角和正弦公式。",
        isDedicatedAnimation: false,
      },
      {
        label: "解三角形实验室",
        route: "/triangle-solve",
        usageTip: "代入直角三角形三边验证面积与斜边长。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "二倍角余弦降幂公式",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "$\\cos 2A=1-2\\sin^2 A$，$\\cos 2B=1-2\\sin^2 B$，代入题设立刻消去常数 $2$ 得到 $\\sin^2 A+\\sin^2 B=\\sin C$。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
        {
          name: "两角和正弦拆项与锐角反证法",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "把 $\\sin C=\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$ 移项成 $\\sin A(\\sin A-\\cos B)+\\sin B(\\sin B-\\cos A)=0$，结合 $A,B$ 为锐角反证出 $A+B=\\frac{\\pi}{2}$！",
          relatedRoute: "/trig-identity",
          relatedRouteLabel: "打开三角恒等式实验室",
        },
        {
          name: "直角三角形面积与正弦定理",
          textbookModule: "必修第二册 · 第六章 解三角形",
          coreIdea:
            "确定 $C=\\frac{\\pi}{2}$ 后，$S=\\frac{1}{2}ab=\\frac{1}{2}c^2\\sin A\\cos A=\\frac{1}{4}$，结合 $\\cos A\\cos B\\sin C=\\sin A\\cos A=\\frac{1}{4}$ 一眼求出 $c=\\sqrt{2}$。",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（二倍角 → 选项 A）：消常数 $2$ 直接拿到 $\\sin^2 A+\\sin^2 B=\\sin C$。",
        "接口 2（诱导互补 → 锁死 $C=\\frac{\\pi}{2}$）：由 $\\cos A\\cos B\\sin C=\\frac{1}{4}>0$ 知 $A,B$ 均为锐角，若 $A+B\\neq\\frac{\\pi}{2}$ 则 $\\sin A-\\cos B$ 与 $\\sin B-\\cos A$ 严格同号，无法相加为 $0$！",
        "接口 3（直角退化 → 一秒算全 B/C/D）：$C=\\frac{\\pi}{2}$ 让 $\\cos B=\\sin A$，从而 $\\sin A\\cos A=\\frac{1}{4}$ 且 $AC^2+BC^2=AB^2=c^2=2$。",
      ],
      disguises: [
        "表面复杂：三个等式看着很难联立求解，其实第二个等式 $\\cos A\\cos B\\sin C=\\frac{1}{4}>0$ 首先排除了钝角 $A,B$，为反证 $A+B=\\frac{\\pi}{2}$ 铺平了道路。",
      ],
    },
    conditionTable: [
      {
        signal: "$\\cos 2A+\\cos 2B+2\\sin C=2$",
        triggeredModel: "余弦二倍角降幂",
        hiddenTrap: "用 $1-2\\sin^2 x$ 而不是 $2\\cos^2 x-1$，才能刚好对齐选项 A 的 $\\sin^2$。",
        firstAction: "展开为 $2-2(\\sin^2 A+\\sin^2 B)+2\\sin C=2$，即 $\\sin^2 A+\\sin^2 B=\\sin C$。",
      },
      {
        signal: "$\\cos A\\cos B\\sin C=\\frac{1}{4}>0$",
        triggeredModel: "内角符号约束（锐角判定）",
        hiddenTrap: "三角形最多一个钝角，故 $\\cos A\\cos B>0$ 说明 $A,B$ 必同为锐角！",
        firstAction: "结合 $\\sin A(\\sin A-\\cos B)+\\sin B(\\sin B-\\cos A)=0$ 反证 $A+B=\\frac{\\pi}{2}$。",
      },
      {
        signal: "$C=\\frac{\\pi}{2}$，$\\sin A\\cos A=\\frac{1}{4}$，$S=\\frac{1}{4}$",
        triggeredModel: "直角三角形面积 + 完全平方",
        hiddenTrap: "别忘了 $\\sin A+\\sin B=\\sin A+\\cos A>0$，开方取正值。",
        firstAction: "由 $\\frac{1}{2}c^2\\sin A\\cos A=\\frac{1}{4}$ 算出 $c^2=2$，再算 $(\\sin A+\\cos A)^2=1+2\\sin A\\cos A$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "二倍角降幂确认 A 并反证锁定 $C=\\frac{\\pi}{2}$",
        scorePoint: "破题核心",
        isDecisiveMove: true,
        motivation:
          "拿到 $\\sin^2 A+\\sin^2 B=\\sin C$ 后，最想做的是把 $\\sin C$ 展开成 $\\sin A\\cos B+\\cos A\\sin B$ 并配成两个因子之和；因为 $A,B$ 均为锐角，利用 $\\sin x$ 在 $(0,\\frac{\\pi}{2})$ 的单调性瞬间就能逼出 $A+B=\\frac{\\pi}{2}$！",
        derivation:
          "由 $\\cos 2A+\\cos 2B+2\\sin C=2$ 及二倍角公式得 $(1-2\\sin^2 A)+(1-2\\sin^2 B)+2\\sin C=2$，化简得\n$\\sin^2 A+\\sin^2 B=\\sin C.$\n故 **A 正确**。\n又 $\\sin C=\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$，移项整理得：\n$\\sin A(\\sin A-\\cos B)+\\sin B(\\sin B-\\cos A)=0.$\n由 $\\cos A\\cos B\\sin C=\\frac{1}{4}>0$ 且 $\\sin C>0$，知 $\\cos A\\cos B>0$。因三角形内角至多一个钝角或直角，故 $A,B\\in\\left(0,\\frac{\\pi}{2}\\right)$。\n- 若 $A+B>\\frac{\\pi}{2}$，则 $A>\\frac{\\pi}{2}-B>0$ 且 $B>\\frac{\\pi}{2}-A>0$，由正弦在 $(0,\\frac{\\pi}{2})$ 递增得 $\\sin A>\\cos B,\\,\\sin B>\\cos A$，左边两项均正，矛盾；\n- 若 $A+B<\\frac{\\pi}{2}$，同理左边两项均负，矛盾。\n因此 $A+B=\\frac{\\pi}{2}$，即 $C=\\frac{\\pi}{2}$。",
      },
      {
        id: "step-2",
        title: "利用直角退化秒判 B、C、D",
        scorePoint: "收尾计算",
        derivation:
          "因 $C=\\frac{\\pi}{2}$，有 $\\sin C=1$、$\\cos B=\\sin A$、$\\sin B=\\cos A$。代入 $\\cos A\\cos B\\sin C=\\frac{1}{4}$ 得 $\\sin A\\cos A=\\frac{1}{4}$。\n又 $S_{\\triangle ABC}=\\frac{1}{2}AC\\cdot BC=\\frac{1}{2}(c\\cos A)(c\\sin A)=\\frac{1}{2}c^2\\cdot\\frac{1}{4}=\\frac{1}{8}c^2=\\frac{1}{4}$，故 $c^2=2$，即 $AB=c=\\sqrt{2}$，**C 正确**。\n由勾股定理得 $AC^2+BC^2=AB^2=c^2=2\\neq 3$，**B 错误**。\n由 $(\\sin A+\\sin B)^2=(\\sin A+\\cos A)^2=1+2\\sin A\\cos A=1+\\frac{1}{2}=\\frac{3}{2}$ 且 $\\sin A+\\sin B>0$，得 $\\sin A+\\sin B=\\frac{\\sqrt{6}}{2}$，**D 正确**。综上选 ACD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-special-angle",
        title: "确定直角后直接求解内角 $A=\\frac{\\pi}{12}$ 验证法",
        perspective: "显式求角 · 全方位核验",
        suitableFor: "objective-fast",
        keyIdea:
          "由 $\\sin A\\cos A=\\frac{1}{4}$ 立刻得 $\\sin 2A=\\frac{1}{2}$，故锐角 $\\{A,B\\}=\\left\\{\\frac{\\pi}{12},\\frac{5\\pi}{12}\\right\\}$！",
        derivation:
          "在锁定 $C=\\frac{\\pi}{2}$ 后，条件 $\\cos A\\cos B\\sin C=\\frac{1}{4}$ 化为 $\\sin A\\cos A=\\frac{1}{4}$，即\n$\\sin 2A=\\frac{1}{2}.$\n因 $A\\in(0,\\frac{\\pi}{2})$，故 $2A=\\frac{\\pi}{6}$ 或 $\\frac{5\\pi}{6}$，即 $A=\\frac{\\pi}{12}$、$B=\\frac{5\\pi}{12}$（或互换）。\n于是直接利用已知特殊角三角值核验：\n- $\\sin\\frac{\\pi}{12}=\\frac{\\sqrt{6}-\\sqrt{2}}{4}$，$\\sin\\frac{5\\pi}{12}=\\frac{\\sqrt{6}+\\sqrt{2}}{4}$；\n- 相加得 $\\sin A+\\sin B=\\frac{2\\sqrt{6}}{4}=\\frac{\\sqrt{6}}{2}$（**D 正确**）；\n- 平方和 $\\sin^2 A+\\sin^2 B=\\frac{8-4\\sqrt{3}+8+4\\sqrt{3}}{16}=1=\\sin C$（**A 正确**）；\n- $S=\\frac{1}{2}c^2\\sin A\\cos A=\\frac{1}{8}c^2=\\frac{1}{4}\\implies c=\\sqrt{2}$（**C 正确**），$AC^2+BC^2=c^2=2$（**B 错**）。选 ACD！",
        prosAndCons: "显式写出 $15^\\circ$ 与 $75^\\circ$ 直角三角形，给所有选项提供具体的几何实体交叉验证。",
        visualLinks: [
          {
            label: "解三角形实验室",
            route: "/triangle-solve",
            usageTip: "直观验证 $15^\\circ\\text{-}75^\\circ\\text{-}90^\\circ$ 斜边 $\\sqrt{2}$ 直角三角形。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "二倍角正弦与 15°/75° 特殊角",
              textbookModule: "必修第一册 · 第五章 三角恒等变换",
              coreIdea: "$\\sin 2A=2\\sin A\\cos A$，且 $\\sin 15^\\circ=\\frac{\\sqrt{6}-\\sqrt{2}}{4}$、$\\sin 75^\\circ=\\frac{\\sqrt{6}+\\sqrt{2}}{4}$。",
              relatedRoute: "/trig-formulas",
              relatedRouteLabel: "打开三角恒等变换实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（乘积 $\\frac{1}{4}$ → 特殊角）：看到 $\\sin A\\cos A=\\frac{1}{4}$ 立刻反应出 $15^\\circ$ 与 $75^\\circ$。",
          ],
          disguises: [
            "注意验证 $\\sin^2 15^\\circ+\\sin^2 75^\\circ=1$ 与 $\\sin 90^\\circ=1$ 完美自洽。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $C=\\frac{\\pi}{2}$ 且 $\\sin A\\cos A=\\frac{1}{4}$",
            triggeredModel: "逆用二倍角 $\\sin 2A=\\frac{1}{2}$",
            hiddenTrap: "互余锐角 $15^\\circ$ 与 $75^\\circ$ 均可对应。",
            firstAction: "写出 $A=\\frac{\\pi}{12},\\,B=\\frac{5\\pi}{12}$。",
          },
          {
            signal: "验证选项 D（$\\sin A+\\sin B$）",
            triggeredModel: "特殊角直接相加",
            hiddenTrap: "分子 $-\\sqrt{2}$ 与 $+\\sqrt{2}$ 抵消，勿算错分母 $4$。",
            firstAction: "算出 $\\frac{2\\sqrt{6}}{4}=\\frac{\\sqrt{6}}{2}$，确认 D 对。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "逆用二倍角锁出 $\\{A,B\\}=\\{\\frac{\\pi}{12},\\frac{5\\pi}{12}\\}$",
            scorePoint: "显式求角",
            isDecisiveMove: true,
            motivation: "利用 $\\sin 2A=2\\sin A\\cos A=\\frac{1}{2}$ 直接求出具体角度，让抽象三角关系变成具体的 $15^\\circ\\text{-}75^\\circ\\text{-}90^\\circ$ 三角形！",
            derivation:
              "由 $\\sin 2A=\\frac{1}{2}$ 与 $A\\in(0,\\frac{\\pi}{2})$ 得 $\\{A,B\\}=\\{\\frac{\\pi}{12},\\frac{5\\pi}{12}\\}$。",
          },
          {
            id: "alt-step-2",
            title: "代入 $15^\\circ,75^\\circ$ 精确值逐项验证 ACD",
            scorePoint: "收尾核验",
            derivation:
              "$\\sin A+\\sin B=\\frac{\\sqrt{6}-\\sqrt{2}}{4}+\\frac{\\sqrt{6}+\\sqrt{2}}{4}=\\frac{\\sqrt{6}}{2}$（D 对）；$c=\\sqrt{2}$（C 对），$AC^2+BC^2=2$（B 错），选 ACD。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰降幂",
        prompt:
          "把 $\\cos 2A+\\cos 2B$ 全用 $1-2\\sin^2$ 替换，常数 $2$ 消掉后立刻验证选项 A！",
      },
      {
        level: 2,
        stage: "锁死直角",
        prompt:
          "把 $\\sin C=\\sin(A+B)$ 展开并移项成 $\\sin A(\\sin A-\\cos B)+\\sin B(\\sin B-\\cos A)=0$。先用 $\\cos A\\cos B\\sin C=\\frac{1}{4}>0$ 确定 $A,B$ 都是锐角，再看 $A+B$ 和 $\\frac{\\pi}{2}$ 的关系！",
      },
      {
        level: 3,
        stage: "秒杀收尾",
        prompt:
          "一旦确认 $C=\\frac{\\pi}{2}$，条件瞬间变成 $\\sin A\\cos A=\\frac{1}{4}$ 和 $\\frac{1}{2}c^2\\sin A\\cos A=\\frac{1}{4}$。依次算 $c$、$AC^2+BC^2$ 和 $(\\sin A+\\cos A)^2$！",
      },
    ],
    microVariant: {
      title: "将条件 S=1/4 改为 S=1/2",
      statement:
        "保持 $\\cos 2A+\\cos 2B+2\\sin C=2$ 与 $\\cos A\\cos B\\sin C=\\frac{1}{4}$ 不变，将面积改为 $S_{\\triangle ABC}=\\frac{1}{2}$。",
      oralRequirement:
        "只需口述：此时角 $C$ 和 $\\sin A+\\sin B$ 会变吗？斜边 $AB$ 变成多少？",
      referenceApproach:
        "角 $C=\\frac{\\pi}{2}$ 与 $\\sin A+\\sin B=\\frac{\\sqrt{6}}{2}$ 均不变；由 $\\frac{1}{8}c^2=\\frac{1}{2}$ 得 $c^2=4$，故斜边 $AB=2$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道多选小压轴的破题钥匙藏在第一个等式里！把 $\\cos 2A+\\cos 2B$ 用 $1-2\\sin^2$ 降幂，得到什么？据此 A 对吗？",
    checkpoints: [
      {
        id: "q11-25a-cp-1",
        title: "二倍角降幂得 A",
        prompt:
          "化简 $\\cos 2A+\\cos 2B+2\\sin C=2$ 得到什么等式？",
        expectedKeywords: ["sin^2 A+sin^2 B=sin C", "sin^2A+sin^2B=sinC", "A"],
        successFeedback: "秒对！$\\sin^2 A+\\sin^2 B=\\sin C$，所以 A 正确！",
        diagnostics: {
          missed_condition:
            "记住选项 A 都是正弦平方，所以选用 $\\cos 2x=1-2\\sin^2 x$。",
          wrong_model:
            "不要用 $\\cos 2x=2\\cos^2 x-1$，直接换正弦消常数 $2$。",
          tool_conversion_stuck:
            "展开 $(1-2\\sin^2 A)+(1-2\\sin^2 B)+2\\sin C=2$，消掉 $2$ 后除以 $-2$？",
          calculation_slip:
            "整理得 $\\sin^2 A+\\sin^2 B=\\sin C$，两边符号都是正的。",
        },
      },
      {
        id: "q11-25a-cp-2",
        title: "反证锁定 C=π/2",
        prompt:
          "将 $\\sin C=\\sin(A+B)$ 展开移项得 $\\sin A(\\sin A-\\cos B)+\\sin B(\\sin B-\\cos A)=0$，结合 $\\cos A\\cos B>0$ 能确定 $C$ 等于多少？",
        expectedKeywords: ["π/2", "90", "直角", "A+B=π/2"],
        successFeedback: "太漂亮了！若 $A+B>\\frac{\\pi}{2}$ 或 $<\\frac{\\pi}{2}$ 都会导致两项同号，故必有 $C=\\frac{\\pi}{2}$！",
        diagnostics: {
          missed_condition:
            "别忘了 $\\cos A\\cos B\\sin C=\\frac{1}{4}>0$ 保证了 $A,B$ 均为锐角！",
          wrong_model:
            "不要去猜具体角度 $\\frac{\\pi}{12}$，先比较 $A$ 和 $\\frac{\\pi}{2}-B$ 的大小。",
          tool_conversion_stuck:
            "在 $(0,\\frac{\\pi}{2})$ 上 $\\cos B=\\sin(\\frac{\\pi}{2}-B)$，若 $A>\\frac{\\pi}{2}-B$ 则 $\\sin A-\\cos B$ 为正还是负？",
          calculation_slip:
            "两项同正或同负都无法相加等于 $0$，所以只能 $A=\\frac{\\pi}{2}-B$，即 $C=\\frac{\\pi}{2}$。",
        },
      },
      {
        id: "q11-25a-cp-3",
        title: "直角退化判 B/C/D",
        prompt:
          "由 $C=\\frac{\\pi}{2}$、$\\sin A\\cos A=\\frac{1}{4}$ 与 $S=\\frac{1}{4}$，分别算出 $AB$、$AC^2+BC^2$ 和 $\\sin A+\\sin B$？",
        expectedKeywords: ["√2", "2", "√6/2", "ACD"],
        successFeedback: "通关！$AB=\\sqrt{2}$（C 对），$AC^2+BC^2=2$（B 错），$\\sin A+\\sin B=\\frac{\\sqrt{6}}{2}$（D 对），选 ACD！",
        diagnostics: {
          missed_condition:
            "直角三角形中 $AC=c\\cos A,\\,BC=c\\sin A$，面积是 $\\frac{1}{2}c^2\\sin A\\cos A$。",
          wrong_model:
            "不用分别解出角 $A,B$，直接对 $\\sin A+\\cos A$ 平方展开即可。",
          tool_conversion_stuck:
            "先由 $\\frac{1}{8}c^2=\\frac{1}{4}$ 算出 $c^2=2$，再算 $(\\sin A+\\cos A)^2=1+2\\cdot\\frac{1}{4}$？",
          calculation_slip:
            "$\\sqrt{\\frac{3}{2}}=\\frac{\\sqrt{6}}{2}$，且 $AC^2+BC^2=c^2=2$ 不是 $3$。",
        },
      },
    ],
    closingSummary: [
      "遇到 $\\cos 2A+\\cos 2B$ 伴随 $\\sin C$，优先用 $1-2\\sin^2$ 降幂消去常数。",
      "内角锐角条件配合 $\\sin A(\\sin A-\\cos B)+\\sin B(\\sin B-\\cos A)=0$ 是锁定直角的经典手法。",
      "算出 $\\sin A\\cos A$ 后，求 $\\sin A+\\cos A$ 永远先平方再开正根。",
    ],
    variantQuestion:
      "如果面积改为 $S=\\frac{1}{2}$，其余条件不变，请口述斜边 $AB$ 变成多少？",
  },
};
