/**
 * @file src/data/gaokaoFinale/2024-xkb2-math-17.ts
 * @description 2024 年新课标 II 卷数学第 17 题（15 分，立体几何 · 平面翻折与二面角）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB2_MATH_17: FinaleProblem = {
  id: "2024-xkb2-math-17",
  subject: "math",
  year: 2024,
  paper: "新课标II卷",
  questionNumber: 17,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "平面四边形翻折中的线面垂直证明与二面角求解",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 平面翻折与二面角",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2024-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 8–9 页",
  stem: [
    "平面四边形 $ABCD$ 中，$AB=8$，$CD=3$，$AD=5\\sqrt{3}$，$\\angle ADC=90^\\circ$，$\\angle BAD=30^\\circ$，点 $E,F$ 满足 $\\overrightarrow{AE}=\\frac{2}{5}\\overrightarrow{AD}$，$\\overrightarrow{AF}=\\frac{1}{2}\\overrightarrow{AB}$，将 $\\triangle AEF$ 沿 $EF$ 对折至 $\\triangle PEF$，使得 $PC=4\\sqrt{3}$。",
    "(1) 证明：$EF\\perp PD$；",
    "(2) 求面 $PCD$ 与面 $PBF$ 所成的二面角的正弦值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（余弦定理 + 勾股逆定理证 $EF\\perp AD$，翻折后得 $EF\\perp$ 平面 $PED$）；",
    "(2) $\\frac{8\\sqrt{65}}{65}$。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 8–9 页核对并独立验算：官方答案 $\\frac{8\\sqrt{65}}{65}$ 正确，但原 PDF 第 9 页解析存在严重逻辑缺陷（第 (1) 问误将空间点 $P$ 当作平面二维坐标求解；第 (2) 问漏证 $PE\\perp$ 平面 $BCDE$ 且跳用非课标空间截距式）。已全部按 2019 新课标标准综合法与空间向量法重构验算。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "平面翻折中的不变量与线面垂直",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "翻折前后折痕 $EF$ 与 $AE$（翻折后为 $PE$）、$ED$ 的垂直关系和长度保持不变，是立起空间垂直骨架的第一把钥匙。",
          relatedRoute: "/solid-folding",
          relatedRouteLabel: "打开立体几何翻折实验室",
        },
        {
          name: "勾股逆定理证线面垂直（立柱）",
          textbookModule: "必修第二册 · 第八章 直线、平面垂直的判定",
          coreIdea:
            "已知长度 $PC=4\\sqrt{3}$ 专门用来验证 $PE^2+EC^2=PC^2$，从而证明 $PE\\perp EC$，进一步把 $PE$ 立为底面垂线。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
        {
          name: "空间向量法求二面角正弦值",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "证明 $EF,ED,EP$ 两两垂直后以 $E$ 为原点建系，分别求出两平面法向量 $\\vec{n}_1,\\vec{n}_2$，由 $|\\cos\\theta|$ 转化为 $\\sin\\theta=\\sqrt{1-\\cos^2\\theta}$。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角动态实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（翻折前余弦定理 $\\to$ 折痕直角）：计算得 $AE=2\\sqrt{3},AF=4,\\angle EAF=30^\\circ$，恰好是 $30^\\circ-60^\\circ-90^\\circ$ 直角三角形，$EF\\perp AD$ 天然成立！",
        "接口 2（额外条件 $PC=4\\sqrt{3}$ $\\to$ 直立建系）：$PE=2\\sqrt{3},EC=6,PC=4\\sqrt{3}$ 精确满足勾股定理，$PE\\perp$ 平面 $BCDE$ 立刻给出完美 $z$ 轴！",
      ],
      disguises: [
        "条件滞后放置：题干把 $PC=4\\sqrt{3}$ 放在开头，但第 (1) 问根本用不到它；它其实是专门留给第 (2) 问验证 $PE\\perp$ 底面的建系触发器。",
      ],
    },
    conditionTable: [
      {
        signal: "$AD=5\\sqrt{3},AB=8,\\angle BAD=30^\\circ$，$\\overrightarrow{AE}=\\frac{2}{5}\\overrightarrow{AD},\\overrightarrow{AF}=\\frac{1}{2}\\overrightarrow{AB}$",
        triggeredModel: "余弦定理求折痕长 + 勾股逆定理找直角",
        hiddenTrap: "不要遗漏计算 $AE=2\\sqrt{3}$、$ED=3\\sqrt{3}$、$AF=FB=4$；必须显式验证 $EF=2$ 且 $AE^2+EF^2=AF^2$。",
        firstAction: "在 $\\triangle AEF$ 中用余弦定理算出 $EF=2$，证出 $\\angle AEF=90^\\circ$（即 $EF\\perp AD$）。",
      },
      {
        signal: "将 $\\triangle AEF$ 沿 $EF$ 对折至 $\\triangle PEF$，求证 $EF\\perp PD$",
        triggeredModel: "翻折垂直不变量 + 线面垂直判定",
        hiddenTrap: "写证明时必须补全 $PE\\cap ED=E$ 及 $PE,ED\\subset$ 平面 $PED$。",
        firstAction: "由 $EF\\perp PE$ 且 $EF\\perp ED$ 推出 $EF\\perp$ 平面 $PED$，进而得 $EF\\perp PD$。",
      },
      {
        signal: "$PC=4\\sqrt{3}$，$CD=3,\\angle ADC=90^\\circ$，求面 $PCD$ 与面 $PBF$ 二面角正弦值",
        triggeredModel: "勾股逆定理证 $PE\\perp$ 底面 + 空间向量法",
        hiddenTrap: "切勿不经证明直接把 $EP$ 当作 $z$ 轴；最后问的是二面角的**正弦值**而非余弦值。",
        firstAction: "先算 $EC=\\sqrt{ED^2+CD^2}=6$，验算 $PE^2+EC^2=PC^2$ 证 $PE\\perp EC$，再以 $E$ 为原点建系。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：翻折前算得直角，翻折后证 $EF\\perp$ 平面 $PED$",
        scorePoint: "约 5 分",
        derivation:
          "由题意得 $AE=\\frac{2}{5}AD=2\\sqrt{3}$，$ED=AD-AE=3\\sqrt{3}$，$AF=\\frac{1}{2}AB=4$，且 $\\angle EAF=30^\\circ$。\n在 $\\triangle AEF$ 中，由余弦定理：\n$EF^2=AE^2+AF^2-2AE\\cdot AF\\cos 30^\\circ=(2\\sqrt{3})^2+4^2-2\\cdot 2\\sqrt{3}\\cdot 4\\cdot\\frac{\\sqrt{3}}{2}=12+16-24=4,$\n故 $EF=2$。又 $AE^2+EF^2=12+4=16=AF^2$，所以 $EF\\perp AD$，即 $EF\\perp AE$ 且 $EF\\perp ED$。\n沿 $EF$ 对折至 $\\triangle PEF$ 后，长度与折痕垂直不变，故 $PE=AE=2\\sqrt{3}$ 且 $EF\\perp PE$。\n因 $PE\\cap ED=E$，$PE\\subset$ 平面 $PED$，$ED\\subset$ 平面 $PED$，所以 $EF\\perp$ 平面 $PED$。\n又 $PD\\subset$ 平面 $PED$，因此 $EF\\perp PD$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问前段：用 $PC=4\\sqrt{3}$ 证 $PE\\perp$ 底面并建系",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "题干单独给出 $PC=4\\sqrt{3}$ 一定有深意：平面翻折题想要顺畅建系，最缺的就是“$PE$ 到底垂不垂直底面”。算出 $EC=6$ 一验勾股，$PE^2+EC^2=PC^2$ 严丝合缝，三轴垂直瞬间落地！",
        derivation:
          "因 $\\angle ADC=90^\\circ$，$ED=3\\sqrt{3}$，$CD=3$，在 $\\mathrm{Rt}\\triangle EDC$ 中：\n$EC=\\sqrt{ED^2+CD^2}=\\sqrt{27+9}=6.$\n在 $\\triangle PEC$ 中，$PE^2+EC^2=(2\\sqrt{3})^2+6^2=12+36=48=(4\\sqrt{3})^2=PC^2$，故 $PE\\perp EC$。\n又 $PE\\perp EF$，且 $EF\\cap EC=E$，$EF,EC\\subset$ 平面 $BCDE$，所以 $PE\\perp$ 平面 $BCDE$。\n于是 $EF,ED,EP$ 两两垂直。以 $E$ 为原点，分别以 $\\overrightarrow{EF},\\overrightarrow{ED},\\overrightarrow{EP}$ 的方向为 $x$ 轴、$y$ 轴、$z$ 轴正方向建立空间直角坐标系 $E-xyz$。\n因 $CD\\perp ED$ 且 $EF\\perp ED$（底面内 $CD\\parallel EF$），结合翻折前 $A(0,-2\\sqrt{3},0)$ 与 $F(2,0,0)$ 为 $AB$ 中点，得各点坐标：\n$E(0,0,0),\\;F(2,0,0),\\;D(0,3\\sqrt{3},0),\\;P(0,0,2\\sqrt{3}),\\;C(3,3\\sqrt{3},0),\\;B(4,2\\sqrt{3},0).$",
      },
      {
        id: "step-3",
        title: "第 (2) 问后段：求两平面法向量并算二面角正弦值",
        scorePoint: "约 5 分",
        derivation:
          "1. **求平面 $PBF$ 的法向量 $\\vec{n}_1$**：$\\overrightarrow{PF}=(2,0,-2\\sqrt{3})$，$\\overrightarrow{FB}=(2,2\\sqrt{3},0)$。设 $\\vec{n}_1=(x_1,y_1,z_1)$，则\n$\\begin{cases}2x_1-2\\sqrt{3}z_1=0,\\\\2x_1+2\\sqrt{3}y_1=0.\\end{cases}$\n令 $z_1=1$，得 $x_1=\\sqrt{3},\\,y_1=-1$，取 $\\vec{n}_1=(\\sqrt{3},-1,1)$，$|\\vec{n}_1|=\\sqrt{5}$。\n2. **求平面 $PCD$ 的法向量 $\\vec{n}_2$**：$\\overrightarrow{DC}=(3,0,0)$，$\\overrightarrow{PD}=(0,3\\sqrt{3},-2\\sqrt{3})$。设 $\\vec{n}_2=(x_2,y_2,z_2)$，则\n$\\begin{cases}3x_2=0,\\\\3\\sqrt{3}y_2-2\\sqrt{3}z_2=0.\\end{cases}$\n令 $y_2=2$，得 $x_2=0,\\,z_2=3$，取 $\\vec{n}_2=(0,2,3)$，$|\\vec{n}_2|=\\sqrt{13}$。\n3. **求二面角正弦值**：设两平面所成二面角为 $\\theta$，则\n$|\\cos\\theta|=\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}=\\frac{|0-2+3|}{\\sqrt{5}\\cdot\\sqrt{13}}=\\frac{1}{\\sqrt{65}},$\n故 $\\sin\\theta=\\sqrt{1-\\cos^2\\theta}=\\sqrt{1-\\frac{1}{65}}=\\frac{8}{\\sqrt{65}}=\\frac{8\\sqrt{65}}{65}.$",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "翻折前算直角",
        prompt:
          "先求出 $AE=2\\sqrt{3}$ 与 $AF=4$，在 $\\triangle AEF$ 里用余弦定理算出 $EF$ 的长度，看看它是不是直角三角形？",
      },
      {
        level: 2,
        stage: "用活 $PC$ 条件",
        prompt:
          "第 (2) 问别忘了题目白给的 $PC=4\\sqrt{3}$！先在底面 $\\mathrm{Rt}\\triangle EDC$ 里算 $EC$，再检验 $PE^2+EC^2$ 等不等于 $PC^2$？",
      },
      {
        level: 3,
        stage: "求 $B$ 点坐标",
        prompt:
          "翻折前 $A$ 点在 $y$ 轴负半轴 $A(0,-2\\sqrt{3},0)$，且 $F(2,0,0)$ 是 $AB$ 中点，用中点公式秒得 $B$ 点坐标，再求两法向量并转化成正弦值！",
      },
    ],
    microVariant: {
      title: "检查若将 $CD$ 方向对折改为另一侧时二面角的变化",
      statement:
        "在已证 $PE\\perp$ 平面 $BCDE$ 后，直接根据中点公式校验翻折前点 $B$ 的坐标。",
      oralRequirement:
        "只需口述：由 $A(0,-2\\sqrt{3},0)$ 与 $F(2,0,0)$ 为 $AB$ 中点算出的 $B$ 点坐标是什么？",
      referenceApproach:
        "由 $x_B=2x_F-x_A=4$，$y_B=2y_F-y_A=2\\sqrt{3}$，$z_B=0$，得 $B(4,2\\sqrt{3},0)$。",
    },
  },
  coachScript: {
    openingMessage:
      "平面翻折题第一步永远先在平面图里把边角算清！已知 $AE=2\\sqrt{3},AF=4,\\angle BAD=30^\\circ$，请用余弦定理算出折痕 $EF$ 的长，并判断 $\\triangle AEF$ 是什么特殊三角形？",
    checkpoints: [
      {
        id: "q17-24b-cp-1",
        title: "算折痕长证 $EF\\perp PD$",
        prompt:
          "请写出 $EF$ 的长度，并说明第 (1) 问中应先证 $EF$ 垂直于哪一个平面？",
        expectedKeywords: ["EF=2", "2", "PED", "直角"],
        successFeedback: "精准！$EF=2$ 且 $EF\\perp AD$，翻折后由 $EF\\perp PE,EF\\perp ED$ 得 $EF\\perp$ 平面 $PED$，故 $EF\\perp PD$！",
        diagnostics: {
          missed_condition:
            "先算 $AE=\\frac{2}{5}\\cdot 5\\sqrt{3}=2\\sqrt{3}$ 与 $AF=\\frac{1}{2}\\cdot 8=4$，夹角是 $30^\\circ$。",
          wrong_model:
            "在 $\\triangle AEF$ 中套余弦定理得 $EF^2$，再反查勾股定理证明 $EF\\perp AE$。",
          tool_conversion_stuck:
            "算 $12+16-2\\cdot 2\\sqrt{3}\\cdot 4\\cdot\\frac{\\sqrt{3}}{2}$ 等于多少？",
          calculation_slip:
            "交叉项是 $24$，$12+16-24=4$，开方得 $EF=2$。",
        },
      },
      {
        id: "q17-24b-cp-2",
        title: "验证 $PE\\perp$ 底面建系",
        prompt:
          "第 (2) 问给出 $PC=4\\sqrt{3}$，先算出底面线段 $EC$ 的长，再验证它如何帮你证明 $PE\\perp$ 平面 $BCDE$？",
        expectedKeywords: ["EC=6", "6", "勾股", "PE⊥EC", "48"],
        successFeedback: "太稳了！$EC=6$，验得 $PE^2+EC^2=12+36=48=PC^2$，所以 $PE\\perp EC$，进而 $PE\\perp$ 平面 $BCDE$！",
        diagnostics: {
          missed_condition:
            "记得题干给了 $\\angle ADC=90^\\circ$ 且 $ED=3\\sqrt{3},CD=3$。",
          wrong_model:
            "不要直接假设 $PE$ 垂直底面，必须用勾股逆定理补上垂直证明。",
          tool_conversion_stuck:
            "在 $\\mathrm{Rt}\\triangle EDC$ 中算出 $EC=\\sqrt{27+9}$，再比较 $PE^2+EC^2$ 和 $PC^2$？",
          calculation_slip:
            "$PE^2=(2\\sqrt{3})^2=12$，$EC^2=36$，$PC^2=(4\\sqrt{3})^2=48$，恰好相等！",
        },
      },
      {
        id: "q17-24b-cp-3",
        title: "求法向量并算二面角正弦",
        prompt:
          "两法向量可取 $\\vec{n}_1=(\\sqrt{3},-1,1)$ 与 $\\vec{n}_2=(0,2,3)$，请算出两平面所成二面角的正弦值。",
        expectedKeywords: ["8√65/65", "8/√65", "1/√65"],
        successFeedback: "通关！$|\\cos\\theta|=\\frac{1}{\\sqrt{65}}$，所以 $\\sin\\theta=\\sqrt{1-\\frac{1}{65}}=\\frac{8\\sqrt{65}}{65}$！",
        diagnostics: {
          missed_condition:
            "注意最后问的是二面角的**正弦值**，算出余弦后别忘用 $\\sqrt{1-\\cos^2\\theta}$ 转换。",
          wrong_model:
            "直接用 $|\\cos\\theta|=\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$，再平方补 $1$ 开方。",
          tool_conversion_stuck:
            "点积是 $0-2+3=1$，模长分别是 $\\sqrt{5}$ 和 $\\sqrt{13}$，乘积是 $\\sqrt{65}$。",
          calculation_slip:
            "$1-\\frac{1}{65}=\\frac{64}{65}$，开方得 $\\frac{8}{\\sqrt{65}}=\\frac{8\\sqrt{65}}{65}$。",
        },
      },
    ],
    closingSummary: [
      "平面翻折题第一步先在展开图中算齐边长与直角，抓住“折痕两侧垂直关系与长度不变”的铁律。",
      "题干中第一问没用上的线段长度（如本题 $PC=4\\sqrt{3}$），几乎都是用来补证垂面以顺利建系的。",
      "二面角题目收尾务必再读一遍设问是“余弦值”还是“正弦值”，避免最后一步功亏一篑。",
    ],
    variantQuestion:
      "已知翻折前 $A(0,-2\\sqrt{3},0)$ 且 $F(2,0,0)$ 为 $AB$ 中点，请口述 $B$ 点的空间坐标是什么？",
  },
};
