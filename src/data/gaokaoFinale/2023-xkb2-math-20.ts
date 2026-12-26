/**
 * @file src/data/gaokaoFinale/2023-xkb2-math-20.ts
 * @description 2023 年新课标 II 卷数学第 20 题（12 分，立体几何 · 等腰三棱锥垂直与二面角）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB2_MATH_20: FinaleProblem = {
  id: "2023-xkb2-math-20",
  subject: "math",
  year: 2023,
  paper: "新课标II卷",
  questionNumber: 20,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "等腰三棱锥线面垂直证明与向量平移建系求二面角",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 等腰三棱锥垂直与二面角",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第二册 & 选择性必修第一册",
  sourcePdf: "高考真题/2023-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 5–6 页",
  stem: [
    "三棱锥 $A-BCD$ 中，$DA=DB=DC$，$BD\\perp CD$，$\\angle ADB=\\angle ADC=60^\\circ$，$E$ 为 $BC$ 的中点。",
    "(1) 证明：$BC\\perp DA$；",
    "(2) 点 $F$ 满足 $\\overrightarrow{EF}=\\overrightarrow{DA}$，求二面角 $D-AB-F$ 的正弦值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 见解析（证明 $BC\\perp$ 平面 $ADE$）；",
    "(2) $\\frac{\\sqrt{3}}{3}$。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 5–6 页核对：原 PDF 第 5 页第 (2) 问末尾截断丢失了 $\\overrightarrow{EF}=\\overrightarrow{DA}$ 及设问，已据第 6 页解析与真题原卷完整复原并独立验算，最终答案 $\\frac{\\sqrt{3}}{3}$ 无误。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等腰三角形三线合一与线面垂直",
          textbookModule: "必修第二册 · 第八章 立体几何初步",
          coreIdea:
            "利用两个等边三角形 $\\triangle ADB,\\triangle ADC$ 得出 $AB=AC$，连接中点 $E$ 得 $AE\\perp BC$ 与 $DE\\perp BC$，锁死 $BC\\perp$ 平面 $ADE$。",
          relatedRoute: "/solid-position",
          relatedRouteLabel: "打开空间位置关系实验室",
        },
        {
          name: "空间向量法求二面角正弦值",
          textbookModule: "选择性必修第一册 · 第一章 空间向量与立体几何",
          coreIdea:
            "设边长为 $2$，由勾股逆定理证得 $AE\\perp DE$ 后以 $E$ 为原点建系，分别求两平面法向量计算 $\\sin\\theta$。",
          relatedRoute: "/solid-angle",
          relatedRouteLabel: "打开空间角动态实验室",
        },
        {
          name: "向量平移定位空间动点 $F$",
          textbookModule: "选择性必修第一册 · 第一章 空间向量及其运算",
          coreIdea:
            "由 $\\overrightarrow{EF}=\\overrightarrow{DA}=\\vec{A}-\\vec{D}$ 直接得 $F$ 坐标为 $(-\\sqrt{2},0,\\sqrt{2})$，免去复杂的空间作图。",
          relatedRoute: "/solid-parametric",
          relatedRouteLabel: "打开空间向量坐标建模实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（等边 + 中点 $\\to$ 两垂线共面）：$DA=DB=DC$ 配合 $60^\\circ$ 造出两等边三角形，中点 $E$ 立刻送出 $AE\\perp BC$ 与 $DE\\perp BC$。",
        "接口 2（设边长为 $2$ $\\to$ 墙角直角）：因题面未给任何绝对长度，不妨设 $DA=2$，立即算出 $DE=AE=\\sqrt{2}$，验证 $AE^2+DE^2=4=AD^2$ 得 $ED,EB,EA$ 两两垂直！",
      ],
      disguises: [
        "无绝对长度条件：题目只给了比例和角度（求二面角与尺寸无关），需要果断设 $DA=DB=DC=2$ 让坐标尽量简洁。",
      ],
    },
    conditionTable: [
      {
        signal: "$DA=DB=DC$，$\\angle ADB=\\angle ADC=60^\\circ$，$E$ 为 $BC$ 中点",
        triggeredModel: "等边三角形 + 三线合一 + 线面垂直判定",
        hiddenTrap: "写证明时别漏掉 $AE\\cap DE=E$ 与 $AE,DE\\subset$ 平面 $ADE$，且先交代 $AB=AC$ 才能用三线合一。",
        firstAction: "证 $\\triangle ADB,\\triangle ADC$ 均为等边三角形得 $AB=AC$，连接 $AE,DE$ 证 $BC\\perp$ 平面 $ADE$。",
      },
      {
        signal: "$BD\\perp CD$，$\\overrightarrow{EF}=\\overrightarrow{DA}$，求二面角 $D-AB-F$ 的正弦值",
        triggeredModel: "设参建系 + 向量平移求 $F$ 坐标 + 法向量",
        hiddenTrap: "建系前必须用勾股逆定理证出 $AE\\perp DE$；最后问的是二面角的**正弦值**而非余弦值。",
        firstAction: "设 $DA=DB=DC=2$，算出 $BC=2\\sqrt{2}$、$DE=AE=\\sqrt{2}$，验 $AE^2+DE^2=AD^2$ 后以 $E$ 为原点建系。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：由三线合一证 $BC\\perp$ 平面 $ADE$",
        scorePoint: "约 5 分",
        derivation:
          "因为 $DA=DB=DC$ 且 $\\angle ADB=\\angle ADC=60^\\circ$，所以 $\\triangle ADB$ 与 $\\triangle ADC$ 均为等边三角形，从而 $AB=AC=DB=DC=DA$。\n连接 $AE,DE$。因为 $E$ 为 $BC$ 的中点，在等腰 $\\triangle ABC$ 与等腰 $\\triangle DBC$ 中分别有 $AE\\perp BC$，$DE\\perp BC$。\n又 $AE\\cap DE=E$，且 $AE\\subset$ 平面 $ADE$，$DE\\subset$ 平面 $ADE$，所以 $BC\\perp$ 平面 $ADE$。\n因为 $DA\\subset$ 平面 $ADE$，故 $BC\\perp DA$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：设边长 $2$ 证三轴垂直并求二面角正弦",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "二面角只依赖形状比例与长度无关，不妨设 $DA=DB=DC=2$。此时 $DE=AE=\\sqrt{2}$ 正好与 $AD=2$ 满足勾股定理，第 (1) 问刚证完的平面 $ADE$ 里直接立起完美 $z$ 轴！",
        derivation:
          "不妨设 $DA=DB=DC=2$。因 $BD\\perp CD$，在 $\\mathrm{Rt}\\triangle BCD$ 中 $BC=2\\sqrt{2}$，故斜边中线 $DE=\\frac{1}{2}BC=\\sqrt{2}$。又 $AB=AC=2$，同理 $AE=\\sqrt{2}$。\n在 $\\triangle ADE$ 中，$AE^2+DE^2=2+2=4=AD^2$，故 $AE\\perp DE$。\n结合 (1) 中 $AE\\perp BC$，$DE\\perp BC$，知 $ED,EB,EA$ 两两垂直。以 $E$ 为原点，分别以 $\\overrightarrow{ED},\\overrightarrow{EB},\\overrightarrow{EA}$ 的方向为 $x,y,z$ 轴正方向建立空间直角坐标系：\n$E(0,0,0),\\;D(\\sqrt{2},0,0),\\;B(0,\\sqrt{2},0),\\;A(0,0,\\sqrt{2}).$\n由 $\\overrightarrow{EF}=\\overrightarrow{DA}=(-\\sqrt{2},0,\\sqrt{2})$ 得 $F(-\\sqrt{2},0,\\sqrt{2})$。\n1. **平面 $ABD$ 的法向量 $\\vec{n}_1$**：$\\overrightarrow{AB}=(0,\\sqrt{2},-\\sqrt{2})$，$\\overrightarrow{DA}=(-\\sqrt{2},0,\\sqrt{2})$。解得 $\\vec{n}_1=(1,1,1)$，$|\\vec{n}_1|=\\sqrt{3}$。\n2. **平面 $ABF$ 的法向量 $\\vec{n}_2$**：$\\overrightarrow{AB}=(0,\\sqrt{2},-\\sqrt{2})$，$\\overrightarrow{AF}=(-\\sqrt{2},0,0)$。解得 $\\vec{n}_2=(0,1,1)$，$|\\vec{n}_2|=\\sqrt{2}$。\n设二面角 $D-AB-F$ 为 $\\theta$，则\n$|\\cos\\theta|=\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}=\\frac{2}{\\sqrt{3}\\cdot\\sqrt{2}}=\\frac{\\sqrt{6}}{3},$\n故 $\\sin\\theta=\\sqrt{1-\\cos^2\\theta}=\\sqrt{1-\\frac{2}{3}}=\\frac{\\sqrt{3}}{3}.$",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "连接中点构造垂面",
        prompt:
          "由 $DA=DB=DC$ 和两个 $60^\\circ$ 可得哪两个等边三角形？连接 $AE,DE$ 后，$BC$ 垂直于哪一个平面？",
      },
      {
        level: 2,
        stage: "设特值找墙角",
        prompt:
          "题目没给具体长度，不妨设 $DA=DB=DC=2$。算出 $DE$ 与 $AE$ 的长，检验 $AE^2+DE^2$ 是否等于 $AD^2$？",
      },
      {
        level: 3,
        stage: "平移求 $F$ 与法向量",
        prompt:
          "用 $\\overrightarrow{EF}=\\overrightarrow{DA}$ 直接写出点 $F(-\\sqrt{2},0,\\sqrt{2})$，求出两平面法向量 $\\vec{n}_1=(1,1,1)$ 与 $\\vec{n}_2=(0,1,1)$ 后记得转成**正弦值**！",
      },
    ],
    microVariant: {
      title: "检查若将 $\\overrightarrow{EF}=\\overrightarrow{DA}$ 改为 $\\overrightarrow{EF}=2\\overrightarrow{DA}$",
      statement:
        "保持其他条件不变，把点 $F$ 的位置改为满足 $\\overrightarrow{EF}=2\\overrightarrow{DA}$。",
      oralRequirement:
        "只需口述：平面 $ABF$ 的法向量会改变吗？二面角 $D-AB-F$ 的正弦值会改变吗？",
      referenceApproach:
        "此时 $\\overrightarrow{AF}=\\overrightarrow{AE}+\\overrightarrow{EF}=(0,0,-\\sqrt{2})+2(-\\sqrt{2},0,\\sqrt{2})=(-2\\sqrt{2},0,\\sqrt{2})$，不再平行于 $x$ 轴，因此法向量与二面角均会改变（不再是 $\\frac{\\sqrt{3}}{3}$）。",
    },
  },
  coachScript: {
    openingMessage:
      "这道立体几何题没有给绝对长度，反而非常干净！先看第 (1) 问：由 $DA=DB=DC$ 与 $\\angle ADB=\\angle ADC=60^\\circ$ 能推出 $AB$ 和 $AC$ 相等吗？连接中点 $E$ 后要先证 $BC$ 垂直于哪个平面？",
    checkpoints: [
      {
        id: "q20-23b-cp-1",
        title: "三线合一证 $BC\\perp$ 面 $ADE$",
        prompt:
          "写出证得 $BC\\perp DA$ 的关键桥梁平面（以及用到的两条相交垂线）。",
        expectedKeywords: ["ADE", "AE", "DE", "等边"],
        successFeedback: "完全正确！两等边三角形得 $AB=AC$，中点 $E$ 给 $AE\\perp BC$ 和 $DE\\perp BC$，进而 $BC\\perp$ 面 $ADE$ 得 $BC\\perp DA$。",
        diagnostics: {
          missed_condition:
            "写判定定理时务必补全 $AE\\cap DE=E$ 与 $AE,DE\\subset$ 平面 $ADE$。",
          wrong_model:
            "利用“要证线线垂直，先证线面垂直”的思路，构造包含 $DA$ 的辅助平面 $ADE$。",
          tool_conversion_stuck:
            "连接 $AE,DE$ 后，在等腰 $\\triangle ABC$ 和等腰 $\\triangle DBC$ 里各用一次三线合一？",
          calculation_slip:
            "桥梁平面是 $ADE$（含 $A,D,E$ 三点）。",
        },
      },
      {
        id: "q20-23b-cp-2",
        title: "建系求法向量与二面角正弦",
        prompt:
          "设 $DA=2$ 建系后得 $\\vec{n}_1=(1,1,1)$ 与 $\\vec{n}_2=(0,1,1)$，请算出二面角 $D-AB-F$ 的正弦值。",
        expectedKeywords: ["√3/3", "1/√3", "√6/3"],
        successFeedback: "通关！$|\\cos\\theta|=\\frac{2}{\\sqrt{6}}=\\frac{\\sqrt{6}}{3}$，转化为正弦值为 $\\frac{\\sqrt{3}}{3}$！",
        diagnostics: {
          missed_condition:
            "建系前记得验算 $AE^2+DE^2=2+2=4=AD^2$，确认 $AE\\perp DE$；最后要的是**正弦值**！",
          wrong_model:
            "由 $|\\cos\\theta|=\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$ 算出余弦后，再用 $\\sqrt{1-\\cos^2\\theta}$ 转换。",
          tool_conversion_stuck:
            "点积是 $0+1+1=2$，模长分别是 $\\sqrt{3}$ 与 $\\sqrt{2}$，算 $|\\cos\\theta|$ 的平方？",
          calculation_slip:
            "$\\cos^2\\theta=\\frac{4}{6}=\\frac{2}{3}$，故 $\\sin\\theta=\\sqrt{1-\\frac{2}{3}}=\\frac{\\sqrt{3}}{3}$。",
        },
      },
    ],
    closingSummary: [
      "棱锥中见到两个等边三角形共棱 $DA$，连接底边中点立刻构成垂直桥梁平面 $ADE$。",
      "未给绝对长度的求角大题，果断设最简边长（如 $DA=2$）并检查勾股逆定理找直立 $z$ 轴。",
      "题干给出 $\\overrightarrow{EF}=\\overrightarrow{DA}$ 这类向量方程时，直接转化为坐标平移最省事。",
    ],
    variantQuestion:
      "若将 $\\overrightarrow{EF}=\\overrightarrow{DA}$ 改为 $\\overrightarrow{EF}=2\\overrightarrow{DA}$，请口述平面 $ABF$ 的法向量还会保持 $(0,1,1)$ 吗？",
  },
};
