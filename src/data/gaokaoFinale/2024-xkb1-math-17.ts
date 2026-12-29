/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-17.ts
 * @description 2024 年新课标 I 卷数学第 17 题（15 分，解答大题 · 线面平行与二面角反求边长）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_17: FinaleProblem = {
  id: "2024-xkb1-math-17",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 17,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "四棱锥线面平行证明与二面角正弦值反求棱长",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 线面平行与二面角反求边长",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 4 页",
  stem: [
    "如图，四棱锥 $P-ABCD$ 中，$PA\\perp$ 底面 $ABCD$，$PA=AC=2$，$BC=1$，$AB=\\sqrt{3}$。",
    "(1) 若 $AD\\perp PB$，证明：$AD\\parallel$ 平面 $PBC$；",
    "(2) 若 $AD\\perp DC$，且二面角 $A-CP-D$ 的正弦值为 $\\frac{\\sqrt{42}}{7}$，求 $AD$。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（先证 $AD\\perp AB$ 与 $BC\\perp AB$，得 $AD\\parallel BC$ 推线面平行）；",
    "(2) $AD=\\sqrt{3}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：在直角三角形 $ADC$ 中以 $D$ 为原点建系，$\\cos^2\\theta=\\frac{4-t^2}{4+t^2}=\\frac{1}{7}\\implies t^2=3\\implies AD=\\sqrt{3}$。",
  deconstruction: {
    primaryMethodLabel: "双垂直证平行 + 以直角顶点 D 建系向量法",
    visualLinks: [
      {
        label: "空间角 3D 实验室",
        route: "/solid-angle",
        usageTip: "对比向量法求法向量夹角与综合几何作二面角平面角。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间向量参数化实验室",
        route: "/solid-parametric",
        usageTip: "体验将未知边长 $AD=t$ 代入向量坐标反解参数。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间位置关系实验室",
        route: "/solid-position",
        usageTip: "3D 观察线面垂直传递推线面平行的完整链路。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "勾股逆定理与线面垂直推平行",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "由 $AB^2+BC^2=3+1=4=AC^2$ 得 $BC\\perp AB$；又由 $AD\\perp PA$ 与 $AD\\perp PB$ 推得 $AD\\perp AB$，同一平面内双垂直即平行！",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
        {
          name: "空间直角坐标系巧选原点与参数法",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "第 (2) 问不要死磕以 $A$ 为原点！条件给了 $AD\\perp DC$，**直接以 $D$ 为原点**，$DA,DC$ 为 $x,y$ 轴，坐标瞬间最简！",
          relatedRoute: "/solid-parametric",
          relatedRouteLabel: "打开空间向量参数化实验室",
        },
        {
          name: "法向量夹角公式反解未知边长",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "设 $AD=t\\,(0<t<2)$，将二面角正弦值 $\\frac{\\sqrt{42}}{7}$ 转为 $\\cos^2\\theta=\\frac{1}{7}$，代入法向量公式解一元方程得 $t=\\sqrt{3}$。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（隐藏直角 → 双垂直推平行）：第 (1) 问的边长 $1,\\sqrt{3},2$ 暗藏 $\\angle ABC=90^\\circ$，与 $AD\\perp AB$ 对接得到 $AD\\parallel BC$。",
        "接口 2（切换原点 $D$ → 极简法向量）：以 $D$ 为原点后，平面 $CPD$ 的法向量为 $(2,0,-t)$，平面 $ACP$ 的法向量为 $(\\sqrt{4-t^2},t,0)$，点积瞬间只有一项！",
      ],
      disguises: [
        "建系惯性陷阱：很多同学一看到 $PA\\perp$ 底面就习惯把原点放在 $A$ 点，结果 $D$ 点坐标要解三角函数或圆方程；其实把原点放到直角顶点 $D$、$z$ 轴平行于 $AP$，计算量直降 $80\\%$！",
      ],
    },
    conditionTable: [
      {
        signal: "$PA\\perp$ 底面，$AD\\perp PB$，$AB=\\sqrt{3},BC=1,AC=2$",
        triggeredModel: "线面垂直 + 勾股逆定理",
        hiddenTrap:
          "证 $AD\\parallel$ 平面 $PBC$ 必须写明 $BC\\subset$ 平面 $PBC$、$AD\\not\\subset$ 平面 $PBC$。",
        firstAction:
          "先证 $AD\\perp$ 平面 $PAB$ 得 $AD\\perp AB$，再算 $AB^2+BC^2=AC^2$ 得 $BC\\perp AB$。",
      },
      {
        signal:
          "$AD\\perp DC$，二面角 $A-CP-D$ 正弦值为 $\\frac{\\sqrt{42}}{7}$",
        triggeredModel: "以 $D$ 为原点建系 + $\\cos^2\\theta=1-\\sin^2\\theta$",
        hiddenTrap:
          "只用到 $A,C,D,P$ 四点，完全不需要 $B$ 点坐标！记得定义域 $0<t<2$。",
        firstAction:
          "设 $AD=t$，写 $D(0,0,0),A(t,0,0),C(0,\\sqrt{4-t^2},0),P(t,0,2)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由 $AD\\perp AB$ 与 $BC\\perp AB$ 证线面平行",
        scorePoint: "约 5 分",
        derivation:
          "因为 $PA\\perp$ 底面 $ABCD$，$AD\\subset$ 底面 $ABCD$，所以 $PA\\perp AD$。又已知 $AD\\perp PB$，$PA\\cap PB=P$，且 $PA,PB\\subset$ 平面 $PAB$，故 $AD\\perp$ 平面 $PAB$。因为 $AB\\subset$ 平面 $PAB$，所以 $AD\\perp AB$。\n在 $\\triangle ABC$ 中，$AB^2+BC^2=(\\sqrt{3})^2+1^2=4=AC^2$，由勾股定理逆定理得 $BC\\perp AB$。\n因为 $A,B,C,D$ 共面，在同一平面内同时垂直于 $AB$ 的两直线平行，故 $AD\\parallel BC$。又 $BC\\subset$ 平面 $PBC$，$AD\\not\\subset$ 平面 $PBC$，所以 $AD\\parallel$ 平面 $PBC$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：以 $D$ 为原点建系并用二面角反求 $AD$",
        scorePoint: "约 10 分",
        isDecisiveMove: true,
        motivation:
          "二面角 $A-CP-D$ 只涉及 $A,C,D,P$ 四个点，与 $B$ 点完全无关！果断抛开 $A$ 点，改用直角顶点 $D$ 作原点建系，两个平面的法向量立刻各含一个零分量，方程两行就解出 $AD=\\sqrt{3}$！",
        derivation:
          "因为 $AD\\perp DC$ 且 $PA\\perp$ 底面 $ABCD$，以 $D$ 为原点，$DA,DC$ 所在直线分别为 $x,y$ 轴，过 $D$ 且平行于 $AP$ 的射线为 $z$ 轴建立空间直角坐标系。设 $AD=t\\,(0<t<2)$，由 $AC=2$ 得 $DC=\\sqrt{4-t^2}$。各点坐标为：\n$D(0,0,0),\\quad A(t,0,0),\\quad C\\left(0,\\sqrt{4-t^2},0\\right),\\quad P(t,0,2).$\n求两平面法向量：\n- 平面 $CPD$：$\\overrightarrow{DP}=(t,0,2)$，$\\overrightarrow{DC}=(0,\\sqrt{4-t^2},0)$。取法向量 $\\vec{n}_1=(2,0,-t)$（满足 $2t-2t=0$ 且点积 $\\overrightarrow{DC}$ 为 $0$）；\n- 平面 $ACP$：$\\overrightarrow{AP}=(0,0,2)$，$\\overrightarrow{AC}=(-t,\\sqrt{4-t^2},0)$。取法向量 $\\vec{n}_2=(\\sqrt{4-t^2},t,0)$。\n由题意 $\\sin\\theta=\\frac{\\sqrt{42}}{7}$，得 $\\cos^2\\theta=1-\\frac{42}{49}=\\frac{1}{7}$。另一方面：\n$\\cos^2\\theta=\\frac{(\\vec{n}_1\\cdot\\vec{n}_2)^2}{|\\vec{n}_1|^2\\cdot|\\vec{n}_2|^2}=\\frac{\\left(2\\sqrt{4-t^2}\\right)^2}{(4+t^2)\\cdot 4}=\\frac{4-t^2}{4+t^2}.$\n故 $\\frac{4-t^2}{4+t^2}=\\frac{1}{7}$，解得 $28-7t^2=4+t^2\\implies 8t^2=24\\implies t^2=3$。因 $t>0$，故 $AD=\\sqrt{3}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-geometric-dihedral",
        title: "纯综合几何作高 + 等面积法求二面角平面角",
        perspective: "综合几何 · 零建系向量",
        suitableFor: "free-response-rigorous",
        keyIdea:
          "过 $D$ 作 $DE\\perp AC$ 得 $DE\\perp$ 平面 $PAC$，再过 $E$ 作 $EF\\perp CP$ 连 $DF$，由线面垂直判定证出 $\\angle DFE$ 就是二面角 $A-CP-D$ 的平面角！",
        derivation:
          "由 $PA\\perp$ 底面 $ABCD$ 知平面 $PAC\\perp$ 底面 $ABCD$，交线为 $AC$。\n过 $D$ 作 $DE\\perp AC$ 于 $E$，由面面垂直性质定理得 $DE\\perp$ 平面 $PAC$；再过 $E$ 作 $EF\\perp CP$ 于 $F$，连接 $DF$。\n因为 $DE\\perp CP$ 且 $EF\\perp CP$、$DE\\cap EF=E$，所以 $CP\\perp$ 平面 $DEF$，从而 $CP\\perp DF$。因此 $\\angle DFE$ 即为二面角 $A-CP-D$ 的平面角。\n设 $AD=t\\,(0<t<2)$，则在 $\\mathrm{Rt}\\triangle ADC$ 中 $CD=\\sqrt{4-t^2}$，由等面积法得 $DE=\\frac{t\\sqrt{4-t^2}}{2}$，且由射影比例得 $CE=\\frac{CD^2}{AC}=\\frac{4-t^2}{2}$。\n又 $PA=AC=2$，$\\triangle PAC$ 为等腰直角三角形，$\\angle ACP=45^\\circ$，故 $EF=CE\\cdot\\sin 45^\\circ=\\frac{\\sqrt{2}(4-t^2)}{4}$。\n由 $\\sin\\angle DFE=\\frac{\\sqrt{42}}{7}$ 得 $\\tan\\angle DFE=\\sqrt{6}$。另一方面在 $\\mathrm{Rt}\\triangle DEF$ 中：\n$\\tan\\angle DFE=\\frac{DE}{EF}=\\frac{t\\sqrt{4-t^2}/2}{\\sqrt{2}(4-t^2)/4}=\\frac{\\sqrt{2}t}{\\sqrt{4-t^2}}.$\n令 $\\frac{\\sqrt{2}t}{\\sqrt{4-t^2}}=\\sqrt{6}$，平方得 $\\frac{2t^2}{4-t^2}=6\\implies t^2=3\\implies AD=\\sqrt{3}$。",
        prosAndCons:
          "零空间坐标系与法向量运算，全程仅用课标内面面垂直性质定理与等面积法，几何美感极强！",
        visualLinks: [
          {
            label: "空间角 3D 实验室",
            route: "/solid-angle",
            usageTip: "3D 旋转观察二面角平面角 $\\angle DFE$ 的垂直关系。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "面面垂直性质定理与二面角平面角构造",
              textbookModule: "必修第二册 · 第八章 立体几何初步",
              coreIdea:
                "作 $DE\\perp AC$ 得线面垂直，再作 $EF\\perp CP$ 连 $DF$ 锁出平面角 $\\angle DFE$。",
              relatedRoute: "/solid-angle",
              relatedRouteLabel: "打开空间角实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$\\triangle PAC$ 为等腰直角）：$\\angle ACP=45^\\circ$ 让 $EF=\\frac{\\sqrt{2}}{2}CE$ 一行写出。",
          ],
          disguises: [
            "在 $\\mathrm{Rt}\\triangle DEF$ 中记得先将 $\\sin\\theta=\\frac{\\sqrt{42}}{7}$ 转为 $\\tan\\theta=\\sqrt{6}$。",
          ],
        },
        conditionTable: [
          {
            signal: "$PA\\perp$ 底面，$AD\\perp DC$，求二面角 $A-CP-D$",
            triggeredModel: "双垂直构造平面角 $\\angle DFE$",
            hiddenTrap:
              "须完整写清 $CP\\perp$ 平面 $DEF\\implies CP\\perp DF$。",
            firstAction: "作 $DE\\perp AC$，$EF\\perp CP$，连接 $DF$。",
          },
          {
            signal: "在 $\\mathrm{Rt}\\triangle DEF$ 中用 $t=AD$ 表示 $DE,EF$",
            triggeredModel: "等面积法 + $45^\\circ$ 正弦比例",
            hiddenTrap:
              "$\\sin\\theta=\\frac{\\sqrt{42}}{7}\\implies \\cos\\theta=\\frac{\\sqrt{7}}{7}\\implies \\tan\\theta=\\sqrt{6}$。",
            firstAction:
              "列 $\\frac{\\sqrt{2}t}{\\sqrt{4-t^2}}=\\sqrt{6}$ 解出 $t=\\sqrt{3}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "构造并证明 $\\angle DFE$ 为二面角平面角",
            scorePoint: "几何作角",
            isDecisiveMove: true,
            motivation:
              "依托平面 $PAC\\perp$ 底面，连作两次垂线并用线面垂直判定定理直接锁出平面角。",
            derivation:
              "作 $DE\\perp AC$ 得 $DE\\perp$ 平面 $PAC$；作 $EF\\perp CP$ 连 $DF$，证得 $CP\\perp$ 平面 $DEF$，故 $\\angle DFE$ 为平面角。",
          },
          {
            id: "alt-step-2",
            title: "用等面积法与 $45^\\circ$ 角解出 $AD=\\sqrt{3}$",
            scorePoint: "比例求解",
            derivation:
              "求得 $DE=\\frac{t\\sqrt{4-t^2}}{2},\\,EF=\\frac{\\sqrt{2}(4-t^2)}{4}$，由 $\\tan\\angle DFE=\\frac{DE}{EF}=\\sqrt{6}$ 解得 $t=\\sqrt{3}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问提示",
        prompt:
          "算出 $AB^2+BC^2$ 和 $AC^2$ 发现什么？再证出 $AD\\perp$ 平面 $PAB$，就能拿到两直线同垂直于 $AB$！",
      },
      {
        level: 2,
        stage: "巧选原点",
        prompt:
          "第 (2) 问只涉及 $A,C,D,P$ 四点且给了 $AD\\perp DC$。把原点放在 $D$ 点而不是 $A$ 点，设 $AD=t$，四个点坐标有多简洁？",
      },
      {
        level: 3,
        stage: "方程收尾",
        prompt:
          "算出法向量 $\\vec{n}_1=(2,0,-t)$ 与 $\\vec{n}_2=(\\sqrt{4-t^2},t,0)$ 后，先把正弦 $\\frac{\\sqrt{42}}{7}$ 平方化成 $\\cos^2\\theta=\\frac{1}{7}$ 再列方程！",
      },
    ],
    microVariant: {
      title: "检查若二面角 $A-CP-D$ 的正弦值改为 $\\frac{2\\sqrt{5}}{5}$",
      statement:
        "把第 (2) 问中的正弦值改为 $\\frac{2\\sqrt{5}}{5}$，其余条件不变。",
      oralRequirement:
        "只需口述：此时 $\\cos^2\\theta$ 等于多少？解出的 $AD$ 边长是多少？",
      referenceApproach:
        "$\\cos^2\\theta=1-\\frac{4}{5}=\\frac{1}{5}$，解 $\\frac{4-t^2}{4+t^2}=\\frac{1}{5}$ 得 $6t^2=16\\implies t^2=\\frac{8}{3}$，故 $AD=\\frac{2\\sqrt{6}}{3}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道立体几何大题两问都有巧招！第 (1) 问靠 $AD\\perp AB$ 与 $BC\\perp AB$ 轻松证平行。第 (2) 问只涉及 $A,C,D,P$ 四个点且 $AD\\perp DC$，我们把原点选在 $D$ 点并设 $AD=t$，你能写出 $A,C,P$ 坐标吗？",
    checkpoints: [
      {
        id: "q17-24a-cp-1",
        title: "巧选原点 D 写出坐标",
        prompt: "设 $AD=t\\,(0<t<2)$，以 $D$ 为原点写出 $A,C,P$ 的坐标。",
        expectedKeywords: ["(t,0,0)", "4-t^2", "(t,0,2)"],
        successFeedback:
          "太清爽了！$A(t,0,0),\\,C(0,\\sqrt{4-t^2},0),\\,P(t,0,2)$，连 $B$ 点根本不用管！",
        diagnostics: {
          missed_condition:
            "记住题干给了 $AC=2$ 与 $PA=2$，以及 $AD\\perp DC$。",
          wrong_model:
            "因为 $DA\\perp DC$ 且 $z$ 轴平行于 $AP$，直接以 $D$ 为原点建系。",
          tool_conversion_stuck:
            "在 $\\mathrm{Rt}\\triangle ADC$ 中，$DC=\\sqrt{AC^2-AD^2}=\\sqrt{4-t^2}$，点 $P$ 在 $A$ 正上方高 $2$ 处。",
          calculation_slip: "$P$ 的坐标是 $(t,0,2)$ 不是 $(0,0,2)$。",
        },
      },
      {
        id: "q17-24a-cp-2",
        title: "法向量余弦反解 t",
        prompt:
          "两法向量为 $\\vec{n}_1=(2,0,-t)$ 与 $\\vec{n}_2=(\\sqrt{4-t^2},t,0)$。把 $\\sin\\theta=\\frac{\\sqrt{42}}{7}$ 转为 $\\cos^2\\theta$ 后解出 $AD$？",
        expectedKeywords: ["1/7", "√3", "根号3", "t^2=3"],
        successFeedback:
          "通关！$\\frac{4-t^2}{4+t^2}=\\frac{1}{7}\\implies t^2=3\\implies AD=\\sqrt{3}$！",
        diagnostics: {
          missed_condition:
            "注意题干给的是二面角的**正弦值**，先算 $\\cos^2\\theta=1-\\sin^2\\theta$ 再和向量公式对接。",
          wrong_model: "直接平方列 $\\cos^2\\theta$ 方程，避开绝对值和根号！",
          tool_conversion_stuck:
            "$\\vec{n}_1\\cdot\\vec{n}_2=2\\sqrt{4-t^2}$，$|\\vec{n}_1|^2=4+t^2$，$|\\vec{n}_2|^2=4$，化简后等于 $\\frac{1}{7}$？",
          calculation_slip:
            "$7(4-t^2)=4+t^2\\implies 24=8t^2\\implies t^2=3\\implies AD=\\sqrt{3}$。",
        },
      },
    ],
    closingSummary: [
      "几何边长出现 $1,\\sqrt{3},2$ 时立刻敏感检查勾股逆定理找直角。",
      "建系不必死绑顶点 $A$——目标二面角只涉及哪四点，就选这四点里的直角顶点作原点。",
      "已知二面角正弦反求参数时，统一列 $\\cos^2\\theta=1-\\sin^2\\theta$ 方程最干净。",
    ],
    variantQuestion:
      "若把正弦值改为 $\\frac{2\\sqrt{5}}{5}$，请口述此时 $\\cos^2\\theta$ 等于多少？",
  },
};
