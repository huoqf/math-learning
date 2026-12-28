/**
 * @file src/data/gaokaoFinale/2025-qg1-math-09.ts
 * @description 2025 年全国一卷数学第 9 题（6 分，多选题 · 正三棱柱空间位置关系）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_09: FinaleProblem = {
  id: "2025-qg1-math-09",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 9,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "正三棱柱中点连线的线面垂直与线面平行综合判定",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 空间位置关系",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 4–5 页",
  stem: [
    "在正三棱柱 $ABC-A_1B_1C_1$ 中，$D$ 为 $BC$ 的中点，则（ ）",
    "A. $AD\\perp A_1C$",
    "B. $BC\\perp$ 平面 $AA_1D$",
    "C. $AD\\parallel A_1B_1$",
    "D. $CC_1\\parallel$ 平面 $AA_1D$",
  ].join("\n"),
  officialAnswer: "BD。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$BC\\perp AD$ 且 $BC\\perp AA_1\\implies BC\\perp$ 平面 $AA_1D$（B 对）；$CC_1\\parallel AA_1$ 且 $CC_1\\not\\subset$ 平面 $AA_1D$、$AA_1\\subset$ 平面 $AA_1D\\implies CC_1\\parallel$ 平面 $AA_1D$（D 对）；A 与 C 均不成立，选 BD。",
  deconstruction: {
    primaryMethodLabel: "立体几何判定定理综合推理法",
    visualLinks: [
      {
        label: "空间位置关系实验室",
        route: "/solid-position",
        usageTip: "3D 观察正三棱柱中的线面垂直与线面平行关系。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间向量基向量实验室",
        route: "/vector3d-basis",
        usageTip: "用空间直角坐标系与向量点积一键校验四选项。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "线面垂直与线面平行判定定理",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "正三棱柱侧棱垂直于底面，底面为等边三角形，中点连线 $AD\\perp BC$ 是天然垂直抓手。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（底面中线 + 直棱柱侧棱 → 线面垂直）：$BC\\perp AD$ 与 $BC\\perp AA_1$ 立刻锁死 $BC\\perp$ 平面 $AA_1D$（B 对）。",
        "接口 2（侧棱互相平行 → 线面平行）：$CC_1\\parallel AA_1$ 直接给出 $CC_1\\parallel$ 平面 $AA_1D$（D 对）。",
      ],
      disguises: [
        "误判 A：$AD\\perp BC$ 并不推出 $AD\\perp A_1C$，因为 $\\overrightarrow{AD}\\cdot\\overrightarrow{A_1C}=\\overrightarrow{AD}\\cdot(\\overrightarrow{AC}-\\overrightarrow{AA_1})=AD^2\\neq 0$！",
      ],
    },
    conditionTable: [
      {
        signal: "正三棱柱，$D$ 为 $BC$ 中点",
        triggeredModel: "等边三线合一 + 侧棱垂底",
        hiddenTrap: "底面中线 $AD$ 只垂直于 $BC$，与 $AC,AB$ 的夹角都是 $30^\\circ$。",
        firstAction: "标出 $AD\\perp BC$、$AA_1\\perp$ 平面 $ABC$。",
      },
      {
        signal: "检验选项 A（$AD\\perp A_1C$）与 C（$AD\\parallel A_1B_1$）",
        triggeredModel: "反证/夹角校验",
        hiddenTrap: "$AD$ 与 $A_1B_1$ 在底面投影夹角为 $30^\\circ$，实际为异面直线。",
        firstAction: "排除 A、C，锁定 BD。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "证明选项 B、D 正确",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "利用正三棱柱“底正、侧垂、侧棱平行”三大本征性质，直接套线面垂直与线面平行判定定理。",
        derivation:
          "**B 正确**：因为 $\\triangle ABC$ 为等边三角形、$D$ 为 $BC$ 中点，所以 $BC\\perp AD$。又正三棱柱中 $AA_1\\perp$ 平面 $ABC$，$BC\\subset$ 平面 $ABC$，故 $AA_1\\perp BC$。因 $AD\\cap AA_1=A$ 且 $AD,AA_1\\subset$ 平面 $AA_1D$，所以 $BC\\perp$ 平面 $AA_1D$。\n**D 正确**：由正三棱柱性质知 $CC_1\\parallel AA_1$，且 $CC_1\\not\\subset$ 平面 $AA_1D$，$AA_1\\subset$ 平面 $AA_1D$，所以 $CC_1\\parallel$ 平面 $AA_1D$。",
      },
      {
        id: "step-2",
        title: "反证并排除选项 A、C",
        scorePoint: "排除核验",
        derivation:
          "**A 错误**：若 $AD\\perp A_1C$，又 $AD\\perp AA_1$ 且 $AA_1\\cap A_1C=A_1$，则 $AD\\perp$ 平面 $ACC_1A_1$，从而 $AD\\perp AC$，这与 $\\angle DAC=30^\\circ$ 矛盾！\n**C 错误**：$A_1B_1\\parallel AB$，而 $AD$ 与 $AB$ 相交于 $A$（夹角 $30^\\circ$），故 $AD$ 与 $A_1B_1$ 为异面直线，不平行。综上选 BD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-coord-vector",
        title: "空间直角坐标系向量一键验算",
        perspective: "空间向量 · 代数硬算",
        suitableFor: "objective-fast",
        keyIdea:
          "以 $D$ 为原点，$\\overrightarrow{DB},\\overrightarrow{DA},\\overrightarrow{DD_1}$ 为正交轴建系，用向量点积和共线比例零死角校验 A/B/C/D！",
        derivation:
          "设底面边长为 $2$、高为 $h>0$，以 $D$ 为原点建立空间直角坐标系 $D-xyz$：\n$D(0,0,0),\\;B(1,0,0),\\;C(-1,0,0),\\;A(0,\\sqrt{3},0),\\;A_1(0,\\sqrt{3},h),\\;B_1(1,0,h),\\;C_1(-1,0,h).$\n- **A**：$\\overrightarrow{AD}=(0,-\\sqrt{3},0)$，$\\overrightarrow{A_1C}=(-1,-\\sqrt{3},-h)$，点积为 $3\\neq 0$，**错**；\n- **B**：$\\overrightarrow{BC}=(-2,0,0)$ 分别与 $\\overrightarrow{AD}=(0,-\\sqrt{3},0)$ 和 $\\overrightarrow{AA_1}=(0,0,h)$ 点积均为 $0$，**对**；\n- **C**：$\\overrightarrow{AD}=(0,-\\sqrt{3},0)$ 与 $\\overrightarrow{A_1B_1}=(1,-\\sqrt{3},0)$ 不共线，**错**；\n- **D**：$\\overrightarrow{CC_1}=(0,0,h)=\\overrightarrow{AA_1}$，且 $C$ 不在平面 $x=0$（即平面 $AA_1D$）内，**对**！选 BD。",
        prosAndCons: "零空间想象负担，用纯坐标点积 $100\\%$ 免疫视觉错觉。",
        visualLinks: [
          {
            label: "空间向量基向量实验室",
            route: "/vector3d-basis",
            usageTip: "在 3D 空间坐标系中验证正交基与向量点积。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "空间向量垂直与平行坐标判别",
              textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
              coreIdea: "垂直等价于点积为 $0$，平行等价于分量成比例。",
              relatedRoute: "/vector3d-basis",
              relatedRouteLabel: "打开空间向量实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$D$ 为原点 → 平面 $AA_1D$ 即 $x=0$）：一眼识别点 $C(-1,0,0)$ 不在平面内！",
          ],
          disguises: [
            "注意建系设边长 $2$ 消分数，高保留一般正数 $h$。",
          ],
        },
        conditionTable: [
          {
            signal: "正三棱柱以 $BC$ 中点 $D$ 为原点",
            triggeredModel: "右手空间坐标系 $D-xyz$",
            hiddenTrap: "$A$ 的纵坐标是 $\\sqrt{3}$（边长设 $2$ 时）。",
            firstAction: "写出 $A,B,C,D,A_1,B_1,C_1$ 坐标。",
          },
          {
            signal: "逐项核验四个位置关系",
            triggeredModel: "点积判垂直、共线判平行",
            hiddenTrap: "判 D 选项还需验证 $C(-1,0,0)$ 不在平面 $x=0$ 内。",
            firstAction: "算点积锁定 BD。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "建立 $D-xyz$ 并写出关键向量",
            scorePoint: "坐标化",
            derivation:
              "$\\overrightarrow{AD}=(0,-\\sqrt{3},0)$，$\\overrightarrow{BC}=(-2,0,0)$，$\\overrightarrow{AA_1}=\\overrightarrow{CC_1}=(0,0,h)$。",
          },
          {
            id: "alt-step-2",
            title: "逐项计算点积与共线关系锁定 BD",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用平面 $AA_1D$ 恰为 $x=0$ 的极简坐标方程，四项瞬间口算验证。",
            derivation:
              "A 点积 $3\\neq 0$（错）；B 向量 $(-2,0,0)$ 垂直于 $x=0$ 平面（对）；C 不成比例（错）；D 平行且 $x_C=-1\\neq 0$（对）。选 BD。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "抓垂直", prompt: "正三角形中线 $AD$ 和侧棱 $AA_1$ 都垂直于哪条底边？" },
      { level: 2, stage: "判 A 选项", prompt: "如果 $AD\\perp A_1C$，会推出 $AD\\perp AC$，这符合等边三角形吗？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "判断 $B_1C_1$ 与平面 $AA_1D$ 的关系",
      statement: "沿用本题正三棱柱与中点 $D$。",
      oralRequirement: "只需口述：直线 $B_1C_1$ 与平面 $AA_1D$ 是平行还是垂直？",
      referenceApproach: "因 $B_1C_1\\parallel BC$ 且 $BC\\perp$ 平面 $AA_1D$，故 $B_1C_1\\perp$ 平面 $AA_1D$。",
    },
  },
  coachScript: {
    openingMessage: "正三棱柱中点 $D$ 直接送出 $AD\\perp BC$ 和 $AA_1\\perp BC$！先判断 B、D 对不对，再用反证法检验 A！",
    checkpoints: [
      {
        id: "q09-25a-cp-1",
        title: "判定四个空间位置关系选项",
        prompt: "最终正确的选项是哪两个？简要说明 A 为什么错。",
        expectedKeywords: ["BD", "30", "AC", "点积"],
        successFeedback: "全对！$BC\\perp$ 平面 $AA_1D$（B 对），$CC_1\\parallel$ 平面 $AA_1D$（D 对）；而 $\\angle DAC=30^\\circ$ 故 A 错！",
        diagnostics: {
          missed_condition: "正三棱柱底面是正三角形，所以 $\\angle DAC=30^\\circ\\neq 90^\\circ$。",
          wrong_model: "若 $AD\\perp A_1C$ 且 $AD\\perp AA_1$，会推出 $AD\\perp$ 面 $ACC_1A_1$ 即 $AD\\perp AC$ 矛盾。",
          tool_conversion_stuck: "也可以设 $D$ 为原点建系，算 $\\overrightarrow{AD}\\cdot\\overrightarrow{A_1C}=3\\neq 0$！",
          calculation_slip: "$C$ 选项中 $AD$ 与 $AB$ 相交，而 $A_1B_1\\parallel AB$，故 $AD$ 与 $A_1B_1$ 异面。",
        },
      },
    ],
    closingSummary: [
      "正三棱柱底边中点永远配合三线合一送出 $AD\\perp BC$ 与 $BC\\perp$ 平面 $AA_1D$。",
      "排除空间垂直误判常用“反证法推得底面已知夹角 $30^\\circ=90^\\circ$ 矛盾”。",
      "小题中以 $D$ 为原点建系让平面 $AA_1D$ 化为 $x=0$，检验速度极快。",
    ],
    variantQuestion: "沿用本题条件，请口述直线 $B_1C_1$ 与平面 $AA_1D$ 是平行还是垂直？",
  },
};
