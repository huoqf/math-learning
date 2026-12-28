/**
 * @file src/data/gaokaoFinale/2026-qg1-math-16.ts
 * @description 2026 年全国一卷数学第 16 题（15 分，解答大题 · 解三角形、相似与建系多解）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_16: FinaleProblem = {
  id: "2026-qg1-math-16",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 16,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "等腰三角形判定与平行延长线上的线段求解",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 解三角形",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 11–12 页",
  stem: [
    "已知在 $\\triangle ABC$ 中，$AB=3$，$BC=2\\sqrt{3}$，$\\cos B=\\frac{\\sqrt{3}}{3}$。",
    "(1) 求 $\\cos A$；",
    "(2) 设 $D,E$ 两点满足：$D$ 在 $BA$ 的延长线上，$DE\\parallel BC$，$AE\\perp AC$。若 $DE=\\sqrt{6}$，求 $CE$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $\\cos A=\\frac{1}{3}$；",
    "(2) $CE=3\\sqrt{5}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》及本地 PDF 交叉核对并独立验算：$AC=AB=3$，$\\cos A=\\frac{1}{3}$，$AE=6$，$CE=\\sqrt{3^2+6^2}=3\\sqrt{5}$，采分点（6 分 + 9 分）完全吻合。",
  deconstruction: {
    primaryMethodLabel: "余弦定理 + 正弦定理通法",
    visualLinks: [
      {
        route: "/triangle-solve",
        label: "解三角形动态实验室",
        usageTip: "验证两边一夹角确定唯一三角形，观察隐藏等腰边长 $AC=AB=3$。",
      },
      {
        route: "/trig-formulas",
        label: "三角恒等变换实验室",
        usageTip: "对照二倍角公式 $\\cos A=-\\cos 2B=1-2\\cos^2 B$。",
      },
      {
        route: "/vector-linear",
        label: "平面向量共线实验室",
        usageTip: "理解建系另解中用向量共线翻译 $DE\\parallel BC$ 的方法。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "余弦定理与正弦定理解三角形",
          textbookModule: "必修第二册 · 第六章 余弦定理、正弦定理",
          coreIdea:
            "第 (1) 问两边及夹角直接余弦定理求第三边 $AC=3$，再反求 $\\cos A$；第 (2) 问在 $\\triangle ADE$ 中用正弦定理求 $AE$。",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
        {
          name: "平面向量平行与坐标解析法",
          textbookModule: "必修第二册 · 第六章 平面向量的坐标表示",
          coreIdea:
            "题干含现成直角 $AE\\perp AC$，可直接以 $A$ 为原点建系，将 $DE\\parallel BC$ 翻译为向量共线。",
          relatedRoute: "/vector-dot-product",
          relatedRouteLabel: "打开平面向量数量积实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（算出 $AC=3$ → 隐藏等腰三角形）：$AB=AC=3$ 让 $\\angle C=\\angle B$，不仅可用二倍角秒求 $\\cos A$，还能用相似三角形速算第 (2) 问。",
        "接口 2（$DE\\parallel BC$ + $AE\\perp AC$ → 两角互补/互余）：把已知角 $B,A$ 全部传递进 $\\triangle ADE$。",
      ],
      disguises: [
        "点 $E$ 的位置误判：因为 $D$ 在 $BA$ 延长线上且 $DE\\parallel BC$，直线 $AE$ 必须在 $AC$ 下方/上方与平行线相交才能满足 $DE=\\sqrt{6}$；务必确认 $\\angle DAE=\\frac{\\pi}{2}-\\angle BAC$ 而非补角。",
      ],
    },
    conditionTable: [
      {
        signal: "$AB=3,\\,BC=2\\sqrt{3},\\,\\cos B=\\frac{\\sqrt{3}}{3}$",
        triggeredModel: "余弦定理求第三边 $AC$",
        hiddenTrap: "记住 $AC=3$ 恰好等于 $AB=3$，是一个隐藏的等腰三角形！",
        firstAction: "计算 $AC^2=12+9-2\\cdot 2\\sqrt{3}\\cdot 3\\cdot\\frac{\\sqrt{3}}{3}=9$ 得 $AC=3$。",
      },
      {
        signal: "$D$ 在 $BA$ 延长线上，$DE\\parallel BC$，$AE\\perp AC$",
        triggeredModel: "正弦定理 / 延长相似 / 直角建系",
        hiddenTrap: "因 $\\cos A=\\frac{1}{3}>0$，$\\angle BAC$ 为锐角，故 $\\angle DAE=\\frac{\\pi}{2}-\\angle BAC$（或直接建系避开画图误差）。",
        firstAction: "标出 $\\angle ADE=\\pi-B$ 与 $\\angle DAE=\\frac{\\pi}{2}-A$，算出两角正弦值。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：两次应用余弦定理求 $AC=3$ 与 $\\cos A=\\frac{1}{3}$",
        scorePoint: "6 分（评分建议：求 $AC$ 3 分 + 求 $\\cos A$ 3 分）",
        derivation:
          "在 $\\triangle ABC$ 中，设 $a=BC=2\\sqrt{3},\\,c=AB=3,\\,b=AC$。由余弦定理得\n$b^2=a^2+c^2-2ac\\cos B=(2\\sqrt{3})^2+3^2-2\\times 2\\sqrt{3}\\times 3\\times\\frac{\\sqrt{3}}{3}=12+9-12=9,$\n所以 $AC=b=3$。再由余弦定理推论得\n$\\cos A=\\frac{b^2+c^2-a^2}{2bc}=\\frac{3^2+3^2-(2\\sqrt{3})^2}{2\\times 3\\times 3}=\\frac{6}{18}=\\frac{1}{3}.$",
      },
      {
        id: "step-2",
        title: "第 (2) 问：在 $\\triangle ADE$ 中用正弦定理求 $AE$，再由勾股定理求 $CE$",
        scorePoint: "9 分（评分建议：求两角正弦 4 + 求 $AE$ 3 + 求 $CE$ 2）",
        isDecisiveMove: true,
        motivation:
          "$CE$ 是直角三角形 $\\triangle ACE$ 的斜边且 $AC=3$ 已知，因此目标瞬间锁定为求直角边 $AE$——而 $AE$ 正好在已知 $DE=\\sqrt{6}$ 的 $\\triangle ADE$ 中！",
        derivation:
          "因为 $DE\\parallel BC$ 且 $D$ 在 $BA$ 的延长线上，所以 $\\angle ADE=\\pi-B$，从而\n$\\sin\\angle ADE=\\sin(\\pi-B)=\\sin B=\\sqrt{1-\\cos^2 B}=\\sqrt{1-\\frac{1}{3}}=\\frac{\\sqrt{6}}{3}.$\n又因为 $AE\\perp AC$ 且 $B,A,D$ 共线，所以 $\\angle DAE=\\frac{\\pi}{2}-\\angle BAC$，从而\n$\\sin\\angle DAE=\\sin\\left(\\frac{\\pi}{2}-\\angle BAC\\right)=\\cos A=\\frac{1}{3}.$\n在 $\\triangle ADE$ 中，由正弦定理得\n$\\frac{DE}{\\sin\\angle DAE}=\\frac{AE}{\\sin\\angle ADE}\\implies AE=\\frac{\\sqrt{6}\\times\\frac{\\sqrt{6}}{3}}{\\frac{1}{3}}=6.$\n最后在 $\\text{Rt}\\triangle ACE$ 中，由勾股定理得 $CE=\\sqrt{AC^2+AE^2}=\\sqrt{3^2+6^2}=\\sqrt{45}=3\\sqrt{5}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "等腰二倍角 + 延长线相似三角形法",
        perspective: "平面几何相似与二倍角",
        suitableFor: "all",
        timeSavingNote: "第 (1) 问省一次余弦定理，第 (2) 问直接用相似比心算出 $AE=6$，免正弦定理。",
        keyIdea: "抓住隐藏条件 $AC=AB=3$ 得等腰，延长 $CB$ 交 $EA$ 于点 $F$ 构造相似三角形 $\\triangle ADE\\sim\\triangle ABF$。",
        derivation:
          "**(1)** 算出 $AC=3=AB$ 后，知 $\\triangle ABC$ 为等腰三角形，$C=B$，故 $A=\\pi-2B$，由二倍角公式得\n$\\cos A=-\\cos 2B=1-2\\cos^2 B=1-2\\times\\frac{1}{3}=\\frac{1}{3}.$\n**(2)** 延长 $CB$ 与直线 $EA$ 交于点 $F$。在 $\\text{Rt}\\triangle ACF$ 中，$AC=3$，$\\cos C=\\cos B=\\frac{\\sqrt{3}}{3}$，故 $CF=\\frac{AC}{\\cos C}=3\\sqrt{3}$，$AF=\\sqrt{CF^2-AC^2}=3\\sqrt{2}$。\n于是 $BF=CF-BC=3\\sqrt{3}-2\\sqrt{3}=\\sqrt{3}$。因为 $DE\\parallel BF$，所以 $\\triangle ADE\\sim\\triangle ABF$，相似比为 $\\frac{DE}{BF}=\\frac{\\sqrt{6}}{\\sqrt{3}}=\\sqrt{2}$。\n故 $AE=\\sqrt{2}\\cdot AF=\\sqrt{2}\\times 3\\sqrt{2}=6$，在 $\\text{Rt}\\triangle ACE$ 中得 $CE=\\sqrt{3^2+6^2}=3\\sqrt{5}$。",
        prosAndCons:
          "优势是几何美感极强、计算量最小，选填或大题均适用；边界是需要敏锐发现延长线交点 $F$ 并确认 $F$ 在 $CB$ 延长线上（因 $CF=3\\sqrt{3}>2\\sqrt{3}=BC$）。",
        onion: {
          baseModels: [
            {
              name: "等腰三角形二倍角公式",
              textbookModule: "必修第一册 · 第五章 三角恒等变换",
              coreIdea: "由 $AC=AB$ 得 $A=\\pi-2B$，从而 $\\cos A=-\\cos 2B=1-2\\cos^2 B$。",
              relatedRoute: "/trig-formulas",
              relatedRouteLabel: "打开三角恒等变换实验室",
            },
            {
              name: "A 字型相似三角形比例",
              textbookModule: "初中几何 & 高中平面几何综合",
              coreIdea: "由 $DE\\parallel BC$ 延长 $CB$ 交 $EA$ 于 $F$，直接得到 $\\triangle ADE\\sim\\triangle ABF$。",
              relatedRoute: "/triangle-solve",
              relatedRouteLabel: "打开解三角形实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$DE\\parallel BC$ + 延长线）：制造相似三角形，跳过两次三角函数正弦值计算。",
          ],
          disguises: [
            "忽略等腰条件：算出 $AC=3$ 后顺手再套余弦定理公式，其实它和 $AB=3$ 相等！",
          ],
        },
        conditionTable: [
          {
            signal: "算得 $AC=AB=3$",
            triggeredModel: "等腰三角形 + 二倍角公式",
            hiddenTrap: "注意 $\\cos(\\pi-2B)=-\\cos 2B$，负号不能丢。",
            firstAction: "用 $1-2\\cos^2 B$ 一步算出 $\\cos A=\\frac{1}{3}$。",
          },
          {
            signal: "$DE\\parallel BC$ 且 $AE\\perp AC$",
            triggeredModel: "延长 $CB$ 交 $EA$ 于 $F$ 构相似",
            hiddenTrap: "务必算 $CF=3\\sqrt{3}>2\\sqrt{3}=BC$ 确认 $B$ 位于 $C,F$ 之间。",
            firstAction: "算出 $BF=\\sqrt{3}$，用相似比 $\\frac{DE}{BF}=\\sqrt{2}$ 求 $AE=6$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "借等腰与二倍角公式秒求 $\\cos A=\\frac{1}{3}$",
            scorePoint: "二倍角速求",
            derivation:
              "由余弦定理算出 $AC=3=AB$，知 $\\angle C=\\angle B$，故 $A=\\pi-2B$。于是 $\\cos A=-\\cos 2B=1-2\\cos^2 B=1-2\\times\\frac{1}{3}=\\frac{1}{3}$。",
          },
          {
            id: "alt1-step-2",
            title: "延长 $CB$ 交 $EA$ 于 $F$ 用相似比直出 $AE=6$",
            scorePoint: "相似收尾",
            isDecisiveMove: true,
            motivation: "利用平行线构造 A 字型相似，把正弦定理化成心算级别的边长比例。",
            derivation:
              "延长 $CB$ 与直线 $EA$ 交于 $F$。在 $\\text{Rt}\\triangle ACF$ 中，$CF=\\frac{AC}{\\cos C}=3\\sqrt{3}$，$AF=3\\sqrt{2}$，故 $BF=CF-BC=\\sqrt{3}$。由 $DE\\parallel BF$ 得 $\\triangle ADE\\sim\\triangle ABF$，相似比 $\\frac{DE}{BF}=\\frac{\\sqrt{6}}{\\sqrt{3}}=\\sqrt{2}$，故 $AE=\\sqrt{2}\\cdot AF=6$，$CE=\\sqrt{3^2+6^2}=3\\sqrt{5}$。",
          },
        ],
        visualLinks: [
          {
            route: "/triangle-solve",
            label: "解三角形动态实验室",
            usageTip: "观察等腰三角形顶角与底角满足 $A=\\pi-2B$ 的对称关系。",
          },
        ],
      },
      {
        id: "alt-2",
        title: "平面直角坐标系建系向量法（针对第 (2) 问）",
        perspective: "解析几何与向量坐标",
        suitableFor: "free-response-rigorous",
        timeSavingNote: "彻底规避画图看错钝角/锐角位置的风险，计算直接机械化。",
        keyIdea: "利用题干现成直角 $AE\\perp AC$，以 $A$ 为原点建立平面直角坐标系。",
        derivation:
          "以 $A$ 为原点，$\\overrightarrow{AC}$ 为 $x$ 轴正方向，$AE$ 所在直线为 $y$ 轴建立平面直角坐标系。由 (1) 知 $A(0,0),\\,C(3,0)$；因 $AB=3,\\,\\cos A=\\frac{1}{3},\\,\\sin A=\\frac{2\\sqrt{2}}{3}$，可设 $B(1,2\\sqrt{2})$。\n因 $D$ 在 $BA$ 延长线上，设 $D(-t,-2\\sqrt{2}t)\\,(t>0)$，又设 $E(0,y)$。则 $\\overrightarrow{BC}=(2,-2\\sqrt{2})$，$\\overrightarrow{DE}=(t,y+2\\sqrt{2}t)$。\n由 $DE\\parallel BC$ 得 $t\\cdot(-2\\sqrt{2})=2(y+2\\sqrt{2}t)\\implies y=-3\\sqrt{2}t$，故 $\\overrightarrow{DE}=(t,-\\sqrt{2}t)$。\n由 $|\\overrightarrow{DE}|=\\sqrt{t^2+2t^2}=\\sqrt{3}t=\\sqrt{6}$ 解得 $t=\\sqrt{2}$，从而 $y=-6$，即 $E(0,-6)$。故 $CE=\\sqrt{(3-0)^2+(0+6)^2}=\\sqrt{45}=3\\sqrt{5}$。",
        prosAndCons:
          "优势是无需费心判断 $\\angle DAE$ 是锐角还是钝角、零角度推导失误；边界是需要细心处理向量共线方程的正负号。",
        onion: {
          baseModels: [
            {
              name: "平面直角坐标系建系与向量共线",
              textbookModule: "必修第二册 · 第六章 向量的坐标表示",
              coreIdea: "看到现成直角 $AE\\perp AC$ 直接以 $A$ 为原点建系，用向量坐标彻底回避角度画图。",
              relatedRoute: "/vector-linear",
              relatedRouteLabel: "打开平面向量共线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$D$ 在 $BA$ 延长线 → $D=-t\\cdot B$）：单参数 $t>0$ 把点 $D$ 的位置严密锁定在射线上。",
          ],
          disguises: [
            "角度位置歧义：很多同学在画图时拿不准点 $E$ 在 $AC$ 上方还是下方，建系法解出的 $y=-6$ 自动给出唯一正确方位！",
          ],
        },
        conditionTable: [
          {
            signal: "条件含直角 $AE\\perp AC$",
            triggeredModel: "以 $A$ 为原点建系",
            hiddenTrap: "$D$ 在 $BA$ 的延长线上（不是 $AB$ 延长线），故参数 $t>0$ 时 $D=-t\\cdot\\overrightarrow{AB}$。",
            firstAction: "写出 $C(3,0),\\,B(1,2\\sqrt{2}),\\,D(-t,-2\\sqrt{2}t),\\,E(0,y)$。",
          },
          {
            signal: "$DE\\parallel BC$ 且 $|DE|=\\sqrt{6}$",
            triggeredModel: "向量共线方程 + 模长方程",
            hiddenTrap: "解向量共线时交叉相乘别写反符号。",
            firstAction: "先由共线得 $y=-3\\sqrt{2}t$，再由模长 $\\sqrt{3}t=\\sqrt{6}$ 解出 $t=\\sqrt{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "建系并用单参数 $t>0$ 表示点 $D$ 与点 $E$",
            scorePoint: "坐标建模",
            derivation:
              "以 $A$ 为原点、$\\overrightarrow{AC}$ 为 $x$ 轴正方向建系，得 $C(3,0)$；由 $AB=3,\\,\\cos A=\\frac{1}{3}$ 得 $B(1,2\\sqrt{2})$。设 $D(-t,-2\\sqrt{2}t)\\,(t>0),\\,E(0,y)$。",
          },
          {
            id: "alt2-step-2",
            title: "用向量共线与模长方程解出 $E(0,-6)$ 与 $CE$",
            scorePoint: "机械求解",
            isDecisiveMove: true,
            motivation: "不需要判断任何几何角的互补或互余，代数方程自动解出 $y=-6$ 锁定点 $E$ 的唯一位置。",
            derivation:
              "由 $\\overrightarrow{DE}=(t,y+2\\sqrt{2}t)\\parallel\\overrightarrow{BC}=(2,-2\\sqrt{2})$ 得 $-2\\sqrt{2}t=2(y+2\\sqrt{2}t)\\implies y=-3\\sqrt{2}t$，即 $\\overrightarrow{DE}=(t,-\\sqrt{2}t)$。由 $|\\overrightarrow{DE}|=\\sqrt{3}t=\\sqrt{6}$ 得 $t=\\sqrt{2},\\,y=-6$。故 $CE=\\sqrt{3^2+(-6)^2}=3\\sqrt{5}$。",
          },
        ],
        visualLinks: [
          {
            route: "/line-equation",
            label: "直线方程实验室",
            usageTip: "回顾过原点射线参数化与两直线平行斜率相等的代数表示。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "求第三边",
        prompt: "已知 $AB=3,\\,BC=2\\sqrt{3},\\,\\cos B=\\frac{\\sqrt{3}}{3}$，用余弦定理先算出 $AC$ 等于多少？",
      },
      {
        level: 2,
        stage: "几何洞察",
        prompt: "发现 $AC=AB=3$ 是等腰三角形了吗？如何直接用 $\\cos A=-\\cos 2B$ 速算第 (1) 问？",
      },
      {
        level: 3,
        stage: "锁定目标",
        prompt: "在 $\\text{Rt}\\triangle ACE$ 中求斜边 $CE$，只差直角边 $AE$！你打算在 $\\triangle ADE$ 里用正弦定理，还是延长 $CB$ 找相似，还是直接建系？",
      },
    ],
    microVariant: {
      title: "将 $DE=\\sqrt{6}$ 改为 $DE=2\\sqrt{3}$",
      statement: "其余条件不变，把 $DE$ 的长度由 $\\sqrt{6}$ 改为 $2\\sqrt{3}$。",
      oralRequirement: "只需口述：此时 $AE$ 和 $CE$ 会变成多少？",
      referenceApproach:
        "由正弦定理或相似比知 $AE$ 与 $DE$ 成正比，放大 $\\sqrt{2}$ 倍得 $AE=6\\sqrt{2}$，故 $CE=\\sqrt{9+72}=\\sqrt{81}=9$。",
    },
  },
  coachScript: {
    openingMessage:
      "先做第 (1) 问热身：已知 $AB=3,BC=2\\sqrt{3},\\cos B=\\frac{\\sqrt{3}}{3}$，用余弦定理算出 $AC$ 和 $\\cos A$ 各是多少？",
    checkpoints: [
      {
        id: "q16-26a-cp-1",
        title: "求 AC 与 cos A",
        prompt: "写出 $AC$ 的长度以及 $\\cos A$ 的值。",
        expectedKeywords: ["3", "1/3"],
        successFeedback: "漂亮！$AC=3=AB$ 是个隐藏的等腰三角形，$\\cos A=\\frac{1}{3}$，稳拿前 $6$ 分！",
        diagnostics: {
          missed_condition: "算完 $AC=3$ 后顺手留意它等于 $AB=3$，第 (2) 问能省大劲。",
          wrong_model: "已知两边一夹角用余弦定理：$AC^2=AB^2+BC^2-2\\cdot AB\\cdot BC\\cdot\\cos B$。",
          tool_conversion_stuck: "算完 $AC=3$ 后，既可以用余弦定理推论，也可以用 $\\cos A=-\\cos 2B=1-2\\cos^2 B$？",
          calculation_slip: "$2\\cdot 2\\sqrt{3}\\cdot 3\\cdot\\frac{\\sqrt{3}}{3}=12$，所以 $AC^2=9+12-12=9$。",
        },
      },
      {
        id: "q16-26a-cp-2",
        title: "求 AE 与 CE",
        prompt: "第 (2) 问在 $\\triangle ADE$ 中求出 $AE$，再算出最终的斜边 $CE$ 是多少？",
        expectedKeywords: ["6", "3√5", "√45"],
        successFeedback: "满分通关！$AE=6$，$CE=\\sqrt{3^2+6^2}=3\\sqrt{5}$！",
        diagnostics: {
          missed_condition: "注意 $DE\\parallel BC$ 给出 $\\sin\\angle ADE=\\sin B=\\frac{\\sqrt{6}}{3}$，$AE\\perp AC$ 给出 $\\sin\\angle DAE=\\cos A=\\frac{1}{3}$。",
          wrong_model: "想求 $CE$ 只需在 $\\text{Rt}\\triangle ACE$ 中先求直角边 $AE$。",
          tool_conversion_stuck: "套正弦定理 $AE=\\frac{DE\\cdot\\sin\\angle ADE}{\\sin\\angle DAE}$，或者以 $A$ 为原点建系设 $E(0,y)$？",
          calculation_slip: "核对分子：$\\sqrt{6}\\times\\frac{\\sqrt{6}}{3}=2$，再除以 $\\frac{1}{3}$ 得 $AE=6$。",
        },
      },
    ],
    closingSummary: [
      "解三角形算出第三边后立刻瞄一眼有没有等腰或直角，常常藏着二倍角或相似的捷径。",
      "题目给了现成垂直 $AE\\perp AC$ 时，建系用向量共线能彻底避开角度互补互余的画图陷阱。",
      "正弦定理求线段后记得在直角三角形里收尾并化简根式。",
    ],
    variantQuestion:
      "如果把 $DE=\\sqrt{6}$ 改成 $DE=2\\sqrt{3}$，请口述新的 $AE$ 和 $CE$ 各是多少？",
  },
};
