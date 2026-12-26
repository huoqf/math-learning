/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-16.ts
 * @description 2023 年新课标 I 卷数学第 16 题（5 分，填空小压轴 · 双曲线焦点直角三角形）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_16: FinaleProblem = {
  id: "2023-xkb1-math-16",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 16,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "双曲线向量垂直共线与焦点三角形求离心率",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线焦点直角三角形",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem:
    "已知双曲线 $C:\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\,(a>0,b>0)$ 的左、右焦点分别为 $F_1,F_2$，点 $A$ 在 $C$ 上，点 $B$ 在 $y$ 轴上，$\\overrightarrow{F_1A}\\perp\\overrightarrow{F_1B}$，$\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$，则 $C$ 的离心率为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{3\\sqrt{5}}{5}$。",
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 3 页核对并独立验算：设 $|AF_2|=2t$，$|BF_2|=|BF_1|=3t$，则 $|AF_1|=4t$、$a=t$；余弦定理得 $(2c)^2=\\frac{36}{5}t^2$，故 $e=\\frac{c}{a}=\\frac{3\\sqrt{5}}{5}$。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "双曲线第一定义（焦半径差）",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "求出两条焦半径 $|AF_1|=4t$ 与 $|AF_2|=2t$ 后，直接由 $2a=|AF_1|-|AF_2|=2t$ 锁定参数 $a=t$。",
          relatedRoute: "/conic-definition",
          relatedRouteLabel: "打开圆锥曲线定义实验室",
        },
        {
          name: "双曲线焦点三角形几何性质",
          textbookModule: "选择性必修第一册 · 第三章 双曲线的简单几何性质",
          coreIdea:
            "点 $B$ 在 $y$ 轴（即 $F_1F_2$ 垂直平分线）上，天然赠送等腰条件 $|BF_1|=|BF_2|$，将直角三角形三边凑成经典 $3-4-5$！",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开圆锥曲线几何性质实验室",
        },
        {
          name: "余弦定理解焦距 $2c$",
          textbookModule: "必修第二册 · 第六章 解三角形",
          coreIdea:
            "在 $\\triangle AF_1F_2$ 中已知两边 $|AF_1|=4t,|AF_2|=2t$ 及夹角余弦 $\\cos\\angle F_1AF_2=\\frac{4}{5}$，余弦定理一步算出 $2c$。",
          relatedRoute: "/triangle-solve",
          relatedRouteLabel: "打开解三角形实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（向量比例 $\\to$ $3-4-5$ 直角三角形）：$\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$ 锁定 $F_2$ 在线段 $AB$ 上，配合 $|BF_1|=|BF_2|=3t$ 与 $|AB|=5t$，勾股定理瞬间算出 $|AF_1|=4t$！",
        "接口 2（共享内角 $\\angle F_1AF_2$ $\\to$ 余弦定理）：$\\angle F_1AF_2$ 就是 $\\mathrm{Rt}\\triangle AF_1B$ 的锐角 $\\angle F_1AB$，直接读出 $\\cos\\angle F_1AF_2=\\frac{4}{5}$ 算 $c$。",
      ],
      disguises: [
        "避免硬设坐标：如果一上来设 $A(x_0,y_0),B(0,m)$ 列方程组计算，运算量极大；纯用几何对称 $|BF_1|=|BF_2|$ 配合余弦定理，四行就能算出答案。",
      ],
    },
    conditionTable: [
      {
        signal: "点 $B$ 在 $y$ 轴上，$\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$",
        triggeredModel: "垂直平分线等腰性质 + 线段比例设元",
        hiddenTrap: "负号说明 $\\overrightarrow{F_2A}$ 与 $\\overrightarrow{F_2B}$ 反向，即 $F_2$ 落在**线段 $AB$ 内部**，因此 $|AB|=|AF_2|+|BF_2|=5t$ 而非 $t$！",
        firstAction: "设 $|AF_2|=2t$，写出 $|BF_2|=|BF_1|=3t$ 以及 $|AB|=5t$。",
      },
      {
        signal: "$\\overrightarrow{F_1A}\\perp\\overrightarrow{F_1B}$，求双曲线离心率 $e$",
        triggeredModel: "勾股定理 + 双曲线定义 + 余弦定理",
        hiddenTrap: "注意点 $A$ 距右焦点 $F_2$ 更近（$|AF_1|=4t>2t=|AF_2|$），说明 $A$ 在右支，套定义得 $2a=4t-2t$。",
        firstAction: "在 $\\mathrm{Rt}\\triangle AF_1B$ 中算 $|AF_1|=4t$、$\\cos\\angle F_1AB=\\frac{4}{5}$，再在 $\\triangle AF_1F_2$ 中套余弦定理求 $2c$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "巧用 $y$ 轴对称凑出 $3-4-5$ 直角三角形并求 $a$",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "设坐标硬算会陷入繁琐消元。抓住 $B$ 在 $F_1F_2$ 的垂直平分线（$y$ 轴）上这一隐藏对称性，立刻得到 $|BF_1|=|BF_2|=3t$，和斜边 $|AB|=5t$ 刚好拼成 $3-4-5$ 直角三角形！",
        derivation:
          "因为 $\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$，故 $A,F_2,B$ 三点共线且 $F_2$ 在线段 $AB$ 上。设 $|AF_2|=2t\\,(t>0)$，则 $|BF_2|=3t$，从而 $|AB|=|AF_2|+|BF_2|=5t$。\n由于 $B$ 在 $y$ 轴上，而 $y$ 轴是线段 $F_1F_2$ 的垂直平分线，故 $|BF_1|=|BF_2|=3t$。\n又 $\\overrightarrow{F_1A}\\perp\\overrightarrow{F_1B}$，即 $\\angle AF_1B=90^\\circ$，在 $\\mathrm{Rt}\\triangle AF_1B$ 中由勾股定理得\n$|AF_1|=\\sqrt{|AB|^2-|BF_1|^2}=\\sqrt{(5t)^2-(3t)^2}=4t.$\n由双曲线第一定义得 $2a=||AF_1|-|AF_2||=|4t-2t|=2t$，故 $a=t$。",
      },
      {
        id: "step-2",
        title: "在焦点三角形中用余弦定理求 $c$ 与离心率 $e$",
        scorePoint: "收尾得解",
        derivation:
          "在 $\\mathrm{Rt}\\triangle AF_1B$ 中，共享角 $\\angle F_1AF_2=\\angle F_1AB$，故\n$\\cos\\angle F_1AF_2=\\frac{|AF_1|}{|AB|}=\\frac{4t}{5t}=\\frac{4}{5}.$\n在 $\\triangle AF_1F_2$ 中，由余弦定理得\n$(2c)^2=|AF_1|^2+|AF_2|^2-2|AF_1|\\cdot|AF_2|\\cos\\angle F_1AF_2$\n$=16t^2+4t^2-2\\cdot 4t\\cdot 2t\\cdot\\frac{4}{5}=20t^2-\\frac{64}{5}t^2=\\frac{36}{5}t^2.$\n因此 $c^2=\\frac{9}{5}t^2$，即 $c=\\frac{3\\sqrt{5}}{5}t$。结合 $a=t$，离心率为\n$e=\\frac{c}{a}=\\frac{3\\sqrt{5}}{5}.$",
        extensionNote:
          "二次核验：也可用勾股定理直接验证 $B,F_1,F_2$ 与 $A$ 的坐标——取 $t=1$ 得 $|OF_2|=c=\\frac{3\\sqrt{5}}{5}$，$|OB|=\\sqrt{9-c^2}=\\frac{6}{\\sqrt{5}}$，可验算点 $A$ 的坐标恰好落在双曲线 $x^2-\\frac{5}{4}y^2=1$ 上。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "翻译向量比例",
        prompt:
          "条件 $\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$ 里的负号说明了什么？设 $|AF_2|=2t$，那么 $|BF_2|$ 和总长 $|AB|$ 各是多少？",
      },
      {
        level: 2,
        stage: "激活 $y$ 轴对称",
        prompt:
          "点 $B$ 在 $y$ 轴（两焦点的垂直平分线）上，所以 $|BF_1|$ 等于谁？在 $\\mathrm{Rt}\\triangle AF_1B$ 中用勾股定理算出 $|AF_1|$ 和 $a$！",
      },
      {
        level: 3,
        stage: "余弦定理求焦距",
        prompt:
          "利用 $\\angle F_1AF_2$ 与 $\\angle F_1AB$ 是同一个角，直接读出 $\\cos\\angle F_1AF_2=\\frac{4}{5}$，再在 $\\triangle AF_1F_2$ 中算出 $2c$！",
      },
    ],
    microVariant: {
      title: "将比例改为 $\\overrightarrow{F_2A}=-\\frac{1}{3}\\overrightarrow{F_2B}$",
      statement:
        "保持其余几何条件不变，将比例条件改为 $\\overrightarrow{F_2A}=-\\frac{1}{3}\\overrightarrow{F_2B}$。",
      oralRequirement:
        "只需口述：设 $|AF_2|=t$，此时 $|BF_1|$、$|AB|$ 和 $a$ 分别用 $t$ 怎么表示？",
      referenceApproach:
        "此时 $|BF_1|=|BF_2|=3t$，$|AB|=4t$，勾股得 $|AF_1|=\\sqrt{7}t$，故 $2a=(\\sqrt{7}-1)t$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道求离心率填空题千万别急着设坐标！抓住两个几何开关：① $B$ 在 $y$ 轴上所以 $|BF_1|=|BF_2|$；② $\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$。设 $|AF_2|=2t$，你能算出 $|AB|$、$|AF_1|$ 和 $a$ 吗？",
    checkpoints: [
      {
        id: "q16-23a-cp-1",
        title: "求 $3-4-5$ 三边与 $a$",
        prompt:
          "设 $|AF_2|=2t$，请写出 $|BF_1|$、$|AB|$、$|AF_1|$ 和双曲线半实轴 $a$（用 $t$ 表示）。",
        expectedKeywords: ["3t", "5t", "4t", "a=t", "t"],
        successFeedback: "太清爽了！$|BF_1|=3t$、$|AB|=5t$、$|AF_1|=4t$，双曲线定义得 $2a=4t-2t\\implies a=t$！",
        diagnostics: {
          missed_condition:
            "注意 $\\overrightarrow{F_2A}=-\\frac{2}{3}\\overrightarrow{F_2B}$ 带负号，说明 $F_2$ 在 $A,B$ 之间，故 $|AB|=|AF_2|+|BF_2|$。",
          wrong_model:
            "点 $B$ 在线段 $F_1F_2$ 的垂直平分线上，所以 $|BF_1|=|BF_2|=3t$。",
          tool_conversion_stuck:
            "在 $\\mathrm{Rt}\\triangle AF_1B$ 中已知斜边 $5t$ 与一直角边 $3t$，另一直角边 $|AF_1|$ 是多少？",
          calculation_slip:
            "勾股数 $3-4-5$ 得 $|AF_1|=4t$，再由 $2a=4t-2t=2t$ 得 $a=t$。",
        },
      },
      {
        id: "q16-23a-cp-2",
        title: "余弦定理求离心率 $e$",
        prompt:
          "由 $\\mathrm{Rt}\\triangle AF_1B$ 读出 $\\cos\\angle F_1AF_2=\\frac{4}{5}$，在 $\\triangle AF_1F_2$ 中用余弦定理求出离心率 $e$。",
        expectedKeywords: ["3√5/5", "3/√5", "√45/5", "9/5"],
        successFeedback: "通关！$(2c)^2=\\frac{36}{5}t^2\\implies c=\\frac{3\\sqrt{5}}{5}t$，故 $e=\\frac{3\\sqrt{5}}{5}$！",
        diagnostics: {
          missed_condition:
            "记住余弦定理求出来的是 $(2c)^2=4c^2$，不要忘了除以 $4$ 再开方。",
          wrong_model:
            "在 $\\triangle AF_1F_2$ 中套余弦定理：$(2c)^2=(4t)^2+(2t)^2-2(4t)(2t)\\cos\\angle F_1AF_2$。",
          tool_conversion_stuck:
            "计算 $16+4-16\\times\\frac{4}{5}=20-\\frac{64}{5}$ 等于多少？",
          calculation_slip:
            "$20-\\frac{64}{5}=\\frac{36}{5}$，除以 $4$ 得 $c^2=\\frac{9}{5}t^2$，开方有理化得 $\\frac{3\\sqrt{5}}{5}$。",
        },
      },
    ],
    closingSummary: [
      "双曲线题遇“点在 $y$ 轴上”，第一时间激活垂直平分线等腰性质 $|BF_1|=|BF_2|$。",
      "向量共线式带负号代表定比分点在线段内部，务必把两段长度相加得到全长。",
      "求离心率时优先用焦点三角形几何关系（勾股 + 双曲线定义 + 余弦定理），比设坐标快得多。",
    ],
    variantQuestion:
      "若把比例改为 $\\overrightarrow{F_2A}=-\\frac{1}{3}\\overrightarrow{F_2B}$，请口述 $|BF_1|,|AB|,|AF_1|$ 分别是多少？",
  },
};
