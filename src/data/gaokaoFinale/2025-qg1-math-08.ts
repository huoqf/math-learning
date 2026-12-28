/**
 * @file src/data/gaokaoFinale/2025-qg1-math-08.ts
 * @description 2025 年全国一卷数学第 8 题（5 分，单选小压轴 · 指对互化比大小）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_08: FinaleProblem = {
  id: "2025-qg1-math-08",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "指对等式连等换元与三变量大小排序排除",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 指对互化比大小",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 3–4 页",
  stem: [
    "若实数 $x,y,z$ 满足 $2+\\log_2 x=3+\\log_3 y=5+\\log_5 z$，则 $x,y,z$ 的大小关系不可能为（ ）",
    "A. $x>y>z$　　B. $x>z>y$　　C. $y>x>z$　　D. $y>z>x$",
  ].join("\n"),
  officialAnswer: "B. $x>z>y$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：设公值为 $m$，特值 $m=0,5,8$ 分别给出 A/C/D；同时严格通过比值函数单调性证得 $z>y\\implies m>9>5\\implies y>x$，故 B 绝不可能。",
  deconstruction: {
    primaryMethodLabel: "连等设参指对互化 + 特值排除与比值论证",
    visualLinks: [
      {
        label: "专属动画：指对连等取对数化三直线",
        route: "/gaokao-finale-visual?id=2025-qg1-math-08",
        usageTip: "滑动公值 $m$，沿三条直线 $L_x,L_y,L_z$ 的高低顺序亲眼验证 $x>z>y$ 为何不可能！",
        isDedicatedAnimation: true,
      },
      {
        label: "指对数比大小实验室",
        route: "/exp-log-compare",
        usageTip: "复习指数与对数函数比大小的经典数形结合方法。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "连等式设参指对互化",
          textbookModule: "必修第一册 · 第四章 指数函数与对数函数",
          coreIdea:
            "令 $2+\\log_2 x=3+\\log_3 y=5+\\log_5 z=m$，立刻把对数式翻成指数函数 $x=2^{m-2},\\,y=3^{m-3},\\,z=5^{m-5}$。",
          relatedRoute: "/function-logarithmic",
          relatedRouteLabel: "打开对数函数实验室",
        },
        {
          name: "指对比大小（比值法与特值排除）",
          textbookModule: "必修第一册 · 第四章 指数与对数函数比较大小",
          coreIdea:
            "客观题中用 $m=0,5,8$ 排除 A/C/D；严格证明则看单调递增比值 $\\frac{y}{x}=\\frac{4}{27}\\left(\\frac{3}{2}\\right)^m$ 与 $\\frac{z}{y}=\\frac{27}{3125}\\left(\\frac{5}{3}\\right)^m$。",
          relatedRoute: "/exp-log-compare",
          relatedRouteLabel: "打开指对数比大小实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（三变量连等 → 单变量 $m$）：引入公值 $m$ 把隐式约束瞬间变成三条显式递增指数曲线。",
        "接口 2（交点顺序 → 排除 B）：底数越大后期增长越快，$y=3^{m-3}$ 超过 $x=2^{m-2}$ 的时间（$m<5$）早于 $z=5^{m-5}$ 超过 $y=3^{m-3}$ 的时间（$m>9$），所以永远不会出现 $x>z>y$。",
      ],
      disguises: [
        "常见误区：直接死算对数交点坐标；其实用底数大小比较的“比值单调性”就能零近似验证。",
      ],
    },
    conditionTable: [
      {
        signal: "$2+\\log_2 x=3+\\log_3 y=5+\\log_5 z$",
        triggeredModel: "连等设参 $m$ + 指对互化",
        hiddenTrap: "移项符号别写反：$2+\\log_2 x=m\\implies \\log_2 x=m-2\\implies x=2^{m-2}$。",
        firstAction: "写出 $x=2^{m-2},\\,y=3^{m-3},\\,z=5^{m-5}$。",
      },
      {
        signal: "问哪种大小关系**不可能**",
        triggeredModel: "特值验证 A/C/D + 比值法证 B",
        hiddenTrap: "单选题里验证 $m=0,5,8$ 三秒就排掉 A/C/D；验算严谨性时再核对 $\\frac{y}{x}$ 与 $\\frac{z}{y}$ 的过 $1$ 点。",
        firstAction: "依次代入 $m=0$、$m=5$、$m=8$ 计算 $(x,y,z)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "设公值 $m$ 指对互化并代入特值验证 A、C、D",
        scorePoint: "考场秒杀",
        derivation:
          "设 $2+\\log_2 x=3+\\log_3 y=5+\\log_5 z=m\\,(m\\in\\mathbb{R})$，则 $x=2^{m-2},\\,y=3^{m-3},\\,z=5^{m-5}$。\n- 取 $m=0$：$x=\\frac{1}{4},\\,y=\\frac{1}{27},\\,z=\\frac{1}{3125}$，有 $x>y>z$（A 可能）；\n- 取 $m=5$：$x=8,\\,y=9,\\,z=1$，有 $y>x>z$（C 可能）；\n- 取 $m=8$：$x=64,\\,y=243,\\,z=125$，有 $y>z>x$（D 可能）。\n故排除 A、C、D，选 B。",
      },
      {
        id: "step-2",
        title: "严格证明选项 B（$x>z>y$）不可能成立",
        scorePoint: "本质验证",
        isDecisiveMove: true,
        motivation:
          "比值 $\\frac{y}{x}$ 与 $\\frac{z}{y}$ 都是底数大于 $1$ 的指数函数，只要证明 $y$ 超越 $x$ 发生在 $m=5$ 之前，而 $z$ 超越 $y$ 发生在 $m=9$ 之后，就不可能出现 $z>y$ 同时又 $x>y$！",
        derivation:
          "考察两个严格递增的比值函数：\n$\\frac{y}{x}=\\frac{3^{m-3}}{2^{m-2}}=\\frac{4}{27}\\left(\\frac{3}{2}\\right)^m,\\qquad \\frac{z}{y}=\\frac{5^{m-5}}{3^{m-3}}=\\frac{27}{3125}\\left(\\frac{5}{3}\\right)^m.$\n在 $m=5$ 时，$\\frac{y}{x}=\\frac{9}{8}>1$，故凡 $m\\ge 5$ 必有 $y>x$。\n在 $m=9$ 时，$\\frac{z}{y}=\\frac{5^4}{3^6}=\\frac{625}{729}<1$，故凡 $m\\le 9$ 必有 $z<y$。\n因此若 $z>y$ 成立，必有 $m>9>5$，从而必有 $y>x$，与 $x>y$ 矛盾！故 $x>z>y$ 绝不可能成立。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-log-lines",
        title: "两边取自然对数化三直线交点排序法",
        perspective: "数形结合 · 线性交点",
        suitableFor: "all",
        keyIdea:
          "将 $x=2^{m-2},\\,y=3^{m-3},\\,z=5^{m-5}$ 两边取 $\\ln$，立刻变成三条递增直线 $L_x,L_y,L_z$，比指数曲线直观十倍！",
        derivation:
          "设公值为 $m$，因 $\\ln t$ 在 $(0,+\\infty)$ 严格递增，比较 $x,y,z$ 等价于比较三条直线：\n$L_x(m)=(m-2)\\ln 2,\\quad L_y(m)=(m-3)\\ln 3,\\quad L_z(m)=(m-5)\\ln 5.$\n两两求交点横坐标：\n- $L_x=L_y\\implies m_{xy}=\\frac{3\\ln 3-2\\ln 2}{\\ln 3-\\ln 2}\\approx 4.71$；\n- $L_y=L_z\\implies m_{yz}=\\frac{5\\ln 5-3\\ln 3}{\\ln 5-\\ln 3}\\approx 9.30$。\n（用整数放缩验证：$m=5$ 时 $3^2=9>8=2^3\\implies L_y>L_x$，故 $m_{xy}<5$；$m=9$ 时 $3^6=729>625=5^4\\implies L_y>L_z$，故 $m_{yz}>9$！）\n因为 $m_{xy}<5<9<m_{yz}$，直线 $L_y$ 在整个区间 $[5,9]$ 上稳居最高，且当 $z>y$ 时必有 $m>m_{yz}>m_{xy}$ 即 $y>x$，绝不可能出现 $x>z>y$（B），选 B！",
        prosAndCons: "把弯曲的三条指数曲线瞬间拉直成三条直线，交点先后顺序一眼看穿，绝对零近似误差。",
        visualLinks: [
          {
            label: "专属动画：指对连等取对数化三直线",
            route: "/gaokao-finale-visual?id=2025-qg1-math-08",
            usageTip: "直观拖动 $m$ 跨过临界点 $4.71$ 与 $9.30$，亲眼看到三条直线的交叉顺序。",
            isDedicatedAnimation: true,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "取自然对数将指数比大小线性化",
              textbookModule: "必修第一册 · 第四章 指数函数与对数函数",
              coreIdea: "$A>B>0\\iff \\ln A>\\ln B$，可把 $a^{m-k}$ 变成关于 $m$ 的直线 $(m-k)\\ln a$。",
              relatedRoute: "/exp-log-compare",
              relatedRouteLabel: "打开指对数比大小实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（两条直线斜率大小）：$\\ln 2<\\ln 3<\\ln 5$ 保证每对直线至多一个交点，超越后永不反超。",
          ],
          disguises: [
            "不需要计算 $\\ln 2,\\ln 3,\\ln 5$ 的小数近似，只需在 $m=5$ 与 $m=9$ 处比整数幂即可！",
          ],
        },
        conditionTable: [
          {
            signal: "三变量 $x=2^{m-2},y=3^{m-3},z=5^{m-5}$",
            triggeredModel: "取 $\\ln$ 化三条一次函数",
            hiddenTrap: "斜率满足 $\\ln 2<\\ln 3<\\ln 5$，故超越顺序是单向不可逆的。",
            firstAction: "写出 $L_x,L_y,L_z$ 并比较 $m=5$ 与 $m=9$ 处的函数值。",
          },
          {
            signal: "验证 $m_{xy}<m_{yz}$",
            triggeredModel: "整数幂夹逼",
            hiddenTrap: "$m=5$ 时 $9>8$，$m=9$ 时 $729>625$。",
            firstAction: "锁定 $m_{xy}<5<9<m_{yz}$，彻底否定 $x>z>y$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "取自然对数将指数比较拉直为三直线比较",
            scorePoint: "降维转化",
            isDecisiveMove: true,
            motivation: "指数函数曲线难画交点，取 $\\ln$ 后立刻变成斜率递增的三条直线 $L_x,L_y,L_z$，直观性拉满！",
            derivation:
              "$L_x=(m-2)\\ln 2,\\;L_y=(m-3)\\ln 3,\\;L_z=(m-5)\\ln 5$，且斜率 $\\ln 2<\\ln 3<\\ln 5$。",
          },
          {
            id: "alt-step-2",
            title: "用 $m=5,9$ 锁死交点顺序否定选项 B",
            scorePoint: "收尾论证",
            derivation:
              "在 $m=5$ 处 $y=9>8=x$（故 $m_{xy}<5$）；在 $m=9$ 处 $y=3^6=729>625=5^4=z$（故 $m_{yz}>9$）。因此 $z>y\\implies m>9>5\\implies y>x$，选项 B 绝不可能。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰换元",
        prompt:
          "连等式第一反应设它等于公值 $m$：用 $m$ 把 $x,y,z$ 全部反写成指数形式？",
      },
      {
        level: 2,
        stage: "特值试探",
        prompt:
          "依次代入最舒服的整数 $m=0$、$m=5$、$m=8$，算一算 $(x,y,z)$ 的大小顺序，哪几个选项立刻被排除了？",
      },
      {
        level: 3,
        stage: "本质收尾",
        prompt:
          "想彻底安心确认 B 不可能，只需比较两个递增比值 $\\frac{y}{x}$ 和 $\\frac{z}{y}$ 在 $m=5$ 与 $m=9$ 时和 $1$ 的大小！",
      },
    ],
    microVariant: {
      title: "验证 m=10 时的大小顺序",
      statement:
        "在 $x=2^{m-2},\\,y=3^{m-3},\\,z=5^{m-5}$ 中取 $m=10$。",
      oralRequirement:
        "只需口述：此时 $z$ 和 $y$ 谁更大？完整排序是什么？",
      referenceApproach:
        "$x=2^8=256$，$y=3^7=2187$，$z=5^5=3125$，故 $z>y>x$（$z$ 已完成对 $y$ 的超越）。",
    },
  },
  coachScript: {
    openingMessage:
      "遇到 $2+\\log_2 x=3+\\log_3 y=5+\\log_5 z$ 这种连等式，第一步永远是**设它等于公值 $m$**。请先写出 $x,y,z$ 关于 $m$ 的指数表达式。",
    checkpoints: [
      {
        id: "q08-25a-cp-1",
        title: "连等换元指对互化",
        prompt:
          "设公值为 $m$，写出 $x,y,z$ 的指数表达式。",
        expectedKeywords: ["2^{m-2}", "3^{m-3}", "5^{m-5}", "m-2", "m-3", "m-5"],
        successFeedback: "完全正确！$x=2^{m-2},\\,y=3^{m-3},\\,z=5^{m-5}$。",
        diagnostics: {
          missed_condition:
            "记住要先把前面的常数 $2,3,5$ 移到右边减去，再化指数。",
          wrong_model:
            "不要去猜具体数值，直接用对数定义 $a^{\\log_a N}=N$ 转成指数。",
          tool_conversion_stuck:
            "由 $\\log_2 x=m-2$ 得到 $x=2^{m-2}$，照样子写出 $y$ 和 $z$？",
          calculation_slip:
            "指数里是减号不是加号：$m-2,m-3,m-5$。",
        },
      },
      {
        id: "q08-25a-cp-2",
        title: "特值排除与比值论证",
        prompt:
          "代入 $m=0,5,8$ 分别对应哪个排序？最终不可能的是哪个选项？",
        expectedKeywords: ["B", "x>z>y", "m=5", "m=8", "9/8", "625/729"],
        successFeedback: "通关！$m=0$ 给 A，$m=5$ 给 C，$m=8$ 给 D，而且 $z>y$ 必推 $m>9>5\\implies y>x$，故 B 绝不可能！",
        diagnostics: {
          missed_condition:
            "注意题目问的是“**不可能**”，只要造出一个特值就能排除对应选项。",
          wrong_model:
            "先代入 $m=5$（让 $z=5^0=1$）和 $m=8$（让 $z=5^3=125$）口算对比。",
          tool_conversion_stuck:
            "当 $m=5$ 时 $x=8,y=9,z=1$；当 $m=8$ 时 $x=64,y=243,z=125$。分别对应哪个选项？",
          calculation_slip:
            "$3^5=243$，大于 $5^3=125$ 和 $2^6=64$，所以 $m=8$ 对应 D（$y>z>x$）。",
        },
      },
    ],
    closingSummary: [
      "指对连等式第一步永远设公值 $m$，把隐式等式翻成显式指数函数。",
      "选择题问“不可能”时，用 $m=0,5,8$ 等整点快速排除其余三项。",
      "严谨证明顺序矛盾只需考察相邻两变量比值函数的过 $1$ 位置。",
    ],
    variantQuestion:
      "取 $m=10$，请口述 $x,y,z$ 的完整大小顺序是什么？",
  },
};
