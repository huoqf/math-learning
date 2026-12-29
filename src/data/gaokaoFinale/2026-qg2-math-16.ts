/**
 * @file src/data/gaokaoFinale/2026-qg2-math-16.ts
 * @description 2026 年全国二卷数学第 16 题（15 分，立体几何 · 二次线面垂直与线面角）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_16: FinaleProblem = {
  id: "2026-qg2-math-16",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 16,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "三棱锥二次线面垂直证明与平行构造建系求线面角",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 二次线面垂直与线面角",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages:
    "第 10–13 页（网传 PDF 误印为第 17 题重号，已按《核心卷》纠偏为第 16 题）",
  stem: [
    "如图，三棱锥 $A-BCD$ 中，点 $E$ 在棱 $BD$ 上，$AE\\perp DE$，$AE\\perp CE$，$CD\\perp AD$。",
    "(1) 证明：$CD\\perp AB$；",
    "(2) 若 $DE=2$，$BE=1$，$AE=\\sqrt{2}$，$CD=2\\sqrt{3}$，求 $AD$ 与平面 $ABC$ 所成角的正弦值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（两次运用线面垂直的判定定理与性质定理）；",
    "(2) $\\frac{\\sqrt{6}}{3}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-2 页及 P017–018 逐字复核：网传 PDF 第 10–13 页将本题误标为第 17 题重号；新版 PDF 第 13 页已补全最后线面角代入步骤，仍保留题号重号纠偏记录。答案 $\\frac{\\sqrt{6}}{3}$ 与采分点（5 分 + 10 分）经向量法与等体积法双方法独立验算完全吻合。",
  deconstruction: {
    primaryMethodLabel: "平移构造三轴建系向量法",
    visualLinks: [
      {
        label: "空间位置关系实验室",
        route: "/solid-position",
        usageTip: "3D 观察线面垂直判定与性质的链式传递。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间角动态实验室",
        route: "/solid-angle",
        usageTip: "验证法向量与直线方向向量夹角计算线面角正弦值。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间距离实验室",
        route: "/solid-distance",
        usageTip: "辅助理解等体积法求点到平面距离 $h$ 的几何意义。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "线面垂直判定与性质链式传递",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "通过两次“线线垂直 $\\Rightarrow$ 线面垂直 $\\Rightarrow$ 线线垂直”完成从 $AE\\perp$ 平面 $BCD$ 到 $CD\\perp$ 平面 $ABD$ 的接力传递。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
        {
          name: "空间向量法求线面角",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "过 $E$ 作 $EH\\parallel CD$ 构造两两垂直三轴，建立空间直角坐标系后用 $\\sin\\theta=\\frac{|\\vec{n}\\cdot\\overrightarrow{AD}|}{|\\vec{n}||\\overrightarrow{AD}|}$ 求解。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角动态实验室",
        },
        {
          name: "等体积法求点面距（验算双保险）",
          textbookModule: "必修第二册 · 第八章 空间几何体的体积",
          coreIdea:
            "利用 $V_{D-ABC}=V_{C-ABD}$ 算出点 $D$ 到平面 $ABC$ 的距离 $h$，再用 $\\sin\\theta=\\frac{h}{AD}$ 与向量法互相校验。",
          relatedRoute: "/solid-distance",
          relatedRouteLabel: "打开空间距离实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（第一问结论 → 建系垂直基）：第 (1) 问中证得的 $AE\\perp$ 平面 $BCD$ 与 $CD\\perp$ 平面 $ABD$，恰好给出两条现成的垂线方向；过 $E$ 作 $EH\\parallel CD$，三轴两两垂直直接落地！",
        "接口 2（$E$ 为原点 → 全整坐标）：因 $E$ 在线段 $BD$ 上且 $BE=1,DE=2$，以 $E$ 为原点可让 $B,D,A$ 全部落在坐标轴上，向量运算零分数！",
        "接口 3（等体积法交叉验算）：在 $\\triangle ABC$ 中 $AB^2+AC^2=BC^2$ 刚好是直角三角形，等体积法直接算出 $h=2$，迅速核对法向量有没有算错。",
      ],
      disguises: [
        "无现成墙角陷阱：题干没有直接给出从同一顶点出发的三条两两垂直的棱，需要利用第 (1) 问中 $CD\\perp$ 平面 $ABD$ 平移一条 $EH\\parallel CD$ 才凑出标准右手系。",
        "法向量取整技巧：直接令 $z=1$ 会出现 $\\frac{\\sqrt{6}}{2}$，改令 $z=2$ 即可化为 $\\vec{n}=(\\sqrt{6},-2\\sqrt{2},2)$，计算模长更清爽。",
      ],
    },
    conditionTable: [
      {
        signal: "$E$ 在 $BD$ 上，$AE\\perp DE$，$AE\\perp CE$",
        triggeredModel: "线面垂直判定定理（第一轮）",
        hiddenTrap:
          "必须写明 $CE\\cap DE=E$ 且 $CE,DE\\subset$ 平面 $BCD$；注意 $B,E,D$ 共线说明 $CE$ 与 $DE$ 是平面 $BCD$ 内两条相交直线。",
        firstAction:
          "先证 $AE\\perp$ 平面 $BCD$，再由 $CD\\subset$ 平面 $BCD$ 推出 $AE\\perp CD$。",
      },
      {
        signal: "已知 $CD\\perp AD$，要证 $CD\\perp AB$",
        triggeredModel: "线面垂直判定与性质（第二轮）",
        hiddenTrap:
          "不要遗漏 $AE\\cap AD=A$ 与 $AE,AD\\subset$ 平面 $ABD$ 这两个判定条件，否则会扣步骤分。",
        firstAction:
          "合并 $CD\\perp AD$ 与刚证得的 $AE\\perp CD$，推出 $CD\\perp$ 平面 $ABD$，进而得 $CD\\perp AB$。",
      },
      {
        signal:
          "$DE=2,BE=1,AE=\\sqrt{2},CD=2\\sqrt{3}$，求 $AD$ 与平面 $ABC$ 所成角的正弦值",
        triggeredModel: "平行构造三轴建系 + 向量线面角公式",
        hiddenTrap:
          "建系前必须证明三轴两两垂直；代公式求的是**正弦值** $\\sin\\theta=|\\cos\\langle\\vec{n},\\overrightarrow{AD}\\rangle|$，不要误当余弦值。",
        firstAction:
          "过 $E$ 作 $EH\\parallel CD$，以 $E$ 为原点、$EH,ED,EA$ 为 $x,y,z$ 轴写出 $A,B,C,D$ 四点坐标。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：两次线面垂直接力证明 $CD\\perp AB$",
        scorePoint: "5 分",
        derivation:
          "因为 $AE\\perp DE$，$AE\\perp CE$，且 $DE\\cap CE=E$，$DE\\subset$ 平面 $BCD$，$CE\\subset$ 平面 $BCD$，\n所以 $AE\\perp$ 平面 $BCD$。\n又 $CD\\subset$ 平面 $BCD$，故 $AE\\perp CD$。\n因为 $CD\\perp AD$，$AE\\cap AD=A$，且 $AE\\subset$ 平面 $ABD$，$AD\\subset$ 平面 $ABD$，\n所以 $CD\\perp$ 平面 $ABD$。\n又 $AB\\subset$ 平面 $ABD$，因此 $CD\\perp AB$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：平移构造两两垂直建系并求线面角正弦值",
        scorePoint: "10 分",
        isDecisiveMove: true,
        motivation:
          "题面里 $A,B,C,D$ 没有任何一个顶点同时出发三条两两垂直的棱，但第 (1) 问已经白送了 $AE\\perp$ 平面 $BCD$ 和 $CD\\perp$ 平面 $ABD$！只要过 $E$ 作 $EH\\parallel CD$，就能把 $CD$ 平移到 $E$ 点与 $ED,EA$ 拼成标准直角坐标系。",
        derivation:
          "由 (1) 知 $AE\\perp$ 平面 $BCD$，$CD\\perp$ 平面 $ABD$。在平面 $BCD$ 内过点 $E$ 作 $EH\\parallel CD$，则 $EH\\perp$ 平面 $ABD$，从而 $EH,ED,EA$ 两两垂直。\n以 $E$ 为坐标原点，分别以 $\\overrightarrow{EH},\\overrightarrow{ED},\\overrightarrow{EA}$ 的方向为 $x$ 轴、$y$ 轴、$z$ 轴正方向，建立空间直角坐标系 $E-xyz$。\n由 $DE=2,BE=1,AE=\\sqrt{2},CD=2\\sqrt{3}$ 且 $CD\\perp BD$，得各点坐标：\n$E(0,0,0),\\quad B(0,-1,0),\\quad D(0,2,0),\\quad A(0,0,\\sqrt{2}),\\quad C(2\\sqrt{3},2,0).$\n于是 $\\overrightarrow{AD}=(0,2,-\\sqrt{2})$，$\\overrightarrow{AB}=(0,-1,-\\sqrt{2})$，$\\overrightarrow{AC}=(2\\sqrt{3},2,-\\sqrt{2})$。\n设平面 $ABC$ 的法向量为 $\\vec{n}=(x,y,z)$，则\n$\\begin{cases}\\vec{n}\\cdot\\overrightarrow{AB}=-y-\\sqrt{2}z=0,\\\\\\vec{n}\\cdot\\overrightarrow{AC}=2\\sqrt{3}x+2y-\\sqrt{2}z=0.\\end{cases}$\n由第一式得 $y=-\\sqrt{2}z$，代入第二式得 $2\\sqrt{3}x-3\\sqrt{2}z=0$，即 $x=\\frac{\\sqrt{6}}{2}z$。令 $z=2$，取 $\\vec{n}=(\\sqrt{6},-2\\sqrt{2},2)$。\n计算 $|\\vec{n}|=\\sqrt{6+8+4}=3\\sqrt{2}$，$\\left|\\overrightarrow{AD}\\right|=\\sqrt{0+4+2}=\\sqrt{6}$，$\\vec{n}\\cdot\\overrightarrow{AD}=-4\\sqrt{2}-2\\sqrt{2}=-6\\sqrt{2}$。\n设 $AD$ 与平面 $ABC$ 所成角为 $\\theta$，则\n$\\sin\\theta=\\frac{|\\vec{n}\\cdot\\overrightarrow{AD}|}{|\\vec{n}||\\overrightarrow{AD}|}=\\frac{6\\sqrt{2}}{3\\sqrt{2}\\cdot\\sqrt{6}}=\\frac{2}{\\sqrt{6}}=\\frac{\\sqrt{6}}{3}.$",
        extensionNote:
          "几何等体积快速验算：由坐标得 $AB=\\sqrt{3},\\,AC=3\\sqrt{2},\\,BC=\\sqrt{21}$，满足 $AB^2+AC^2=BC^2$，故 $\\triangle ABC$ 是直角三角形且 $S_{\\triangle ABC}=\\frac{3\\sqrt{6}}{2}$。又 $V_{C-ABD}=\\frac{1}{3}S_{\\triangle ABD}\\cdot CD=\\frac{1}{3}\\cdot\\left(\\frac{1}{2}\\cdot 3\\cdot\\sqrt{2}\\right)\\cdot 2\\sqrt{3}=\\sqrt{6}$，由 $V_{D-ABC}=V_{C-ABD}$ 得 $D$ 到平面 $ABC$ 的距离 $h=2$，从而 $\\sin\\theta=\\frac{h}{AD}=\\frac{2}{\\sqrt{6}}=\\frac{\\sqrt{6}}{3}$，完全一致！",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-equal-volume",
        title: "纯几何等体积法求点面距（免求法向量）",
        perspective: "综合几何 · 等体积转换",
        suitableFor: "all",
        keyIdea:
          "直接利用 $V_{D-ABC}=V_{C-ABD}$ 求出点 $D$ 到平面 $ABC$ 的距离 $h=2$，再用 $\\sin\\theta=\\frac{h}{AD}$ 一步收尾！",
        derivation:
          "由 (1) 知 $AE\\perp$ 平面 $BCD$，$CD\\perp$ 平面 $ABD$。\n1. **算三棱锥体积**：$S_{\\triangle ABD}=\\frac{1}{2}BD\\cdot AE=\\frac{1}{2}(2+1)\\sqrt{2}=\\frac{3\\sqrt{2}}{2}$，故\n$V_{C-ABD}=\\frac{1}{3}S_{\\triangle ABD}\\cdot CD=\\frac{1}{3}\\cdot\\frac{3\\sqrt{2}}{2}\\cdot 2\\sqrt{3}=\\sqrt{6}.$\n2. **算 $\\triangle ABC$ 面积**：由勾股定理得 $AB=\\sqrt{BE^2+AE^2}=\\sqrt{3}$，$AD=\\sqrt{DE^2+AE^2}=\\sqrt{6}$，$AC=\\sqrt{AD^2+CD^2}=\\sqrt{6+12}=3\\sqrt{2}$，$BC=\\sqrt{BD^2+CD^2}=\\sqrt{9+12}=\\sqrt{21}$。\n注意到 $AB^2+AC^2=3+18=21=BC^2$，故 $\\angle BAC=90^\\circ$！从而\n$S_{\\triangle ABC}=\\frac{1}{2}AB\\cdot AC=\\frac{1}{2}\\cdot\\sqrt{3}\\cdot 3\\sqrt{2}=\\frac{3\\sqrt{6}}{2}.$\n3. **等体积求点面距与线面角**：设 $D$ 到平面 $ABC$ 的距离为 $h$，由 $\\frac{1}{3}\\cdot\\frac{3\\sqrt{6}}{2}\\cdot h=\\sqrt{6}$ 得 $h=2$。因此\n$\\sin\\theta=\\frac{h}{AD}=\\frac{2}{\\sqrt{6}}=\\frac{\\sqrt{6}}{3}.$",
        prosAndCons: "零建系零法向量方程，尤其适合验证向量法结果是否算错！",
        visualLinks: [
          {
            label: "空间距离实验室",
            route: "/solid-distance",
            usageTip: "直观理解等体积转换 $V_{D-ABC}=V_{C-ABD}$ 求高 $h$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "等体积法求点到平面距离",
              textbookModule: "必修第二册 · 第八章 空间几何体的体积",
              coreIdea:
                "同一三棱锥换底求高：$h=\\frac{3V}{S_{\\text{底}}}$，线面角正弦值 $\\sin\\theta=\\frac{h}{l}$。",
              relatedRoute: "/solid-distance",
              relatedRouteLabel: "打开空间距离实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（三边勾股逆定理）：$AB^2+AC^2=21=BC^2$ 瞬间免除海伦公式，口算 $S_{\\triangle ABC}$。",
          ],
          disguises: [
            "因为第 (1) 问已证 $CD\\perp AB$，且 $AC$ 也是斜边，注意检查直角顶点是 $A$ 不是 $B$。",
          ],
        },
        conditionTable: [
          {
            signal: "已知 $CD\\perp$ 平面 $ABD$ 且 $AE\\perp BD$",
            triggeredModel: "换底算体积 $V_{C-ABD}$",
            hiddenTrap: "底边 $BD=BE+ED=1+2=3$，别漏加 $BE$。",
            firstAction:
              "算出 $V_{C-ABD}=\\frac{1}{3}\\cdot\\frac{3\\sqrt{2}}{2}\\cdot 2\\sqrt{3}=\\sqrt{6}$。",
          },
          {
            signal: "计算 $S_{\\triangle ABC}$",
            triggeredModel: "勾股定理逆定理判直角",
            hiddenTrap:
              "先依次算出 $AB=\\sqrt{3},AC=3\\sqrt{2},BC=\\sqrt{21}$。",
            firstAction:
              "验证 $3+18=21$，得 $S_{\\triangle ABC}=\\frac{3\\sqrt{6}}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "计算三棱锥体积并检验 $\\triangle ABC$ 为直角三角形",
            scorePoint: "核心发现",
            isDecisiveMove: true,
            motivation:
              "利用第 (1) 问现成的垂线 $CD$ 算出体积 $\\sqrt{6}$，再核验三边平方刚好满足 $AB^2+AC^2=BC^2$，瞬间避开法向量计算。",
            derivation:
              "$V_{C-ABD}=\\sqrt{6}$；$AB=\\sqrt{3},AC=3\\sqrt{2},BC=\\sqrt{21}$ 满足 $AB^2+AC^2=BC^2$，故 $S_{\\triangle ABC}=\\frac{3\\sqrt{6}}{2}$。",
          },
          {
            id: "alt-step-2",
            title: "由等体积求高 $h=2$ 并得 $\\sin\\theta$",
            scorePoint: "收尾计算",
            derivation:
              "$h=\\frac{3V_{C-ABD}}{S_{\\triangle ABC}}=\\frac{3\\sqrt{6}}{3\\sqrt{6}/2}=2$，故 $\\sin\\theta=\\frac{h}{AD}=\\frac{2}{\\sqrt{6}}=\\frac{\\sqrt{6}}{3}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问接力",
        prompt:
          "先盯住垂直关系 $AE\\perp DE$ 和 $AE\\perp CE$，它们共同指向 $AE$ 垂直于哪个平面？由此先得到 $AE$ 垂直于哪条棱？",
      },
      {
        level: 2,
        stage: "平移凑墙角",
        prompt:
          "第 (2) 问里 $E$ 在 $BD$ 上且 $AE\\perp$ 平面 $BCD$，同时 $CD\\perp$ 平面 $ABD$。如果过 $E$ 作一条直线平行于 $CD$，哪三条直线就两两垂直了？",
      },
      {
        level: 3,
        stage: "求法向量收尾",
        prompt:
          "写出 $\\overrightarrow{AB}=(0,-1,-\\sqrt{2})$、$\\overrightarrow{AC}=(2\\sqrt{3},2,-\\sqrt{2})$ 后，令法向量 $z=2$ 避开分数，算出 $|\\vec{n}|$ 后别忘了线面角正弦公式是 $\\frac{|\\vec{n}\\cdot\\overrightarrow{AD}|}{|\\vec{n}||\\overrightarrow{AD}|}$！",
      },
    ],
    microVariant: {
      title: "检查若将 $CD$ 改为 $\\sqrt{6}$ 时线面角正弦值",
      statement:
        "保持 $DE=2,BE=1,AE=\\sqrt{2}$ 不变，将第 (2) 问中的 $CD=2\\sqrt{3}$ 改为 $CD=\\sqrt{6}$。",
      oralRequirement:
        "只需口述：点 $C$ 坐标里只有哪一个分量会变？法向量 $\\vec{n}$ 的哪一个分量会相应改变？",
      referenceApproach:
        "只有 $C$ 的 $x$ 坐标变为 $\\sqrt{6}$；$-y-\\sqrt{2}z=0$ 不变故 $y=-\\sqrt{2}z$ 仍不变，仅 $x$ 由 $\\frac{\\sqrt{6}}{2}z$ 变为 $\\frac{\\sqrt{3}}{2}z$（取 $z=2$ 得 $\\vec{n}=(\\sqrt{3},-2\\sqrt{2},2)$），从而 $\\sin\\theta=\\frac{6\\sqrt{2}}{\\sqrt{15}\\cdot\\sqrt{6}}=\\frac{2\\sqrt{5}}{5}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道立体几何大题非常工整！第 (1) 问靠两次线面垂直完成接力：由 $AE\\perp DE$ 和 $AE\\perp CE$ 你能先推出 $AE$ 垂直于哪个平面，进而推出 $AE\\perp CD$ 吗？",
    checkpoints: [
      {
        id: "q16-26b-cp-1",
        title: "二次线面垂直证 $CD\\perp AB$",
        prompt:
          "写出第 (1) 问的关键两步：先由 $AE\\perp DE,AE\\perp CE$ 推出哪个线面垂直？再结合 $CD\\perp AD$ 推出 $CD$ 垂直于哪个平面？",
        expectedKeywords: ["BCD", "ABD", "AE⊥CD", "相交"],
        successFeedback:
          "完全正确！先证 $AE\\perp$ 平面 $BCD$ 得 $AE\\perp CD$，再证 $CD\\perp$ 平面 $ABD$ 得 $CD\\perp AB$。",
        diagnostics: {
          missed_condition:
            "写判定定理时务必补全“两条相交直线在平面内”：$DE\\cap CE=E$ 与 $AE\\cap AD=A$。",
          wrong_model:
            "思路是标准接力链：线线垂直 $\\to$ $AE\\perp$ 面 $BCD$ $\\to$ $AE\\perp CD$ $\\to$ $CD\\perp$ 面 $ABD$ $\\to$ $CD\\perp AB$。",
          tool_conversion_stuck:
            "看 $DE$ 和 $CE$ 都落在底面哪个三角形里？再看 $AE$ 和 $AD$ 共同决定哪个平面？",
          calculation_slip:
            "注意最终要证的是 $CD\\perp AB$，所以第二轮要把 $CD$ 垂直于包含 $AB$ 的平面 $ABD$。",
        },
      },
      {
        id: "q16-26b-cp-2",
        title: "平移 $EH\\parallel CD$ 建系求法向量",
        prompt:
          "过 $E$ 作 $EH\\parallel CD$，以 $E$ 为原点建系得 $B(0,-1,0),D(0,2,0),A(0,0,\\sqrt{2}),C(2\\sqrt{3},2,0)$。请写出平面 $ABC$ 的一个法向量 $\\vec{n}$。",
        expectedKeywords: ["√6", "-2√2", "-√2", "√6/2"],
        successFeedback:
          "算得很稳！取 $\\vec{n}=(\\sqrt{6},-2\\sqrt{2},2)$（或 $(\\frac{\\sqrt{6}}{2},-\\sqrt{2},1)$）完全无分数最好算。",
        diagnostics: {
          missed_condition:
            "建系前别忘用第 (1) 问的 $CD\\perp$ 平面 $ABD$ 说明 $EH\\perp$ 平面 $ABD$，保证三轴两两垂直。",
          wrong_model:
            "先写出 $\\overrightarrow{AB}=(0,-1,-\\sqrt{2})$ 和 $\\overrightarrow{AC}=(2\\sqrt{3},2,-\\sqrt{2})$，再列两个点积为零的方程。",
          tool_conversion_stuck:
            "从 $-y-\\sqrt{2}z=0$ 先用 $z$ 表示 $y$，再代进 $2\\sqrt{3}x+2y-\\sqrt{2}z=0$ 求出 $x$？",
          calculation_slip:
            "代入后是 $2\\sqrt{3}x-3\\sqrt{2}z=0$，令 $z=2$ 得 $y=-2\\sqrt{2}$、$x=\\sqrt{6}$。",
        },
      },
      {
        id: "q16-26b-cp-3",
        title: "代入公式求线面角正弦值",
        prompt:
          "已知 $\\vec{n}=(\\sqrt{6},-2\\sqrt{2},2)$ 与 $\\overrightarrow{AD}=(0,2,-\\sqrt{2})$，算出 $AD$ 与平面 $ABC$ 所成角的正弦值。",
        expectedKeywords: ["√6/3", "2/√6", "根号6/3"],
        successFeedback:
          "通关！$\\sin\\theta=\\frac{6\\sqrt{2}}{3\\sqrt{2}\\cdot\\sqrt{6}}=\\frac{\\sqrt{6}}{3}$，而且用等体积法算得 $h=2$、结果完全一致！",
        diagnostics: {
          missed_condition:
            "注意求的是**线面角的正弦值**，公式是 $|\\cos\\langle\\vec{n},\\overrightarrow{AD}\\rangle|$，不是余弦值！",
          wrong_model:
            "直接套用 $\\sin\\theta=\\frac{|\\vec{n}\\cdot\\overrightarrow{AD}|}{|\\vec{n}||\\overrightarrow{AD}|}$ 即可，不用先算余弦再开方。",
          tool_conversion_stuck:
            "分别算三项：$|\\vec{n}|=\\sqrt{6+8+4}$、$|\\overrightarrow{AD}|=\\sqrt{4+2}$、$|\\vec{n}\\cdot\\overrightarrow{AD}|=|-4\\sqrt{2}-2\\sqrt{2}|$。",
          calculation_slip:
            "分子 $6\\sqrt{2}$，分母 $3\\sqrt{2}\\cdot\\sqrt{6}$，约掉 $3\\sqrt{2}$ 得 $\\frac{2}{\\sqrt{6}}=\\frac{\\sqrt{6}}{3}$。",
        },
      },
    ],
    closingSummary: [
      "遇连续垂直条件，优先用“线线垂直 $\\to$ 线面垂直 $\\to$ 线线垂直”的接力链打通目标棱垂直。",
      "棱锥里没有现成墙角时，常靠第 (1) 问的线面垂直过底面点作平行线凑出两两垂直三轴。",
      "求法向量时灵活放大 $z$ 值消分母，最后用等体积法交叉验算一次点面距可防一切粗心失误。",
    ],
    variantQuestion:
      "若保持 $DE,BE,AE$ 不变，仅将 $CD$ 改为 $\\sqrt{6}$，请口述法向量 $\\vec{n}$ 中哪一个分量会变？",
  },
};
