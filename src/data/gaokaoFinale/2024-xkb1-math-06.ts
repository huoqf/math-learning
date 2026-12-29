/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-06.ts
 * @description 2024 年新课标 I 卷数学第 6 题（5 分，单选题 · 分段函数全局单调递增）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_06: FinaleProblem = {
  id: "2024-xkb1-math-06",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 6,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "分段函数在 R 上单调递增的双条件约束",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 分段函数单调性",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "已知函数 $f(x)=\\begin{cases}-x^2-2ax-a,& x<0,\\\\ e^x+\\ln(x+1),& x\\ge 0\\end{cases}$ 在 $\\mathbb{R}$ 上单调递增，则 $a$ 的取值范围是（ ）",
    "A. $(-\\infty,0]$　　B. $[-1,0]$　　C. $[-1,1]$　　D. $[0,+\\infty)$",
  ].join("\n"),
  officialAnswer: "B. $[-1,0]$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 3–4 页双源核对：对称轴 $-a\\ge 0$ 且左段在分界点 $x=0$ 处的对应值 $-a\\le f(0)=1$，得 $-1\\le a\\le 0$，选 B。",
  deconstruction: {
    primaryMethodLabel: "分段各自单调 + 分界点衔接双条件不等式组",
    visualLinks: [
      {
        label: "二次函数实验室",
        route: "/quadratic",
        usageTip:
          "拖动开口向下抛物线的对称轴 $x=-a$ 到 $y$ 轴右侧，观察左侧分支单调递增。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数定义域与分段实验室",
        route: "/function-domain",
        usageTip: "强化分段函数在分界点 $x=0$ 处“左端不高于右端”的衔接规律。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "二次函数对称轴与分段函数全局单调性",
          textbookModule: "必修第一册 · 第三章 函数的概念与性质",
          coreIdea:
            "分段函数在 $\\mathbb{R}$ 上单调递增需要同时满足：① 每段各自单调递增；② 在分界点处左段值不高于右段值。",
          relatedRoute: "/quadratic",
          relatedRouteLabel: "打开二次函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（左段递增 → 对称轴位置）：开口向下的抛物线 $-x^2-2ax-a$ 对称轴为 $x=-a$，要在 $(-\\infty,0)$ 上递增必须 $-a\\ge 0\\iff a\\le 0$。",
        "接口 2（分界点衔接 → $-a\\le f(0)$）：左段在分界点 $x=0$ 处的对应值为 $-a$，右段 $f(0)=e^0+\\ln 1=1$，需 $-a\\le 1\\iff a\\ge -1$。",
      ],
      disguises: [
        "高频漏项：不少同学只算了左段对称轴 $a\\le 0$（误选 A），忘了左段如果抬得比 $f(0)=1$ 更高，在跨越 $x=0$ 时图像会向下跌落！",
      ],
    },
    conditionTable: [
      {
        signal: "左段 $g(x)=-x^2-2ax-a$ 在 $(-\\infty,0)$ 上递增",
        triggeredModel: "开口向下抛物线对称轴在区间右侧",
        hiddenTrap:
          "注意负号！对称轴是 $x=-\\frac{-2a}{2(-1)}=-a$，不是 $+a$。",
        firstAction: "列出 $-a\\ge 0$，得 $a\\le 0$。",
      },
      {
        signal: "右段 $h(x)=e^x+\\ln(x+1)$ 在 $[0,+\\infty)$ 上递增",
        triggeredModel: "增函数之和仍为增函数 + 分界点不向下跳",
        hiddenTrap: "右段起点 $f(0)=e^0+\\ln 1=1$，切记 $e^0=1$ 不是 $0$！",
        firstAction: "列出左段分界点对应值 $-a\\le f(0)=1$，得 $a\\ge -1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "确定左段与右段各自单调递增的条件",
        scorePoint: "第一步",
        derivation:
          "当 $x\\ge 0$ 时，$e^x$ 与 $\\ln(x+1)$ 均为增函数，故右段 $f(x)$ 在 $[0,+\\infty)$ 上恒递增。\n当 $x<0$ 时，左段 $-x^2-2ax-a$ 是开口向下的二次函数，对称轴为 $x=-\\frac{-2a}{2\\times(-1)}=-a$。要使其在 $(-\\infty,0)$ 上递增，必须有 $-a\\ge 0$，即 $a\\le 0$。",
      },
      {
        id: "step-2",
        title: "补上分界点 $x=0$ 处“左不高于右”的衔接条件",
        scorePoint: "核心防坑",
        isDecisiveMove: true,
        motivation:
          "两段各自递增还不保证拼起来递增，必须在分界点处防止图像向下断层。",
        derivation:
          "右段起点为 $f(0)=e^0+\\ln 1=1$，左段在分界点 $x=0$ 处的对应值为 $-0^2-0-a=-a$。\n要使全局递增，需 $-a\\le 1$，即 $a\\ge -1$。\n综合两条件得 $-1\\le a\\le 0$，即 $a\\in[-1,0]$，选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-option-counterexample",
        title: "选项端点特值反例秒杀法",
        perspective: "选择题策略 · 反例排除",
        suitableFor: "objective-fast",
        timeSavingNote: "不用记对称轴公式，代 $a=1$ 和 $a=-2$ 5 秒锁定 B。",
        keyIdea:
          "观察四个选项的分界点是 $-1,0,1$，取 $a=1$ 排除 C/D，再取 $a=-2$ 在 $x=-0.1$ 处检验排除 A！",
        derivation:
          "① 取 $a=1$：左段为 $-x^2-2x-1=-(x+1)^2$，当 $x\\in(-1,0)$ 时函数值从 $0$ 降到 $-1$，并非递增！立即排除含 $1$ 的 **C、D**。\n② 取 $a=-2$：左段为 $-x^2+4x+2$，代 $x=-0.1$ 得 $-0.01-0.4+2=1.59>1=f(0)$，出现“左边比右边高”，违背递增！立即排除含 $-2$ 的 **A**。\n仅剩 **B**！",
        prosAndCons:
          "选填题几乎零公式记忆成本；解答题务必回到双条件不等式组书写。",
        visualLinks: [
          {
            label: "二次函数实验室",
            route: "/quadratic",
            usageTip:
              "把 $a$ 分别拖到 $1$ 和 $-2$，亲眼看到图像下降与向下跳跃的反例。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "区间反例排除法",
              textbookModule: "必修第一册 · 常用逻辑用语",
              coreIdea:
                "若某具体参数导致函数违背递增，则包含该参数的选项必错。",
              relatedRoute: "/quadratic",
              relatedRouteLabel: "打开二次函数实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$a=1$ 排 C/D，$a=-2$ 排 A）：两次代入排除三个选项。",
          ],
          disguises: [
            "选 $a=-2$ 时在分界点左侧取 $-0.1$ 就能立刻抓到向下断层。",
          ],
        },
        conditionTable: [
          {
            signal: "选项 C、D 均含 $a=1$",
            triggeredModel: "特值 $a=1$ 检验左段",
            hiddenTrap: "$f(x)=-(x+1)^2$ 在 $(-1,0)$ 递减。",
            firstAction: "划掉 C、D。",
          },
          {
            signal: "选项 A 含 $a=-2$ 而 B 不含",
            triggeredModel: "特值 $a=-2$ 检验衔接",
            hiddenTrap: "与 $f(0)=1$ 比较。",
            firstAction: "代 $x=-0.1$ 得 $1.59>1$，划掉 A 锁 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "代 $a=1$ 排除 C 与 D",
            scorePoint: "特值排错",
            derivation:
              "当 $a=1$ 时左段为 $-(x+1)^2$，在 $(-1,0)$ 上递减，排除 C、D。",
          },
          {
            id: "alt-step-2",
            title: "代 $a=-2$ 排除 A 锁定 B",
            scorePoint: "断层反例",
            isDecisiveMove: true,
            motivation:
              "利用分界点左侧近邻点 $x=-0.1$ 抓出“左高于右”的违规跳跃。",
            derivation:
              "当 $a=-2$ 时，$f(-0.1)=1.59>1=f(0)$，违背递增，排除 A，选 B。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "左段单调",
        prompt:
          "开口向下的抛物线 $-x^2-2ax-a$ 的对称轴在哪里？要在 $(-\\infty,0)$ 上递增需要满足什么？",
      },
      {
        level: 2,
        stage: "右段起点",
        prompt: "计算右段在分界点的值 $f(0)=e^0+\\ln 1$ 等于多少？",
      },
      {
        level: 3,
        stage: "分界点衔接",
        prompt:
          "把左段在 $x=0$ 处的对应值 $-a$ 和 $f(0)=1$ 比一比，还缺哪条不等式？",
      },
    ],
    microVariant: {
      title: "为何 $a=-1$ 这个端点可以取到？",
      statement: "在原题中代入 $a=-1$，得到左段 $f(x)=-x^2+2x+1$。",
      oralRequirement:
        "只需口述：此时左右两段在分界点 $x=0$ 处的数值分别是多少？是否连续？",
      referenceApproach:
        "左段在 $x=0$ 处对应值为 $1$，右段 $f(0)=1$，两段恰好无缝衔接，且各自严格递增，故 $a=-1$ 可取等。",
    },
  },
  coachScript: {
    openingMessage:
      "分段函数在 $\\mathbb{R}$ 上单调递增要同时查哪两关？算出 $a$ 的范围吧！",
    checkpoints: [
      {
        id: "q06-24a-cp-1",
        title: "列出双条件不等式组",
        prompt: "写出左段对称轴条件、分界点衔接条件及最终选项。",
        expectedKeywords: ["-1", "0", "B"],
        successFeedback:
          "严谨通关！对称轴 $-a\\ge 0$ 且衔接 $-a\\le f(0)=1$，得 $[-1,0]$，选 B！",
        diagnostics: {
          missed_condition:
            "别漏掉分界点衔接条件 $-a\\le f(0)=1$，否则会误选 A！",
          wrong_model:
            "分段函数全局递增 = 每段各自递增 + 左段在分界点值不高于右段值。",
          tool_conversion_stuck:
            "抛物线 $-x^2-2ax-a$ 的对称轴是 $x=-a$，要它落在 $y$ 轴或右侧。",
          calculation_slip:
            "$f(0)=e^0+\\ln 1=1+0=1$，所以 $-a\\le 1\\implies a\\ge -1$。",
        },
      },
    ],
    closingSummary: [
      "分段函数全局递增铁律：每段各自递增，且分界点左不高于右。",
      "牢记 $e^0=1,\\,\\ln 1=0$，算出右段起点 $f(0)=1$。",
      "遇到边界值不确定时，把端点 $a=-1,0$ 代回去看图验算最稳。",
    ],
    variantQuestion: "当 $a=-1$ 时，左右两段在 $x=0$ 处是如何衔接的？",
  },
};
