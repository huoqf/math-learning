/**
 * @file src/data/gaokaoFinale/2025-qg1-math-05.ts
 * @description 2025 年全国一卷数学第 5 题（5 分，单选题 · 奇偶性与周期性求函数值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_05: FinaleProblem = {
  id: "2025-qg1-math-05",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 5,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "周期偶函数求值：代数平移搬运与锯齿草图直读",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 奇偶性与周期性",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "设 $f(x)$ 是定义在 $\\mathbb{R}$ 上且周期为 $2$ 的偶函数，当 $2\\le x\\le 3$ 时，$f(x)=5-2x$，则 $f\\left(-\\frac{3}{4}\\right)=$（ ）",
    "A. $-\\frac{1}{2}$　　B. $-\\frac{1}{4}$　　C. $\\frac{1}{4}$　　D. $\\frac{1}{2}$",
  ].join("\n"),
  officialAnswer: "A. $-\\frac{1}{2}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对：$f\\left(-\\frac{3}{4}\\right)=f\\left(\\frac{3}{4}\\right)=f\\left(\\frac{3}{4}+2\\right)=f\\left(\\frac{11}{4}\\right)=5-2\\times\\frac{11}{4}=-\\frac{1}{2}$，选 A。",
  deconstruction: {
    primaryMethodLabel: "偶性与周期逐步搬运至已知区间 [2,3]",
    visualLinks: [
      {
        label: "函数奇偶性实验室",
        route: "/function-parity",
        usageTip: "回顾偶函数 $f(-x)=f(x)$ 去负号的性质。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数对称性实验室",
        route: "/function-symmetry",
        usageTip: "演示周期为 $2$ 的偶函数以 $x=k\\,(k\\in\\mathbb{Z})$ 为全部对称轴。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "偶函数与周期函数的自变量搬运",
          textbookModule: "必修第一册 · 第三章 函数的概念与性质",
          coreIdea:
            "利用 $f(-x)=f(x)$ 与 $f(x+2k)=f(x)\\,(k\\in\\mathbb{Z})$，把未知点反复搬进已知区间 $[2,3]$。",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（去负号 → 加周期）：$-\\frac{3}{4}\\xrightarrow{\\text{偶}}\\frac{3}{4}\\xrightarrow{+2}\\frac{11}{4}\\in[2,3]$。",
      ],
      disguises: [
        "细心检查：$\\frac{11}{4}=2.75$ 确实在 $[2,3]$ 内，而直接加 $2$ 得到的 $\\frac{5}{4}=1.25$ 还不在这个区间！",
      ],
    },
    conditionTable: [
      {
        signal: "已知区间为 $[2,3]$，求 $f\\left(-\\frac{3}{4}\\right)$",
        triggeredModel: "偶性去负号 + 加周期 $T=2$",
        hiddenTrap: "$-\\frac{3}{4}+2=\\frac{5}{4}\\notin[2,3]$，要先翻正再加 $2$！",
        firstAction: "先写 $f(-\\frac{3}{4})=f(\\frac{3}{4})$，再加 $2$ 得 $f(\\frac{11}{4})$。",
      },
      {
        signal: "代入 $f(x)=5-2x$",
        triggeredModel: "直接代数求值",
        hiddenTrap: "符号计算：$5-\\frac{11}{2}=-\\frac{1}{2}$。",
        firstAction: "算出 $-\\frac{1}{2}$，选 A。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用偶性与周期 $2$ 将自变量搬进 $[2,3]$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation: "已知解析式只在 $[2,3]$ 有效，先翻正再加 $2$ 一次精准踩中 $[2,3]$。",
        derivation:
          "因为 $f(x)$ 是偶函数且周期为 $2$，所以\n$f\\left(-\\frac{3}{4}\\right)=f\\left(\\frac{3}{4}\\right)=f\\left(\\frac{3}{4}+2\\right)=f\\left(\\frac{11}{4}\\right).$\n检验：$\\frac{11}{4}=2.75\\in[2,3]$。",
      },
      {
        id: "step-2",
        title: "代入解析式计算函数值",
        scorePoint: "收尾计算",
        derivation:
          "$f\\left(\\frac{11}{4}\\right)=5-2\\times\\frac{11}{4}=5-\\frac{11}{2}=-\\frac{1}{2}.$\n故选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-sawtooth-graph",
        title: "对称轴判定与锯齿折线图直读法",
        perspective: "数形结合 · 周期折线图",
        suitableFor: "objective-fast",
        keyIdea:
          "偶函数 + 周期 $2$ 意味着直线 $x=0,1,2,3,\\dots$ 全是对称轴！先画出 $[2,3]$ 上从 $(2,1)$ 降到 $(3,-1)$ 的线段，翻折即可直读 $f\\left(\\frac{3}{4}\\right)$！",
        derivation:
          "由 $f(x)=5-2x$ 知 $f(2)=1,\\,f(3)=-1$（过中点 $(2.5,0)$）。\n因 $f(x)$ 是周期为 $2$ 的偶函数，直线 $x=k\\,(k\\in\\mathbb{Z})$ 均为对称轴。\n直接将 $f(-\\frac{3}{4})$ 对称到 $f(\\frac{3}{4})$：它在 $[0,1]$ 上距 $x=0$ 为 $\\frac{3}{4}$，与 $[2,3]$ 上距 $x=2$ 为 $\\frac{3}{4}$ 的点完全等高！\n从 $(2,1)$ 出发每右移 $1$ 下降 $2$，右移 $\\frac{3}{4}$ 下降 $2\\times\\frac{3}{4}=\\frac{3}{2}$，故\n$f\\left(-\\frac{3}{4}\\right)=1-\\frac{3}{2}=-\\frac{1}{2}!$\n选 A。",
        prosAndCons: "零分数通分，用“起点 $1$ 减去斜率 $2\\times\\frac{3}{4}$”瞬间心算完成！",
        visualLinks: [
          {
            label: "函数对称性实验室",
            route: "/function-symmetry",
            usageTip: "直观感受周期偶函数的锯齿状对称折线特征。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "奇偶性与周期性推出对称轴族",
              textbookModule: "必修第一册 · 第三章 函数的性质",
              coreIdea: "周期为 $2$ 的偶函数在 $[0,1]$ 与 $[2,3]$ 上完全同形（平移 $2$）。",
              relatedRoute: "/function-symmetry",
              relatedRouteLabel: "打开函数对称性实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（直接平移解析式）：在 $[0,1]$ 上 $f(x)=5-2(x+2)=1-2x$。",
          ],
          disguises: [
            "注意别把 $x=2$ 到 $x=3$ 的下降趋势误记为上升。",
          ],
        },
        conditionTable: [
          {
            signal: "$T=2$ 且已知 $[2,3]$ 上 $f(x)=5-2x$",
            triggeredModel: "左移一个周期得 $[0,1]$ 解析式",
            hiddenTrap: "将 $x$ 换为 $x+2$，不要写成 $x-2$。",
            firstAction: "写出 $[0,1]$ 上 $f(x)=1-2x$。",
          },
          {
            signal: "求 $f(-\\frac{3}{4})=f(\\frac{3}{4})$",
            triggeredModel: "代入 $[0,1]$ 简式",
            hiddenTrap: "$\\frac{3}{4}\\in[0,1]$，可直代。",
            firstAction: "口算 $1-2\\times\\frac{3}{4}=-\\frac{1}{2}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "左移一个周期写出 $[0,1]$ 上的解析式",
            scorePoint: "区间归约",
            isDecisiveMove: true,
            motivation: "利用 $T=2$ 把解析式先搬到最简洁的 $[0,1]$ 上，口算难度骤降。",
            derivation: "当 $x\\in[0,1]$ 时，$x+2\\in[2,3]$，故 $f(x)=f(x+2)=5-2(x+2)=1-2x$。",
          },
          {
            id: "alt-step-2",
            title: "利用偶性直接代入 $\\frac{3}{4}$",
            scorePoint: "秒杀计算",
            derivation: "$f(-\\frac{3}{4})=f(\\frac{3}{4})=1-2\\times\\frac{3}{4}=-\\frac{1}{2}$，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "搬运", prompt: "先用偶函数去掉负号得到 $f(\\frac{3}{4})$，再加一个周期 $2$ 落在哪？" },
      { level: 2, stage: "求值", prompt: "把 $\\frac{11}{4}$ 代入 $5-2x$ 算得多少？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "将“偶函数”改为“奇函数”",
      statement: "保持 $T=2$ 与 $[2,3]$ 上 $f(x)=5-2x$ 不变，改为奇函数。",
      oralRequirement: "只需口述：此时 $f(-\\frac{3}{4})$ 等于多少？",
      referenceApproach: "奇函数多一个负号：$f(-\\frac{3}{4})=-f(\\frac{3}{4})=-( -\\frac{1}{2})=\\frac{1}{2}$。",
    },
  },
  coachScript: {
    openingMessage: "周期为 $2$ 的偶函数求 $f(-\\frac{3}{4})$：先用偶性去掉负号，再加 $2$ 落进 $[2,3]$。代入算出的结果是多少？",
    checkpoints: [
      {
        id: "q05-25a-cp-1",
        title: "搬运自变量并求值",
        prompt: "写出 $f(-\\frac{3}{4})$ 的值和对应选项。",
        expectedKeywords: ["-1/2", "-0.5", "A"],
        successFeedback: "全对！$f(-\\frac{3}{4})=f(\\frac{11}{4})=5-\\frac{11}{2}=-\\frac{1}{2}$，选 A！",
        diagnostics: {
          missed_condition: "要保证自变量严格落进 $[2,3]$ 才能代入 $5-2x$。",
          wrong_model: "先用偶性 $f(-\\frac{3}{4})=f(\\frac{3}{4})$，再加周期 $2$ 得 $f(\\frac{11}{4})$。",
          tool_conversion_stuck: "算 $5-2\\times\\frac{11}{4}=5-\\frac{11}{2}$？",
          calculation_slip: "$5-5.5=-0.5=-\\frac{1}{2}$，别丢负号。",
        },
      },
    ],
    closingSummary: [
      "偶函数 + 周期 $T$ 求值：先用偶性去负号，再加减 $kT$ 踩入已知区间。",
      "也可先将已知解析式平移到 $[0,1]$ 上（$1-2x$），心算极快。",
      "注意题目若改为奇函数，则最终结果要多加一个负号。",
    ],
    variantQuestion: "若题目改为奇函数，其余条件不变，请口述 $f(-\\frac{3}{4})$ 等于多少？",
  },
};
