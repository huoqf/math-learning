/**
 * @file src/data/gaokaoFinale/2026-qg2-math-17.ts
 * @description 2026 年全国二卷数学第 17 题（15 分，解答大题 · 解三角形与正余弦定理）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_17: FinaleProblem = {
  id: "2026-qg2-math-17",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 17,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "两角和余弦判钝角与正余弦定理联立求周长",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 解三角形与正余弦定理",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 13–15 页",
  stem: [
    "在 $\\triangle ABC$ 中，已知 $\\cos B=\\frac{3}{4}$，$\\cos^2(A+C)+\\sin A\\sin C=1$。",
    "(1) 证明：$\\triangle ABC$ 为钝角三角形；",
    "(2) 若 $\\triangle ABC$ 面积为 $\\frac{\\sqrt{7}}{4}$，求 $\\triangle ABC$ 的周长。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（求得 $\\sin A\\sin C=\\frac{7}{16}$ 与 $\\cos A\\cos C=-\\frac{5}{16}<0$，故 $A,C$ 中必有一钝角）；",
    "(2) $\\triangle ABC$ 的周长为 $3+\\sqrt{2}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与网传 PDF 第 13–15 页及正式出版真题册《核心卷》第 2-2 页、P018 逐字复核并独立验算：第 (1) 问 6 分，第 (2) 问 9 分（合计 15 分）；验算得 $b=\\sqrt{2},\\,ac=2,\\,a+c=3$（三边为 $1,\\sqrt{2},2$，满足 $1^2+(\\sqrt{2})^2<2^2$ 且 $\\cos B=\\frac{3}{4}$），周长 $3+\\sqrt{2}$ 无误。",
  deconstruction: {
    primaryMethodLabel: "诱导展开判钝角 + 正余弦定理整体配和法",
    visualLinks: [
      {
        label: "解三角形实验室",
        route: "/triangle-solve",
        usageTip: "输入三边 $a=1,b=\\sqrt{2},c=2$ 验证 $\\cos B=\\frac{3}{4}$ 与面积 $\\frac{\\sqrt{7}}{4}$。",
        isDedicatedAnimation: false,
      },
      {
        label: "三角恒等变换实验室",
        route: "/trig-formulas",
        usageTip: "巩固两角和余弦与三角形内角互补变换。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "两角和余弦公式与诱导公式",
          textbookModule: "必修第一册 · 第五章 三角恒等变换",
          coreIdea:
            "利用三角形内角和 $A+C=\\pi-B$ 得 $\\cos(A+C)=-\\cos B$，再展开 $\\cos(A+C)=\\cos A\\cos C-\\sin A\\sin C$ 锁定 $\\cos A\\cos C$ 的符号。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
        {
          name: "同角三角函数基本关系",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "由 $B\\in(0,\\pi)$ 且 $\\cos B=\\frac{3}{4}>0$，直接算出 $\\sin B=\\sqrt{1-\\cos^2 B}=\\frac{\\sqrt{7}}{4}$。",
          relatedRoute: "/trig-identity",
          relatedRouteLabel: "打开同角三角函数实验室",
        },
        {
          name: "正弦定理、余弦定理与面积公式",
          textbookModule: "必修第二册 · 第六章 解三角形",
          coreIdea:
            "由面积求出 $ac=2$，借正弦定理将 $\\frac{b^2}{\\sin^2 B}=\\frac{ac}{\\sin A\\sin C}$ 锁出 $b=\\sqrt{2}$，再用余弦定理整体配出 $(a+c)^2$。",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（诱导公式 → $\\cos A\\cos C<0$）：由 $\\cos^2(A+C)+\\sin A\\sin C=1$ 立刻得到 $\\sin A\\sin C=\\sin^2 B=\\frac{7}{16}$，回代 $\\cos(A+C)=\\cos A\\cos C-\\sin A\\sin C$ 得 $\\cos A\\cos C=-\\frac{5}{16}<0$。",
        "接口 2（正弦积 → 边长 $b$）：第 (1) 问顺手算出的 $\\sin A\\sin C=\\frac{7}{16}$ 不是废料，在第 (2) 问直接与正弦定理联立，把 $b^2=\\frac{ac\\sin^2 B}{\\sin A\\sin C}$ 一行算成 $b=\\sqrt{2}$！",
        "接口 3（整体配 $(a+c)^2$ → 免解单项）：余弦定理写成 $b^2=(a+c)^2-2ac(1+\\cos B)$，根本不需要分别求 $a,c$ 就能算出周长 $a+c+b$。",
      ],
      disguises: [
        "判钝角误区：很多同学算出 $\\cos B=\\frac{3}{4}>0$ 就不知道怎么找钝角；其实只需证 $\\cos A\\cos C<0$（一正一负），就能断定 $A,C$ 中必有一个角在 $\\left(\\frac{\\pi}{2},\\pi\\right)$ 内。",
        "正弦定理变式陷阱：看到 $ac=2$ 和 $\\sin A\\sin C=\\frac{7}{16}$ 时，别忘了 $\\frac{a}{\\sin A}=\\frac{c}{\\sin C}=\\frac{b}{\\sin B}$ 两式相乘得 $\\frac{ac}{\\sin A\\sin C}=\\frac{b^2}{\\sin^2 B}$。",
      ],
    },
    conditionTable: [
      {
        signal: "$\\cos B=\\frac{3}{4}$，$\\cos^2(A+C)+\\sin A\\sin C=1$",
        triggeredModel: "诱导公式 + 两角和余弦展开",
        hiddenTrap: "记住 $\\cos(A+C)=-\\cos B=-\\frac{3}{4}$，展开符号是 $\\cos A\\cos C-\\sin A\\sin C$，别写反加减号。",
        firstAction: "先算 $\\sin A\\sin C=1-\\left(-\\frac{3}{4}\\right)^2=\\frac{7}{16}$，再求 $\\cos A\\cos C=-\\frac{3}{4}+\\frac{7}{16}=-\\frac{5}{16}$。",
      },
      {
        signal: "已知 $S_{\\triangle ABC}=\\frac{\\sqrt{7}}{4}$ 与 $\\sin A\\sin C=\\frac{7}{16}$",
        triggeredModel: "面积公式求 $ac$ + 正弦定理求 $b$",
        hiddenTrap: "面积公式需先由 $B\\in(0,\\pi)$ 算出 $\\sin B=\\frac{\\sqrt{7}}{4}>0$。",
        firstAction: "由 $\\frac{1}{2}ac\\sin B=\\frac{\\sqrt{7}}{4}$ 得 $ac=2$，再由 $b^2=\\frac{ac\\sin^2 B}{\\sin A\\sin C}$ 求 $b$。",
      },
      {
        signal: "已知 $b=\\sqrt{2},\\,ac=2,\\,\\cos B=\\frac{3}{4}$，求周长",
        triggeredModel: "余弦定理整体配 $(a+c)^2$",
        hiddenTrap: "周长是 $a+c+b$，不必解出 $a=1,c=2$（且 $a+c>0$ 要注明舍去负根）。",
        firstAction: "写出 $b^2=(a+c)^2-2ac(1+\\cos B)$，直接解出 $a+c=3$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：算出 $\\sin A\\sin C$ 与 $\\cos A\\cos C<0$ 证钝角",
        scorePoint: "6 分",
        derivation:
          "在 $\\triangle ABC$ 中，$A+C=\\pi-B$，故 $\\cos(A+C)=-\\cos B=-\\frac{3}{4}$。\n由 $\\cos^2(A+C)+\\sin A\\sin C=1$，得\n$\\sin A\\sin C=1-\\left(-\\frac{3}{4}\\right)^2=\\frac{7}{16}.$\n又由两角和的余弦公式 $\\cos(A+C)=\\cos A\\cos C-\\sin A\\sin C$，得\n$\\cos A\\cos C=\\cos(A+C)+\\sin A\\sin C=-\\frac{3}{4}+\\frac{7}{16}=-\\frac{5}{16}<0.$\n因为 $A,C\\in(0,\\pi)$，且 $\\cos A$ 与 $\\cos C$ 异号，所以 $A,C$ 中必有一个角属于 $\\left(\\frac{\\pi}{2},\\pi\\right)$。\n因此 $\\triangle ABC$ 为钝角三角形。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：正弦定理锁出 $b=\\sqrt{2}$，余弦定理配出 $a+c=3$",
        scorePoint: "9 分",
        isDecisiveMove: true,
        motivation:
          "第 (1) 问送出的 $\\sin A\\sin C=\\frac{7}{16}$ 正好和面积公式算出的 $ac=2$ 组成一对“乘积比例”，利用正弦定理两式相乘一秒求出 $b$，再用余弦定理整体配出 $(a+c)^2$ 直接得周长！",
        derivation:
          "因为 $\\cos B=\\frac{3}{4}$ 且 $B\\in(0,\\pi)$，所以 $\\sin B=\\sqrt{1-\\cos^2 B}=\\frac{\\sqrt{7}}{4}$。\n由面积公式 $S_{\\triangle ABC}=\\frac{1}{2}ac\\sin B=\\frac{\\sqrt{7}}{4}$，得 $\\frac{\\sqrt{7}}{8}ac=\\frac{\\sqrt{7}}{4}$，故 $ac=2$。\n由正弦定理 $\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}$，得 $\\frac{b^2}{\\sin^2 B}=\\frac{ac}{\\sin A\\sin C}$，因此\n$b^2=\\frac{ac\\sin^2 B}{\\sin A\\sin C}=\\frac{2\\times\\left(\\frac{\\sqrt{7}}{4}\\right)^2}{\\frac{7}{16}}=2\\implies b=\\sqrt{2}.$\n再由余弦定理得\n$b^2=a^2+c^2-2ac\\cos B=(a+c)^2-2ac(1+\\cos B).$\n代入 $b=\\sqrt{2},\\,ac=2,\\,\\cos B=\\frac{3}{4}$，得 $2=(a+c)^2-4\\times\\frac{7}{4}=(a+c)^2-7$，即 $(a+c)^2=9$。\n因为 $a+c>0$，所以 $a+c=3$。故 $\\triangle ABC$ 的周长为 $a+c+b=3+\\sqrt{2}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-cos-a-plus-c",
        title: "边角互化 + 余弦定理联立方程求边法",
        perspective: "纯代数 · 直接解三边",
        suitableFor: "all",
        keyIdea:
          "拿到 $b=\\sqrt{2}$ 与 $ac=2$ 后，写出 $a^2+c^2=b^2+2ac\\cos B=5$，直接与 $ac=2$ 联立解出三边 $(1,\\sqrt{2},2)$，再用大边对大角直接验证钝角！",
        derivation:
          "由第 (2) 问前两步已得 $ac=2$ 与 $b=\\sqrt{2}$。\n代入余弦定理：$a^2+c^2=b^2+2ac\\cos B=2+4\\times\\frac{3}{4}=5$。\n联立 $\\begin{cases}a^2+c^2=5,\\\\ac=2,\\end{cases}$ 得 $(a+c)^2=a^2+c^2+2ac=5+4=9\\implies a+c=3$（且解得 $\\{a,c\\}=\\{1,2\\}$）。\n于是周长为 $a+c+b=3+\\sqrt{2}$。同时三边平方满足 $1^2+(\\sqrt{2})^2=3<4=2^2$，直观印证最长边对角必为钝角！",
        prosAndCons: "不仅求得周长，还顺手解出全部三边 $1,\\sqrt{2},2$，方便全方位校验第 (1) 问与面积。",
        visualLinks: [
          {
            label: "解三角形实验室",
            route: "/triangle-solve",
            usageTip: "直观绘制三边 $(1,\\sqrt{2},2)$ 验证其为钝角三角形。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "完全平方公式与余弦定理",
              textbookModule: "必修第二册 · 第六章 解三角形",
              coreIdea: "已知 $a^2+c^2$ 与 $ac$ 可同时求出 $a+c$ 与具体边长。",
              relatedRoute: "/triangle-solve",
              relatedRouteLabel: "打开解三角形实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（三边平方检验）：$a^2+b^2=3<c^2=4$ 一眼确认钝角。",
          ],
          disguises: [
            "注意大题第 (1) 问独立无面积条件，不能倒用第 (2) 问的三边数值来证第 (1) 问。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $b=\\sqrt{2},\\,ac=2,\\,\\cos B=\\frac{3}{4}$",
            triggeredModel: "余弦定理求 $a^2+c^2$",
            hiddenTrap: "移项符号：$a^2+c^2=b^2+2ac\\cos B$ 为加号。",
            firstAction: "算出 $a^2+c^2=2+3=5$。",
          },
          {
            signal: "已知 $a^2+c^2=5$ 与 $ac=2$",
            triggeredModel: "配完全平方 $(a+c)^2$ 与 $(a-c)^2$",
            hiddenTrap: "别漏舍去负根 $a+c=-3$。",
            firstAction: "得 $(a+c)^2=9$、$(a-c)^2=1$，求出三边 $1,\\sqrt{2},2$ 与周长 $3+\\sqrt{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用余弦定理求出 $a^2+c^2=5$",
            scorePoint: "转化一步",
            derivation:
              "$a^2+c^2=b^2+2ac\\cos B=2+2\\times 2\\times\\frac{3}{4}=5$。",
          },
          {
            id: "alt-step-2",
            title: "联立 $ac=2$ 求出三边并校验钝角",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用 $a^2+c^2=5, ac=2$ 直接配出 $(a+c)^2=9$ 与 $(a-c)^2=1$，一眼验证三边合法且满足钝角条件。",
            derivation:
              "$a+c=3$，$|a-c|=1$，故 $\\{a,c\\}=\\{1,2\\}$，$b=\\sqrt{2}$。满足 $1^2+(\\sqrt{2})^2<2^2$（确为钝角），周长为 $3+\\sqrt{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "诱导转换",
        prompt:
          "在 $\\triangle ABC$ 中，$A+C=\\pi-B$。把 $\\cos(A+C)$ 换成含 $B$ 的式子后，先算出 $\\sin A\\sin C$ 等于多少？",
      },
      {
        level: 2,
        stage: "符号判钝角",
        prompt:
          "展开 $\\cos(A+C)=\\cos A\\cos C-\\sin A\\sin C$，把已知的 $-\\frac{3}{4}$ 和 $\\frac{7}{16}$ 代进去，看看 $\\cos A\\cos C$ 的正负号说明什么？",
      },
      {
        level: 3,
        stage: "双定理联立",
        prompt:
          "由面积先算出 $ac=2$，把正弦定理 $\\frac{a}{\\sin A}=\\frac{c}{\\sin C}=\\frac{b}{\\sin B}$ 相乘求 $b$，再把余弦定理改写成 $(a+c)^2-2ac(1+\\cos B)$！",
      },
    ],
    microVariant: {
      title: "将三角形面积翻倍为 $\\frac{\\sqrt{7}}{2}$",
      statement:
        "保持 $\\cos B=\\frac{3}{4}$ 与 $\\cos^2(A+C)+\\sin A\\sin C=1$ 不变，将第 (2) 问的面积改为 $\\frac{\\sqrt{7}}{2}$。",
      oralRequirement:
        "只需口述：新三角形与原三角形是什么关系？周长会变成原来的多少倍？",
      referenceApproach:
        "角完全确定（三内角大小不变），面积翻倍相当于相似三角形面积比为 $2$，故边长与周长均变为原来的 $\\sqrt{2}$ 倍，即周长为 $\\sqrt{2}(3+\\sqrt{2})=3\\sqrt{2}+2$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道解三角形大题逻辑非常丝滑！先看第 (1) 问：利用 $A+C=\\pi-B$ 得 $\\cos(A+C)=-\\cos B=-\\frac{3}{4}$，据此算出 $\\sin A\\sin C$ 和 $\\cos A\\cos C$ 各等于多少？",
    checkpoints: [
      {
        id: "q17-26b-cp-1",
        title: "计算 sinAsinC 与 cosAcosC 判钝角",
        prompt:
          "写出 $\\sin A\\sin C$ 和 $\\cos A\\cos C$ 的值，并说明为什么 $\\triangle ABC$ 是钝角三角形。",
        expectedKeywords: ["7/16", "-5/16", "异号", "钝角", "小于0"],
        successFeedback: "全对！$\\sin A\\sin C=\\frac{7}{16}$，$\\cos A\\cos C=-\\frac{5}{16}<0$，所以 $A,C$ 必有一钝角。",
        diagnostics: {
          missed_condition:
            "记住三角形内角均在 $(0,\\pi)$ 内，所以余弦值小于 $0$ 的角一定是钝角。",
          wrong_model:
            "不要盲目去求单个角 $A$ 或 $C$ 的值，只需确定乘积 $\\cos A\\cos C<0$。",
          tool_conversion_stuck:
            "先算 $\\sin A\\sin C=1-\\left(-\\frac{3}{4}\\right)^2$，再代入 $\\cos(A+C)=\\cos A\\cos C-\\sin A\\sin C$？",
          calculation_slip:
            "$\\cos A\\cos C=-\\frac{3}{4}+\\frac{7}{16}=-\\frac{12}{16}+\\frac{7}{16}=-\\frac{5}{16}$，别忘了负号。",
        },
      },
      {
        id: "q17-26b-cp-2",
        title: "正余弦定理联立求周长",
        prompt:
          "由面积算得 $ac=2$。用正弦定理求 $b$，再用余弦定理求 $a+c$，最终周长是多少？",
        expectedKeywords: ["3+√2", "√2+3", "3+根号2"],
        successFeedback: "通关！$b^2=\\frac{2\\times 7/16}{7/16}=2\\implies b=\\sqrt{2}$，$(a+c)^2=2+7=9\\implies a+c=3$，周长为 $3+\\sqrt{2}$！",
        diagnostics: {
          missed_condition:
            "第 (1) 问算出的 $\\sin A\\sin C=\\frac{7}{16}$ 要在第 (2) 问直接复用来求 $b$！",
          wrong_model:
            "不用分别解出 $a$ 和 $c$，把余弦定理写成 $b^2=(a+c)^2-2ac(1+\\cos B)$ 整体求 $a+c$。",
          tool_conversion_stuck:
            "正弦定理两式相乘得到 $b^2=\\frac{ac\\sin^2 B}{\\sin A\\sin C}$，先算出 $b^2$ 等于多少？",
          calculation_slip:
            "代入 $b^2=2,ac=2,\\cos B=\\frac{3}{4}$ 得 $2=(a+c)^2-4\\times\\frac{7}{4}$，所以 $(a+c)^2=9$。",
        },
      },
    ],
    closingSummary: [
      "证明三角形是钝角三角形，除了余弦定理判大边对大角，还可直接证 $\\cos A\\cos C<0$。",
      "题干前问算出的 $\\sin A\\sin C$ 与面积给的 $ac$，通过正弦定理相乘能直接锁出第三边 $b$。",
      "求周长时优先将余弦定理改写成 $(a+c)^2-2ac(1+\\cos B)$ 整体求 $a+c$。",
    ],
    variantQuestion:
      "若保持各角不变、仅把三角形面积翻倍为 $\\frac{\\sqrt{7}}{2}$，请口述周长变成多少？",
  },
};
