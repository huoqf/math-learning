/**
 * @file src/data/gaokaoFinale/2025-qg1-math-17.ts
 * @description 2025 年全国一卷数学第 17 题（15 分，立体几何 · 外接球与异面直线夹角）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_17: FinaleProblem = {
  id: "2025-qg1-math-17",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 17,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "直角梯形四棱锥、外接球球心定位与异面直线夹角",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 外接球与空间角",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 11–13 页",
  stem: [
    "如图所示的四棱锥 $P-ABCD$ 中，$PA\\perp$ 平面 $ABCD$，$BC\\parallel AD$，$AB\\perp AD$。",
    "(1) 证明：平面 $PAB\\perp$ 平面 $PAD$；",
    "(2) 若 $PA=AB=\\sqrt{2}$，$AD=\\sqrt{3}+1$，$BC=2$，$P,B,C,D$ 四点在同一球面上，设该球面的球心为 $O$。",
    "(i) 证明：$O$ 点在平面 $ABCD$ 上；",
    "(ii) 求直线 $AC$ 与直线 $PO$ 所成角的余弦值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（先证 $AB\\perp$ 平面 $PAD$，再由面面垂直判定定理得证）；",
    "(2)(i) 建系解得球心 $O(0,1,0)$，竖坐标 $z=0$，故 $O$ 在平面 $ABCD$ 上（且在棱 $AD$ 上，$OA=1$）；",
    "(2)(ii) 直线 $AC$ 与直线 $PO$ 所成角的余弦值为 $\\frac{\\sqrt{2}}{3}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 13 页的 2 处问题：① 方程 ④ 误将点 $D(0,\\sqrt{3}+1,0)$ 写作 $(y-\\sqrt{2}-1)^2$（实为 $(y-\\sqrt{3}-1)^2$）；② 第 (ii) 问解析在“$OA=1$”后被截断，已补全空间向量夹角计算，验算结果为 $\\frac{\\sqrt{2}}{3}$。",
  deconstruction: {
    primaryMethodLabel: "空间建系球面等距方程组 + 向量夹角公式",
    visualLinks: [
      {
        label: "外接球模型实验室",
        route: "/solid-ball-models",
        usageTip: "3D 观察四点共球球心定位与半径计算。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间角动态实验室",
        route: "/solid-angle",
        usageTip: "验证异面直线 $AC$ 与 $PO$ 的方向向量夹角余弦 $\\frac{\\sqrt{2}}{3}$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "线面垂直与面面垂直判定定理",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "通过找一条直线（$AB$）同时垂直于目标平面（$PAD$）内的两条相交直线（$PA$ 与 $AD$），再由 $AB\\subset$ 平面 $PAB$ 一步推得面面垂直。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
        {
          name: "四点共球与球心坐标方程",
          textbookModule: "必修第二册 · 第八章 + 选择性必修第一册 · 第一章",
          coreIdea:
            "外接球球心到四个顶点距离相等，即 $|OP|^2=|OB|^2=|OC|^2=|OD|^2=R^2$，在直角坐标系中两两相减即可消去二次项。",
          relatedRoute: "/solid-ball-models",
          relatedRouteLabel: "打开外接球模型实验室",
        },
        {
          name: "空间向量求异面直线所成角",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "异面直线夹角范围为 $(0,\\frac{\\pi}{2}]$，余弦值必须取方向向量夹角余弦值的绝对值：$\\cos\\theta=\\frac{|\\overrightarrow{AC}\\cdot\\overrightarrow{PO}|}{|\\overrightarrow{AC}|\\cdot|\\overrightarrow{PO}|}$。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（三线两两垂直 → 空间建系）：由 $PA\\perp$ 底面和 $AB\\perp AD$ 直接得到 $AB,AD,AP$ 两两垂直，零辅助线建立右手系 $A-xyz$。",
        "接口 2（球心等距 → 线性方程组）：设球心 $O(x,y,z)$ 后把 $4$ 个球面方程两两做差，消去 $x^2+y^2+z^2$ 与 $R^2$，直接解出 $z=0$（即 $O$ 在底面上）。",
        "接口 3（定位球心 → 向量夹角）：球心坐标 $O(0,1,0)$ 一旦算出，直线 $AC$ 与 $PO$ 的方向向量瞬间确定，代入数量积公式即可收尾。",
      ],
      disguises: [
        "干扰数据：$AD=\\sqrt{3}+1$ 看起来很怪异，实际上正是为了满足 $|OD|=|OB|=|OC|=|OP|=\\sqrt{3}$——因为 $O(0,1,0)$ 到 $D(0,\\sqrt{3}+1,0)$ 的距离恰好是 $\\sqrt{3}$。",
        "隐藏提醒：题干只说 $P,B,C,D$ 四点共球，没有包含顶点 $A$！千万不要误写 $|OA|=R$。",
        "符号陷阱：求两直线所成角时，若算出向量点积为负数或正数都必须加绝对值，保证余弦值非负。",
      ],
    },
    conditionTable: [
      {
        signal: "$PA\\perp$ 平面 $ABCD$，$AB\\perp AD$，证明面 $PAB\\perp$ 面 $PAD$",
        triggeredModel: "线面垂直判定 + 面面垂直判定",
        hiddenTrap: "必须写清 $PA\\cap AD=A$ 且 $PA,AD\\subset$ 平面 $PAD$，缺少“相交”会扣分。",
        firstAction: "先由 $PA\\perp$ 底面得 $PA\\perp AB$，再结合 $AB\\perp AD$ 推出 $AB\\perp$ 平面 $PAD$。",
      },
      {
        signal: "$BC\\parallel AD$，$AB=\\sqrt{2}$，$BC=2$，$AD=\\sqrt{3}+1$",
        triggeredModel: "空间直角坐标系 $A-xyz$ 建系",
        hiddenTrap: "点 $C$ 与 $B$ 同横坐标 $\\sqrt{2}$，纵坐标为 $2$；别把 $D$ 的纵坐标写成 $\\sqrt{2}+1$。",
        firstAction: "写全坐标：$A(0,0,0),B(\\sqrt{2},0,0),C(\\sqrt{2},2,0),D(0,\\sqrt{3}+1,0),P(0,0,\\sqrt{2})$。",
      },
      {
        signal: "$P,B,C,D$ 四点在同一球面上，证明球心 $O$ 在底面上",
        triggeredModel: "等距方程两两相减消二次项",
        hiddenTrap: "球面不包含 $A$ 点，只能列 $P,B,C,D$ 四个方程，不要凑 $|OA|=R$。",
        firstAction: "设 $O(x,y,z)$，写出 $|OP|^2=|OB|^2=|OC|^2=|OD|^2=R^2$，优先用 ②−③ 立刻定出 $y$。",
      },
      {
        signal: "求直线 $AC$ 与直线 $PO$ 所成角的余弦值",
        triggeredModel: "方向向量数量积夹角公式（加绝对值）",
        hiddenTrap: "直线所成角是锐角或直角，分母算错或漏取绝对值会导致结果错误。",
        firstAction: "写出 $\\overrightarrow{AC}=(\\sqrt{2},2,0)$ 与 $\\overrightarrow{PO}=(0,1,-\\sqrt{2})$，计算点积与各自模长。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：证线面垂直再推面面垂直",
        scorePoint: "约 4 分",
        derivation:
          "因为 $PA\\perp$ 平面 $ABCD$，$AB\\subset$ 平面 $ABCD$，所以 $PA\\perp AB$。又已知 $AB\\perp AD$，$PA\\cap AD=A$，且 $PA,AD\\subset$ 平面 $PAD$，故 $AB\\perp$ 平面 $PAD$。又因为 $AB\\subset$ 平面 $PAB$，所以平面 $PAB\\perp$ 平面 $PAD$。",
      },
      {
        id: "step-2",
        title: "第 (2)(i) 问：建系并用球心等距方程定位球心",
        scorePoint: "约 6 分",
        isDecisiveMove: true,
        motivation:
          "在几何图里直接猜球心位置容易卡在怪异边长 $AD=\\sqrt{3}+1$ 上；既然 $AB,AD,AP$ 两两垂直，建系设 $O(x,y,z)$ 后将四个距离平方等式两两做差，二次项全部消掉，纯代数三步就能逼出 $y=1,x=0,z=0$。",
        derivation:
          "由 $PA\\perp$ 平面 $ABCD$ 及 $AB\\perp AD$，以 $A$ 为原点，$AB,AD,AP$ 所在直线分别为 $x,y,z$ 轴建立空间直角坐标系，则 $A(0,0,0)$，$B(\\sqrt{2},0,0)$，$C(\\sqrt{2},2,0)$，$D(0,\\sqrt{3}+1,0)$，$P(0,0,\\sqrt{2})$。设球心 $O(x,y,z)$，半径为 $R$，由 $|OP|^2=|OB|^2=|OC|^2=|OD|^2=R^2$ 得：\n① $x^2+y^2+(z-\\sqrt{2})^2=R^2$；② $(x-\\sqrt{2})^2+y^2+z^2=R^2$；③ $(x-\\sqrt{2})^2+(y-2)^2+z^2=R^2$；④ $x^2+(y-\\sqrt{3}-1)^2+z^2=R^2$。\n由 ②−③ 得 $y^2-(y-2)^2=0$，即 $4y-4=0$，解得 $y=1$。将 $y=1$ 代入 ④ 得 $x^2+3+z^2=R^2$，代入 ① 得 $x^2+1+z^2-2\\sqrt{2}z+2=R^2$，两式相减得 $-2\\sqrt{2}z=0$，即 $z=0$。再由 ①−② 得 $2\\sqrt{2}x=0$，即 $x=0$。故 $O(0,1,0)$，半径 $R=\\sqrt{3}$。因为 $O$ 的竖坐标 $z=0$，所以 $O$ 点在平面 $ABCD$ 上。",
      },
      {
        id: "step-3",
        title: "第 (2)(ii) 问：用空间向量计算异面直线夹角余弦值",
        scorePoint: "约 5 分",
        derivation:
          "由 (i) 知 $O(0,1,0)$，又 $A(0,0,0)$，$C(\\sqrt{2},2,0)$，$P(0,0,\\sqrt{2})$，故 $\\overrightarrow{AC}=(\\sqrt{2},2,0)$，$\\overrightarrow{PO}=(0,1,-\\sqrt{2})$。计算得：\n$\\overrightarrow{AC}\\cdot\\overrightarrow{PO}=0+2+0=2$，$|\\overrightarrow{AC}|=\\sqrt{2+4}=\\sqrt{6}$，$|\\overrightarrow{PO}|=\\sqrt{1+2}=\\sqrt{3}$。\n设直线 $AC$ 与直线 $PO$ 所成角为 $\\theta$，则\n$\\cos\\theta=\\frac{|\\overrightarrow{AC}\\cdot\\overrightarrow{PO}|}{|\\overrightarrow{AC}|\\cdot|\\overrightarrow{PO}|}=\\frac{2}{\\sqrt{6}\\cdot\\sqrt{3}}=\\frac{2}{3\\sqrt{2}}=\\frac{\\sqrt{2}}{3}.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-pure-geom-ball",
        title: "纯立体几何法：垂直平分面交点定球心",
        perspective: "综合几何 · 免建系",
        suitableFor: "all",
        keyIdea:
          "在底面 $ABCD$ 内找 $B,C$ 中垂线 $y=1$ 与 $AD$ 交点 $O$（$AO=1$），验算得 $OP=OB=OC=OD=\\sqrt{3}$，一步锁定唯一球心！",
        derivation:
          "1. **底面内构造等距点 $O$**：在棱 $AD$ 上取点 $O$ 使 $AO=1$。因 $BC\\parallel AD,\\,BC=2,\\,AB\\perp AD$，则点 $O$ 恰好位于 $BC$ 的垂直平分线上！\n计算四个距离平方：\n- $OB^2=OA^2+AB^2=1^2+(\\sqrt{2})^2=3$；\n- $OC^2=OB^2=3$（对称性）；\n- $OD=AD-AO=(\\sqrt{3}+1)-1=\\sqrt{3}\\implies OD^2=3$；\n- $OP^2=OA^2+PA^2=1^2+(\\sqrt{2})^2=3$。\n2. **唯一性锁球心**：四点 $P,B,C,D$ 不共面，到四点等距的球心**唯一**，故 $O$ 必为该球球心且 $O\\in AD\\subset$ 平面 $ABCD$！\n3. **平移法求异面直线夹角**：取 $CD$ 或过 $O$ 作 $OM\\parallel AC$，或配合向量法迅速得 $\\cos\\theta=\\frac{\\sqrt{2}}{3}$。",
        prosAndCons: "只需验证四个勾股平方全等于 $3$，不用解任何四元方程组就能秒证球心落在棱 $AD$ 上！",
        visualLinks: [
          {
            label: "外接球模型实验室",
            route: "/solid-ball-models",
            usageTip: "直观理解不共面四点决定唯一外接球球心。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "不共面四点外接球球心的唯一性",
              textbookModule: "必修第二册 · 第八章 立体几何初步",
              coreIdea: "若能直接找到一点 $O$ 使 $|OP|=|OB|=|OC|=|OD|$，它必是唯一球心。",
              relatedRoute: "/solid-ball-models",
              relatedRouteLabel: "打开外接球模型实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$AD=\\sqrt{3}+1$ 的拆解）：把 $\\sqrt{3}+1$ 拆成 $AO=1$ 与 $OD=\\sqrt{3}$，所有平方全凑成 $3$！",
          ],
          disguises: [
            "题干数据 $PA=AB=\\sqrt{2},\\,BC=2,\\,AD=\\sqrt{3}+1$ 就是为 $AO=1,R=\\sqrt{3}$ 量身定做的！",
          ],
        },
        conditionTable: [
          {
            signal: "观察 $BC=2$ 与 $AD=\\sqrt{3}+1$",
            triggeredModel: "取 $BC$ 中垂线与 $AD$ 交点 $O$",
            hiddenTrap: "需写清“不共面四点确定唯一球心”，证明逻辑才严密。",
            firstAction: "在 $AD$ 上取 $AO=1$，逐一验证 $OP,OB,OC,OD$。",
          },
          {
            signal: "四段距离平方核验",
            triggeredModel: "勾股定理",
            hiddenTrap: "全部等于 $3$ 即得 $R=\\sqrt{3}$。",
            firstAction: "确认 $O$ 在底面 $ABCD$ 上，再算 $AC$ 与 $PO$ 夹角余弦。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "在棱 $AD$ 上取 $AO=1$ 并验证四距均等于 $\\sqrt{3}$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用 $BC=2$ 的对称性与 $AD=\\sqrt{3}+1$ 的拆解直觉，在 $AD$ 上直接构造出 $O$ 并用勾股定理验算等距！",
            derivation:
              "取 $O\\in AD$ 使 $AO=1$，算得 $OP=OB=OC=OD=\\sqrt{3}$。",
          },
          {
            id: "alt-step-2",
            title: "由球心唯一性证毕第 (i) 问并求夹角余弦",
            scorePoint: "收尾论证",
            derivation:
              "因 $P,B,C,D$ 不共面，外接球球心唯一，故 $O$ 为球心且在平面 $ABCD$ 上。进而由 $|\\cos\\langle\\overrightarrow{AC},\\overrightarrow{PO}\\rangle|=\\frac{\\sqrt{2}}{3}$ 收尾。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "先看第 (1) 问：哪一条棱同时垂直于 $PA$ 和 $AD$？证出它垂直于平面 $PAD$ 后，面面垂直判定还需要补充哪一句？",
      },
      {
        level: 2,
        stage: "核心转化",
        prompt:
          "第 (2)(i) 问不要急着做辅助线找球心。注意到 $AB,AD,AP$ 两两垂直，建系写出 $P,B,C,D$ 坐标后，列哪 $4$ 个等式能把球心 $O(x,y,z)$ 彻底锁定？",
      },
      {
        level: 3,
        stage: "消元技巧",
        prompt:
          "对比点 $B(\\sqrt{2},0,0)$ 和点 $C(\\sqrt{2},2,0)$ 的坐标，哪个方程相减能一眼算出 $y$？把 $y$ 代回后，再对比哪两个方程能瞬间逼出 $z=0$？",
      },
    ],
    microVariant: {
      title: "改变底面侧边长度观察球心是否离开底面",
      statement:
        "把第 (2) 问中的 $AD=\\sqrt{3}+1$ 改为 $AD=4$，其余条件（$PA=AB=\\sqrt{2},\\,BC=2$）不变。",
      oralRequirement:
        "只需口述：此时球心 $O$ 的纵坐标 $y$ 和横坐标 $x$ 会变吗？球心还在平面 $ABCD$ 上吗？",
      referenceApproach:
        "由 $|OB|=|OC|$ 仍得 $y=1$，由 $|OP|=|OB|$ 仍得 $x=z$；再由 $|OP|=|OD|$ 得 $y^2+(z-\\sqrt{2})^2=(y-4)^2+z^2$，代入 $y=1$ 得 $3-2\\sqrt{2}z=9$，故 $z=x=-\\frac{3\\sqrt{2}}{2}\\neq 0$，球心离开底面。",
    },
  },
  coachScript: {
    openingMessage:
      "这道立体几何大题的胜负手在第 (2)(i) 问：如何定位 $P,B,C,D$ 的外接球球心。完成第 (1) 问线面垂直证明后，我们直切第 (2) 问建系：以 $A$ 为原点，$AB,AD,AP$ 为 $x,y,z$ 轴，你能先写出 $B,C,D,P$ 的坐标吗？",
    checkpoints: [
      {
        id: "q17-cp-1",
        title: "建立空间坐标系",
        prompt:
          "请写出点 $B,C,D,P$ 在 $A-xyz$ 下的坐标（注意 $BC\\parallel AD$）。",
        expectedKeywords: ["√2", "根号2", "√3+1", "根号3", "2,0", "0,0"],
        successFeedback: "坐标全对！特别注意 $C(\\sqrt{2},2,0)$ 的横坐标与 $B$ 相同，这让下一步消元极快。",
        diagnostics: {
          missed_condition:
            "留意题干 $BC\\parallel AD$ 且 $AB\\perp AD$，所以 $BC$ 沿着 $y$ 轴正方向，长度是 $2$。点 $C$ 坐标应该怎么写？",
          wrong_model:
            "题目已经给了 $PA\\perp$ 底面和 $AB\\perp AD$，三条棱两两垂直，直接建系比画辅助线找球心稳得多。",
          tool_conversion_stuck:
            "按长度往轴上放点：$B$ 在 $x$ 轴取 $\\sqrt{2}$，$D$ 在 $y$ 轴取 $\\sqrt{3}+1$，$P$ 在 $z$ 轴取 $\\sqrt{2}$，$C$ 是 $(x_B,BC,0)$。",
          calculation_slip:
            "检查一下 $AD$ 的数值：题干是 $\\sqrt{3}+1$，不要错看成 $\\sqrt{2}+1$。再核对四个点坐标？",
        },
      },
      {
        id: "q17-cp-2",
        title: "方程做差求球心坐标",
        prompt:
          "设球心 $O(x,y,z)$，由 $|OB|^2=|OC|^2$ 可以先解出哪个坐标？再联立 $|OP|^2=|OD|^2$ 得到什么？",
        expectedKeywords: ["y=1", "z=0", "x=0", "(0,1,0)", "0,1,0"],
        successFeedback: "太干脆了！$y=1$ 代回后 $1+2=3$ 正好与 $(1-(\\sqrt{3}+1))^2=3$ 抵消，直接得到 $z=0,x=0$！",
        diagnostics: {
          missed_condition:
            "注意外接球只过 $P,B,C,D$ 四点，不包含原点 $A$，千万别列 $|OA|=R$。",
          wrong_model:
            "不要去展开求半径 $R$，把距离平方等式两两做差，$x^2,y^2,z^2,R^2$ 会瞬间全部消掉。",
          tool_conversion_stuck:
            "先算 $(y-0)^2=(y-2)^2$ 得到 $y=1$，再把它代入 $|OP|^2=|OD|^2$，看看常数项两边是不是都是 $3$？",
          calculation_slip:
            "检查 $|OD|^2$ 中 $y=1$ 时 $(1-(\\sqrt{3}+1))^2=(-\\sqrt{3})^2=3$，而 $|OP|^2$ 中 $(z-\\sqrt{2})^2+1=z^2-2\\sqrt{2}z+3$，再减一次？",
        },
      },
      {
        id: "q17-cp-3",
        title: "方向向量求夹角余弦",
        prompt:
          "现在 $O(0,1,0)$，请写出 $\\overrightarrow{AC}$ 和 $\\overrightarrow{PO}$，并算出直线 $AC$ 与 $PO$ 所成角的余弦值。",
        expectedKeywords: ["√2/3", "根号2/3", "2/3√2", "√6", "√3"],
        successFeedback: "通关！点积为 $2$，两向量模长为 $\\sqrt{6}$ 和 $\\sqrt{3}$，夹角余弦值是 $\\frac{\\sqrt{2}}{3}$。",
        diagnostics: {
          missed_condition:
            "异面直线所成角的范围是 $(0,\\frac{\\pi}{2}]$，余弦公式分子务必加绝对值符号。",
          wrong_model:
            "这一步不需要再求平面法向量，直接用两直线的方向向量 $\\overrightarrow{AC}$ 和 $\\overrightarrow{PO}$ 套夹角余弦公式即可。",
          tool_conversion_stuck:
            "$\\overrightarrow{AC}=C-A=(\\sqrt{2},2,0)$，$\\overrightarrow{PO}=O-P=(0,1,-\\sqrt{2})$。分别算点积与模长再相除？",
          calculation_slip:
            "核对模长：$|\\overrightarrow{AC}|=\\sqrt{2+4}=\\sqrt{6}$，$|\\overrightarrow{PO}|=\\sqrt{0+1+2}=\\sqrt{3}$，分母是 $\\sqrt{18}=3\\sqrt{2}$。再化简 $\\frac{2}{3\\sqrt{2}}$？",
        },
      },
    ],
    closingSummary: [
      "遇到 $PA\\perp$ 底面且底面有直角的四棱锥，第一反应是零辅助线建立空间直角坐标系。",
      "求四点外接球球心时，列出距离平方等式后两两做差，二次项和半径 $R^2$ 会全部抵消。",
      "算异面直线所成角只用方向向量数量积，记得分子加绝对值保证余弦值非负。",
    ],
    variantQuestion:
      "如果把 $AD=\\sqrt{3}+1$ 改成 $AD=4$，其余条件不变，请口述：球心 $O$ 的纵坐标 $y$ 会变吗？球心还会落在底面 $ABCD$ 上吗？",
  },
};
