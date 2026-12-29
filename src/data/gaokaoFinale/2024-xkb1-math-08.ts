/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-08.ts
 * @description 2024 年新课标 I 卷数学第 8 题（5 分，单选小压轴 · 抽象递推不等式）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_08: FinaleProblem = {
  id: "2024-xkb1-math-08",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "抽象递推不等式的斐波那契下界与无上界排除",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 抽象递推不等式",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 必修第一册 & 选择性必修第二册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "已知函数 $f(x)$ 的定义域为 $\\mathbb{R}$，$f(x)>f(x-1)+f(x-2)$，且当 $x<3$ 时 $f(x)=x$，则下列结论中一定正确的是（ ）",
    "A. $f(10)>100$　　B. $f(20)>1000$　　C. $f(10)<1000$　　D. $f(20)<10000$",
  ].join("\n"),
  officialAnswer: "B. $f(20)>1000$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 2 页答案框误印为“C”的严重错误：因 $f(3)$ 只要求 $>f(2)+f(1)=3$ 而无任何上界，故 C、D 均可被任意放大推翻；按斐波那契下界逐项累加得 $f(10)>89$（不保证 $>100$），而 $f(16)>1597>1000$、$f(20)>10946>1000$，故一定正确的是 B。",
  deconstruction: {
    primaryMethodLabel: "单向无上界排除 + 斐波那契下界逐项累加",
    visualLinks: [
      {
        label: "递推数列实验室",
        route: "/sequence-recurrence",
        usageTip: "直观感受类似斐波那契的二阶递推数列如何呈指数级爆炸增长。",
        isDedicatedAnimation: false,
      },
      {
        label: "不等式性质实验室",
        route: "/inequality-basic",
        usageTip: "强化单向不等式只有下界、没有上界时的反例排除直觉。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "递推不等式的同向累加（下界比较）",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "把 $f(n)>f(n-1)+f(n-2)$ 反复向下传递，构造满足 $a_1=1,\\,a_2=2,\\,a_n=a_{n-1}+a_{n-2}$ 的斐波那契下界数列。",
          relatedRoute: "/sequence-recurrence",
          relatedRouteLabel: "打开递推数列实验室",
        },
        {
          name: "不等式的方向性与反例排除",
          textbookModule: "必修第一册 · 第二章 不等式性质",
          coreIdea:
            "不等号只有单侧下界“$>$”，没有任何上界约束，所以任何“$f(n)<M$”的结论都一定能造出反例推翻！",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开基本不等式实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（单向不等号 → 先杀 C/D）：因为 $f(3)>3$ 无上限，只要取 $f(3)=10^6$、$f(n)=f(n-1)+f(n-2)+1$，瞬间推翻 C 和 D！",
        "接口 2（整数递推下界 → 逐项算到 $20$）：$f(1)=1,\\,f(2)=2,\\,f(3)>3,\\,f(4)>5,\\dots$ 恰好是斐波那契数列，第 $10$ 项下界 $89<100$（排除 A），第 $16$ 项下界 $1597>1000$（锁定 B）！",
      ],
      disguises: [
        "无上界伪装：题目虽然只写了函数，其实所有正整数点处的取值形成了一个严格高于斐波那契数列的增长下界。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)>f(x-1)+f(x-2)$（严格大于，无上界）",
        triggeredModel: "单向不等式排除上界选项",
        hiddenTrap:
          "切勿把“$>$”当成“$=$”来判断上限；C、D 这种“$<$”选项直接排除。",
        firstAction:
          "先排除 C 和 D，只剩 A（$f(10)>100$）和 B（$f(20)>1000$）。",
      },
      {
        signal: "当 $x<3$ 时 $f(x)=x$",
        triggeredModel: "斐波那契下界数列逐项累加",
        hiddenTrap: "起始两项是 $f(1)=1,\\,f(2)=2$，不是 $1,1$！别错位一格。",
        firstAction:
          "依次写下界：$f(3)>3,\\,f(4)>5,\\,f(5)>8,\\,f(6)>13,\\dots,f(10)>89$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "利用单向不等号直接排除 C 与 D",
        scorePoint: "秒排两项",
        derivation:
          "由题意知 $f(1)=1,\\,f(2)=2$，对 $x=3$ 仅要求 $f(3)>f(2)+f(1)=3$，没有任何上界限制。例如可令 $f(3)=100000$，之后每个正整数点取 $f(n)=f(n-1)+f(n-2)+1$（其余实数点同理），此时 $f(10)>1000$ 且 $f(20)>10000$。故 C、D 都不一定正确。",
      },
      {
        id: "step-2",
        title: "建立斐波那契下界数列锁定 B",
        scorePoint: "胜负手收尾",
        isDecisiveMove: true,
        motivation:
          "把每个正整数处的严格不等式一路向下传递，恰好得到以 $1,2$ 开头的斐波那契数列作为最小可能增长速度，顺着算到 $f(10)$ 与 $f(16)$ 就能一眼区分 A 和 B。",
        derivation:
          "由 $f(1)=1,\\,f(2)=2$ 及 $f(n)>f(n-1)+f(n-2)\\,(n\\ge 3)$ 逐项递推：\n$f(3)>3,\\; f(4)>5,\\; f(5)>8,\\; f(6)>13,\\; f(7)>21,\\; f(8)>34,\\; f(9)>55,\\; f(10)>89.$\n- 若构造 $f(n)=f(n-1)+f(n-2)+\\varepsilon$（$\\varepsilon$ 取极小正数，如 $0.01$），则 $f(10)$ 非常接近 $89$（小于 $100$），故 **A 不一定正确**；\n- 继续往后推下界：\n$f(11)>144,\\; f(12)>233,\\; f(13)>377,\\; f(14)>610,\\; f(15)>987,\\; f(16)>1597>1000.$\n因后续各项严格递增且均为正，故 $f(20)>f(16)>1597>1000$（精确下界为 $10946$）。因此 **B 一定正确**。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-exponential-doubling",
        title: "隔项翻倍指数下界速估法（免手算 16 项加法）",
        perspective: "不等式放缩 · 指数估计",
        suitableFor: "objective-fast",
        timeSavingNote: "不用逐项加到第 16 项，只需 $2^8\\times 5=1280>1000$！",
        keyIdea:
          "先由归纳得出正数项严格递增 $f(n+1)>f(n)$，于是 $f(n+2)>f(n+1)+f(n)>2f(n)$，每跨两项至少翻一倍！",
        derivation:
          "排除 C、D 后，由 $f(1)=1>0,\\,f(2)=2>f(1)>0$ 及 $f(n)>f(n-1)+f(n-2)$ 递推得：对所有正整数 $n\\ge 2$，均有 $f(n)>0$ 且 $f(n+1)>f(n)$。\n因此对任意 $n\\ge 2$：\n$f(n+2)>f(n+1)+f(n)>f(n)+f(n)=2f(n).$\n只需算到 $f(4)>f(3)+f(2)>3+2=5$，然后隔项翻倍 $8$ 次（$4\\to 6\\to 8\\to\\dots\\to 20$）：\n$f(20)>2^8\\cdot f(4)>256\\times 5=1280>1000.$\n故 **B 一定正确**！",
        prosAndCons:
          "零繁琐累加出错风险，完美展示“线性递推至少呈指数级翻倍”的不等式放缩威力。",
        visualLinks: [
          {
            label: "递推数列实验室",
            route: "/sequence-recurrence",
            usageTip:
              "对比斐波那契增长速度与隔项翻倍等比数列 $5\\cdot 2^{(n-4)/2}$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "同向不等式放大为隔项等比数列",
              textbookModule: "必修第一册 · 不等式 + 选择性必修第二册 · 数列",
              coreIdea:
                "若 $a_{n+2}>a_{n+1}+a_n$ 且 $a_{n+1}>a_n>0$，则 $a_{n+2}>2a_n$。",
              relatedRoute: "/sequence-recurrence",
              relatedRouteLabel: "打开递推数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$f(n+1)>f(n)$）→ 放缩出 $f(n+2)>2f(n)$，把加性递推压成乘性翻倍。",
          ],
          disguises: [
            "如果从 $f(2)=2$ 开始翻倍 $9$ 次得到 $2^9\\times 2=1024>1000$，甚至连 $f(3),f(4)$ 都不用算！",
          ],
        },
        conditionTable: [
          {
            signal: "正项递推 $f(n+2)>f(n+1)+f(n)$ 且 $f(2)=2>f(1)=1>0$",
            triggeredModel: "把 $f(n+1)$ 放小为 $f(n)$",
            hiddenTrap: "须先说明 $f(n+1)>f(n)>0$ 对所有 $n\\ge 1$ 成立。",
            firstAction: "写出 $f(n+2)>2f(n)$。",
          },
          {
            signal: "要证 $f(20)>1000$",
            triggeredModel: "隔两项翻倍 $9$ 次（从 $n=2$ 到 $20$）",
            hiddenTrap: "$\\frac{20-2}{2}=9$，记住 $2^{10}=1024$。",
            firstAction: "算 $f(20)>2^9\\cdot f(2)=2^{10}=1024>1000$，秒锁 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "建立隔项翻倍不等式 $f(n+2)>2f(n)$",
            scorePoint: "放缩降维",
            isDecisiveMove: true,
            motivation:
              "利用严格递增性把二阶相加不等式直接放缩成公比为 $2$ 的隔项等比下界。",
            derivation:
              "由 $f(1)=1>0,\\,f(2)=2>f(1)$ 归纳得 $f(n+1)>f(n)>0$，故 $f(n+2)>f(n+1)+f(n)>2f(n)$。",
          },
          {
            id: "alt-step-2",
            title: "从 $f(2)=2$ 翻倍 $9$ 次秒证 $f(20)>1024>1000$",
            scorePoint: "一击锁 B",
            derivation:
              "迭代 $9$ 次得 $f(20)>2^9 f(2)=2^9\\times 2=2^{10}=1024>1000$，选 B！",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "秒排一半",
        prompt:
          "条件给的是“$f(x)>$ 某式”，没有给任何上界限制。你能不能把 $f(3)$ 故意取成 $100000$？这直接排除了哪两个选项？",
      },
      {
        level: 2,
        stage: "构建下界",
        prompt:
          "从 $f(1)=1,\\,f(2)=2$ 出发，按 $a_n=a_{n-1}+a_{n-2}$ 一路往后写：第 $10$ 项 $a_{10}$ 是多少？它超过 $100$ 了吗？",
      },
      {
        level: 3,
        stage: "锁定 B",
        prompt:
          "继续往后加到第 $16$ 项就超过 $1000$ 啦！确认一下后续每一项是不是都严格增大，从而 $f(20)>1000$ 绝对稳妥？",
      },
    ],
    microVariant: {
      title: "检查最小保证超过 100 的正整数 n",
      statement:
        "在原题条件下，问：要一定保证 $f(n)>100$，正整数 $n$ 最小取多少？",
      oralRequirement: "只需口述：最小的正整数 $n$ 是 $10$ 还是 $11$？",
      referenceApproach:
        "是 $11$！因为 $f(10)$ 的下界是 $89<100$，而 $f(11)$ 的下界是 $55+89=144>100$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道单选小压轴考的是**不等式方向直觉**！题干只给了 $f(x)>f(x-1)+f(x-2)$ 这种单向下界，没有任何上界，所以 C、D 直接被推翻。现在从 $f(1)=1,f(2)=2$ 出发，帮我算出 $f(10)$ 的下界是多少？",
    checkpoints: [
      {
        id: "q08-24a-cp-1",
        title: "计算 f(10) 的斐波那契下界",
        prompt:
          "按 $1,2,3,5,8,13,\\dots$ 往后推到第 $10$ 项，$f(10)$ 的下界是多少？A 一定对吗？",
        expectedKeywords: ["89", "不一定", "A错", "不到100"],
        successFeedback:
          "对！$f(10)>89$，如果每次只多加 $0.01$，$f(10)$ 就小于 $100$，所以 A 不一定对！",
        diagnostics: {
          missed_condition:
            "注意起始两项是 $f(1)=1$ 和 $f(2)=2$，所以 $f(3)>3$。",
          wrong_model:
            "逐项把前两项相加写出下界序列：$1,2,3,5,8,13,21,34,55,?$。",
          tool_conversion_stuck:
            "计算 $f(9)=34+21=55$，$f(10)=55+34$ 等于多少？",
          calculation_slip: "$34+55=89$，别算错成 $144$（$144$ 是 $f(11)$）。",
        },
      },
      {
        id: "q08-24a-cp-2",
        title: "推过 1000 锁定 B",
        prompt:
          "继续往后推到 $f(16)$ 的下界超过 $1000$ 了吗？由此最终选哪个选项？",
        expectedKeywords: ["1597", "超过", "B", "20"],
        successFeedback:
          "通关！$f(16)>1597>1000$，后续各项递增为正，故 $f(20)>1000$ 必成立，选 B！（网传 PDF 误印 C 已被修正。）",
        diagnostics: {
          missed_condition:
            "记住每一项下界都为正且严格递增，只要某一项下界超过 $1000$，$f(20)$ 就一定超过 $1000$。",
          wrong_model:
            "不用算到第 $20$ 项，只要加到超过 $1000$ 就可以提前收工。",
          tool_conversion_stuck: "从 $89$ 接着算：$144,233,377,610,987,?$。",
          calculation_slip: "$610+987=1597>1000$（对应 $f(16)$）。",
        },
      },
    ],
    closingSummary: [
      "遇到只有“$>$”没有上界的递推不等式，所有“$<$ 常数”的选项直接排除。",
      "把 $f(n)>f(n-1)+f(n-2)$ 递推为斐波那契下界数列，算完检查前几项起点是否对齐。",
      "不必死算到 $f(20)$，推到 $f(16)>1597>1000$ 就已经稳稳锁定答案。",
    ],
    variantQuestion: "要一定保证 $f(n)>100$，请口述最小的正整数 $n$ 是多少？",
  },
};
