/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-12.ts
 * @description 2024 年新课标 I 卷数学第 12 题（5 分，填空题 · 双曲线通径与离心率）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_12: FinaleProblem = {
  id: "2024-xkb1-math-12",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 12,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "双曲线通径焦点直角三角形与离心率秒求",
  topic: "conic-section",
  topicLabel: "解析几何 · 双曲线性质",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: "设双曲线 $C:\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\,(a>0,b>0)$ 的左、右焦点分别为 $F_1,F_2$，过 $F_2$ 作平行于 $y$ 轴的直线交 $C$ 于 $A,B$ 两点。若 $|F_1A|=13$，$|AB|=10$，则 $C$ 的离心率为 $\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{3}{2}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 9–10 页双源核对：$|AF_2|=5,\\,|AF_1|=13\\implies 2c=12,\\,2a=8\\implies e=\\frac{3}{2}$。",
  deconstruction: {
    primaryMethodLabel: "通径公式 + 双曲线定义求基本量通法",
    visualLinks: [
      {
        label: "双曲线性质实验室",
        route: "/conic-properties",
        usageTip: "回顾过焦点垂直实轴的通径长恒为 $\\frac{2b^2}{a}$。",
        isDedicatedAnimation: false,
      },
      {
        label: "圆锥曲线定义实验室",
        route: "/conic-definition",
        usageTip: "直观验证右支点 $A$ 满足 $|AF_1|-|AF_2|=2a$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "双曲线第一定义与通径长度公式",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "过右焦点垂直实轴的通径 $|AB|=\\frac{2b^2}{a}$，由对称性得 $|AF_2|=\\frac{1}{2}|AB|=5$，再由定义 $|AF_1|-|AF_2|=2a$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开双曲线性质实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（对称平分通径）：$AB\\perp x$ 轴，故 $|AF_2|=5$，且 $\\triangle AF_2F_1$ 为直角三角形。",
      ],
      disguises: [
        "其实完全不需要算出 $b^2=20$！直接利用 $5$-$12$-$13$ 勾股三角形即可得出 $2c=12$。",
      ],
    },
    conditionTable: [
      {
        signal: "过 $F_2$ 平行于 $y$ 轴交双曲线于 $A,B$，$|AB|=10$",
        triggeredModel: "通径对称平分",
        hiddenTrap:
          "$|AF_2|=\\frac{1}{2}|AB|=5$，不要误把 $10$ 当成 $|AF_2|$。",
        firstAction: "写出 $|AF_2|=5$ 与 $\\frac{2b^2}{a}=10$。",
      },
      {
        signal: "已知 $|F_1A|=13$，求离心率 $e$",
        triggeredModel: "双曲线定义 $|F_1A|-|F_2A|=2a$",
        hiddenTrap: "点 $A$ 在右支，故是 $|F_1A|-|F_2A|=2a$（差为正）。",
        firstAction: "算出 $2a=13-5=8$，进而求 $c$ 和 $e$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由通径对称性与定义求 $a$ 与 $b^2$",
        scorePoint: "第一步",
        derivation:
          "由对称性知 $|AF_2|=\\frac{1}{2}|AB|=\\frac{b^2}{a}=5$。\n由双曲线第一定义得 $2a=|F_1A|-|F_2A|=13-5=8$，故 $a=4$。\n代入 $\\frac{b^2}{a}=5$ 得 $b^2=20$。",
      },
      {
        id: "step-2",
        title: "计算 $c$ 并求出离心率 $e$",
        scorePoint: "收尾计算",
        isDecisiveMove: true,
        motivation:
          "利用双曲线基本关系 $c^2=a^2+b^2$ 算出 $c=6$，直接求比值 $e=\\frac{c}{a}$。",
        derivation:
          "$c=\\sqrt{a^2+b^2}=\\sqrt{16+20}=6$，故离心率 $e=\\frac{c}{a}=\\frac{6}{4}=\\frac{3}{2}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-5-12-13",
        title: "焦点直角三角形 $5$-$12$-$13$ 勾股秒杀法",
        perspective: "纯几何 · 免求 $b^2$",
        suitableFor: "objective-fast",
        timeSavingNote:
          "不用通径公式也不用算 $b^2=20$，3 秒口算得 $\\frac{3}{2}$。",
        keyIdea:
          "在 $\\mathrm{Rt}\\triangle AF_2F_1$ 中已知直角边 $|AF_2|=5$、斜边 $|AF_1|=13$，立刻认出 $5$-$12$-$13$ 勾股三角形得 $2c=12$！",
        derivation:
          "因为 $AF_2\\perp x$ 轴，故 $\\triangle AF_2F_1$ 为直角三角形。由对称性得 $|AF_2|=\\frac{1}{2}|AB|=5$。\n又斜边 $|AF_1|=13$，由勾股定理（$5$-$12$-$13$）得焦距 $|F_1F_2|=2c=12$。\n由双曲线定义得实轴长 $2a=|AF_1|-|AF_2|=13-5=8$。\n故离心率 $e=\\frac{2c}{2a}=\\frac{12}{8}=\\frac{3}{2}$。",
        prosAndCons:
          "零二次方程、零 $b^2$ 运算，充分体现了焦点三角形在圆锥曲线小题中的威力。",
        visualLinks: [
          {
            label: "圆锥曲线定义实验室",
            route: "/conic-definition",
            usageTip:
              "直接观察焦点直角三角形三边 $5,12,13$ 与 $e=\\frac{2c}{2a}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "焦点三角形离心率比值公式",
              textbookModule: "选择性必修第一册 · 双曲线的定义",
              coreIdea: "$e=\\frac{2c}{2a}=\\frac{|F_1F_2|}{|AF_1|-|AF_2|}$。",
              relatedRoute: "/conic-definition",
              relatedRouteLabel: "打开圆锥曲线定义实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$|AF_2|=5,\\,|AF_1|=13$）→ 勾股直读 $2c=12$。",
          ],
          disguises: [
            "牢记分母是 $|AF_1|-|AF_2|$（双曲线），别加起来算成椭圆！",
          ],
        },
        conditionTable: [
          {
            signal:
              "$\\mathrm{Rt}\\triangle AF_2F_1$ 中 $|AF_2|=5,\\,|AF_1|=13$",
            triggeredModel: "勾股数组 $5$-$12$-$13$",
            hiddenTrap: "$2c$ 对应的是一条直角边 $12$，不是斜边。",
            firstAction: "直读 $2c=12$。",
          },
          {
            signal: "求离心率 $e$",
            triggeredModel: "$e=\\frac{2c}{2a}$",
            hiddenTrap: "双曲线是差 $13-5=8$。",
            firstAction: "直接算 $\\frac{12}{8}=\\frac{3}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "识别直角 $\\triangle AF_2F_1$ 为 $5$-$12$-$13$ 三角形",
            scorePoint: "勾股直读",
            isDecisiveMove: true,
            motivation:
              "利用通径垂直于焦轴的特征直接跳过 $b^2$，一步拿到 $2c=12$。",
            derivation: "由 $|AF_2|=5,\\,|AF_1|=13$ 得 $2c=|F_1F_2|=12$。",
          },
          {
            id: "alt-step-2",
            title: "用定义求 $2a$ 并相除得 $e$",
            scorePoint: "秒杀收尾",
            derivation:
              "$2a=13-5=8$，故 $e=\\frac{2c}{2a}=\\frac{12}{8}=\\frac{3}{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "平分通径",
        prompt: "$AB$ 垂直于 $x$ 轴且长为 $10$，那么 $|AF_2|$ 等于多少？",
      },
      {
        level: 2,
        stage: "双曲线定义",
        prompt: "已知 $|F_1A|=13$、$|F_2A|=5$，实轴长 $2a$ 等于多少？",
      },
      {
        level: 3,
        stage: "勾股求焦距",
        prompt:
          "直角三角形一条直角边 $5$、斜边 $13$，另一条直角边 $2c$ 是多少？除以 $2a$ 得什么？",
      },
    ],
    microVariant: {
      title: "若改为椭圆且 $|F_1A|=13,\\,|AB|=10$",
      statement: "把题干的双曲线改为椭圆（其余条件不变）。",
      oralRequirement: "只需口述：此时椭圆的离心率 $e$ 会是多少？",
      referenceApproach:
        "椭圆定义 $2a=13+5=18$，勾股仍得 $2c=12$，故 $e=\\frac{12}{18}=\\frac{2}{3}$（与双曲线 $\\frac{3}{2}$ 互为倒数！）。",
    },
  },
  coachScript: {
    openingMessage:
      "看到直角三角形 $\\triangle AF_2F_1$ 了吗？先平分 $|AB|=10$，用 $5$-$12$-$13$ 秒出离心率！",
    checkpoints: [
      {
        id: "q12-24a-cp-1",
        title: "求 $2a,2c$ 与离心率 $e$",
        prompt: "报出 $2a$、$2c$ 以及离心率 $e$。",
        expectedKeywords: ["8", "12", "3/2"],
        successFeedback:
          "秒杀！$|AF_2|=5,\\,2c=12,\\,2a=8$，故 $e=\\frac{3}{2}$！",
        diagnostics: {
          missed_condition: "双曲线定义是**差** $|F_1A|-|F_2A|=2a=8$，不是和。",
          wrong_model:
            "过 $F_2$ 垂直 $x$ 轴形成直角 $\\triangle AF_2F_1$，直接用勾股定理求 $2c$。",
          tool_conversion_stuck:
            "由对称性 $|AF_2|=\\frac{1}{2}|AB|=5$，直角边 $5$、斜边 $13$，另一直角边是？",
          calculation_slip:
            "$e=\\frac{2c}{2a}=\\frac{12}{8}=\\frac{3}{2}$，别写反成 $\\frac{2}{3}$。",
        },
      },
    ],
    closingSummary: [
      "过焦点垂直焦轴的弦长（通径）平分后直接构成焦点直角三角形。",
      "牢记 $e=\\frac{2c}{2a}=\\frac{|F_1F_2|}{|AF_1|-|AF_2|}$，小题完全不用算 $b^2$。",
      "双曲线离心率必大于 $1$，写完一眼校验 $\\frac{3}{2}>1$。",
    ],
    variantQuestion:
      "若把双曲线改成椭圆（其余数值不变），离心率 $e$ 会是多少？",
  },
};
