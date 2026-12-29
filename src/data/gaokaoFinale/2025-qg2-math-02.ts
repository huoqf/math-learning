/**
 * @file src/data/gaokaoFinale/2025-qg2-math-02.ts
 * @description 2025 年全国二卷数学第 2 题（5 分，单选题 · 复数除法运算）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_02: FinaleProblem = {
  id: "2025-qg2-math-02",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 2,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "复数分母实数化与虚数单位循环幂性质",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 复数运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知 $z=1+i$，则 $\\frac{1}{z-1}=$（ ）",
    "A. $-i$　　B. $i$　　C. $-1$　　D. $1$",
  ].join("\n"),
  officialAnswer: "A. $-i$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》及本地 PDF 双源核对：$z-1=i$，$\\frac{1}{i}=\\frac{-i}{-i^2}=-i$，选 A。",
  deconstruction: {
    primaryMethodLabel: "先减后分母实数化通法",
    visualLinks: [
      {
        label: "复数几何意义实验室",
        route: "/complex-geometric",
        usageTip:
          "观察实数 $1$ 除以 $i$ 相当于对应向量顺时针旋转 $90^\\circ$ 得到 $-i$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "复数除法与分母实数化",
          textbookModule: "必修第二册 · 第七章 复数",
          coreIdea:
            "利用共轭复数乘分子分母：对纯虚数分母 $i$，上下同乘 $i$ 或 $-i$ 并用 $i^2=-1$ 消去分母中的 $i$。",
          relatedRoute: "/complex-geometric",
          relatedRouteLabel: "打开复数几何意义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（先简分母 → 再除）：先算 $z-1=i$ 把复数变成最简纯虚数，再求倒数 $\\frac{1}{i}$。",
      ],
      disguises: [
        "符号陷阱：很多人误记 $\\frac{1}{i}=i$，忘了 $i\\cdot i=-1$ 而不是 $+1$！",
      ],
    },
    conditionTable: [
      {
        signal: "已知 $z=1+i$，求 $\\frac{1}{z-1}$",
        triggeredModel: "复数减法 + 分母实数化",
        hiddenTrap:
          "切勿把 $\\frac{1}{i}$ 错写成 $i$；乘回去检验 $i\\cdot(-i)=-i^2=1$ 才对。",
        firstAction: "先计算分母 $z-1=(1+i)-1=i$。",
      },
      {
        signal: "化简 $\\frac{1}{i}$",
        triggeredModel: "上下同乘 $i$ 或 $-i$",
        hiddenTrap: "注意分母 $i^2=-1$ 会带出负号。",
        firstAction: "计算 $\\frac{1\\cdot i}{i^2}=\\frac{i}{-1}=-i$，选 A。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "先化简分母 $z-1$",
        scorePoint: "第一步",
        derivation: "将 $z=1+i$ 代入分母，得 $z-1=(1+i)-1=i$。",
      },
      {
        id: "step-2",
        title: "分子分母同乘 $i$ 实数化",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "用 $i^2=-1$ 把分母化成实数，并用乘法回验 $(-i)\\cdot i=1$ 杜绝符号失误。",
        derivation: "$\\frac{1}{i}=\\frac{i}{i^2}=\\frac{i}{-1}=-i$，故选 A。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-cycle-power",
        title: "虚数单位循环幂与旋转性质法",
        perspective: "数形结合 · 循环与旋转",
        suitableFor: "objective-fast",
        timeSavingNote: "熟练后 2 秒心算得答案。",
        keyIdea:
          "代数上用 $1=i^4$ 得 $\\frac{1}{i}=\\frac{i^4}{i}=i^3=-i$；几何上除以 $i$ 等价于向量顺时针旋转 $90^\\circ$。",
        derivation:
          "方法一（循环幂）：因 $i^4=1$，故 $\\frac{1}{i}=\\frac{i^4}{i}=i^3=i^2\\cdot i=-i$。\n方法二（旋转）：$1$ 对应点 $(1,0)$，除以 $i$ 相当于绕原点顺时针旋转 $90^\\circ$，落到点 $(0,-1)$，即 $-i$，选 A。",
        prosAndCons:
          "零通分步骤，同时强化虚数单位周期为 $4$ 与乘除 $i$ 的旋转几何意义。",
        visualLinks: [
          {
            label: "复数几何意义实验室",
            route: "/complex-geometric",
            usageTip: "验证点 $(1,0)$ 顺时针旋转 $90^\\circ$ 后到达 $(0,-1)$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "虚数单位幂的周期性",
              textbookModule: "必修第二册 · 第七章 复数",
              coreIdea: "$i^1=i,\\; i^2=-1,\\; i^3=-i,\\; i^4=1$。",
              relatedRoute: "/complex-geometric",
              relatedRouteLabel: "打开复数几何意义实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（常数 $1$ 替换为 $i^4$）：直接约掉分母中的 $i$ 得到 $i^3=-i$。",
          ],
          disguises: [
            "除以 $i$ 是顺时针转 $90^\\circ$，别和乘以 $i$（逆时针）弄混。",
          ],
        },
        conditionTable: [
          {
            signal: "出现倒数 $\\frac{1}{i}$",
            triggeredModel: "循环幂 $1=i^4$",
            hiddenTrap: "$i^3=-i$，牢记奇次正负交替。",
            firstAction: "改写为 $\\frac{i^4}{i}=i^3$。",
          },
          {
            signal: "几何互验结果",
            triggeredModel: "顺时针旋转 $90^\\circ$",
            hiddenTrap: "$(1,0)$ 向下转到 $(0,-1)$。",
            firstAction: "读取对应复数 $-i$，选 A。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "将分子 $1$ 改写为 $i^4$",
            scorePoint: "循环降维",
            isDecisiveMove: true,
            motivation: "用 $i^4=1$ 直接约分免去共轭实数化过程。",
            derivation: "$\\frac{1}{i}=\\frac{i^4}{i}=i^3=i^2\\cdot i=-i$。",
          },
          {
            id: "alt-step-2",
            title: "旋转几何验证符号",
            scorePoint: "双保险核验",
            derivation:
              "$(1,0)$ 顺时针旋转 $90^\\circ$ 得 $(0,-1)$，对应 $-i$，选 A。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "简化分母",
        prompt: "把 $z=1+i$ 代入 $z-1$，分母变成什么？",
      },
      {
        level: 2,
        stage: "实数化",
        prompt: "给 $\\frac{1}{i}$ 的分子分母同时乘 $i$，记得 $i^2=-1$！",
      },
      {
        level: 3,
        stage: "回乘验算",
        prompt: "把你选的答案乘以 $i$，看结果是不是 $+1$？",
      },
    ],
    microVariant: {
      title: "改为计算 $\\frac{1}{z+1}$",
      statement: "若将分母改为 $z+1$（$z=1+i$）。",
      oralRequirement: "只需口述：结果化简后的实部与虚部各是多少？",
      referenceApproach:
        "$\\frac{1}{2+i}=\\frac{2-i}{5}=\\frac{2}{5}-\\frac{1}{5}i$，实部 $\\frac{2}{5}$，虚部 $-\\frac{1}{5}$。",
    },
  },
  coachScript: {
    openingMessage:
      "先算分母 $z-1$，再把 $\\frac{1}{i}$ 分母实数化，答案是哪一项？",
    checkpoints: [
      {
        id: "q02-25b-cp-1",
        title: "化简 $\\frac{1}{z-1}$",
        prompt: "写出分母和实数化后的最终复数。",
        expectedKeywords: ["-i", "A"],
        successFeedback:
          "漂亮！$z-1=i$，$\\frac{1}{i}=\\frac{i}{-1}=-i$，选 A！",
        diagnostics: {
          missed_condition:
            "注意题干是求倒数 $\\frac{1}{z-1}$，不是求 $z-1$ 本身。",
          wrong_model: "遇到虚数分母需要上下同乘 $i$ 或 $-i$ 实数化。",
          tool_conversion_stuck:
            "把分子的 $1$ 看成 $i^4$，约掉一个 $i$ 得 $i^3$。",
          calculation_slip: "回验一下：$(-i)\\cdot i=-i^2=+1$，符号应为负号。",
        },
      },
    ],
    closingSummary: [
      "复数计算先化简子式，$z-1=i$ 一秒降维。",
      "牢记 $\\frac{1}{i}=-i$，每次用乘回去等于 $1$ 防止漏负号。",
      "几何上乘 $i$ 逆时针转 $90^\\circ$，除 $i$ 顺时针转 $90^\\circ$。",
    ],
    variantQuestion: "若分母改为 $z+1$，化简后的实部和虚部各是多少？",
  },
};
