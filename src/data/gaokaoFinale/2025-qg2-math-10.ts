/**
 * @file src/data/gaokaoFinale/2025-qg2-math-10.ts
 * @description 2025 年全国二卷数学第 10 题（6 分，多选小压轴 · 奇函数解析式与极值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_10: FinaleProblem = {
  id: "2025-qg2-math-10",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 10,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "奇函数对称延拓、导数极值点与全局解集判定",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 奇函数与极值",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 5–6 页",
  stem: [
    "已知 $f(x)$ 是定义在 $\\mathbb{R}$ 上的奇函数，且当 $x>0$ 时，$f(x)=(x^2-3)e^x+2$，则（ ）",
    "A. $f(0)=0$",
    "B. 当 $x<0$ 时，$f(x)=-(x^2-3)e^{-x}-2$",
    "C. $f(x)\\ge 2$ 当且仅当 $x\\ge\\sqrt{3}$",
    "D. $x=-1$ 是 $f(x)$ 的极大值点",
  ].join("\n"),
  officialAnswer: "ABD。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：当 $x>0$ 时 $f(x)$ 在 $x=1$ 处取极小值 $2-2e$，由原点对称知 $x=-1$ 为极大值点且 $f(-1)=2e-2>2$，直接证伪选项 C。",
  deconstruction: {
    primaryMethodLabel: "右半轴求导 + 原点中心对称翻转法",
    visualLinks: [
      {
        label: "函数奇偶性实验室",
        route: "/function-parity",
        usageTip: "观察奇函数图像关于原点对称，极大值点与极小值点成对翻转。",
        isDedicatedAnimation: false,
      },
      {
        label: "导数单调性与极值实验室",
        route: "/derivative-monotonicity",
        usageTip: "对比 $x>0$ 上的极小值 $2-2e$ 与对称后的极大值 $2e-2>2$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "奇函数的定义与图像中心对称性",
          textbookModule: "必修第一册 · 第三章 函数的奇偶性",
          coreIdea:
            "定义在 $\\mathbb{R}$ 上的奇函数必有 $f(0)=0$，且已知 $x>0$ 时求 $x<0$ 只需套用 $f(x)=-f(-x)$；极小值点 $x_0$ 关于原点对称后变为极大值点 $-x_0$。",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
        {
          name: "导数判断函数单调性与极值",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "在 $x>0$ 上求导得 $f'(x)=(x^2+2x-3)e^x=(x+3)(x-1)e^x$，一秒锁定唯一正极小值点 $x=1$。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（导数极小值 → 奇函数极大值）：在右半轴算出 $x=1$ 是极小值点、$f(1)=2-2e$，由原点对称免费得到左半轴 $x=-1$ 是极大值点且 $f(-1)=2e-2$。",
        "接口 2（极大值对比 → 瞬间证伪 C）：$e>2\\implies 2e-2>2$，所以 $x=-1<0$ 已经满足 $f(x)\\ge 2$，选项 C 的“当且仅当 $x\\ge\\sqrt{3}$”立刻被推翻！",
      ],
      disguises: [
        "单侧视野陷阱（选项 C）：只看 $x>0$ 时 $f(x)\\ge 2\\iff (x^2-3)e^x\\ge 0\\iff x\\ge\\sqrt{3}$ 完全正确，容易顺手选 C，却忘了题干定义域是整个 $\\mathbb{R}$！",
      ],
    },
    conditionTable: [
      {
        signal: "定义在 $\\mathbb{R}$ 上的奇函数",
        triggeredModel: "奇函数性质 $f(0)=0$、$f(x)=-f(-x)$",
        hiddenTrap: "必须先判断 $-x>0$ 才能代入右半轴解析式。",
        firstAction: "先确认 A 正确，再对 $x<0$ 计算 $f(x)=-f(-x)$ 判 B。",
      },
      {
        signal: "判断 $x=-1$ 是否为极大值点及 $f(x)\\ge 2$ 解集",
        triggeredModel: "先研究 $x>0$ 单调极值，再对称翻到 $x<0$",
        hiddenTrap:
          "极值点关于原点对称时“极小变极大”；判 C 时只需代一个负点 $x=-1$ 即可证伪。",
        firstAction:
          "求导 $f'(x)=(x+3)(x-1)e^x$，算出 $f(1)=2-2e$ 后立刻看 $f(-1)=2e-2$ 与 $2$ 的大小。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用奇函数定义直接检验选项 A 与 B",
        scorePoint: "选项 A/B",
        derivation:
          "**选项 A**：因为 $f(x)$ 是定义在 $\\mathbb{R}$ 上的奇函数，由 $f(-0)=-f(0)$ 得 $f(0)=0$，A 正确。\n**选项 B**：当 $x<0$ 时，$-x>0$，故\n$f(x)=-f(-x)=-\\left[((-x)^2-3)e^{-x}+2\\right]=-(x^2-3)e^{-x}-2,$\nB 正确。",
      },
      {
        id: "step-2",
        title: "右半轴求导定极值并对称翻转判定 D 与 C",
        scorePoint: "选项 C/D",
        isDecisiveMove: true,
        motivation:
          "不需要在左半轴重新求一次导！把右半轴的极小值点 $x=1$ 关于原点对称过去，同时解决 D（$x=-1$ 是极大值点）和 C（$f(-1)=2e-2>2$ 反例证伪）。",
        derivation:
          "当 $x>0$ 时，$f'(x)=[2x+(x^2-3)]e^x=(x+3)(x-1)e^x$。因 $e^x>0$ 且 $x+3>0$，故 $f'(x)$ 在 $(0,1)$ 上小于 $0$，在 $(1,+\\infty)$ 上大于 $0$。\n因此 $f(x)$ 在 $(0,1)$ 单调递减，在 $(1,+\\infty)$ 单调递增，$x=1$ 是 $f(x)$ 的极小值点，极小值为 $f(1)=-2e+2=2-2e$。\n**选项 D**：由奇函数图像关于原点对称，当 $x<0$ 时，$f(x)$ 在 $(-\\infty,-1)$ 单调递增，在 $(-1,0)$ 单调递减，故 $x=-1$ 是 $f(x)$ 的极大值点，D 正确。\n**选项 C**：因为 $e>2$，所以 $f(-1)=-f(1)=2e-2>2$。这表明在负半轴存在点 $x=-1<0$ 满足 $f(x)\\ge 2$，故“$f(x)\\ge 2$ 当且仅当 $x\\ge\\sqrt{3}$”不成立，C 错误。\n综上选 ABD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-left-direct-derivative",
        title: "直接求左半轴解析式并求导验算极值与反例法",
        perspective: "解析直算 · 双保险核验",
        suitableFor: "all",
        keyIdea:
          "利用选项 B 已求出的 $x<0$ 解析式 $f(x)=(3-x^2)e^{-x}-2$，直接在左半轴求导因式分解，独立验证 $x=-1$ 为极大值点并计算 $f(-1)=2e-2>2$ 证伪 C。",
        derivation:
          "当 $x<0$ 时，$f(x)=-(x^2-3)e^{-x}-2=(3-x^2)e^{-x}-2$。直接对 $x<0$ 求导：\n$f'(x)=[-2x-(3-x^2)]e^{-x}=(x^2-2x-3)e^{-x}=(x-3)(x+1)e^{-x}.$\n因 $x<0$ 时 $x-3<0$ 且 $e^{-x}>0$，故 $f'(x)$ 与 $-(x+1)$ 同号：\n- 当 $x\\in(-\\infty,-1)$ 时，$f'(x)>0$，$f(x)$ 单调递增；\n- 当 $x\\in(-1,0)$ 时，$f'(x)<0$，$f(x)$ 单调递减。\n因此 $x=-1$ 是 $f(x)$ 的极大值点（**D 正确**），且 $f(-1)=(3-1)e^1-2=2e-2>2$，存在 $x=-1<0$ 满足 $f(x)\\ge 2$，故 **C 错误**。综上选 ABD。",
        prosAndCons:
          "比对称翻转多一步求导，但能彻底消除“极小值对称后变极大值”的符号记忆失误，适合作为复核路线。",
        visualLinks: [
          {
            label: "导数单调性与极值实验室",
            route: "/derivative-monotonicity",
            usageTip: "验证导函数因子 $(x-3)(x+1)$ 在 $x=-1$ 处左正右负。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "复合指数函数求导与符号表",
              textbookModule:
                "选择性必修第二册 · 第五章 一元函数的导数及其应用",
              coreIdea:
                "对 $(3-x^2)e^{-x}$ 求导记得链式法则负号：$(e^{-x})'=-e^{-x}$。",
              relatedRoute: "/derivative-monotonicity",
              relatedRouteLabel: "打开导数单调性与极值实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（直接借用选项 B 的左半轴式）：求出 $f'(x)=(x-3)(x+1)e^{-x}$，一并解决 D 与 C。",
          ],
          disguises: ["求导时对 $e^{-x}$ 漏写负号会导致因式分解符号全反。"],
        },
        conditionTable: [
          {
            signal: "左半轴解析式 $f(x)=(3-x^2)e^{-x}-2\\,(x<0)$",
            triggeredModel: "乘积求导 + 链式法则",
            hiddenTrap:
              "在 $x<0$ 区间 $x-3$ 恒负，不要误把 $x=3$ 也算进左半轴。",
            firstAction: "求导并分解为 $f'(x)=(x-3)(x+1)e^{-x}$。",
          },
          {
            signal: "判定 D 与 C",
            triggeredModel: "导数变号判极大 + 计算 $f(-1)$",
            hiddenTrap: "$f(-1)=2e-2\\approx 3.436>2$。",
            firstAction:
              "确认 $x=-1$ 左正右负为极大值点，并由 $f(-1)>2$ 排除 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "对左半轴 $f(x)$ 求导并因式分解",
            scorePoint: "左半轴直算",
            isDecisiveMove: true,
            motivation:
              "不依赖对称翻转记忆，直接利用左半轴导数变号硬核验证 $x=-1$ 的极值属性。",
            derivation:
              "当 $x<0$ 时，$f'(x)=(x^2-2x-3)e^{-x}=(x-3)(x+1)e^{-x}$，在 $(-\\infty,-1)$ 为正、$(-1,0)$ 为负，故 $x=-1$ 为极大值点，D 正确。",
          },
          {
            id: "alt-step-2",
            title: "代入 $x=-1$ 证伪选项 C",
            scorePoint: "反例证伪",
            derivation:
              "因 $e>2$，故 $f(-1)=2e-2>2$，不满足“$f(x)\\ge 2$ 当且仅当 $x\\ge\\sqrt{3}$”，C 错误，选 ABD。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰检验",
        prompt:
          "奇函数在 $x=0$ 处有定义时 $f(0)$ 必是多少？设 $x<0$ 则 $-x>0$，把 $-x$ 代入右半轴再整体取负即可判断 B。",
      },
      {
        level: 2,
        stage: "导数分析",
        prompt:
          "先只看 $x>0$，对 $(x^2-3)e^x+2$ 求导并因式分解：唯一的正极值点在哪里？是极大还是极小？",
      },
      {
        level: 3,
        stage: "对称防坑",
        prompt:
          "把 $x=1$ 关于原点对称到 $x=-1$ 后，极小值变成什么值？算一下 $f(-1)=2e-2$ 比 $2$ 大还是小？",
      },
    ],
    microVariant: {
      title: "检查选项 D 的对称结论是否普遍成立",
      statement: "设 $f(x)$ 是定义在 $\\mathbb{R}$ 上的奇函数。",
      oralRequirement:
        "只需口述：若 $x_0>0$ 是 $f(x)$ 的极小值点，则 $-x_0$ 是极大值点还是极小值点？",
      referenceApproach:
        "一定是极大值点！因为 $x$ 在 $x_0$ 附近满足 $f(x)\\ge f(x_0)$，取负得 $-x$ 在 $-x_0$ 附近满足 $f(-x)\\le f(-x_0)$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道多选小压轴非常清爽，A、B 直接由奇函数定义就能判断正确。我们抓核心：在 $x>0$ 上对 $f(x)=(x^2-3)e^x+2$ 求导并因式分解，导函数等于什么？",
    checkpoints: [
      {
        id: "q10-25b-cp-1",
        title: "右半轴求导找极值点",
        prompt:
          "请写出 $x>0$ 时 $f'(x)$ 的因式分解式，并指出 $x=1$ 是极大值点还是极小值点。",
        expectedKeywords: ["(x+3)(x-1)", "x=1", "极小", "2-2e"],
        successFeedback:
          "对！$f'(x)=(x+3)(x-1)e^x$，在 $(0,1)$ 递减、$(1,+\\infty)$ 递增，故 $x=1$ 为极小值点，$f(1)=2-2e$。",
        diagnostics: {
          missed_condition:
            "记住在 $x>0$ 上 $x+3>0$ 且 $e^x>0$，导数符号只由 $x-1$ 决定。",
          wrong_model:
            "用乘积求导法则 $[uv]'=u'v+uv'$，提取公因式 $e^x$ 后十字相乘。",
          tool_conversion_stuck:
            "$f'(x)=(2x+x^2-3)e^x$，把二次式 $x^2+2x-3$ 分解因式？",
          calculation_slip:
            "$x^2+2x-3=(x+3)(x-1)$，代入 $x=1$ 得 $f(1)=(1-3)e+2=2-2e$。",
        },
      },
      {
        id: "q10-25b-cp-2",
        title: "对称翻转判 D 与 C",
        prompt:
          "利用原点对称性，$x=-1$ 是什么极值点？算出的 $f(-1)$ 为什么能直接证伪选项 C？",
        expectedKeywords: ["极大", "2e-2", ">2", "C错", "ABD"],
        successFeedback:
          "通关！$x=-1$ 是极大值点（D 对），且 $f(-1)=2e-2>2$ 说明负半轴也有解（C 错），选 ABD！",
        diagnostics: {
          missed_condition:
            "留意选项 C 写的是“当且仅当 $x\\ge\\sqrt{3}$”，只要在 $x<0$ 找到一个点使 $f(x)\\ge 2$ 就能证伪。",
          wrong_model:
            "奇函数极小值点关于原点对称后变为极大值点，且 $f(-1)=-f(1)$。",
          tool_conversion_stuck:
            "计算 $f(-1)=-(2-2e)=2e-2$，用 $e\\approx 2.718>2$ 和 $2$ 比一比大小？",
          calculation_slip: "$2e-2>2\\times 2-2=2$，故 $x=-1$ 处已经大于 $2$。",
        },
      },
    ],
    closingSummary: [
      "奇函数研究性质永远只算右半轴，左半轴靠中心对称直接翻转。",
      "奇函数的极小值点对称过去变成极大值点，且函数值互为相反数。",
      "遇到“当且仅当”的全称断言，优先拿另一侧的极值点作反例验证。",
    ],
    variantQuestion:
      "若奇函数 $f(x)$ 在 $x_0>0$ 处取极小值，请口述 $-x_0$ 处是极大值点还是极小值点？",
  },
};
