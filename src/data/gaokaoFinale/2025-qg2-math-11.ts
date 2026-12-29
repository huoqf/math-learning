/**
 * @file src/data/gaokaoFinale/2025-qg2-math-11.ts
 * @description 2025 年全国二卷数学第 11 题（6 分，多选小压轴 · 双曲线渐近线与焦点圆）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_11: FinaleProblem = {
  id: "2025-qg2-math-11",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 11,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "双曲线渐近线交焦点圆与离心率四边形面积",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线渐近线与圆",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 6–7 页",
  stem: [
    "双曲线 $C:\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\,(a>0,b>0)$ 的左、右焦点为 $F_1,F_2$，左、右顶点分别为 $A_1,A_2$。以 $F_1F_2$ 为直径的圆与曲线 $C$ 的一条渐近线交于 $M,N$ 两点，且 $\\angle NA_1M=\\frac{5\\pi}{6}$，则（ ）",
    "A. $\\angle A_1MA_2=\\frac{\\pi}{6}$",
    "B. $|MA_1|=2|MA_2|$",
    "C. $C$ 的离心率为 $\\sqrt{13}$",
    "D. 当 $a=\\sqrt{2}$ 时，四边形 $NA_1MA_2$ 的面积为 $8\\sqrt{3}$",
  ].join("\n"),
  officialAnswer: "ACD。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 7 页解析的 2 处笔误：① 选项 B 中误印 $|MA_1|=\\sqrt{3}|MA_2|$（由 $\\angle A_1MA_2=\\frac{\\pi}{6}$ 应为 $|MA_1|=\\frac{2}{\\sqrt{3}}|MA_2|$）；② 选项 D 中面积式误印 $|MA_1|\\cdot|MA_2|$（应为平行四边形底乘高 $|A_1A_2|\\cdot|MA_2|=2ab=8\\sqrt{3}$）。",
  deconstruction: {
    primaryMethodLabel: "焦点圆联立渐近线 + 直角三角形正切法",
    visualLinks: [
      {
        label: "专属动画：双曲线渐近线交焦点圆",
        route: "/gaokao-finale-visual?id=2025-qg2-math-11",
        usageTip:
          "调节实半轴 $a$ 与渐近线斜率 $b/a$，直观观察平行四边形 $NA_1MA_2$ 的角、边比、离心率与面积。",
        isDedicatedAnimation: true,
      },
      {
        label: "双曲线性质实验室",
        route: "/conic-properties",
        usageTip: "回顾焦点到渐近线的距离恒等于虚半轴 $b$。",
        isDedicatedAnimation: false,
      },
      {
        label: "解三角形实验室",
        route: "/triangle-solve",
        usageTip: "对比平行四边形内 $\\triangle NA_1M$ 的余弦定理与边角关系。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "双曲线渐近线与焦点圆交点坐标",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "以 $F_1F_2$ 为直径的圆方程为 $x^2+y^2=c^2$，与渐近线 $y=\\frac{b}{a}x$ 联立，结合 $a^2+b^2=c^2$ 瞬间得出 $M(a,b)$、$N(-a,-b)$！",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开双曲线性质实验室",
        },
        {
          name: "平行四边形对角互补与直角三角形边角关系",
          textbookModule: "必修第二册 · 第六章 解三角形",
          coreIdea:
            "由 $M(a,b)$ 得 $MA_2\\perp x$ 轴、$NA_1\\perp x$ 轴，四边形 $NA_1MA_2$ 为平行四边形，立刻得 $\\angle A_1MA_2=\\pi-\\frac{5\\pi}{6}=\\frac{\\pi}{6}$。",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（联立圆与渐近线 → 黄金坐标 $(a,b)$）：$x^2+\\frac{b^2}{a^2}x^2=c^2\\implies \\frac{c^2}{a^2}x^2=c^2\\implies x=\\pm a$，于是 $M(a,b)$ 恰好落在右顶点 $A_2(a,0)$ 的正上方！",
        "接口 2（直角三角形正切 → 离心率）：在 $\\mathrm{Rt}\\triangle A_1A_2M$ 中，$\\tan\\frac{\\pi}{6}=\\frac{|A_1A_2|}{|MA_2|}=\\frac{2a}{b}=\\frac{\\sqrt{3}}{3}$，直接算出 $\\frac{b}{a}=2\\sqrt{3}$ 与 $e=\\sqrt{13}$。",
      ],
      disguises: [
        "斜边与直角边混淆（选项 B）：$\\angle A_1MA_2=30^\\circ$ 的**对边**是 $A_1A_2$（不是 $MA_2$！），所以 $|MA_1|=2|A_1A_2|$，而不是 $2|MA_2|$！",
      ],
    },
    conditionTable: [
      {
        signal: "以 $F_1F_2$ 为直径的圆与渐近线交于 $M,N$",
        triggeredModel: "双曲线特征直角三角形 $(a,b,c)$",
        hiddenTrap:
          "直接记住并验证 $M(a,b),\\,N(-a,-b)$，注意 $MA_2\\perp x$ 轴。",
        firstAction:
          "联立 $x^2+y^2=c^2$ 与 $y=\\frac{b}{a}x$ 得 $M(a,b),\\,N(-a,-b)$。",
      },
      {
        signal: "$\\angle NA_1M=\\frac{5\\pi}{6}$",
        triggeredModel: "平行四边形邻角互补 + 直角三角形正切",
        hiddenTrap:
          "$\\angle A_1MA_2=30^\\circ$ 对的是底边 $|A_1A_2|=2a$，邻边是 $|MA_2|=b$。",
        firstAction:
          "写 $\\tan\\frac{\\pi}{6}=\\frac{2a}{b}=\\frac{\\sqrt{3}}{3}$，解得 $b=2\\sqrt{3}a$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "联立焦点圆与渐近线锁死坐标 $M(a,b),\\,N(-a,-b)$",
        scorePoint: "破题核心",
        isDecisiveMove: true,
        motivation:
          "双曲线最核心的几何密码就是“焦点到渐近线的距离为 $b$、原点到交点距离为 $c$”，联立立刻得到 $M$ 与右顶点 $A_2$ 同横坐标，图形瞬间化为极简单的平行四边形！",
        derivation:
          "不妨设渐近线为 $y=\\frac{b}{a}x$（另一条由对称性结论相同）。以 $F_1F_2$ 为直径的圆方程为 $x^2+y^2=c^2$。联立得 $x^2\\left(1+\\frac{b^2}{a^2}\\right)=c^2$，即 $\\frac{c^2}{a^2}x^2=c^2$，解得 $x=\\pm a$。\n不妨取 $M(a,b),\\,N(-a,-b)$。因 $A_1(-a,0),\\,A_2(a,0)$，故 $MA_2\\perp x$ 轴、$NA_1\\perp x$ 轴，且 $|MA_2|=|NA_1|=b$，四边形 $NA_1MA_2$ 是平行四边形。",
      },
      {
        id: "step-2",
        title: "逐项判定 A、B、C、D",
        scorePoint: "收尾计算",
        derivation:
          "**选项 A**：由平行四边形 $NA_1MA_2$ 中 $NA_1\\parallel MA_2$，得 $\\angle A_1MA_2=\\pi-\\angle NA_1M=\\pi-\\frac{5\\pi}{6}=\\frac{\\pi}{6}$，**A 正确**。\n**选项 B**：在 $\\mathrm{Rt}\\triangle A_1A_2M$ 中，$|MA_2|=|MA_1|\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2}|MA_1|$，故 $|MA_1|=\\frac{2}{\\sqrt{3}}|MA_2|\\neq 2|MA_2|$（实际是 $|MA_1|=2|A_1A_2|$），**B 错误**。\n**选项 C**：在 $\\mathrm{Rt}\\triangle A_1A_2M$ 中，$\\tan\\frac{\\pi}{6}=\\frac{|A_1A_2|}{|MA_2|}=\\frac{2a}{b}=\\frac{\\sqrt{3}}{3}$，解得 $\\frac{b}{a}=2\\sqrt{3}$。故离心率 $e=\\sqrt{1+\\frac{b^2}{a^2}}=\\sqrt{1+12}=\\sqrt{13}$，**C 正确**。\n**选项 D**：当 $a=\\sqrt{2}$ 时，$b=2\\sqrt{3}\\cdot\\sqrt{2}=2\\sqrt{6}$。平行四边形 $NA_1MA_2$ 的面积为 $S=|A_1A_2|\\cdot|MA_2|=2a\\cdot b=2\\sqrt{2}\\cdot 2\\sqrt{6}=4\\sqrt{12}=8\\sqrt{3}$，**D 正确**。综上选 ACD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-cosine-law-vector",
        title: "焦点到渐近线距离几何法 + 中线向量法",
        perspective: "几何投影 · 向量模长",
        suitableFor: "all",
        keyIdea:
          "由双曲线焦点到渐近线距离为 $b$ 与圆直径所对圆周角为直角直接定出 $M$ 与 $A_2$ 同横坐标；再用中线向量 $\\overrightarrow{MA_1}+\\overrightarrow{MA_2}=2\\overrightarrow{MO}$ 与余弦定理交叉核验 B、C、D。",
        derivation:
          "由对称性知四边形 $NA_1MA_2$ 为平行四边形，故 $\\angle A_1MA_2=\\pi-\\frac{5\\pi}{6}=\\frac{\\pi}{6}$（**A 正确**）。\n设 $|MA_2|=m,\\,|MA_1|=n$，因 $M$ 在以 $F_1F_2$ 为直径的圆上，故 $|OM|=c$。且过 $M$ 向 $x$ 轴作垂线得直角三角形投影，结合渐近线斜率 $\\frac{b}{a}$ 知 $|MA_2|=b,\\,|OA_2|=a$，即 $MA_2\\perp x$ 轴。\n在 $\\triangle MA_1A_2$ 中用余弦定理：$|A_1A_2|^2=m^2+n^2-2mn\\cos\\frac{\\pi}{6}=m^2+n^2-\\sqrt{3}mn$，又由勾股定理 $n^2=m^2+|A_1A_2|^2$，联立得 $2m^2-\\sqrt{3}mn=0\\implies n=\\frac{2}{\\sqrt{3}}m\\neq 2m$（**B 错误**）。\n再由中线向量公式：$|2\\overrightarrow{MO}|^2=|\\overrightarrow{MA_1}+\\overrightarrow{MA_2}|^2=m^2+n^2+2mn\\cos\\frac{\\pi}{6}$，即\n$4c^2=m^2+\\frac{4}{3}m^2+2m^2=\\frac{13}{3}m^2.$\n结合 $m=b$ 与 $n^2-m^2=4a^2\\implies \\frac{1}{3}m^2=4a^2$，立得 $\\frac{c^2}{a^2}=13\\implies e=\\sqrt{13}$（**C 正确**）。\n面积 $S=2S_{\\triangle MA_1A_2}=mn\\sin\\frac{\\pi}{6}=b\\cdot\\frac{2}{\\sqrt{3}}b\\cdot\\frac{1}{2}=\\frac{b^2}{\\sqrt{3}}=4\\sqrt{3}a^2$，当 $a=\\sqrt{2}$ 时 $S=8\\sqrt{3}$（**D 正确**）。",
        prosAndCons:
          "呼应解析卷方法二/三的余弦定理与中线向量视角，多维度印证 $e=\\sqrt{13}$ 与 $S=8\\sqrt{3}$。",
        visualLinks: [
          {
            label: "专属动画：双曲线渐近线交焦点圆",
            route: "/gaokao-finale-visual?id=2025-qg2-math-11",
            usageTip:
              "对照图中直角 $\\triangle MA_1A_2$ 与原点中线 $OM$ 验证 $4c^2=\\frac{13}{3}b^2$。",
            isDedicatedAnimation: true,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "余弦定理与平行四边形中线向量公式",
              textbookModule: "必修第二册 · 第六章 平面向量与解三角形",
              coreIdea:
                "$|\\overrightarrow{MA_1}+\\overrightarrow{MA_2}|^2=4|\\overrightarrow{MO}|^2=4c^2$。",
              relatedRoute: "/triangle-solve",
              relatedRouteLabel: "打开解三角形实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（中线向量模平方 → 直接出离心率）：$4c^2=\\frac{13}{3}b^2$ 与 $4a^2=\\frac{1}{3}b^2$ 相除秒消 $b^2$！",
          ],
          disguises: [
            "在 $\\triangle MA_1A_2$ 中切记 $n$ 是斜边、$m$ 是直角边，夹角 $\\frac{\\pi}{6}$ 邻边为 $m$。",
          ],
        },
        conditionTable: [
          {
            signal:
              "直角 $\\triangle MA_1A_2$ 中 $\\angle A_1MA_2=\\frac{\\pi}{6}$",
            triggeredModel: "余弦定理 + 勾股定理联立",
            hiddenTrap:
              "$\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2}$，故 $n=\\frac{2}{\\sqrt{3}}m$。",
            firstAction: "联立两式求出 $n:m=2:\\sqrt{3}$ 并排除 B。",
          },
          {
            signal: "$O$ 为 $A_1A_2$ 中点且 $|OM|=c$",
            triggeredModel: "中线向量模平方",
            hiddenTrap:
              "注意左边是 $|2\\overrightarrow{MO}|^2=4c^2$，不是 $c^2$。",
            firstAction:
              "计算 $4c^2=\\frac{13}{3}b^2$，除以 $4a^2=\\frac{1}{3}b^2$ 得 $e=\\sqrt{13}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "联立余弦定理与勾股定理求边比 $|MA_1|:|MA_2|$",
            scorePoint: "边比验算",
            derivation:
              "设 $|MA_2|=m,\\,|MA_1|=n$，由 $n^2-m^2=|A_1A_2|^2=m^2+n^2-\\sqrt{3}mn$ 得 $n=\\frac{2}{\\sqrt{3}}m\\neq 2m$，故 B 错误，且 $4a^2=\\frac{1}{3}m^2$。",
          },
          {
            id: "alt-step-2",
            title: "用中线向量公式直求离心率 $e$ 与面积",
            scorePoint: "向量破题",
            isDecisiveMove: true,
            motivation:
              "利用原点 $O$ 是 $A_1A_2$ 中点且 $|OM|=c$，通过向量和平方直接把 $c^2$ 与 $a^2$ 联系起来。",
            derivation:
              "由 $|\\overrightarrow{MA_1}+\\overrightarrow{MA_2}|^2=|2\\overrightarrow{MO}|^2=4c^2$ 得 $4c^2=\\frac{13}{3}m^2$，结合 $4a^2=\\frac{1}{3}m^2$ 得 $e=\\sqrt{13}$（C 对）；面积 $S=mn\\sin\\frac{\\pi}{6}=4\\sqrt{3}a^2=8\\sqrt{3}$（D 对）。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰联立",
        prompt:
          "把圆 $x^2+y^2=c^2$ 和渐近线 $y=\\frac{b}{a}x$ 联立：利用 $a^2+b^2=c^2$ 算出的 $M,N$ 横坐标是多少？",
      },
      {
        level: 2,
        stage: "识别图形",
        prompt:
          "看到 $M(a,b)$ 和 $A_2(a,0)$ 横坐标相同，四边形 $NA_1MA_2$ 是什么特殊四边形？由此 $\\angle A_1MA_2$ 是多少？",
      },
      {
        level: 3,
        stage: "防坑计算",
        prompt:
          "在 $\\mathrm{Rt}\\triangle A_1A_2M$ 中画清 $30^\\circ$ 的对边（$2a$）和邻边（$b$），分别核对 B、C、D！",
      },
    ],
    microVariant: {
      title: "将∠NA1M 改为 2π/3",
      statement:
        "若将条件 $\\angle NA_1M=\\frac{5\\pi}{6}$ 改为 $\\angle NA_1M=\\frac{2\\pi}{3}$，其余不变。",
      oralRequirement:
        "只需口述：此时 $\\frac{b}{a}$ 与双曲线的离心率 $e$ 会变成多少？",
      referenceApproach:
        "$\\angle A_1MA_2=\\pi-\\frac{2\\pi}{3}=\\frac{\\pi}{3}$，故 $\\tan\\frac{\\pi}{3}=\\frac{2a}{b}=\\sqrt{3}\\implies \\frac{b}{a}=\\frac{2}{\\sqrt{3}}$，离心率 $e=\\sqrt{1+\\frac{4}{3}}=\\frac{\\sqrt{21}}{3}$。",
    },
  },
  coachScript: {
    openingMessage:
      "先抓双曲线的黄金构型：把以 $F_1F_2$ 为直径的圆 $x^2+y^2=c^2$ 和渐近线 $y=\\frac{b}{a}x$ 联立，交点 $M,N$ 的坐标是什么？",
    checkpoints: [
      {
        id: "q11-25b-cp-1",
        title: "联立求交点 M、N",
        prompt: "请写出 $M,N$ 的坐标（用 $a,b$ 表示）。",
        expectedKeywords: ["(a,b)", "(-a,-b)", "a,b"],
        successFeedback:
          "秒对！$M(a,b),\\,N(-a,-b)$，于是 $MA_2\\perp x$ 轴，$NA_1MA_2$ 是平行四边形！",
        diagnostics: {
          missed_condition:
            "圆以 $F_1F_2$ 为直径，所以圆心在原点、半径为 $c$。",
          wrong_model:
            "把 $y=\\frac{b}{a}x$ 直接代进 $x^2+y^2=c^2$，用 $a^2+b^2=c^2$ 约分。",
          tool_conversion_stuck:
            "$x^2\\cdot\\frac{a^2+b^2}{a^2}=c^2\\implies x^2=a^2$，所以 $x=\\pm a$，对应的 $y$ 是多少？",
          calculation_slip: "代入 $y=\\frac{b}{a}x$ 得 $M(a,b),\\,N(-a,-b)$。",
        },
      },
      {
        id: "q11-25b-cp-2",
        title: "判 A/B/C/D",
        prompt:
          "在平行四边形里 $\\angle A_1MA_2=\\frac{\\pi}{6}$（A 对）。由此算出的 $\\frac{b}{a}$、离心率 $e$ 与 $a=\\sqrt{2}$ 时的面积各是多少？",
        expectedKeywords: ["2√3", "√13", "8√3", "ACD"],
        successFeedback:
          "通关！$\\frac{b}{a}=2\\sqrt{3}$，$e=\\sqrt{13}$（C 对），面积 $2ab=8\\sqrt{3}$（D 对），B 错，选 ACD！",
        diagnostics: {
          missed_condition:
            "看清 $30^\\circ$ 的对边是 $|A_1A_2|=2a$，邻边是 $|MA_2|=b$。",
          wrong_model:
            "平行四边形面积直接用底乘高 $|A_1A_2|\\cdot|MA_2|=2ab$。",
          tool_conversion_stuck:
            "由 $\\tan\\frac{\\pi}{6}=\\frac{2a}{b}=\\frac{\\sqrt{3}}{3}$ 解出 $b=2\\sqrt{3}a$，再套 $e=\\sqrt{1+(b/a)^2}$？",
          calculation_slip:
            "$(2\\sqrt{3})^2=12$，$e=\\sqrt{13}$；$a=\\sqrt{2}$ 时 $b=2\\sqrt{6}$，$2ab=8\\sqrt{3}$。",
        },
      },
    ],
    closingSummary: [
      "以双曲线焦点为直径的圆与渐近线的交点永远是 $(\\pm a,\\pm b)$，与顶点垂直对齐。",
      "认出平行四边形 $NA_1MA_2$ 后，邻角互补与底乘高面积 $2ab$ 一秒可用。",
      "直角三角形中务必先标清 $30^\\circ$ 的对边和邻边，避免把 $|MA_1|=2|A_1A_2|$ 错看成 $2|MA_2|$。",
    ],
    variantQuestion:
      "若把 $\\angle NA_1M$ 改为 $\\frac{2\\pi}{3}$，请口述双曲线离心率 $e$ 会变成多少？",
  },
};
