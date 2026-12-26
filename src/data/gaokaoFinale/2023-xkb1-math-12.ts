/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-12.ts
 * @description 2023 年新课标 I 卷数学第 12 题（5 分，多选小压轴 · 正方体空间容纳与截面）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_12: FinaleProblem = {
  id: "2023-xkb1-math-12",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "单位正方体容器空间容纳判定与正六边形截面",
  topic: "solid-geometry",
  topicLabel: "立体几何 · 正方体空间容纳与截面",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2–3 页",
  stem: [
    "下列物体中，能够被整体放入棱长为 $1$（单位：$\\text{m}$）的正方体容器（容器壁厚度忽略不计）内的有（  ）",
    "A. 直径为 $0.99\\,\\text{m}$ 的球体",
    "B. 所有棱长均为 $1.4\\,\\text{m}$ 的四面体",
    "C. 底面直径为 $0.01\\,\\text{m}$，高为 $1.8\\,\\text{m}$ 的圆柱体",
    "D. 底面直径为 $1.2\\,\\text{m}$，高为 $0.01\\,\\text{m}$ 的圆柱体",
  ].join("\n"),
  officialAnswer: "ABD。",
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页第 2–3 页核对：官方答案 ABD 正确；修正原 PDF 第 2 页将“棱长为 $1$”误 OCR 为“核长为 $1$”的笔误，并补全原 PDF 缺失的解析，重点用向量坐标严格证明了选项 D 的圆柱体在厚度 $0.01\\,\\text{m}$ 时仍完全落在正方体内。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "正方体内接模型（内切球与正四面体）",
          textbookModule: "必修第二册 · 第八章 球体与多面体",
          coreIdea:
            "单位正方体内切球直径为 $1$；取四个互不相邻顶点构成棱长为面对角线 $\\sqrt{2}\\approx 1.414$ 的正四面体。",
          relatedRoute: "/solid-ball-models",
          relatedRouteLabel: "打开球体模型实验室",
        },
        {
          name: "正方体垂直体对角线的正六边形截面",
          textbookModule: "必修第二册 · 第八章 空间截面",
          coreIdea:
            "过正方体中心且垂直于体对角线的截面是边长为 $\\frac{\\sqrt{2}}{2}$ 的正六边形，其内切圆直径达 $\\frac{\\sqrt{6}}{2}\\approx 1.2247$！",
          relatedRoute: "/solid-section",
          relatedRouteLabel: "打开立体几何截面实验室",
        },
        {
          name: "球体与最大距离（体对角线）约束",
          textbookModule: "必修第二册 · 第八章 空间几何体",
          coreIdea:
            "单位正方体内任意两点距离不超过体对角线 $\\sqrt{3}\\approx 1.732$，直接否决高为 $1.8$ 的细长圆柱。",
          relatedRoute: "/solid-ball",
          relatedRouteLabel: "打开球体与截面实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（空间摆放 $\\to$ 最大同构内接体）：判能否放入不靠硬凑角度，直接对比正方体里“已知最大的内切球、内接正四面体、体对角线”。",
        "接口 2（扁平大圆盘 $\\to$ 斜切正六边形）：如果把直径 $1.2$ 的圆盘平放进棱长 $1$ 的盒子里绝对卡住；斜着对准体对角线放入时，正六边形内切圆直径高达 $\\frac{\\sqrt{6}}{2}\\approx 1.225>1.2$，而且只有 $0.01$ 的厚度也完全留有余量！",
      ],
      disguises: [
        "生活直觉陷阱：大多数同学看到“直径 $1.2\\,\\text{m}$ 的圆盘放进棱长 $1\\,\\text{m}$ 的盒子”会本能判错，忘了空间中沿体对角线垂直方向切出来的正六边形比正方形底面宽得多。",
      ],
    },
    conditionTable: [
      {
        signal: "A：直径 $0.99$ 球；B：棱长 $1.4$ 正四面体；C：高 $1.8$ 细圆柱",
        triggeredModel: "正方体三大经典度量（$1,\\sqrt{2},\\sqrt{3}$）",
        hiddenTrap: "记清三个数值平方：$1^2=1$、$(\\sqrt{2})^2=2$、$(\\sqrt{3})^2=3$，精确比较 $1.4^2=1.96<2$ 与 $1.8^2=3.24>3$。",
        firstAction: "逐个将 A、B、C 的关键尺寸与 $1,\\sqrt{2},\\sqrt{3}$ 比大小。",
      },
      {
        signal: "D：底面直径 $1.2$、高 $0.01$ 的扁圆柱放入棱长 $1$ 正方体",
        triggeredModel: "中心正六边形截面 + 严格坐标裕量检验",
        hiddenTrap: "不仅要验中心截面的内切圆直径 $\\frac{\\sqrt{6}}{2}>1.2$，严格意义上还需确认上下偏移 $t=\\pm 0.005$ 后圆周仍不碰面！",
        firstAction: "把圆柱中心置于正方体中心 $O$，轴线沿体对角线 $\\vec{u}=\\frac{1}{\\sqrt{3}}(1,1,1)$，验算 $|P_i|\\le\\frac{1}{2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "用正方体三大特征度量秒判 A、B、C",
        scorePoint: "约 2 分",
        derivation:
          "- **判断 A**：棱长为 $1$ 的正方体内切球直径为 $1$。因为 $0.99<1$，球体可整体放入，**A 正确**。\n- **判断 B**：在正方体中取四个互不相邻的顶点，构成棱长为面对角线 $\\sqrt{2}$ 的正四面体。因为 $1.4^2=1.96<2=(\\sqrt{2})^2$，即 $1.4<\\sqrt{2}$，该正四面体可放入，**B 正确**。\n- **判断 C**：正方体内任意两点间的最大距离为体对角线长 $\\sqrt{3}$。因为 $1.8^2=3.24>3=(\\sqrt{3})^2$，即 $1.8>\\sqrt{3}$，故高为 $1.8$ 的圆柱不可能整体放入，**C 错误**。",
      },
      {
        id: "step-2",
        title: "利用垂直体对角线的正六边形截面与坐标法严密证明 D",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "直径 $1.2$ 大于棱长 $1$，常规平行底面摆放必失败；必须联想到正方体面积最大的中截面——过各棱中点的正六边形，其内切圆直径 $\\frac{\\sqrt{6}}{2}\\approx 1.2247$ 正好罩住 $1.2$！",
        derivation:
          "先看几何截面：正方体过中心且垂直于体对角线的截面是各棱中点连成的正六边形，其边长为 $\\frac{\\sqrt{2}}{2}$，边心距（内切圆半径）为 $\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2}=\\frac{\\sqrt{6}}{4}$，故内切圆直径为 $\\frac{\\sqrt{6}}{2}$。因为 $\\left(\\frac{\\sqrt{6}}{2}\\right)^2=\\frac{3}{2}=1.5>1.44=1.2^2$，中心截面可容纳半径为 $0.6$ 的圆。\n再严格验证厚度 $0.01$ 也不越界：以中心为原点建立坐标系，正方体为 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]^3$。将圆柱轴线沿单位体对角向量 $\\vec{u}=\\frac{1}{\\sqrt{3}}(1,1,1)$ 放置，圆柱内任意一点可写为\n$P=t\\vec{u}+\\vec{v},\\quad |t|\\le 0.005,\\;\\vec{v}\\perp\\vec{u},\\;|\\vec{v}|\\le 0.6.$\n由 $\\vec{v}\\perp\\vec{u}$ 得 $v_1+v_2+v_3=0$，即 $v_2+v_3=-v_1$。由不等式 $v_2^2+v_3^2\\ge\\frac{(v_2+v_3)^2}{2}=\\frac{v_1^2}{2}$，得\n$0.6^2\\ge v_1^2+v_2^2+v_3^2\\ge\\frac{3}{2}v_1^2\\implies |v_1|\\le 0.6\\sqrt{\\frac{2}{3}}.$\n同理 $|v_2|,|v_3|\\le 0.6\\sqrt{\\frac{2}{3}}$。因此对任意分量 $i\\in\\{1,2,3\\}$：\n$|P_i|\\le\\frac{0.005}{\\sqrt{3}}+\\frac{0.6\\sqrt{2}}{\\sqrt{3}}=\\frac{0.005+0.6\\sqrt{2}}{\\sqrt{3}}<\\frac{0.005+0.6\\times 1.415}{\\sqrt{3}}=\\frac{0.854}{\\sqrt{3}}<\\frac{0.866}{\\sqrt{3}}<\\frac{1}{2}$\n（校验：$0.854^2=0.729316<0.75=\\left(\\frac{\\sqrt{3}}{2}\\right)^2$）。\n故圆柱所有点均严格位于正方体内部，**D 正确**。综上，选 ABD。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "三大经典常数",
        prompt:
          "棱长为 $1$ 的正方体，记住三个长度：内切球直径 $1$、面对角线 $\\sqrt{2}$、体对角线 $\\sqrt{3}$。用它们直接核对 A、B、C！",
      },
      {
        level: 2,
        stage: "斜放扁圆盘",
        prompt:
          "选项 D 的圆柱只有 $0.01$ 那么薄，别平行底面硬塞！沿正方体体对角线垂直切过中心，得到的是什么正多边形？它的边长是多少？",
      },
      {
        level: 3,
        stage: "算内切圆直径",
        prompt:
          "边长为 $\\frac{\\sqrt{2}}{2}$ 的正六边形，它的内切圆直径是 $\\sqrt{3}$ 倍边长，即 $\\frac{\\sqrt{6}}{2}$。平方一下和 $1.2^2=1.44$ 比一比！",
      },
    ],
    microVariant: {
      title: "检查若将 D 中圆柱直径改为 $1.25\\,\\text{m}$ 还能放下吗",
      statement:
        "保持正方体棱长为 $1\\,\\text{m}$ 和圆柱高为 $0.01\\,\\text{m}$ 不变，将底面直径改为 $1.25\\,\\text{m}$。",
      oralRequirement:
        "只需口述：将 $1.25^2$ 与正六边形内切圆直径的平方 $\\frac{3}{2}=1.5$ 比较，还能放下吗？",
      referenceApproach:
        "计算 $1.25^2=1.5625>1.5=\\left(\\frac{\\sqrt{6}}{2}\\right)^2$，连最宽的中心正六边形截面内切圆都装不下，因此绝对放不下。",
    },
  },
  coachScript: {
    openingMessage:
      "这道立体几何容纳题非常考验空间想象力！先把棱长 $1$ 的正方体三个核心尺寸摆出来：棱长 $1$、面对角线 $\\sqrt{2}$、体对角线 $\\sqrt{3}$。请先判断 A、B、C 三个选项谁能放下、谁放不下？",
    checkpoints: [
      {
        id: "q12-23a-cp-1",
        title: "判断 A、B、C 三个选项",
        prompt:
          "分别比较 $0.99$ 与 $1$、$1.4$ 与 $\\sqrt{2}$、$1.8$ 与 $\\sqrt{3}$，说说 A、B、C 各自对错。",
        expectedKeywords: ["AB对", "AB正确", "C错", "1.96", "3.24"],
        successFeedback: "全对！A、B 都能放下（$1.4^2=1.96<2$），C 的高 $1.8>\\sqrt{3}$ 连体对角线都装不下。",
        diagnostics: {
          missed_condition:
            "正方体四个不相邻顶点恰好构成一个正四面体，它的棱长等于面对角线 $\\sqrt{2}$。",
          wrong_model:
            "判断能否放入时不需要算体积，体积小也可能因某方向长度超过最大跨度而卡住。",
          tool_conversion_stuck:
            "把小数平方比较：$1.4^2$ 与 $2$ 比，$1.8^2$ 与 $3$ 比？",
          calculation_slip:
            "$1.4^2=1.96<2$，$1.8^2=3.24>3$。",
        },
      },
      {
        id: "q12-23a-cp-2",
        title: "正六边形截面判定 D",
        prompt:
          "选项 D 的扁圆盘垂直体对角线斜着放，过中心截面是边长 $\\frac{\\sqrt{2}}{2}$ 的正六边形。它的内切圆直径是多少？和 $1.2$ 比谁大？",
        expectedKeywords: ["√6/2", "1.22", "1.5", "D对", "D正确", "ABD"],
        successFeedback: "通关！正六边形内切圆直径为 $\\frac{\\sqrt{6}}{2}\\approx 1.225>1.2$，且厚度 $0.01$ 严格留有裕量，故选 ABD！",
        diagnostics: {
          missed_condition:
            "该截面过正方体 $6$ 条棱的中点，所以正六边形每条边是面对角线的一半 $\\frac{\\sqrt{2}}{2}$。",
          wrong_model:
            "圆柱底面是圆，要完整落在正六边形内，必须比较圆的直径与正六边形的**内切圆直径**（对边距离），而不是外接圆。",
          tool_conversion_stuck:
            "正六边形对边距离等于边长的 $\\sqrt{3}$ 倍，算 $\\sqrt{3}\\times\\frac{\\sqrt{2}}{2}$ 并平方与 $1.2^2=1.44$ 比？",
          calculation_slip:
            "$\\left(\\frac{\\sqrt{6}}{2}\\right)^2=\\frac{6}{4}=1.5>1.44$，所以直径 $1.2$ 能放进！",
        },
      },
    ],
    closingSummary: [
      "单位正方体的四大空间度量尺：棱长 $1$、面对角线 $\\sqrt{2}$、体对角线 $\\sqrt{3}$、中截面正六边形内切圆直径 $\\frac{\\sqrt{6}}{2}$。",
      "判断三维物体能否放入容器，不能只看体积，必须找最长/最宽特征尺寸与容器极值截面对比。",
      "遇到扁平圆盘（如选项 D）时，第一时间把它垂直于体对角线“斜着塞进”中心正六边形截面。",
    ],
    variantQuestion:
      "若保持其他条件不变，把 D 中圆柱直径改为 $1.25\\,\\text{m}$，请口述还能放下吗？",
  },
};
