/**
 * @file src/data/gaokaoFinale/2026-qg2-math-08.ts
 * @description 2026 年全国二卷数学第 8 题（5 分，单选小压轴 · 偶函数与反周期对称性）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_08: FinaleProblem = {
  id: "2026-qg2-math-08",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "偶函数与反周期对称性联立求二次解析式参数",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 奇偶对称与周期",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页（网传 PDF 误排为第 7 题，已按《核心卷》纠偏为第 8 题）",
  stem: [
    "已知 $f(x)$ 为定义在 $\\mathbb{R}$ 上的偶函数，且 $f(x)+f(x-2)=0$，当 $x\\in\\left[\\frac{3}{2},3\\right]$ 时，$f(x)=x^2+ax+b$，则（ ）",
    "A. $a=-2,\\,b=-3$　　B. $a=-2,\\,b=3$　　C. $a=-4,\\,b=-3$　　D. $a=-4,\\,b=3$",
  ].join("\n"),
  officialAnswer: "D（$a=-4,\\,b=3$）。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及 P013 逐字复核并独立验算：网传 PDF 第 3 页将第 7 题与第 8 题题号对调，本题实为第 8 题；由偶函数与 $f(x)+f(x-2)=0$ 解得 $a=-4,\\,b=3$，选 D。",
  deconstruction: {
    primaryMethodLabel: "反周期区间搬运与偶函数对称轴法",
    visualLinks: [
      {
        label: "函数奇偶性实验室",
        route: "/function-parity",
        usageTip: "回顾偶函数图象关于 $y$ 轴对称的性质。",
        isDedicatedAnimation: false,
      },
      {
        label: "函数对称性实验室",
        route: "/function-symmetry",
        usageTip: "演示反周期 $f(x)+f(x-2)=0$ 产生的半周期平移与对称轴。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "偶函数定义与图象关于 y 轴对称",
          textbookModule: "必修第一册 · 第三章 函数的奇偶性",
          coreIdea:
            "定义在 $\\mathbb{R}$ 上的偶函数满足 $f(-x)=f(x)$，图象在任意对称区间上都以 $x=0$ 为对称轴。",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
        {
          name: "反周期关系的区间搬运与特值消元",
          textbookModule: "必修第一册 · 第三章 函数的对称性与周期性",
          coreIdea:
            "将 $f(x)+f(x-2)=0$ 改写为 $f(x)=-f(x+2)$，既能把 $\\left[\\frac{3}{2},3\\right]$ 上的解析式搬回原点附近，又能代 $x=1$ 配合偶性直接锁出 $f(1)=0$。",
          relatedRoute: "/function-symmetry",
          relatedRouteLabel: "打开函数对称性实验室",
        },
        {
          name: "二次函数对称轴公式与待定系数",
          textbookModule: "必修第一册 · 第二章 二次函数",
          coreIdea:
            "平移翻折后的二次函数在 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$ 上仍为二次曲线，利用其对称轴必为 $x=0$ 一步求得 $a=-4$。",
          relatedRoute: "/quadratic",
          relatedRouteLabel: "打开二次函数实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（反周期搬运 → 原点对称区间）：令 $x\\in\\left[-\\frac{1}{2},1\\right]$，则 $x+2\\in\\left[\\frac{3}{2},3\\right]$，代入 $f(x)=-f(x+2)$ 得到覆盖原点邻域 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$ 的二次式。",
        "接口 2（偶函数 → 锁轴 + 锁根）：偶性一方面要求原点附近二次式对称轴为 $x=0$（定出 $a=-4$），另一方面令 $x=1$ 得 $f(1)+f(-1)=2f(1)=0$，进而 $f(3)=-f(1)=0$（定出 $b=3$）。",
      ],
      disguises: [
        "区间陷阱：所给区间 $\\left[\\frac{3}{2},3\\right]$ 并不包含 $0$，看似和偶函数搭不上边；必须先借 $f(x)=-f(x+2)$ 平移 $2$ 个单位，才能“踩进”原点对称区间 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$。",
        "漏用 $x=1$ 陷阱：求得 $a=-4$ 后若还想搬区间求 $b$ 会绕远路；直接代 $x=1$ 秒出 $f(1)=0\\implies f(3)=0$，一行算完 $b=3$。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)+f(x-2)=0$，已知 $x\\in\\left[\\frac{3}{2},3\\right]$ 时 $f(x)=x^2+ax+b$",
        triggeredModel: "反周期平移搬运解析式",
        hiddenTrap: "改写为 $f(x)=-f(x+2)$ 时别漏掉前面的负号，区间搬运范围是 $x\\in\\left[-\\frac{1}{2},1\\right]$。",
        firstAction: "写出 $x\\in\\left[-\\frac{1}{2},1\\right]$ 时 $f(x)=-[(x+2)^2+a(x+2)+b]=-x^2-(4+a)x-4-2a-b$。",
      },
      {
        signal: "$f(x)$ 为定义在 $\\mathbb{R}$ 上的偶函数",
        triggeredModel: "对称轴锁死 $x=0$ + 赋值 $x=1$ 求零点",
        hiddenTrap: "在 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$ 上二次函数关于 $y$ 轴对称等价于一次项系数为 $0$。",
        firstAction: "由 $-(4+a)=0$ 得 $a=-4$；再代 $x=1$ 得 $f(1)=0$，进而 $f(3)=-f(1)=0$ 求 $b$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "反周期搬运解析式到原点附近，由偶性锁出 $a=-4$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "已知解析式在 $\\left[\\frac{3}{2},3\\right]$ 上，离 $y$ 轴刚好差一个半周期 $2$。把它搬回 $\\left[-\\frac{1}{2},1\\right]$ 后就完整包住了原点邻域 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$，偶函数直接让一次项系数归零！",
        derivation:
          "在 $f(x)+f(x-2)=0$ 中将 $x$ 换为 $x+2$，得 $f(x)=-f(x+2)$。当 $x\\in\\left[-\\frac{1}{2},1\\right]$ 时，有 $x+2\\in\\left[\\frac{3}{2},3\\right]$，故\n$f(x)=-\\left[(x+2)^2+a(x+2)+b\\right]=-x^2-(4+a)x-4-2a-b.$\n因为 $f(x)$ 是偶函数，所以其在对称区间 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$ 上的图象关于 $y$ 轴对称。因此该二次函数的对称轴为 $x=-\\frac{4+a}{2}=0$，解得 $a=-4$。",
      },
      {
        id: "step-2",
        title: "特值 $x=1$ 联动偶性锁出 $f(3)=0$，求得 $b=3$",
        scorePoint: "秒杀收尾",
        derivation:
          "在 $f(x)+f(x-2)=0$ 中令 $x=1$，得 $f(1)+f(-1)=0$。结合偶函数性质 $f(-1)=f(1)$，有 $2f(1)=0$，即 $f(1)=0$。\n再由 $f(3)=-f(1)=0$ 及 $3\\in\\left[\\frac{3}{2},3\\right]$，代入解析式得\n$3^2+(-4)\\times 3+b=0\\implies 9-12+b=0\\implies b=3.$\n综上，$a=-4,\\,b=3$，选 D。",
        extensionNote:
          "对称端点速解：也可直接利用 $f\\left(\\frac{3}{2}\\right)=f\\left(-\\frac{3}{2}\\right)=-f\\left(\\frac{1}{2}\\right)=f\\left(\\frac{5}{2}\\right)$，说明 $\\left[\\frac{3}{2},3\\right]$ 上的二次函数对称轴为 $x=\\frac{\\frac{3}{2}+\\frac{5}{2}}{2}=2$，即 $-\\frac{a}{2}=2\\implies a=-4$，再用 $f(3)=0$ 得 $b=3$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-endpoint-symmetry",
        title: "端点镜像推导对称轴 $x=2$ 速解法",
        perspective: "对称性联动 · 零展开",
        suitableFor: "objective-fast",
        keyIdea:
          "直接把左端点 $\\frac{3}{2}$ 经过偶性与反周期两次映射落到区间内部 $\\frac{5}{2}$，两等值点中点瞬间锁定对称轴 $x=2$！",
        derivation:
          "连续使用偶性与反周期 $f(t)=-f(t+2)$：\n$f\\left(\\frac{3}{2}\\right)=f\\left(-\\frac{3}{2}\\right)=-f\\left(\\frac{1}{2}\\right)=f\\left(\\frac{5}{2}\\right).$\n因 $\\frac{3}{2}$ 与 $\\frac{5}{2}$ 均在二次函数区间 $\\left[\\frac{3}{2},3\\right]$ 内，其对称轴为 $x=\\frac{\\frac{3}{2}+\\frac{5}{2}}{2}=2$，故 $-\\frac{a}{2}=2\\implies a=-4$。\n再代 $x=1$ 得 $f(1)+f(-1)=2f(1)=0\\implies f(3)=-f(1)=0$，即 $9-12+b=0\\implies b=3$，选 D！",
        prosAndCons: "完全不用展开 $(x+2)^2$，三秒心算锁死 $a=-4$ 与 $b=3$。",
        visualLinks: [
          {
            label: "函数对称性实验室",
            route: "/function-symmetry",
            usageTip: "动态验证偶函数与反周期复合出的对称轴 $x=2$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "奇偶性与反周期复合对称轴",
              textbookModule: "必修第一册 · 第三章 函数的性质",
              coreIdea: "若 $f(-x)=f(x)$ 且 $f(x)+f(x-2)=0$，则 $f(x+4)=f(x)$ 且图象关于 $x=2$ 对称。",
              relatedRoute: "/function-symmetry",
              relatedRouteLabel: "打开函数对称性实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（两次反号 → 正号抵消）：$f(-\\frac{3}{2})=-f(\\frac{1}{2})=-(-f(\\frac{5}{2}))=f(\\frac{5}{2})$。",
          ],
          disguises: [
            "容易漏掉中间多一步反号而把 $f(\\frac{3}{2})$ 错连成 $-f(\\frac{5}{2})$。",
          ],
        },
        conditionTable: [
          {
            signal: "已知区间 $\\left[\\frac{3}{2},3\\right]$ 的左端点 $\\frac{3}{2}$",
            triggeredModel: "偶性 + 反周期连续映射",
            hiddenTrap: "必须经过两次反周期变换才能回到正号。",
            firstAction: "写出 $f(\\frac{3}{2})=f(-\\frac{3}{2})=-f(\\frac{1}{2})=f(\\frac{5}{2})$。",
          },
          {
            signal: "同区间内两不等点函数值相等",
            triggeredModel: "二次函数对称轴中点公式",
            hiddenTrap: "仅需算中点 $\\frac{3/2+5/2}{2}=2$ 即可直接得 $-\\frac{a}{2}=2$。",
            firstAction: "锁定 $a=-4$，再用 $f(3)=0$ 得 $b=3$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "映射端点找出同值点 $f(\\frac{3}{2})=f(\\frac{5}{2})$",
            scorePoint: "对称洞察",
            isDecisiveMove: true,
            motivation: "利用偶函数和两次反周期抵消负号，直接在已知区间内部凑出两个相等函数值点，免去展开多项式。",
            derivation:
              "$f(\\frac{3}{2})=f(-\\frac{3}{2})=-f(\\frac{1}{2})=f(\\frac{5}{2})$，且 $\\frac{3}{2},\\frac{5}{2}\\in\\left[\\frac{3}{2},3\\right]$。",
          },
          {
            id: "alt-step-2",
            title: "由对称轴 $x=2$ 与 $f(3)=0$ 秒得 $a,b$",
            scorePoint: "收尾计算",
            derivation:
              "对称轴 $-\\frac{a}{2}=\\frac{\\frac{3}{2}+\\frac{5}{2}}{2}=2\\implies a=-4$；又 $f(3)=-f(1)=0\\implies 9-12+b=0\\implies b=3$，选 D。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "区间搬运",
        prompt:
          "已知区间 $\\left[\\frac{3}{2},3\\right]$ 不含原点，把 $f(x)+f(x-2)=0$ 改写成 $f(x)=-f(x+2)$ 后，哪段 $x$ 能让 $x+2$ 刚好落进 $\\left[\\frac{3}{2},3\\right]$？",
      },
      {
        level: 2,
        stage: "偶性锁轴",
        prompt:
          "搬回来的二次式在 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$ 上一定是偶函数，这要求它的一次项系数 $-(4+a)$ 等于多少？",
      },
      {
        level: 3,
        stage: "特值求 b",
        prompt:
          "在 $f(x)+f(x-2)=0$ 里直接代 $x=1$，配合 $f(-1)=f(1)$ 能算出 $f(1)$ 和 $f(3)$ 吗？代进 $f(3)=9+3a+b$ 即可收尾！",
      },
    ],
    microVariant: {
      title: "将反周期改为周期 $f(x)-f(x-2)=0$",
      statement:
        "如果把条件 $f(x)+f(x-2)=0$ 改为 $f(x)-f(x-2)=0$，其余条件不变。",
      oralRequirement:
        "只需口述：求 $a$ 的方法还会得到 $a=-4$ 吗？此时 $f(1)=0$ 还能直接推出来吗？",
      referenceApproach:
        "搬运后为 $f(x)=f(x+2)$（只是少了整体负号），对称轴依然是 $x=0$，故 $a=-4$ 不变；但代 $x=1$ 得 $f(1)-f(-1)=0$ 是恒等式，不能推出 $f(1)=0$，需另给函数值条件才能定 $b$。",
    },
  },
  coachScript: {
    openingMessage:
      "已知解析式在 $\\left[\\frac{3}{2},3\\right]$ 上，离 $y$ 轴差了 $2$ 个单位。先把 $f(x)+f(x-2)=0$ 改写成 $f(x)=-f(x+2)$，算出 $x\\in\\left[-\\frac{1}{2},1\\right]$ 时的解析式，一次项系数是多少？",
    checkpoints: [
      {
        id: "q08-26b-cp-1",
        title: "反周期搬运定 a",
        prompt:
          "写出搬运后的二次函数关于 $x=0$ 对称的条件，求出参数 $a$ 的值。",
        expectedKeywords: ["-4", "a=-4", "4+a=0"],
        successFeedback: "漂亮！$-x^2-(4+a)x-4-2a-b$ 在原点附近是偶函数，必有 $4+a=0$，即 $a=-4$。",
        diagnostics: {
          missed_condition:
            "注意搬运后区间是 $\\left[-\\frac{1}{2},1\\right]$，它完整包含原点对称区间 $\\left[-\\frac{1}{2},\\frac{1}{2}\\right]$。",
          wrong_model:
            "别只代单个端点猜，偶函数要求对称区间上的二次函数一次项系数为 $0$。",
          tool_conversion_stuck:
            "把 $x+2$ 代进 $x^2+ax+b$ 展开一次项是 $(4+a)x$，加负号后仍需它等于 $0$？",
          calculation_slip:
            "$(x+2)^2+a(x+2)=x^2+(4+a)x+4+2a$，解 $4+a=0$ 得 $a=-4$（不是 $4$ 或 $-2$）。",
        },
      },
      {
        id: "q08-26b-cp-2",
        title: "特值锁定 f(3)=0 定 b",
        prompt:
          "在 $f(x)+f(x-2)=0$ 中令 $x=1$，结合偶性算出 $f(3)$，再求 $b$ 并给出选项？",
        expectedKeywords: ["3", "b=3", "D", "0"],
        successFeedback: "通关！$f(1)=-f(-1)=-f(1)\\implies f(1)=0\\implies f(3)=0$，代得 $9-12+b=0\\implies b=3$，选 D！",
        diagnostics: {
          missed_condition:
            "别忘了已知解析式的区间右端点是 $3$，而 $f(3)=-f(1)$。",
          wrong_model:
            "不用重新展开搬运式，直接代特值 $x=1$ 联动偶函数能一秒出零点。",
          tool_conversion_stuck:
            "代 $x=1$ 得 $f(1)+f(-1)=0$，因偶函数 $f(-1)=f(1)$，所以 $2f(1)=0$，接下来算 $f(3)$？",
          calculation_slip:
            "代入 $x=3,a=-4$ 得 $3^2+(-4)\\times 3+b=0$，即 $-3+b=0$，所以 $b=3$。",
        },
      },
    ],
    closingSummary: [
      "遇偶函数搭配 $f(x)+f(x-2)=0$，第一时间用 $f(x)=-f(x+2)$ 把解析式搬回原点对称区间。",
      "二次函数在对称区间上为偶函数，等价于一次项系数归零（对称轴为 $x=0$）。",
      "反周期条件代 $x=1$ 配合偶性直接送出 $f(1)=f(3)=0$，比再代复杂端点快得多。",
    ],
    variantQuestion:
      "如果把 $f(x)+f(x-2)=0$ 改为 $f(x)-f(x-2)=0$，请口述 $a$ 是否仍为 $-4$？",
  },
};
