/**
 * @file src/data/gaokaoFinale/2023-xkb2-math-11.ts
 * @description 2023 年新课标 II 卷数学第 11 题（5 分，多选小压轴 · 双极值与二次方程正根）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB2_MATH_11: FinaleProblem = {
  id: "2023-xkb2-math-11",
  subject: "math",
  year: 2023,
  paper: "新课标II卷",
  questionNumber: 11,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "含参分式对数函数双极值转化为二次方程两正根",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 双极值与二次方程正根",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2023-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "若函数 $f(x)=a\\ln x+\\frac{b}{x}+\\frac{c}{x^2}\\,(a\\neq 0)$ 既有极大值也有极小值，则（  ）",
    "A. $bc>0$    B. $ab>0$",
    "C. $b^2+8ac>0$    D. $ac<0$",
  ].join("\n"),
  officialAnswer: "BCD。",
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 2 页核对并独立验算：$f'(x)=\\frac{ax^2-bx-2c}{x^3}$ 在 $(0,+\\infty)$ 上有两个不同变号零点等价于 $\\Delta=b^2+8ac>0$、$ab>0$、$ac<0$，进而推出 $bc<0$，故正确选项为 BCD。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "导数变号零点与极值点等价转化",
          textbookModule: "选择性必修第二册 · 第五章 一元函数的导数及其应用",
          coreIdea:
            "在定义域 $(0,+\\infty)$ 上通分 $f'(x)=\\frac{ax^2-bx-2c}{x^3}$，分母恒正，故既有极大值也有极小值等价于分子二次函数有两个不等正实根。",
          relatedRoute: "/derivative-monotonicity",
          relatedRouteLabel: "打开导数单调性与极值实验室",
        },
        {
          name: "二次方程两正根的判别式与韦达定理",
          textbookModule: "必修第一册 · 第二章 一元二次函数、方程和不等式",
          coreIdea:
            "两不等正实根的充要条件为 $\\Delta>0$、$x_1+x_2>0$、$x_1x_2>0$，恰好一一对应选项 C、B、D。",
          relatedRoute: "/quadratic",
          relatedRouteLabel: "打开二次函数实验室",
        },
        {
          name: "函数零点分布与符号判断",
          textbookModule: "必修第一册 · 第四章 函数的零点与方程的解",
          coreIdea:
            "两不等单根必让分子抛物线在 $(0,+\\infty)$ 上穿越 $x$ 轴两次，导数符号严格反转两次，保证既有极大值又有极小值。",
          relatedRoute: "/function-zero",
          relatedRouteLabel: "打开函数零点实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（双极值 $\\to$ 二次分子两正根）：通分后分母 $x^3>0$ 不影响符号，立刻将压轴概念拉回初高中最熟悉的韦达定理！",
        "接口 2（B 与 D 联动 $\\to$ 秒杀 A）：由 $ab>0$ 与 $ac<0$ 相乘得 $a^2bc<0$，因 $a^2>0$ 立刻锁定 $bc<0$，A 必错。",
      ],
      disguises: [
        "负号陷阱：对 $\\frac{b}{x}$ 与 $\\frac{c}{x^2}$ 求导时分别产生 $-\\frac{b}{x^2}$ 与 $-\\frac{2c}{x^3}$，很多同学漏掉系数 $2$ 或负号，算错 $\\Delta=b^2+8ac$ 与 $x_1x_2=-\\frac{2c}{a}$。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=a\\ln x+\\frac{b}{x}+\\frac{c}{x^2}\\,(a\\neq 0)$",
        triggeredModel: "先定定义域 $(0,+\\infty)$，再求导通分",
        hiddenTrap: "记住 $\\left(\\frac{1}{x^2}\\right)'=-\\frac{2}{x^3}$，通分后分子是 $ax^2-bx-2c$ 而非 $ax^2-bx-c$。",
        firstAction: "写明定义域 $x>0$，并求导通分为 $f'(x)=\\frac{ax^2-bx-2c}{x^3}$。",
      },
      {
        signal: "既有极大值也有极小值",
        triggeredModel: "一元二次方程在 $(0,+\\infty)$ 上有两个不等正根",
        hiddenTrap: "两根之和 $>0$ 与两根之积 $>0$ 都必须考虑定义域 $x>0$，缺一不可。",
        firstAction: "列出充要不等式组：$\\Delta=b^2+8ac>0$、$x_1+x_2=\\frac{b}{a}>0$、$x_1x_2=-\\frac{2c}{a}>0$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求导通分并转化为分子二次方程有两个不等正根",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "原函数既有极大值又有极小值，说明 $f'(x)$ 在定义域 $(0,+\\infty)$ 上至少变号两次。通分后分母 $x^3>0$ 恒正，问题瞬间转化为二次函数 $h(x)=ax^2-bx-2c$ 有两个不等正实根。",
        derivation:
          "函数 $f(x)$ 的定义域为 $(0,+\\infty)$。求导并通分得：\n$f'(x)=\\frac{a}{x}-\\frac{b}{x^2}-\\frac{2c}{x^3}=\\frac{ax^2-bx-2c}{x^3}.$\n因 $x>0$ 时 $x^3>0$，且 $a\\neq 0$，函数 $f(x)$ 既有极大值又有极小值，等价于一元二次方程\n$ax^2-bx-2c=0$\n在 $(0,+\\infty)$ 内有两个不相等的实数根 $x_1,x_2$（两单根处导数均严格变号，分别对应极大值点与极小值点）。",
      },
      {
        id: "step-2",
        title: "用判别式与韦达定理逐项核验 A、B、C、D",
        scorePoint: "收尾得解",
        derivation:
          "方程 $ax^2-bx-2c=0$ 有两个不等正实根的充要条件是：\n1. $\\Delta=(-b)^2-4a(-2c)=b^2+8ac>0$，故 **C 正确**；\n2. $x_1+x_2=\\frac{b}{a}>0\\iff ab>0$，故 **B 正确**；\n3. $x_1x_2=-\\frac{2c}{a}>0\\iff \\frac{c}{a}<0\\iff ac<0$，故 **D 正确**。\n进一步由 $ab>0$ 与 $ac<0$ 相乘得 $a^2bc<0$；因 $a\\neq 0$ 知 $a^2>0$，故 $bc<0$，因此 **A 错误**。\n综上，选 BCD。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "定义域与求导",
        prompt:
          "函数含有 $\\ln x$，定义域在哪里？把 $f'(x)$ 通分成分母为 $x^3$ 的分式，分子是什么二次式？",
      },
      {
        level: 2,
        stage: "翻译双极值",
        prompt:
          "因为 $x>0$ 时 $x^3>0$，所以 $f(x)$ 既有极大值又有极小值，等价于分子二次方程在 $(0,+\\infty)$ 上有几个怎样的根？",
      },
      {
        level: 3,
        stage: "韦达定理判四项",
        prompt:
          "写出 $\\Delta>0$、$x_1+x_2>0$、$x_1x_2>0$ 三条不等式，分别对应哪个选项？再把 B 和 D 相乘看看 A 对不对！",
      },
    ],
    microVariant: {
      title: "将定义域限制改为 $x\\in\\mathbb{R}$ 且 $a\\ln|x|$",
      statement:
        "若仅把题中条件“既有极大值也有极小值”改为“$f(x)$ 有两个极值点”，问在原定义域 $(0,+\\infty)$ 下结论会变吗？",
      oralRequirement:
        "只需口述：两不等正根仍必须同时满足哪三条不等式？",
      referenceApproach:
        "不会变！二次分子抛物线在 $(0,+\\infty)$ 有两个不同零点仍等价于 $\\Delta=b^2+8ac>0$、$ab>0$、$ac<0$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道多选压轴题其实是一道披着导数外衣的韦达定理题！先明确定义域是 $(0,+\\infty)$，请对 $f(x)=a\\ln x+\\frac{b}{x}+\\frac{c}{x^2}$ 求导并通分，写出分子的二次表达式。",
    checkpoints: [
      {
        id: "q11-23b-cp-1",
        title: "求导通分定分子",
        prompt:
          "请写出 $f'(x)=\\frac{?}{x^3}$ 的分子二次式，并说明双极值等价于它满足什么条件？",
        expectedKeywords: ["ax^2-bx-2c", "两个", "正根", "正实根"],
        successFeedback: "完全正确！分子是 $ax^2-bx-2c$，因分母 $x^3>0$，双极值等价于它在 $(0,+\\infty)$ 上有两个不等正实根。",
        diagnostics: {
          missed_condition:
            "别忘了 $\\ln x$ 隐含定义域 $x>0$，所以两个根都必须是**正根**。",
          wrong_model:
            "分别对三项求导后统一通分到分母 $x^3$。",
          tool_conversion_stuck:
            "核对三项导数：$(a\\ln x)'=\\frac{a}{x}$，$\\left(\\frac{b}{x}\\right)'=-\\frac{b}{x^2}$，$\\left(\\frac{c}{x^2}\\right)'=-\\frac{2c}{x^3}$。",
          calculation_slip:
            "注意最后一项求导系数是 $-2c$（不是 $-c$），通分后为 $ax^2-bx-2c$。",
        },
      },
      {
        id: "q11-23b-cp-2",
        title: "韦达定理选出 BCD",
        prompt:
          "对 $ax^2-bx-2c=0$ 列出两不等正根的三条条件（$\\Delta$、两根和、两根积），据此选出全部正确选项。",
        expectedKeywords: ["BCD", "bcd", "b^2+8ac", "ab>0", "ac<0"],
        successFeedback: "通关！三条条件直接对应 C、B、D，两式相乘得 $a^2bc<0\\implies bc<0$ 否定 A，故选 BCD！",
        diagnostics: {
          missed_condition:
            "注意 $a\\neq 0$ 可以正也可以负，所以 $\\frac{b}{a}>0$ 应等价写成 $ab>0$（乘 $a^2>0$）。",
          wrong_model:
            "直接套用两不等正根充要条件：$\\Delta>0$、$x_1+x_2>0$、$x_1x_2>0$。",
          tool_conversion_stuck:
            "算 $\\Delta=(-b)^2-4a(-2c)$、$x_1+x_2=\\frac{b}{a}$、$x_1x_2=-\\frac{2c}{a}$，分别推什么符号？",
          calculation_slip:
            "检查选项 A：$ab>0$ 与 $ac<0$ 异号，乘起来 $a^2bc<0$，所以 $bc<0$（A 错）。",
        },
      },
    ],
    closingSummary: [
      "遇含 $\\ln x$ 与负幂次的函数求极值，先通分把导数分子化成二次多项式。",
      "在 $(0,+\\infty)$ 上既有极大值又有极小值，直接等价翻译为二次方程两不等正根。",
      "遇到 $\\frac{b}{a}>0$ 类分式符号条件，同乘 $a^2>0$ 立刻化为整式 $ab>0$，避免分类 $a$ 的正负。",
    ],
    variantQuestion:
      "若仅把“既有极大值也有极小值”改为“有两个极值点”，请口述两根仍须满足哪三条不等式？",
  },
};
