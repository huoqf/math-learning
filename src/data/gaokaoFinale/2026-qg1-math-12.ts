/**
 * @file src/data/gaokaoFinale/2026-qg1-math-12.ts
 * @description 2026 年全国一卷数学第 12 题（5 分，填空题 · 双曲线离心率）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_12: FinaleProblem = {
  id: "2026-qg1-math-12",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "一般式双曲线方程化标准式与离心率速求",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线离心率",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 8 页",
  stem: "双曲线 $5x^2-6y^2=1$ 的离心率为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{\\sqrt{66}}{6}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：$a^2=\\frac{1}{5},\\,b^2=\\frac{1}{6},\\,c^2=\\frac{11}{30}$，故 $e=\\sqrt{\\frac{11}{6}}=\\frac{\\sqrt{66}}{6}$。",
  deconstruction: {
    primaryMethodLabel: "标准方程基本量通法",
    visualLinks: [
      {
        route: "/conic-properties",
        label: "双曲线性质与渐近线实验室",
        usageTip: "拖动参数观察渐近线开合程度与离心率 $e=\\sqrt{1+\\frac{b^2}{a^2}}$ 的同步变化。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "双曲线的标准方程与基本量关系",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "对于 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$，满足 $c^2=a^2+b^2$，离心率 $e=\\frac{c}{a}=\\sqrt{1+\\frac{b^2}{a^2}}>1$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开双曲线性质实验室",
        },
        {
          name: "双曲线渐近线与离心率关联",
          textbookModule: "选择性必修第一册 · 第三章 双曲线的几何性质",
          coreIdea:
            "焦点在 $x$ 轴上的双曲线，渐近线斜率 $k=\\pm\\frac{b}{a}$，故 $e=\\sqrt{1+k^2}$。",
          relatedRoute: "/conic-definition",
          relatedRouteLabel: "打开圆锥曲线定义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（系数化标准分母）：将 $5x^2-6y^2=1$ 改写为 $\\frac{x^2}{\\frac{1}{5}}-\\frac{y^2}{\\frac{1}{6}}=1$，特别注意 $a^2$ 是 $\\frac{1}{5}$ 而非 $5$。",
      ],
      disguises: [
        "倒数陷阱：直接拿系数 $5$ 和 $6$ 当 $a^2,b^2$ 会错算出 $\\sqrt{\\frac{11}{5}}=\\frac{\\sqrt{55}}{5}$！",
      ],
    },
    conditionTable: [
      {
        signal: "双曲线 $5x^2-6y^2=1$",
        triggeredModel: "标准方程化归 / 渐近线齐次方程",
        hiddenTrap: "方程左边是系数乘平方，化成标准式时系数要取倒数放在分母上。",
        firstAction: "写出 $a^2=\\frac{1}{5},\\,b^2=\\frac{1}{6}$，或直接令 $5x^2-6y^2=0$ 读出 $\\frac{b^2}{a^2}=\\frac{5}{6}$。",
      },
      {
        signal: "求离心率 $e$",
        triggeredModel: "$e=\\sqrt{1+\\frac{b^2}{a^2}}$ + 分母有理化",
        hiddenTrap: "结果必须化为最简分母有理化形式 $\\frac{\\sqrt{66}}{6}$。",
        firstAction: "计算 $\\sqrt{1+\\frac{5}{6}}=\\sqrt{\\frac{11}{6}}=\\frac{\\sqrt{66}}{6}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "化为双曲线标准方程读取 $a^2,b^2$",
        scorePoint: "标准变形",
        derivation:
          "将 $5x^2-6y^2=1$ 化为标准方程 $\\frac{x^2}{\\frac{1}{5}}-\\frac{y^2}{\\frac{1}{6}}=1$。焦点在 $x$ 轴上，故 $a^2=\\frac{1}{5}$，$b^2=\\frac{1}{6}$。",
      },
      {
        id: "step-2",
        title: "计算 $c^2$ 并求离心率 $e$",
        scorePoint: "结果收尾",
        isDecisiveMove: true,
        motivation:
          "双曲线中 $c^2=a^2+b^2$（注意是加号，区别于椭圆的减号），再化简根式并分母有理化。",
        derivation:
          "$c^2=a^2+b^2=\\frac{1}{5}+\\frac{1}{6}=\\frac{11}{30}$，因此\n$e=\\frac{c}{a}=\\sqrt{\\frac{c^2}{a^2}}=\\sqrt{\\frac{11}{30}\\times 5}=\\sqrt{\\frac{11}{6}}=\\frac{\\sqrt{66}}{6}.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "渐近线斜率速算公式法",
        perspective: "齐次方程与渐近线关系",
        suitableFor: "objective-fast",
        timeSavingNote: "约 5 秒心算直出，彻底跳过分数通分与倒数易错点。",
        keyIdea: "把常数项 $1$ 换成 $0$ 得到渐近线，直接读出斜率平方 $\\frac{b^2}{a^2}=\\frac{5}{6}$。",
        derivation:
          "由 $5x^2-6y^2=0$ 得渐近线满足 $\\frac{y^2}{x^2}=\\frac{5}{6}$。因双曲线焦点在 $x$ 轴上，故 $\\frac{b^2}{a^2}=\\frac{5}{6}$。直接套用 $e=\\sqrt{1+\\frac{b^2}{a^2}}=\\sqrt{1+\\frac{5}{6}}=\\sqrt{\\frac{11}{6}}=\\frac{\\sqrt{66}}{6}$。",
        prosAndCons:
          "优势是极快且天然避免“把 $5$ 和 $6$ 误当 $a^2$ 和 $b^2$”的倒数错误；边界是必须先确认焦点在 $x$ 轴上（若方程为 $6y^2-5x^2=1$ 焦点在 $y$ 轴，则应用 $e=\\sqrt{1+\\frac{1}{k^2}}$）。",
        onion: {
          baseModels: [
            {
              name: "双曲线渐近线齐次方程",
              textbookModule: "选择性必修第一册 · 第三章 双曲线",
              coreIdea: "把双曲线方程右端常数改为 $0$ 即得渐近线，斜率平方与离心率直接挂钩。",
              relatedRoute: "/conic-properties",
              relatedRouteLabel: "打开双曲线性质实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（常数置 $0$ → 渐近线斜率平方）：绕开分数分母 $\\frac{1}{5},\\frac{1}{6}$，一步读出 $\\frac{b^2}{a^2}=\\frac{5}{6}$。",
          ],
          disguises: [
            "系数倒数陷阱：直接写 $5x^2-6y^2=1$ 容易误把 $5$ 当 $a^2$，而渐近线法免疫此坑。",
          ],
        },
        conditionTable: [
          {
            signal: "方程 $5x^2-6y^2=1$（$x^2$ 项为正）",
            triggeredModel: "焦点在 $x$ 轴 + 渐近线置零",
            hiddenTrap: "焦点在 $x$ 轴用 $e=\\sqrt{1+k^2}$；若 $y^2$ 项为正须改用 $e=\\sqrt{1+\\frac{1}{k^2}}$。",
            firstAction: "令 $5x^2-6y^2=0$ 读出 $\\frac{y^2}{x^2}=\\frac{5}{6}$。",
          },
          {
            signal: "求离心率 $e$",
            triggeredModel: "代入 $e=\\sqrt{1+k^2}$",
            hiddenTrap: "结果记得分母有理化。",
            firstAction: "计算 $\\sqrt{1+\\frac{5}{6}}=\\frac{\\sqrt{66}}{6}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "置常数项为 $0$ 读出渐近线斜率平方",
            scorePoint: "齐次速读",
            isDecisiveMove: true,
            motivation: "避开把系数取倒数放分母的分数运算，用 $x^2$ 项为正锁定焦点在 $x$ 轴。",
            derivation:
              "由 $5x^2-6y^2=1$ 知焦点在 $x$ 轴上。令 $5x^2-6y^2=0$ 得渐近线斜率平方 $k^2=\\frac{y^2}{x^2}=\\frac{5}{6}=\\frac{b^2}{a^2}$。",
          },
          {
            id: "alt1-step-2",
            title: "一步算出离心率并有理化",
            scorePoint: "秒杀收尾",
            derivation:
              "由 $e=\\sqrt{1+\\frac{b^2}{a^2}}=\\sqrt{1+\\frac{5}{6}}=\\sqrt{\\frac{11}{6}}=\\frac{\\sqrt{66}}{6}$。",
          },
        ],
        visualLinks: [
          {
            route: "/conic-properties",
            label: "双曲线性质与渐近线实验室",
            usageTip: "观察双曲线越接近“张开”，渐近线越陡，离心率 $e$ 越大。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "防坑变形",
        prompt: "把 $5x^2-6y^2=1$ 化成 $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$，$a^2$ 是 $5$ 还是 $\\frac{1}{5}$？",
      },
      {
        level: 2,
        stage: "快速公式",
        prompt: "双曲线离心率公式 $e=\\sqrt{1+\\frac{b^2}{a^2}}$ 中，算出 $\\frac{b^2}{a^2}$ 等于多少？",
      },
      {
        level: 3,
        stage: "有理化",
        prompt: "将 $\\sqrt{\\frac{11}{6}}$ 进行分母有理化，结果是多少？",
      },
    ],
    microVariant: {
      title: "将常数项由 $1$ 改为 $-1$",
      statement: "若双曲线方程改为 $5x^2-6y^2=-1$（即 $6y^2-5x^2=1$）。",
      oralRequirement: "只需口述：此时离心率会变成多少？为什么和原题不一样？",
      referenceApproach:
        "此时焦点转到 $y$ 轴上，$a^2=\\frac{1}{6},\\,b^2=\\frac{1}{5}$，故 $e=\\sqrt{1+\\frac{6}{5}}=\\sqrt{\\frac{11}{5}}=\\frac{\\sqrt{55}}{5}$。",
    },
  },
  coachScript: {
    openingMessage:
      "填空送分题最怕“系数没取倒数”！把 $5x^2-6y^2=1$ 化成标准式，或者直接令右边为 $0$ 算渐近线斜率平方，得出 $\\frac{b^2}{a^2}$ 和离心率 $e$ 各是多少？",
    checkpoints: [
      {
        id: "q12-26a-cp-1",
        title: "计算离心率并有理化",
        prompt: "写出 $\\frac{b^2}{a^2}$ 的值和最简离心率 $e$。",
        expectedKeywords: ["5/6", "11/6", "√66/6"],
        successFeedback: "通关！$\\frac{b^2}{a^2}=\\frac{5}{6}$，$e=\\sqrt{1+\\frac{5}{6}}=\\frac{\\sqrt{66}}{6}$！",
        diagnostics: {
          missed_condition: "双曲线是 $c^2=a^2+b^2$，离心率一定大于 $1$。",
          wrong_model: "系数 $5$ 和 $6$ 要取倒数放到分母上：$a^2=\\frac{1}{5},\\,b^2=\\frac{1}{6}$。",
          tool_conversion_stuck: "用渐近线法更快：$5x^2=6y^2\\implies\\frac{y^2}{x^2}=\\frac{5}{6}=\\frac{b^2}{a^2}$，再算 $\\sqrt{1+\\frac{5}{6}}$？",
          calculation_slip: "分母有理化：$\\sqrt{\\frac{11}{6}}=\\frac{\\sqrt{11}\\cdot\\sqrt{6}}{6}=\\frac{\\sqrt{66}}{6}$。",
        },
      },
    ],
    closingSummary: [
      "形如 $Ax^2-By^2=1$ 的双曲线，化成标准式时务必取系数倒数 $a^2=\\frac{1}{A},\\,b^2=\\frac{1}{B}$。",
      "直接把常数项换成 $0$ 读出渐近线斜率平方 $k^2=\\frac{b^2}{a^2}$，算离心率又快又防错。",
      "填空题交卷前必须检查根式已分母有理化且 $e>1$。",
    ],
    variantQuestion:
      "如果方程改成 $5x^2-6y^2=-1$，请口述新的离心率是多少？",
  },
};
