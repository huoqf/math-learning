/**
 * @file src/data/gaokaoFinale/2026-qg1-math-06.ts
 * @description 2026 年全国一卷数学第 6 题（5 分，单选题 · 含参函数最值与切线放缩）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_06: FinaleProblem = {
  id: "2026-qg1-math-06",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 6,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "指数分式函数最大值反求参数（导数 / 切线放缩 / 参变分离）",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 最值反求参数",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 2–3 页",
  stem: [
    "已知函数 $f(x)=\\frac{x+2}{e^x+a}$ 的最大值为 $1$，则 $a=$（ ）",
    "A. $\\frac{1}{2}$　　B. $1$　　C. $\\frac{3}{2}$　　D. $2$",
  ].join("\n"),
  officialAnswer: "B. $1$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版《核心卷》第 1-1 页、P001 及《数学一卷》核对确认分母为 $e^x+a$；新版网传 PDF 第 2 页误印为 $e^{x+a}$（答案同为 $a=1$，但极值点偏移至 $x=-1$），本条以《核心卷》原题为准。",
  deconstruction: {
    primaryMethodLabel: "求导极值消参通法",
    visualLinks: [
      {
        route: "/gaokao-finale-visual?id=2026-qg1-math-06",
        label: "Q6 指数分式与切线放缩动画",
        usageTip:
          "拖动参数 $a$ 向 $1$ 靠拢，直观看到 $y=e^x+a$ 与直线 $y=x+2$ 在 $(0,2)$ 处相切，$f_{\\max}$ 恰好贴到水平线 $y=1$！",
        isDedicatedAnimation: true,
      },
      {
        route: "/derivative-tangent-scaling",
        label: "切线放缩与双切线卡位实验室",
        usageTip: "动态验证核心不等式 $e^x\\ge x+1$ 及取等点 $x=0$。",
      },
      {
        route: "/constant-single",
        label: "单变量恒成立参变分离实验室",
        usageTip: "观察参数水平线与函数最高点相切的几何等价性。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "利用导数研究函数单调性与最值",
          textbookModule: "选择性必修第二册 · 第五章 导数在研究函数中的应用",
          coreIdea:
            "对 $f(x)$ 求导得零点方程 $a=(x_0+1)e^{x_0}$，再将 $a$ 消入 $f(x_0)=1$ 中解出 $x_0$。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性实验室",
        },
        {
          name: "经典切线放缩不等式 $e^x\\ge x+1$",
          textbookModule: "选择性必修第二册 · 导数不等式高频模型",
          coreIdea:
            "指数函数 $y=e^x$ 在 $(0,1)$ 处的切线为 $y=x+1$，且恒有 $e^x\\ge x+1$，当且仅当 $x=0$ 时取等号。",
          relatedRoute: "/derivative-tangent-scaling",
          relatedRouteLabel: "打开切线放缩实验室",
        },
        {
          name: "恒成立问题的参变分离转化",
          textbookModule: "必修第一册 & 选择性必修第二册",
          coreIdea:
            "因选项 $a>0$ 分母恒正，$f(x)_{\\max}=1$ 等价于 $x+2-e^x\\le a$ 且可取等，即 $a=(x+2-e^x)_{\\max}$。",
          relatedRoute: "/constant-single",
          relatedRouteLabel: "打开单变量恒成立实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（导数零点 → 消参方程）：在通法中把 $a=(x_0+1)e^{x_0}$ 代回 $f(x_0)=1$，两未知数瞬间只剩 $x_0$。",
        "接口 2（分式最值 → 整式最值）：观察分母恒正，去分母直接把分式压轴变成初等整式 $h(x)=x+2-e^x$。",
      ],
      disguises: [
        "分式结构吓人：很多同学一看到 $\\frac{x+2}{e^x+a}$ 就硬套商的求导法则并画辅助函数 $g(x)=(x+1)e^x$ 的草图，其实利用选项 $a>0$ 或切线放缩只需一行。",
      ],
    },
    conditionTable: [
      {
        signal: "选项 $a\\in\\left\\{\\frac{1}{2},1,\\frac{3}{2},2\\right\\}$",
        triggeredModel: "分母 $e^x+a>0$ 恒正",
        hiddenTrap:
          "若题目未限定 $a>0$，分母可能出现零点；本题选项全正，可放心去分母。",
        firstAction:
          "确认 $e^x+a>0$，将 $f(x)\\le 1$ 等价改写为 $x+2\\le e^x+a$。",
      },
      {
        signal: "函数 $f(x)=\\frac{x+2}{e^x+a}$ 的最大值为 $1$",
        triggeredModel: "导数极值消参 / 切线放缩 / 参变分离",
        hiddenTrap:
          "切勿只满足 $f(x)\\le 1$ 而忘记检查“最大值 $1$ 必须可取到”。",
        firstAction:
          "联想 $e^x\\ge x+1$（$x=0$ 取等），尝试将分母凑成 $e^x+1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求导并确定唯一极大值点 $x_0$",
        scorePoint: "求导分析",
        derivation:
          "结合选项知 $a>0$，分母 $e^x+a>0$ 恒成立。求导得\n$f'(x)=\\frac{e^x+a-(x+2)e^x}{(e^x+a)^2}=\\frac{a-(x+1)e^x}{(e^x+a)^2}.$\n设 $g(x)=(x+1)e^x$，则 $g'(x)=(x+2)e^x$。故 $g(x)$ 在 $(-\\infty,-2)$ 上单调递减，在 $(-2,+\\infty)$ 上单调递增，且 $g(-2)=-\\frac{1}{e^2}<0$；当 $x$ 趋近于 $-\\infty$ 时 $g(x)$ 趋近于 $0$，当 $x$ 趋近于 $+\\infty$ 时 $g(x)$ 趋近于 $+\\infty$。因为 $a>0$，方程 $g(x)=a$ 有唯一实根 $x_0\\in(-1,+\\infty)$，且 $f(x)$ 在 $(-\\infty,x_0)$ 上单调递增、在 $(x_0,+\\infty)$ 上单调递减。",
      },
      {
        id: "step-2",
        title: "代入 $f(x_0)=1$ 消去参数 $a$",
        scorePoint: "消参求解",
        isDecisiveMove: true,
        motivation:
          "已知条件 $a=(x_0+1)e^{x_0}$ 与 $f(x_0)=1$ 构成关于 $a,x_0$ 的方程组，消去 $a$ 后恰好把指数项和一次项同时抵消。",
        derivation:
          "由题意得 $f_{\\max}=f(x_0)=\\frac{x_0+2}{e^{x_0}+a}=1$。将 $a=(x_0+1)e^{x_0}$ 代入得\n$\\frac{x_0+2}{e^{x_0}+(x_0+1)e^{x_0}}=1\\implies \\frac{x_0+2}{(x_0+2)e^{x_0}}=1.$\n因 $x_0>-1$ 故 $x_0+2>1>0$，两边约去 $x_0+2$ 得 $e^{x_0}=1$，即 $x_0=0$。代回得 $a=(0+1)e^0=1$。选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "经典切线放缩秒杀法",
        perspective: "切线放缩不等式",
        suitableFor: "objective-fast",
        timeSavingNote: "约 10 秒直接锁定答案，完全免去求导运算。",
        keyIdea:
          "看到分子 $x+2$ 与分母 $e^x$，第一反应凑出高频切线不等式 $e^x\\ge x+1$。",
        derivation:
          "由经典切线放缩不等式 $e^x\\ge x+1$（当且仅当 $x=0$ 时取等号），两边同时加 $1$ 得 $e^x+1\\ge x+2$。因此当 $a=1$ 时，对任意 $x\\in\\mathbb{R}$ 均有\n$f(x)=\\frac{x+2}{e^x+1}\\le 1,$\n且在 $x=0$ 处取到 $f(0)=\\frac{2}{1+1}=1$。故 $a=1$ 满足题意，选 B。",
        prosAndCons:
          "优势是考场秒杀极快且不容易计算出错；边界是作为解答题若需证明唯一性，还需说明 $a\\neq 1$ 时最大值不为 $1$（单选可凭唯一性直接选出）。",
        onion: {
          baseModels: [
            {
              name: "指数切线放缩不等式 $e^x\\ge x+1$",
              textbookModule: "选择性必修第二册 · 导数放缩核心模型",
              coreIdea:
                "函数 $y=e^x$ 的图像恒在其 $(0,1)$ 处切线 $y=x+1$ 的上方。",
              relatedRoute: "/derivative-tangent-scaling",
              relatedRouteLabel: "打开切线放缩实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（分子 $x+2$ vs 分母 $e^x+a$ → 平移切线）：$e^x\\ge x+1$ 两边同时加 $1$，右边恰好等于分子 $x+2$！",
          ],
          disguises: [
            "分式外壳：把最熟悉的 $e^x+1\\ge x+2$ 写成比值 $\\frac{x+2}{e^x+a}\\le 1$，诱骗考生去套商的求导公式。",
          ],
        },
        conditionTable: [
          {
            signal: "分子含一次式 $x+2$，分母含 $e^x$",
            triggeredModel: "高频切线放缩 $e^x\\ge x+1$",
            hiddenTrap:
              "记住 $e^x\\ge x+1$ 的取等点是 $x=0$，两边加常数 $1$ 后取等点不变。",
            firstAction: "写下 $e^x+1\\ge x+2$ 并对照分母 $e^x+a$。",
          },
          {
            signal: "最大值为 $1$（要求可取等）",
            triggeredModel: "代入取等点 $x=0$ 复核",
            hiddenTrap: "必须确认 $f(0)=\\frac{2}{1+1}=1$ 真能取到。",
            firstAction: "锁定 $a=1$，选 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "构造切线放缩不等式 $e^x+1\\ge x+2$",
            scorePoint: "核心放缩",
            isDecisiveMove: true,
            motivation:
              "避开繁琐的商函数求导，利用高中最核心的指数切线不等式一步卡住分子分母的大小关系。",
            derivation:
              "由切线放缩不等式 $e^x\\ge x+1$（当且仅当 $x=0$ 时取等号），两边同时加 $1$ 得 $e^x+1\\ge x+2$。",
          },
          {
            id: "alt1-step-2",
            title: "验算 $a=1$ 时最大值恰好取到 $1$",
            scorePoint: "验证收尾",
            derivation:
              "因为 $e^x+1>0$，故当 $a=1$ 时 $f(x)=\\frac{x+2}{e^x+1}\\le 1$ 对一切 $x\\in\\mathbb{R}$ 成立，且 $f(0)=\\frac{0+2}{e^0+1}=1$。因此最大值恰为 $1$，选 B。",
          },
        ],
        visualLinks: [
          {
            route: "/gaokao-finale-visual?id=2026-qg1-math-06",
            label: "Q6 指数分式与切线放缩动画",
            usageTip:
              "切到“切线相切临界”情景，亲眼看 $y=e^x+1$ 与 $y=x+2$ 的唯一切点 $(0,2)$。",
            isDedicatedAnimation: true,
          },
        ],
      },
      {
        id: "alt-2",
        title: "恒成立参变分离转化法",
        perspective: "等价转化与参变分离",
        suitableFor: "all",
        timeSavingNote:
          "免分式求导与辅助函数二次分析，约 20 秒严谨证明唯一解。",
        keyIdea:
          "在分母恒正的前提下，$f(x)_{\\max}=1$ 等价于 $x+2\\le e^x+a$ 恒成立且能取等号。",
        derivation:
          "因选项均满足 $a>0$，故 $e^x+a>0$ 恒成立。于是 $f(x)=\\frac{x+2}{e^x+a}\\le 1$ 恒成立且可取等，等价于 $a\\ge x+2-e^x$ 恒成立且可取等，即 $a=(x+2-e^x)_{\\max}$。令 $h(x)=x+2-e^x$，则 $h'(x)=1-e^x$：当 $x<0$ 时 $h'(x)>0$，$h$ 递增；当 $x>0$ 时 $h'(x)<0$，$h$ 递减。故 $h_{\\max}=h(0)=0+2-1=1$，从而 $a=1$。选 B。",
        prosAndCons:
          "优势是同时兼顾速度与严谨性，直接证明了 $a=1$ 的唯一性，计算量比商的求导法则小一半；边界是必须先确认分母 $e^x+a>0$ 才能等价去分母。",
        onion: {
          baseModels: [
            {
              name: "恒成立问题的参变分离",
              textbookModule: "选择性必修第二册 · 导数与不等式恒成立",
              coreIdea:
                "若 $a\\ge h(x)$ 恒成立且能取等，则 $a$ 的最小值就是 $h(x)$ 的最大值。",
              relatedRoute: "/constant-single",
              relatedRouteLabel: "打开单变量恒成立实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（分母恒正 → 去分母分离参数）：结合选项 $a>0$，把分式最值转化成整式函数 $h(x)=x+2-e^x$ 的最值。",
          ],
          disguises: [
            "隐含参数位置：参数 $a$ 藏在分母里看似难以分离，实则乘到右侧后瞬间独立成项。",
          ],
        },
        conditionTable: [
          {
            signal: "选项 $a>0$ 且函数最大值为 $1$",
            triggeredModel: "等价去分母 + 参变分离",
            hiddenTrap:
              "严格区分“$a$ 取任意使 $f\\le 1$ 的值”与“最大值**恰好等于** $1$”。",
            firstAction: "改写为 $a\\ge x+2-e^x$ 恒成立且存在取等点。",
          },
          {
            signal: "整式函数 $h(x)=x+2-e^x$",
            triggeredModel: "一次求导定单调性",
            hiddenTrap: "$h'(x)=1-e^x$ 的唯一零点是 $x=0$，左侧正右侧负。",
            firstAction: "算出 $h_{\\max}=h(0)=1$，得唯一解 $a=1$。",
          },
        ],
        logicSteps: [
          {
            id: "alt2-step-1",
            title: "去分母完成等价转化与参变分离",
            scorePoint: "等价转化",
            isDecisiveMove: true,
            motivation:
              "商的求导需要二次构造辅助函数，而把分母乘过去后参数 $a$ 瞬间与 $x$ 完全剥离。",
            derivation:
              "由选项知 $a>0$，故 $e^x+a>0$ 恒成立。于是 $f(x)_{\\max}=1$ 等价于：$x+2\\le e^x+a$ 恒成立且存在 $x_0$ 使等号成立，即 $a=(x+2-e^x)_{\\max}$。",
          },
          {
            id: "alt2-step-2",
            title: "求整式 $h(x)=x+2-e^x$ 最大值锁定唯一解",
            scorePoint: "求导收尾",
            derivation:
              "令 $h(x)=x+2-e^x$，则 $h'(x)=1-e^x$。当 $x<0$ 时 $h'(x)>0$，$h(x)$ 递增；当 $x>0$ 时 $h'(x)<0$，$h(x)$ 递减。故 $h_{\\max}=h(0)=0+2-e^0=1$，从而 $a=1$ 唯一确定。选 B。",
          },
        ],
        visualLinks: [
          {
            route: "/gaokao-finale-visual?id=2026-qg1-math-06",
            label: "Q6 指数分式与切线放缩动画",
            usageTip:
              "切换“抬高分母/压低分母”情景，验证仅当 $a=1$ 时最小竖直间隙恰好为 $0$。",
            isDedicatedAnimation: true,
          },
          {
            route: "/constant-single",
            label: "单变量恒成立参变分离实验室",
            usageTip:
              "复习将不等式恒成立转化为水平直线 $y=a$ 贴合函数最高点的通用模型。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "观察结构",
        prompt:
          "分子是 $x+2$，分母是 $e^x+a$，结合选项 $a>0$，不等式 $\\frac{x+2}{e^x+a}\\le 1$ 去分母后长什么样？",
      },
      {
        level: 2,
        stage: "参变分离",
        prompt:
          "把 $x+2\\le e^x+a$ 移项成 $a\\ge x+2-e^x$，令 $h(x)=x+2-e^x$，它的最大值在哪个点取到？",
      },
      {
        level: 3,
        stage: "放缩复核",
        prompt:
          "也可以直接想起 $e^x\\ge x+1$，两边加 $1$ 后对比分母 $e^x+a$，立刻看出 $a$ 等于多少？",
      },
    ],
    microVariant: {
      title: "将分子改为 $x+3$",
      statement: "已知函数 $f(x)=\\frac{x+3}{e^x+a}\\,(a>0)$ 的最大值为 $1$。",
      oralRequirement: "只需口述：用参变分离或切线放缩法，此时 $a$ 等于多少？",
      referenceApproach:
        "由 $e^x+2\\ge x+3$（$x=0$ 取等）或 $h(x)=x+3-e^x$ 在 $x=0$ 取最大值 $2$，立得 $a=2$。",
    },
  },
  coachScript: {
    openingMessage:
      "别急着对分式硬求导！观察选项全是正数，所以分母 $e^x+a>0$。把 $\\frac{x+2}{e^x+a}\\le 1$ 去分母再移项，能化成什么关于 $a$ 的不等式？",
    checkpoints: [
      {
        id: "q06-26a-cp-1",
        title: "去分母参变分离",
        prompt: "请写出 $a\\ge h(x)$ 中的函数 $h(x)$，并求它的最大值。",
        expectedKeywords: ["x+2-e^x", "0", "1", "B"],
        successFeedback:
          "漂亮！$h(x)=x+2-e^x$ 在 $x=0$ 取最大值 $1$，所以 $a=1$，选 B！",
        diagnostics: {
          missed_condition:
            "选项 $a>0$ 保证了 $e^x+a>0$，去分母不等号方向不变。",
          wrong_model:
            "不用商的求导法则，直接移项做参变分离或用 $e^x\\ge x+1$。",
          tool_conversion_stuck:
            "对 $h(x)=x+2-e^x$ 求导得 $h'(x)=1-e^x$，令导数为 $0$ 得哪个 $x$？",
          calculation_slip: "代入 $x=0$ 时别忘了 $e^0=1$，所以 $0+2-1=1$。",
        },
      },
    ],
    closingSummary: [
      "分式最值反求参数且分母恒正时，第一时间去分母做参变分离，计算量立减一半。",
      "看到 $e^x$ 与一次式同框，立刻条件反射检查切线放缩 $e^x\\ge x+1$。",
      "得出参数后记得回代验证“最大值确实能取到”。",
    ],
    variantQuestion: "如果把分子改成 $x+3$，请口述 $a$ 的值会变成多少？",
  },
};
