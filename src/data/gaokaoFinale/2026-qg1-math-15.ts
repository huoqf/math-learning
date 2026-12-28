/**
 * @file src/data/gaokaoFinale/2026-qg1-math-15.ts
 * @description 2026 年全国一卷数学第 15 题（13 分，解答大题 · 直三棱柱线面平行、线面角与距离）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_15: FinaleProblem = {
  id: "2026-qg1-math-15",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 15,
  totalScore: 13,
  category: "free-response",
  questionFormat: "free-response",
  title: "直三棱柱中的线面平行证明、线面角与线面距",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 线面平行与距离",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 9–11 页",
  stem: [
    "在直三棱柱 $ABC-A_1B_1C_1$ 中，$\\angle ACB=90^\\circ$，$AC=BC$，$D,E$ 分别为 $AB,AC_1$ 的中点。",
    "(1) 证明：$DE\\parallel$ 平面 $BCC_1B_1$；",
    "(2) 设 $CC_1=2$，直线 $DE$ 与平面 $ACC_1A_1$ 所成的角为 $45^\\circ$，求直线 $DE$ 到平面 $BCC_1B_1$ 的距离。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（连结 $BC_1$，由中位线 $DE\\parallel BC_1$ 及线面平行判定定理得证）；",
    "(2) 直线 $DE$ 到平面 $BCC_1B_1$ 的距离为 $1$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》三源交叉复核并独立验算，修正网传 PDF 第 9 页将「直三棱柱」误印为「正三棱柱」及第 10 页 $B(0,b,0)$ 笔误（实为 $B(0,a,0)$），并修正重排版《数学一卷》将 $AC_1$ 中点误印为 $A_1C_1$ 中点；答案 $1$ 与采分点（5 分 + 8 分）完全吻合。",
  deconstruction: {
    primaryMethodLabel: "综合几何中位线法",
    visualLinks: [
      {
        route: "/solid-position",
        label: "点线面位置关系 3D 实验室",
        usageTip: "旋转直三棱柱视角，直观观察中位线 $DE\\parallel BC_1$ 的平行关系。",
      },
      {
        route: "/solid-angle",
        label: "空间角 3D 实验室",
        usageTip: "对比综合法找射影角 $\\angle BC_1C$ 与向量法求法向量夹角正弦。",
      },
      {
        route: "/solid-distance",
        label: "空间距离 3D 实验室",
        usageTip: "观察线面平行时线面距转化为点 $D$ 到平面 $BCC_1B_1$ 的垂线段长。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "线面平行的判定定理与三角形中位线",
          textbookModule: "必修第二册 · 第八章 空间直线、平面的平行",
          coreIdea:
            "连结 $BC_1$ 后，$D,E$ 分别是 $AB,AC_1$ 的中点，中位线直接给出 $DE\\parallel BC_1$。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开点线面位置关系 3D 实验室",
        },
        {
          name: "线面角定义与等腰直角三角形",
          textbookModule: "必修第二册 · 第八章 空间角",
          coreIdea:
            "因为 $BC\\perp$ 平面 $ACC_1A_1$，故 $BC_1$（从而平行线 $DE$）与该平面所成角即 $\\angle BC_1C=45^\\circ$。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角 3D 实验室",
        },
        {
          name: "线面距离转化（空间垂线段 / 向量法）",
          textbookModule: "必修第二册 & 选择性必修第一册",
          coreIdea:
            "因为 $DE\\parallel$ 平面 $BCC_1B_1$，线面距等于点 $D$ 到平面 $BCC_1B_1$ 的距离。",
          relatedRoute: "/solid-distance",
          relatedRouteLabel: "打开空间距离 3D 实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（第 (1) 问平行线 → 第 (2) 问直接平移角）：证完 $DE\\parallel BC_1$ 不仅拿下了第 (1) 问，还把 $DE$ 与平面 $ACC_1A_1$ 的线面角无缝平移成了直角三角形里的 $\\angle BC_1C$！",
        "接口 2（直棱柱 + 直角底面 → 天然墙角坐标系）：$CA,CB,CC_1$ 两两垂直，既适合综合法找垂线，也极其适合建系用空间向量秒算。",
      ],
      disguises: [
        "漏写判定定理要件：第 (1) 问证线面平行必须同时写齐三件事——$DE\\parallel BC_1$、$BC_1\\subset$ 平面 $BCC_1B_1$、$DE\\not\\subset$ 平面 $BCC_1B_1$，缺一扣分。",
      ],
    },
    conditionTable: [
      {
        signal: "$D,E$ 分别为 $AB,AC_1$ 的中点",
        triggeredModel: "$\\triangle ABC_1$ 中位线",
        hiddenTrap: "只写 $DE\\parallel BC_1$ 不写 $DE\\not\\subset$ 平面 $BCC_1B_1$ 会被扣步骤分。",
        firstAction: "连结 $BC_1$，写出中位线 $DE\\parallel BC_1$ 及线面平行判定三要素。",
      },
      {
        signal: "直三棱柱，$\\angle ACB=90^\\circ$，$CC_1=2$，线面角为 $45^\\circ$",
        triggeredModel: "线面垂直证射影 / 空间向量法向量",
        hiddenTrap: "先证 $BC\\perp$ 平面 $ACC_1A_1$ 才能断言 $\\angle BC_1C$ 是线面角。",
        firstAction: "由 $\\angle BC_1C=45^\\circ$ 得 $BC=CC_1=2$，再因 $AC=BC$ 得 $AC=2$。",
      },
      {
        signal: "求直线 $DE$ 到平面 $BCC_1B_1$ 的距离",
        triggeredModel: "线面距转点面距（取中点 $G$ 作垂线 $DG$）",
        hiddenTrap: "利用第 (1) 问平行结论把直线上任一点（选 $D$ 最简）到平面距离作为所求。",
        firstAction: "取 $BC$ 中点 $G$，证 $DG\\perp$ 平面 $BCC_1B_1$ 并算 $DG=\\frac{1}{2}AC=1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：连结 $BC_1$，由中位线证明 $DE\\parallel$ 平面 $BCC_1B_1$",
        scorePoint: "5 分（评分建议）",
        derivation:
          "连结 $BC_1$。在 $\\triangle ABC_1$ 中，因为 $D,E$ 分别为 $AB,AC_1$ 的中点，所以 $DE$ 是 $\\triangle ABC_1$ 的中位线，故 $DE\\parallel BC_1$。\n又因为 $BC_1\\subset$ 平面 $BCC_1B_1$，$DE\\not\\subset$ 平面 $BCC_1B_1$，所以由线面平行的判定定理得 $DE\\parallel$ 平面 $BCC_1B_1$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：借 $BC_1$ 平移线面角求出 $AC=2$，再作垂线 $DG$ 得距离 $1$",
        scorePoint: "8 分（评分建议：求边长 4 + 求距离 4）",
        isDecisiveMove: true,
        motivation:
          "利用第 (1) 问的 $DE\\parallel BC_1$ 把线面角平移到 $\\text{Rt}\\triangle BCC_1$ 里，免建系两行就能算出 $AC=BC=2$。",
        derivation:
          "在直三棱柱 $ABC-A_1B_1C_1$ 中，$CC_1\\perp$ 平面 $ABC$，又 $BC\\subset$ 平面 $ABC$，故 $BC\\perp CC_1$。结合 $\\angle ACB=90^\\circ$ 即 $BC\\perp AC$，且 $AC\\cap CC_1=C$，$AC,CC_1\\subset$ 平面 $ACC_1A_1$，所以 $BC\\perp$ 平面 $ACC_1A_1$。\n因此直线 $BC_1$ 与平面 $ACC_1A_1$ 所成的角为 $\\angle BC_1C$。由 (1) 知 $DE\\parallel BC_1$，故 $\\angle BC_1C=45^\\circ$。在 $\\text{Rt}\\triangle BCC_1$ 中得 $BC=CC_1=2$，从而 $AC=BC=2$。\n由 $DE\\parallel$ 平面 $BCC_1B_1$ 知，直线 $DE$ 到平面 $BCC_1B_1$ 的距离等于点 $D$ 到平面 $BCC_1B_1$ 的距离。取 $BC$ 中点 $G$，连结 $DG$，则 $DG\\parallel AC$ 且 $DG=\\frac{1}{2}AC=1$。因 $AC\\perp BC$ 且 $AC\\perp CC_1$（$BC\\cap CC_1=C$），故 $AC\\perp$ 平面 $BCC_1B_1$，从而 $DG\\perp$ 平面 $BCC_1B_1$。因此所求距离为 $DG=1$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "空间直角坐标系向量法（两问通吃）",
        perspective: "空间向量与坐标法",
        suitableFor: "free-response-rigorous",
        timeSavingNote: "思路零卡壳，平面 $BCC_1B_1$ 与 $ACC_1A_1$ 的法向量直接是坐标轴单位向量，省去解方程组！",
        keyIdea: "利用天然两两垂直的 $CA,CB,CC_1$ 建系，两坐标平面的法向量分别是 $(1,0,0)$ 和 $(0,1,0)$。",
        derivation:
          "以 $C$ 为原点，$\\overrightarrow{CA},\\overrightarrow{CB},\\overrightarrow{CC_1}$ 分别为 $x,y,z$ 轴正方向建立空间直角坐标系。设 $AC=BC=a>0,\\,CC_1=h>0$，则 $A(a,0,0),\\,B(0,a,0),\\,C_1(0,0,h)$，中点 $D\\left(\\frac{a}{2},\\frac{a}{2},0\\right),\\,E\\left(\\frac{a}{2},0,\\frac{h}{2}\\right)$，故 $\\overrightarrow{DE}=\\left(0,-\\frac{a}{2},\\frac{h}{2}\\right)$。\n- **(1)** 平面 $BCC_1B_1$ 即 $yOz$ 面，法向量 $\\vec{m}=(1,0,0)$。因为 $\\vec{m}\\cdot\\overrightarrow{DE}=0$ 且 $DE\\not\\subset$ 平面 $BCC_1B_1$，故 $DE\\parallel$ 平面 $BCC_1B_1$。\n- **(2)** 代 $h=2$ 得 $\\overrightarrow{DE}=\\left(0,-\\frac{a}{2},1\\right)$。平面 $ACC_1A_1$ 即 $xOz$ 面，法向量 $\\vec{n}=(0,1,0)$。由线面角为 $45^\\circ$ 得\n$\\sin 45^\\circ=\\frac{|\\overrightarrow{DE}\\cdot\\vec{n}|}{|\\overrightarrow{DE}|\\cdot|\\vec{n}|}=\\frac{\\frac{a}{2}}{\\sqrt{\\frac{a^2}{4}+1}}=\\frac{\\sqrt{2}}{2}\\implies a=2.$\n故点 $D(1,1,0)$，其到平面 $BCC_1B_1$（即 $yOz$ 面）的距离直接等于横坐标 $1$。",
        prosAndCons:
          "优势是无需添加辅助线、逻辑机械稳妥、在考场紧张时最不易出错；边界是综合法在熟练掌握中位线平移后书写更短（约快 1–2 分钟）。",
        onion: {
          baseModels: [
            {
              name: "空间直角坐标系与坐标平面法向量",
              textbookModule: "选择性必修第一册 · 第一章 空间向量",
              coreIdea: "直三棱柱直角顶点 $C$ 建系后，$xOz$ 与 $yOz$ 面的法向量直接就是 $(0,1,0)$ 与 $(1,0,0)$。",
              relatedRoute: "/vector3d-basis",
              relatedRouteLabel: "打开空间向量基底 3D 实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（天然墙角 → 零求解法向量）：免解三元一次方程组，坐标平面法向量直接读出！",
          ],
          disguises: [
            "辅助线障碍：部分考生在综合法里找不到中位线 $BC_1$ 或垂线 $DG$，建系法把全部几何证明变成两行代数内积。",
          ],
        },
        conditionTable: [
          {
            signal: "直三棱柱且 $\\angle ACB=90^\\circ$",
            triggeredModel: "以 $C$ 为原点建立空间直角坐标系",
            hiddenTrap: "第 (1) 问未给边长，须设参数 $AC=BC=a>0,\\,CC_1=h>0$。",
            firstAction: "写出 $D(\\frac{a}{2},\\frac{a}{2},0),\\,E(\\frac{a}{2},0,\\frac{h}{2})$ 与 $\\overrightarrow{DE}$。",
          },
          {
            signal: "线面角 $45^\\circ$ 与求线面距",
            triggeredModel: "向量正弦公式 + 点面距坐标公式",
            hiddenTrap: "证完平行后须补写 $DE\\not\\subset$ 平面 $BCC_1B_1$。",
            firstAction: "由 $\\sin 45^\\circ=\\frac{|\\overrightarrow{DE}\\cdot(0,1,0)|}{|\\overrightarrow{DE}|}$ 解出 $a=2$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "建系写出 $\\overrightarrow{DE}$ 并用 $(1,0,0)$ 证明第 (1) 问",
            scorePoint: "向量证平行",
            derivation:
              "以 $C$ 为原点建系，设 $AC=BC=a>0,\\,CC_1=h>0$，得 $\\overrightarrow{DE}=\\left(0,-\\frac{a}{2},\\frac{h}{2}\\right)$。平面 $BCC_1B_1$ 法向量 $\\vec{m}=(1,0,0)$，因 $\\vec{m}\\cdot\\overrightarrow{DE}=0$ 且 $DE\\not\\subset$ 平面 $BCC_1B_1$，故 $DE\\parallel$ 平面 $BCC_1B_1$。",
          },
          {
            id: "alt1-step-2",
            title: "用 $(0,1,0)$ 解出 $a=2$ 并直接读出距离 $1$",
            scorePoint: "向量求角距",
            isDecisiveMove: true,
            motivation: "利用坐标平面的天然法向量，跳过解方程组与作垂线的步骤，极度稳妥。",
            derivation:
              "代 $h=2$ 得 $\\overrightarrow{DE}=\\left(0,-\\frac{a}{2},1\\right)$。平面 $ACC_1A_1$ 法向量 $\\vec{n}=(0,1,0)$。由 $\\sin 45^\\circ=\\frac{a/2}{\\sqrt{a^2/4+1}}=\\frac{\\sqrt{2}}{2}$ 解得 $a=2$。于是点 $D(1,1,0)$ 到 $yOz$ 面的距离直接等于横坐标 $1$。",
          },
        ],
        visualLinks: [
          {
            route: "/vector3d-basis",
            label: "空间向量基底 3D 实验室",
            usageTip: "观察三坐标轴互相垂直时点到坐标平面距离就是对应坐标绝对值。",
          },
        ],
      },
      {
        id: "alt-2",
        title: "平行四边形构造法证第 (1) 问",
        perspective: "辅助中点构造",
        suitableFor: "free-response-rigorous",
        keyIdea: "不直接用 $\\triangle ABC_1$ 的中位线，而是取 $BC,CC_1$ 中点 $N,M$ 构造平行四边形 $EDNM$。",
        derivation:
          "取 $BC$ 中点 $N$、$CC_1$ 中点 $M$，连结 $DN,NM,ME$。在 $\\triangle ABC$ 中 $DN\\parallel AC$ 且 $DN=\\frac{1}{2}AC$；在 $\\triangle ACC_1$ 中 $EM\\parallel AC$ 且 $EM=\\frac{1}{2}AC$。故 $DN\\parallel EM$ 且 $DN=EM$，四边形 $EDNM$ 为平行四边形，从而 $DE\\parallel MN$。又 $MN\\subset$ 平面 $BCC_1B_1$、$DE\\not\\subset$ 平面 $BCC_1B_1$，得 $DE\\parallel$ 平面 $BCC_1B_1$。",
        prosAndCons:
          "优势是符合“中点找中点”的常规辅助线思维；边界是辅助线和证明步骤比直接连 $BC_1$ 稍多一步，且第 (2) 问仍需借 $BC_1$ 或建系。",
        onion: {
          baseModels: [
            {
              name: "平行四边形判定（一组对边平行且相等）",
              textbookModule: "必修第二册 · 第八章 空间直线、平面的平行",
              coreIdea: "把中点 $D,E$ 分别向平面 $BCC_1B_1$ 补中点 $N,M$，构造平行四边形平移 $DE$。",
              relatedRoute: "/solid-position",
              relatedRouteLabel: "打开点线面位置关系 3D 实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（双中位线均平行等于 $\\frac{1}{2}AC$）：通过共同参考边 $AC$ 把 $DE$ 平移到平面 $BCC_1B_1$ 内的 $MN$。",
          ],
          disguises: [
            "多绕一步：不如直接连 $BC_1$ 快，但在立体几何一般题目中“取面内中点构平行四边形”是最通用的万金油。",
          ],
        },
        conditionTable: [
          {
            signal: "$D,E$ 分别为 $AB,AC_1$ 中点，目标面为 $BCC_1B_1$",
            triggeredModel: "分别在面内找中点 $N,M$ 构平行四边形",
            hiddenTrap: "必须写明“平行且相等”才能判定四边形 $EDNM$ 为平行四边形。",
            firstAction: "取 $BC$ 中点 $N$ 与 $CC_1$ 中点 $M$，连结 $DN,NM,ME$。",
          },
          {
            signal: "$DN\\parallel EM$ 且 $DN=EM=\\frac{1}{2}AC$",
            triggeredModel: "线面平行判定定理",
            hiddenTrap: "勿漏 $MN\\subset$ 平面 $BCC_1B_1$ 与 $DE\\not\\subset$ 平面 $BCC_1B_1$。",
            firstAction: "由 $DE\\parallel MN$ 证出线面平行。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "构造平行四边形 $EDNM$ 实现线线平移",
            scorePoint: "辅助构造",
            isDecisiveMove: true,
            motivation: "当找不到共用三角形时，把已知中点分别朝目标平面作中位线是最稳的构造习惯。",
            derivation:
              "取 $BC$ 中点 $N$、$CC_1$ 中点 $M$，连结 $DN,NM,ME$。由中位线知 $DN$ 与 $EM$ 均平行且等于 $\\frac{1}{2}AC$，故四边形 $EDNM$ 为平行四边形，从而 $DE\\parallel MN$。",
          },
          {
            id: "alt2-step-2",
            title: "由线面平行判定定理得出结论",
            scorePoint: "判定收尾",
            derivation:
              "因为 $MN\\subset$ 平面 $BCC_1B_1$，$DE\\not\\subset$ 平面 $BCC_1B_1$，且 $DE\\parallel MN$，所以 $DE\\parallel$ 平面 $BCC_1B_1$。",
          },
        ],
        visualLinks: [
          {
            route: "/solid-position",
            label: "点线面位置关系 3D 实验室",
            usageTip: "对照观察线面平行时将线外线段平移投影进目标平面的几何结构。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "中点联想",
        prompt: "看到 $D$ 是 $AB$ 中点、$E$ 是 $AC_1$ 中点，它们同时在哪个三角形的两条边上？",
      },
      {
        level: 2,
        stage: "平移线面角",
        prompt: "证完 $DE\\parallel BC_1$ 后，把 $DE$ 与平面 $ACC_1A_1$ 的夹角换成 $BC_1$ 与该平面的夹角，是图中的哪个角？",
      },
      {
        level: 3,
        stage: "线面距转化",
        prompt: "算得 $AC=BC=2$ 后，取 $BC$ 中点 $G$ 连 $DG$，为什么 $DG$ 就是直线 $DE$ 到平面 $BCC_1B_1$ 的距离？",
      },
    ],
    microVariant: {
      title: "将线面角 $45^\\circ$ 改为 $30^\\circ$",
      statement: "保持其他条件不变，将 $DE$ 与平面 $ACC_1A_1$ 所成的角由 $45^\\circ$ 改为 $30^\\circ$。",
      oralRequirement: "只需口述：此时 $BC$ 的长和所求距离各变为多少？",
      referenceApproach:
        "在 $\\text{Rt}\\triangle BCC_1$ 中 $\\tan 30^\\circ=\\frac{BC}{CC_1}=\\frac{BC}{2}\\implies BC=\\frac{2\\sqrt{3}}{3}$，故 $AC=\\frac{2\\sqrt{3}}{3}$，所求距离 $DG=\\frac{1}{2}AC=\\frac{\\sqrt{3}}{3}$。",
    },
  },
  coachScript: {
    openingMessage:
      "直三棱柱底面又是直角，综合法和建系法都超好写！先看第 (1) 问：$D,E$ 分别是 $AB,AC_1$ 中点，连结哪一条线段能一步出中位线平行？",
    checkpoints: [
      {
        id: "q15-26a-cp-1",
        title: "中位线证线面平行",
        prompt: "连结哪条线段可得到 $DE$ 平行平面 $BCC_1B_1$ 内的直线？还需要补充哪两句话？",
        expectedKeywords: ["BC_1", "平面", "不在", "包含"],
        successFeedback: "严谨！连结 $BC_1$ 得 $DE\\parallel BC_1$，再写齐“面内”和“面外”条件稳拿 $5$ 分！",
        diagnostics: {
          missed_condition: "线面平行判定定理缺一不可：线在面外、线在面内、两线平行。",
          wrong_model: "观察 $D$ 在 $AB$ 上、$E$ 在 $AC_1$ 上，它们共用顶点 $A$，组成 $\\triangle ABC_1$！",
          tool_conversion_stuck: "把 $B$ 和 $C_1$ 连起来，$DE$ 就是 $\\triangle ABC_1$ 的中位线。",
          calculation_slip: "注意是 $AC_1$ 中点与 $AB$ 中点，所以第三边是 $BC_1$ 而非 $BC$。",
        },
      },
      {
        id: "q15-26a-cp-2",
        title: "线面角求边长与距离",
        prompt: "平移线面角到 $\\angle BC_1C=45^\\circ$ 后，算出 $AC$ 和所求线面距离分别是多少？",
        expectedKeywords: ["2", "1", "DG"],
        successFeedback: "满分通关！$AC=BC=2$，点 $D$ 到平面 $BCC_1B_1$ 的距离是 $\\frac{1}{2}AC=1$！",
        diagnostics: {
          missed_condition: "已知 $CC_1=2$ 且 $\\angle BC_1C=45^\\circ$，利用 $AC=BC$ 得 $AC=2$。",
          wrong_model: "直线平行于平面时，线面距离等于直线上任意一点（选 $D$）到平面的距离。",
          tool_conversion_stuck: "建系更直接：$D(1,1,0)$ 到 $yOz$ 面的距离直接读横坐标是多少？",
          calculation_slip: "$D$ 是 $AB$ 中点，所以到平面 $BCC_1B_1$ 距离是 $AC$ 的一半，等于 $1$ 不是 $2$。",
        },
      },
    ],
    closingSummary: [
      "证线面平行时先看两个中点是否共用一个顶点，共用即直接连第三边用中位线。",
      "第 (1) 问证出的平行线，在第 (2) 问里常常直接用来平移空间角。",
      "遇到直三棱柱且底面有直角，用坐标轴单位向量当法向量，建系复核只需一分钟。",
    ],
    variantQuestion:
      "如果线面角从 $45^\\circ$ 改为 $30^\\circ$，请口述直线 $DE$ 到平面 $BCC_1B_1$ 的距离是多少？",
  },
};
