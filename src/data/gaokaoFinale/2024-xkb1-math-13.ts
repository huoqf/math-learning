/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-13.ts
 * @description 2024 年新课标 I 卷数学第 13 题（5 分，填空题 · 两曲线公切线求参数）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_13: FinaleProblem = {
  id: "2024-xkb1-math-13",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 13,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "指数与对数曲线公切线斜率匹配反求参数",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 公切线问题",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: "若曲线 $y=e^x+x$ 在点 $(0,1)$ 处的切线也是曲线 $y=\\ln(x+1)+a$ 的切线，则 $a=\\underline{\\qquad}$。",
  officialAnswer: "$\\ln 2$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 10 页双源核对：公切线为 $y=2x+1$，切点为 $\\left(-\\frac{1}{2},0\\right)$，故 $a=\\ln 2$。",
  deconstruction: {
    primaryMethodLabel: "先求定切线方程 + 设切点系数对比通法",
    visualLinks: [
      {
        label: "导数几何意义与切线实验室",
        route: "/derivative",
        usageTip: "观察曲线 $y=e^x+x$ 在 $(0,1)$ 处的切线斜率恰为 $e^0+1=2$。",
        isDedicatedAnimation: false,
      },
      {
        label: "切线放缩实验室",
        route: "/derivative-tangent-scaling",
        usageTip: "回顾对数曲线平移参数 $a$ 改变截距而不改变导数斜率。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "导数的几何意义与公切线方程",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "第一条切线完全确定（$y=2x+1$）；对第二条曲线只需用导数斜率等于 $2$ 锁定切点横坐标 $x_0=-\\frac{1}{2}$！",
          relatedRoute: "/derivative",
          relatedRouteLabel: "打开导数切线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（公切线斜率唯一）：$\\frac{1}{x_0+1}=2\\implies x_0=-\\frac{1}{2}$（满足对数定义域 $x_0>-1$）。",
        "接口 2（切点共点）：点 $\\left(-\\frac{1}{2},0\\right)$ 既在直线 $y=2x+1$ 上，又在曲线 $y=\\ln(x+1)+a$ 上。",
      ],
      disguises: [
        "高频误区：直接把点 $(0,1)$ 当成第二条曲线的切点代入（得出错误答案 $a=1$）！公切线不代表同一个切点。",
      ],
    },
    conditionTable: [
      {
        signal: "曲线 $y=e^x+x$ 在 $(0,1)$ 处的切线",
        triggeredModel: "点斜式切线方程",
        hiddenTrap: "检查 $(0,1)$ 确实在曲线上：$e^0+0=1$。",
        firstAction: "求导 $y'=e^x+1$，算出 $y'|_{x=0}=2$，写出切线 $y=2x+1$。",
      },
      {
        signal: "也是 $y=\\ln(x+1)+a$ 的切线",
        triggeredModel: "另设切点 $(x_0,y_0)$ 匹配斜率与纵坐标",
        hiddenTrap:
          "两曲线切点**不一定相同**，切勿直接代 $(0,1)$！需检验 $x_0+1>0$。",
        firstAction: "解 $\\frac{1}{x_0+1}=2$ 得 $x_0=-\\frac{1}{2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求第一条曲线在 $(0,1)$ 处的切线方程",
        scorePoint: "第一步",
        derivation:
          "由 $y=e^x+x$ 得 $y'=e^x+1$，故在 $x=0$ 处的切线斜率 $k=e^0+1=2$。\n切线方程为 $y-1=2(x-0)$，即 $y=2x+1$。",
      },
      {
        id: "step-2",
        title: "设第二曲线切点，对比公切线斜率与截距求 $a$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "公切线未必共切点，必须为对数曲线单独设切点 $x_0$，借斜率等于 $2$ 锁定 $x_0=-\\frac{1}{2}$。",
        derivation:
          "设公切线与 $y=\\ln(x+1)+a\\,(x>-1)$ 相切于点 $(x_0,\\ln(x_0+1)+a)$。\n由 $y'=\\frac{1}{x+1}=2$ 解得 $x_0=-\\frac{1}{2}>-1$。切点为 $\\left(-\\frac{1}{2},a-\\ln 2\\right)$。\n写出切线方程：$y-(a-\\ln 2)=2\\left(x+\\frac{1}{2}\\right)$，即 $y=2x+1+a-\\ln 2$。\n与 $y=2x+1$ 重合，故 $a-\\ln 2=0$，解得 $a=\\ln 2$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-direct-point-plug",
        title: "直代切线求纵坐标法（免写第二条切线方程）",
        perspective: "共点直代 · 更短路径",
        suitableFor: "objective-fast",
        timeSavingNote: "少写一次点斜式，一步心算得 $a=\\ln 2$。",
        keyIdea:
          "求得切点横坐标 $x_0=-\\frac{1}{2}$ 后，因为切点必落在已知直线 $y=2x+1$ 上，直接代入算出 $y_0=0$，再代回对数曲线秒出 $a$！",
        derivation:
          "由主路线第一步得公切线为 $y=2x+1$。\n对 $y=\\ln(x+1)+a$ 求导得 $\\frac{1}{x_0+1}=2\\implies x_0=-\\frac{1}{2}$。\n将 $x_0=-\\frac{1}{2}$ 直接代入公切线 $y=2x+1$ 得切点纵坐标 $y_0=2\\left(-\\frac{1}{2}\\right)+1=0$。\n再将切点 $\\left(-\\frac{1}{2},0\\right)$ 代入曲线方程得 $0=\\ln\\frac{1}{2}+a\\implies a=-\\ln\\frac{1}{2}=\\ln 2$。",
        prosAndCons:
          "省去重列点斜式与系数比对，填空题速度更快、更不易漏常数项。",
        visualLinks: [
          {
            label: "导数几何意义与切线实验室",
            route: "/derivative",
            usageTip:
              "验证直线 $y=2x+1$ 与 $y=\\ln(x+1)+\\ln 2$ 恰好相切于 $x$ 轴上的点 $\\left(-\\frac{1}{2},0\\right)$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "切点同时满足直线与曲线方程",
              textbookModule: "选择性必修第二册 · 导数的几何意义",
              coreIdea:
                "先由 $f'(x_0)=k$ 定 $x_0$，再用直线定 $y_0$，最后用曲线定参数 $a$。",
              relatedRoute: "/derivative",
              relatedRouteLabel: "打开导数切线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（切点落在 $x$ 轴上）：$y_0=2(-\\frac{1}{2})+1=0$，数字清爽至极。",
          ],
          disguises: [
            "切记 $\\ln\\frac{1}{2}=-\\ln 2$，移项变号得 $a=+\\ln 2$。",
          ],
        },
        conditionTable: [
          {
            signal: "已知公切线 $y=2x+1$ 与 $x_0=-\\frac{1}{2}$",
            triggeredModel: "代入直线求 $y_0$",
            hiddenTrap: "检查 $x_0+1=\\frac{1}{2}>0$ 在定义域内。",
            firstAction: "算出 $y_0=2\\left(-\\frac{1}{2}\\right)+1=0$。",
          },
          {
            signal:
              "切点 $\\left(-\\frac{1}{2},0\\right)$ 在 $y=\\ln(x+1)+a$ 上",
            triggeredModel: "代入曲线反解 $a$",
            hiddenTrap: "$-\\ln\\frac{1}{2}=+\\ln 2$。",
            firstAction: "写出 $a=\\ln 2$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "由斜率求 $x_0$ 并直代直线求 $y_0$",
            scorePoint: "极速定位",
            isDecisiveMove: true,
            motivation: "利用切点必在已知切线上，直接跳过重写第二条切线方程。",
            derivation:
              "解 $\\frac{1}{x_0+1}=2$ 得 $x_0=-\\frac{1}{2}$，代入 $y=2x+1$ 得 $y_0=0$。",
          },
          {
            id: "alt-step-2",
            title: "代入对数曲线解出 $a$",
            scorePoint: "收尾计算",
            derivation:
              "$0=\\ln\\left(-\\frac{1}{2}+1\\right)+a=-\\ln 2+a\\implies a=\\ln 2$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "定公切线",
        prompt: "对 $y=e^x+x$ 求导代入 $x=0$，算出切线斜率和切线方程！",
      },
      {
        level: 2,
        stage: "找新切点",
        prompt:
          "千万别把 $(0,1)$ 当成对数曲线的切点！令 $\\frac{1}{x_0+1}=2$ 求出新切点横坐标 $x_0$。",
      },
      {
        level: 3,
        stage: "求参数 a",
        prompt:
          "把 $x_0=-\\frac{1}{2}$ 代进 $y=2x+1$ 得到 $y_0=0$，再代进 $y=\\ln(x+1)+a$！",
      },
    ],
    microVariant: {
      title: "将 $y=e^x+x$ 改为 $y=e^x+2x$",
      statement:
        "若第一条曲线改为 $y=e^x+2x$（仍过 $(0,1)$），第二条曲线不变。",
      oralRequirement: "只需口述：此时公切线斜率是多少？参数 $a$ 会变成什么？",
      referenceApproach:
        "斜率 $k=e^0+2=3$，切线 $y=3x+1$，解 $\\frac{1}{x_0+1}=3$ 得 $x_0=-\\frac{2}{3},\\,y_0=-1$，故 $a=-1+\\ln 3=\\ln 3-1$。",
    },
  },
  coachScript: {
    openingMessage:
      "公切线问题铁律：先求确定切线，再给另一条曲线**另设切点**！算出 $a$ 是多少？",
    checkpoints: [
      {
        id: "q13-24a-cp-1",
        title: "求切点并反解 $a$",
        prompt: "报出切线方程、第二曲线切点坐标以及 $a$ 的值。",
        expectedKeywords: ["2x+1", "-1/2", "ln2", "ln 2"],
        successFeedback:
          "完美！切线 $y=2x+1$，切点 $\\left(-\\frac{1}{2},0\\right)$，故 $a=\\ln 2$！",
        diagnostics: {
          missed_condition:
            "公切线未必共切点！不能直接把 $(0,1)$ 代进对数曲线。",
          wrong_model:
            "利用对数曲线导数 $\\frac{1}{x_0+1}$ 等于切线斜率 $2$ 来锁定切点。",
          tool_conversion_stuck:
            "求得 $x_0=-\\frac{1}{2}$ 后，先代入 $y=2x+1$ 得出纵坐标 $y_0=0$。",
          calculation_slip:
            "$0=\\ln\\frac{1}{2}+a=-\\ln 2+a$，移项得 $a=+\\ln 2$。",
        },
      },
    ],
    closingSummary: [
      "公切线不一定共切点，必须分别设切点 $x_1,x_2$。",
      "已知一条确定切线时，直接用“斜率相等求 $x_0$ → 代直线求 $y_0$ → 代曲线求参”最省力。",
      "移项注意 $\\ln\\frac{1}{2}=-\\ln 2$，答案 $a=\\ln 2$。",
    ],
    variantQuestion:
      "若第一条曲线改为 $y=e^x+2x$（其余不变），请口述参数 $a$ 是多少？",
  },
};
