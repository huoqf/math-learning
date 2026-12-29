/**
 * @file src/data/gaokaoFinale/2025-qg2-math-17.ts
 * @description 2025 年全国二卷数学第 17 题（15 分，解答大题 · 翻折与二面角正弦值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_17: FinaleProblem = {
  id: "2025-qg2-math-17",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 17,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "直角梯形翻折构型、线面平行与二面角正弦值",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 翻折与二面角",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 9–11 页",
  stem: [
    "如图，四边形 $ABCD$ 中，$AB\\parallel CD$，$\\angle DAB=90^\\circ$，$F$ 为 $CD$ 中点，$E$ 在 $AB$ 上，$EF\\parallel AD$，$AB=3AD$，$CD=2AD$。将四边形 $EFDA$ 沿 $EF$ 翻折至四边形 $EFD'A'$，使得面 $EFD'A'$ 与面 $EFCB$ 所成的二面角为 $60^\\circ$。",
    "(1) 证明：$A'B\\parallel$ 平面 $CD'F$；",
    "(2) 求面 $BCD'$ 与面 $EFD'A'$ 所成的二面角的正弦值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（先证平面 $A'EB\\parallel$ 平面 $CD'F$，再推线面平行）；",
    "(2) 二面角的正弦值为 $\\frac{\\sqrt{42}}{7}$。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 9–10 页的 2 处笔误：① 原 PDF 将本题顺排误标为“第 14 题”（实际为全国二卷第 17 题，15 分）；② 第 (1) 问解析中误将“平面 $CD'F$”印为“平面 $CD'E$”。",
  deconstruction: {
    primaryMethodLabel: "面面平行推线面平行 + 等边中点建系法",
    visualLinks: [
      {
        label: "立体几何翻折实验室",
        route: "/solid-folding",
        usageTip:
          "动态演示翻折 $60^\\circ$ 二面角时折痕 $EF$ 两侧垂直关系保持不变。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间角 3D 实验室",
        route: "/solid-angle",
        usageTip:
          "回顾法向量夹角余弦与二面角正弦值 $\\sin\\theta=\\sqrt{1-\\cos^2\\theta}$ 的转化。",
        isDedicatedAnimation: false,
      },
      {
        label: "空间位置关系实验室",
        route: "/solid-position",
        usageTip: "复习面面平行判定定理推线面平行的完整书写规范。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "面面平行判定与性质定理",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "通过证 $EB\\parallel FC$ 与 $A'E\\parallel D'F$ 推出平面 $A'EB\\parallel$ 平面 $CD'F$，从而里面任一条直线 $A'B$ 均平行于平面 $CD'F$。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
        {
          name: "翻折不变量与二面角平面角",
          textbookModule: "必修第二册 · 第八章 + 选择性必修第一册 · 第一章",
          coreIdea:
            "翻折前后垂直关系不变：$D'F\\perp EF$ 且 $FC\\perp EF$，故 $\\angle D'FC=60^\\circ$ 就是二面角 $D'-EF-C$ 的平面角！",
          relatedRoute: "/solid-folding",
          relatedRouteLabel: "打开立体几何翻折实验室",
        },
        {
          name: "空间向量法向量求二面角正弦值",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "设 $AD=1$ 后 $\\triangle D'FC$ 为等边三角形，取 $FC$ 中点 $O$ 作高 $D'O\\perp$ 平面 $EFCB$ 建系，求法向量余弦再化正弦。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（翻折垂直 → 建系原点）：因 $D'F=FC=1$ 且 $\\angle D'FC=60^\\circ$，取 $FC$ 中点 $O$ 直接得 $D'O\\perp FC$ 且 $D'O\\perp$ 底面 $EFCB$！",
        "接口 2（设 $AD=1$ → 零字母坐标）：题目未给绝对长度，设 $AD=1$ 得 $AB=3,CD=2,FC=D'F=1$，所有坐标均为简洁小整数与分数。",
      ],
      disguises: [
        "正余弦陷阱：题目最终问的是二面角的**正弦值**而不是余弦值！算出 $|\\cos\\theta|=\\frac{\\sqrt{7}}{7}$ 后别忘 $\\sin\\theta=\\sqrt{1-\\frac{1}{7}}=\\frac{\\sqrt{42}}{7}$。",
      ],
    },
    conditionTable: [
      {
        signal: "$AB\\parallel CD$，$EF\\parallel AD$，翻折至 $EFD'A'$",
        triggeredModel: "面面平行推线面平行",
        hiddenTrap:
          "证面面平行须写清 $A'E\\cap EB=E$ 且 $A'E,EB\\subset$ 平面 $A'EB$。",
        firstAction:
          "先由 $EB\\parallel FC$ 和 $A'E\\parallel D'F$ 分别证两条直线平行于平面 $CD'F$。",
      },
      {
        signal: "面 $EFD'A'$ 与面 $EFCB$ 成 $60^\\circ$，$CD=2AD$，$F$ 为中点",
        triggeredModel: "等边 $\\triangle D'FC$ + 取中点 $O$ 建系",
        hiddenTrap:
          "注意先证明 $D'O\\perp$ 平面 $EFCB$（因 $EF\\perp$ 平面 $D'FC$）。",
        firstAction:
          "设 $AD=1$，取 $FC$ 中点 $O$，写出 $C,B,D',E,F$ 五点坐标。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：证面面平行推 $A'B\\parallel$ 平面 $CD'F$",
        scorePoint: "约 5 分",
        derivation:
          "因为 $AB\\parallel CD$，即 $EB\\parallel FC$，又 $FC\\subset$ 平面 $CD'F$、$EB\\not\\subset$ 平面 $CD'F$，故 $EB\\parallel$ 平面 $CD'F$。\n由翻折前 $EF\\parallel AD$ 知翻折后 $A'E\\parallel D'F$，又 $D'F\\subset$ 平面 $CD'F$、$A'E\\not\\subset$ 平面 $CD'F$，故 $A'E\\parallel$ 平面 $CD'F$。\n因为 $EB\\cap A'E=E$ 且 $EB,A'E\\subset$ 平面 $A'EB$，所以平面 $A'EB\\parallel$ 平面 $CD'F$。又 $A'B\\subset$ 平面 $A'EB$，故 $A'B\\parallel$ 平面 $CD'F$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：取 $FC$ 中点 $O$ 建系并用向量法求二面角正弦值",
        scorePoint: "约 10 分",
        isDecisiveMove: true,
        motivation:
          "翻折后 $EF$ 同时垂直于 $D'F$ 和 $FC$，故 $EF\\perp$ 平面 $D'FC$；在等边 $\\triangle D'FC$ 中取 $FC$ 中点 $O$，就能立得 $D'O\\perp$ 底面 $EFCB$，干净无痛地建立右手空间直角坐标系！",
        derivation:
          "不妨设 $AD=1$，则 $AB=3,\\,CD=2,\\,EF=1,\\,D'F=DF=FC=1$。由翻折性质知 $D'F\\perp EF$ 且 $FC\\perp EF$，故 $\\angle D'FC=60^\\circ$，且 $EF\\perp$ 平面 $D'FC$。从而 $\\triangle D'FC$ 为边长为 $1$ 的等边三角形。\n取 $FC$ 中点 $O$，连 $D'O$，则 $D'O\\perp FC$ 且 $D'O\\perp EF$，故 $D'O\\perp$ 平面 $EFCB$。\n以 $O$ 为原点，平行于 $FE$ 的方向为 $x$ 轴，$OC$ 方向为 $y$ 轴，$OD'$ 方向为 $z$ 轴建系，则：\n$C\\left(0,\\frac{1}{2},0\\right),\\; B\\left(1,\\frac{3}{2},0\\right),\\; D'\\left(0,0,\\frac{\\sqrt{3}}{2}\\right),\\; F\\left(0,-\\frac{1}{2},0\\right),\\; E\\left(1,-\\frac{1}{2},0\\right).$\n求法向量：\n- 平面 $BCD'$：$\\overrightarrow{CB}=(1,1,0)$，$\\overrightarrow{CD'}=\\left(0,-\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$。设 $\\vec{m}=(x_1,y_1,z_1)$，取 $z_1=1$ 得 $y_1=\\sqrt{3},\\,x_1=-\\sqrt{3}$，故 $\\vec{m}=(-\\sqrt{3},\\sqrt{3},1)$。\n- 平面 $EFD'A'$：$\\overrightarrow{EF}=(-1,0,0)$，$\\overrightarrow{FD'}=\\left(0,\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$。设 $\\vec{n}=(x_2,y_2,z_2)$，取 $z_2=1$ 得 $x_2=0,\\,y_2=-\\sqrt{3}$，故 $\\vec{n}=(0,-\\sqrt{3},1)$。\n计算夹角余弦值：$|\\cos\\theta|=\\frac{|\\vec{m}\\cdot\\vec{n}|}{|\\vec{m}|\\cdot|\\vec{n}|}=\\frac{|-3+1|}{\\sqrt{7}\\cdot 2}=\\frac{\\sqrt{7}}{7}$。\n因此所求二面角的正弦值为 $\\sin\\theta=\\sqrt{1-\\left(\\frac{\\sqrt{7}}{7}\\right)^2}=\\frac{\\sqrt{42}}{7}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-direct-line-plane-and-f-origin",
        title: "以折痕交点 $F$ 建系 + 双法向量验算",
        perspective: "建系优化 · 零半分数",
        suitableFor: "free-response-rigorous",
        keyIdea:
          "直接选题目现成的顶点 $F$ 作原点、$FE$ 为 $x$ 轴、$FC$ 为 $y$ 轴、垂直底面向上为 $z$ 轴建系（与 `.docx` 解析卷一致），$B,C,E,F$ 全是整数坐标！",
        derivation:
          "设 $AD=1$，则 $FE=FC=FD'=1,\\,EB=2$。以 $F$ 为原点，$FE,FC$ 所在直线及垂直底面 $EFCB$ 的直线分别为 $x,y,z$ 轴建系：\n$F(0,0,0),\\; E(1,0,0),\\; C(0,1,0),\\; B(1,2,0),\\; D'\\left(0,\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right).$\n（因 $D'F=1$ 且 $\\angle D'FC=60^\\circ$，其 $y$ 坐标为 $\\cos 60^\\circ=\\frac{1}{2}$，$z$ 坐标为 $\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}$。）\n求两平面法向量：\n- 平面 $BCD'$：$\\overrightarrow{CB}=(1,1,0)$，$\\overrightarrow{CD'}=\\left(0,-\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$，取法向量 $\\vec{m}=(-\\sqrt{3},\\sqrt{3},1)$；\n- 平面 $EFD'A'$：$\\overrightarrow{FE}=(1,0,0)$，$\\overrightarrow{FD'}=\\left(0,\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$，取法向量 $\\vec{n}=(0,-\\sqrt{3},1)$。\n故 $|\\cos\\theta|=\\frac{|-3+1|}{\\sqrt{7}\\cdot 2}=\\frac{\\sqrt{7}}{7}$，$\\sin\\theta=\\sqrt{1-\\frac{1}{7}}=\\frac{\\sqrt{42}}{7}$。",
        prosAndCons:
          "不需要额外找中点 $O$ 和证明 $D'O\\perp$ 底面，坐标整数更多、考场书写更省时。",
        visualLinks: [
          {
            label: "立体几何翻折实验室",
            route: "/solid-folding",
            usageTip:
              "以折痕交点 $F$ 为原点，观察动点 $D'$ 在 $yOz$ 平面内的圆弧轨迹。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "折痕端点建系与三角坐标分解",
              textbookModule: "选择性必修第一册 · 空间向量与立体几何",
              coreIdea:
                "若点 $D'$ 在 $yOz$ 平面内且与 $y$ 轴成 $60^\\circ$，直接写 $D'(0,l\\cos 60^\\circ,l\\sin 60^\\circ)$。",
              relatedRoute: "/solid-folding",
              relatedRouteLabel: "打开立体几何翻折实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（直接以 $F$ 作原点）：$B(1,2,0),\\,C(0,1,0),\\,E(1,0,0)$ 全为整数，零分数计算误差。",
          ],
          disguises: [
            "仍需一句话说明 $EF\\perp$ 平面 $D'FC$ 从而平面 $D'FC\\perp$ 底面 $EFCB$，$z$ 轴位于平面 $D'FC$ 内。",
          ],
        },
        conditionTable: [
          {
            signal: "$FE\\perp FC$ 且 $FE\\perp FD'$",
            triggeredModel: "以 $F$ 为原点建系",
            hiddenTrap: "$D'$ 在 $yOz$ 平面内，横坐标必为 $0$。",
            firstAction:
              "写出 $D'\\left(0,\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$ 与整数点 $F,E,C,B$。",
          },
          {
            signal: "求两平面二面角的正弦值",
            triggeredModel: "法向量余弦转正弦",
            hiddenTrap: "莫停在 $|\\cos\\theta|=\\frac{\\sqrt{7}}{7}$。",
            firstAction:
              "算 $\\sin\\theta=\\sqrt{1-\\frac{1}{7}}=\\frac{\\sqrt{42}}{7}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "以 $F$ 为原点建系写出各点坐标",
            scorePoint: "建系优化",
            isDecisiveMove: true,
            motivation:
              "利用现有垂直交点 $F$ 省去辅助点 $O$，$B,C,E,F$ 全是整坐标极易核对。",
            derivation:
              "因 $FE\\perp$ 平面 $D'FC$，以 $F$ 为原点建系得 $E(1,0,0),\\,C(0,1,0),\\,B(1,2,0),\\,D'\\left(0,\\frac{1}{2},\\frac{\\sqrt{3}}{2}\\right)$。",
          },
          {
            id: "alt-step-2",
            title: "求两法向量并化余弦为正弦",
            scorePoint: "收尾计算",
            derivation:
              "求得 $\\vec{m}=(-\\sqrt{3},\\sqrt{3},1)$、$\\vec{n}=(0,-\\sqrt{3},1)$，故 $|\\cos\\theta|=\\frac{\\sqrt{7}}{7}$，$\\sin\\theta=\\frac{\\sqrt{42}}{7}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问提示",
        prompt:
          "想证明 $A'B\\parallel$ 平面 $CD'F$，可以先找包含 $A'B$ 的哪一个三角形平面和平面 $CD'F$ 平行？",
      },
      {
        level: 2,
        stage: "建系定位",
        prompt:
          "设 $AD=1$ 后 $\\triangle D'FC$ 的三条边或夹角有什么特征？取 $FC$ 的中点 $O$ 后，$D'O$ 和底面 $EFCB$ 是什么关系？",
      },
      {
        level: 3,
        stage: "收尾防坑",
        prompt:
          "求完两个法向量 $\\vec{m}=(-\\sqrt{3},\\sqrt{3},1)$ 与 $\\vec{n}=(0,-\\sqrt{3},1)$ 的夹角余弦后，别忘了题目要的是**正弦值**！",
      },
    ],
    microVariant: {
      title: "检查点 B 的坐标由来",
      statement:
        "在已设 $AD=1$ 的坐标系 $O-xyz$ 中，已知 $F(0,-\\frac{1}{2},0),\\,C(0,\\frac{1}{2},0),\\,E(1,-\\frac{1}{2},0)$。",
      oralRequirement:
        "只需口述：为什么点 $B$ 的纵坐标是 $\\frac{3}{2}$ 而不是 $\\frac{1}{2}$？",
      referenceApproach:
        "因为 $AE=DF=1$ 且 $AB=3AD=3$，所以 $EB=AB-AE=2$；点 $E$ 的纵坐标是 $-\\frac{1}{2}$，沿 $+y$ 轴走 $2$ 个单位得 $y_B=-\\frac{1}{2}+2=\\frac{3}{2}$。",
    },
  },
  coachScript: {
    openingMessage:
      "翻折立体几何大题的黄金起手式是“设最小边为 $1$”！设 $AD=1$，则 $CD=2,\\,DF=FC=1$，而且 $\\angle D'FC=60^\\circ$。第 (1) 问通过证面 $A'EB\\parallel$ 面 $CD'F$ 即可。第 (2) 问我们该在哪儿取原点建系？",
    checkpoints: [
      {
        id: "q17-25b-cp-1",
        title: "确定高与建系原点",
        prompt:
          "翻折后 $\\triangle D'FC$ 是什么三角形？取 $FC$ 中点 $O$ 后，$D'O$ 的长度是多少？",
        expectedKeywords: ["等边", "正三角形", "√3/2", "垂直"],
        successFeedback:
          "完全正确！$\\triangle D'FC$ 是边长 $1$ 的等边三角形，$D'O\\perp$ 平面 $EFCB$ 且长度为 $\\frac{\\sqrt{3}}{2}$！",
        diagnostics: {
          missed_condition:
            "注意 $F$ 是 $CD$ 中点且 $CD=2AD=2$，所以 $D'F=FC=1$，二面角就是 $\\angle D'FC=60^\\circ$。",
          wrong_model:
            "先由 $EF\\perp D'F$ 和 $EF\\perp FC$ 推出 $EF\\perp$ 平面 $D'FC$，再在平面内作高 $D'O\\perp FC$。",
          tool_conversion_stuck:
            "两边长为 $1$、夹角 $60^\\circ$ 的三角形是等边三角形，它的高是 $\\frac{\\sqrt{3}}{2}$。",
          calculation_slip:
            "高是 $\\sin 60^\\circ=\\frac{\\sqrt{3}}{2}$ 不是 $\\frac{1}{2}$。",
        },
      },
      {
        id: "q17-25b-cp-2",
        title: "向量法求二面角正弦值",
        prompt:
          "求出两法向量 $\\vec{m}=(-\\sqrt{3},\\sqrt{3},1)$ 和 $\\vec{n}=(0,-\\sqrt{3},1)$ 后，二面角的余弦值绝对值和最终正弦值各是多少？",
        expectedKeywords: ["√7/7", "√42/7", "根号42/7"],
        successFeedback:
          "通关！$|\\cos\\theta|=\\frac{\\sqrt{7}}{7}$，最终正弦值为 $\\frac{\\sqrt{42}}{7}$！",
        diagnostics: {
          missed_condition:
            "看清题干最后两个字是“**正弦值**”，不要停在余弦值 $\\frac{\\sqrt{7}}{7}$！",
          wrong_model:
            "直接套用 $\\sin\\theta=\\sqrt{1-\\cos^2\\theta}$ 即可，不用判定锐角钝角。",
          tool_conversion_stuck:
            "先算 $\\vec{m}\\cdot\\vec{n}=-3+1=-2$，$|\\vec{m}|=\\sqrt{7}$，$|\\vec{n}|=2$，求出 $|\\cos\\theta|$ 后化正弦？",
          calculation_slip:
            "$\\sqrt{1-\\frac{1}{7}}=\\sqrt{\\frac{6}{7}}=\\frac{\\sqrt{42}}{7}$。",
        },
      },
    ],
    closingSummary: [
      "证明线面平行遇到两个相似/平移边时，优先通过面面平行一次搞定。",
      "翻折题没有绝对长度时大胆设 $AD=1$，找两垂直边交点或等边三角形中点作建系原点。",
      "算完法向量夹角余弦后，立刻回头核对题干问的是正弦还是余弦。",
    ],
    variantQuestion:
      "在已建坐标系中，请口述为什么点 $B$ 的纵坐标是 $\\frac{3}{2}$？",
  },
};
