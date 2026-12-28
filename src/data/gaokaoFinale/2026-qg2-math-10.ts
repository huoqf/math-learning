/**
 * @file src/data/gaokaoFinale/2026-qg2-math-10.ts
 * @description 2026 年全国二卷数学第 10 题（6 分，多选题 · 等比数列性质与前 n 项和）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_10: FinaleProblem = {
  id: "2026-qg2-math-10",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 10,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "交错等比数列公比求解、前 n 项和递推与累计和下界",
  topic: "sequence",
  topicLabel: "数列 · 等比数列性质",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 6–7 页（网传 PDF 误印为第 15 题，已按《核心卷》纠偏为第 10 题）",
  stem: [
    "已知等比数列 $\\{a_n\\}$ 的公比 $q\\neq 1$，$a_1>0$，$2a_3=a_2+a_1$，记数列 $\\{a_n\\}$ 的前 $n$ 项和为 $S_n$，则（ ）",
    "A. $q=-\\frac{1}{2}$",
    "B. $S_n>\\frac{2a_1}{3}$",
    "C. $2S_{n+2}=S_{n+1}+S_n$",
    "D. $\\sum_{k=1}^n S_k > \\frac{2na_1}{3}$",
  ].join("\n"),
  officialAnswer: "ACD。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页核对并独立验算：网传 PDF 第 6–7 页将本题误印为第 15 题，实为第 10 题。解 $2q^2-q-1=0$（$q\\neq 1$）得 $q=-\\frac{1}{2}$，$S_n=\\frac{2a_1}{3}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]$，故 A/C/D 正确、B 错误，选 ACD。",
  deconstruction: {
    primaryMethodLabel: "通项与前 n 项和显式公式法",
    visualLinks: [
      {
        label: "等比数列实验室",
        route: "/sequence-geometric",
        usageTip: "设置公比 $q=-0.5$，观察交错等比数列 $S_n$ 围绕 $\\frac{2a_1}{3}$ 上下震荡逼近。",
        isDedicatedAnimation: false,
      },
      {
        label: "数列递推实验室",
        route: "/sequence-recurrence",
        usageTip: "理解三项线性递推关系与前 $n$ 项和累加性质。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "等比数列通项与前 n 项和公式",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "$a_n=a_1 q^{n-1}$，$S_n=\\frac{a_1(1-q^n)}{1-q}\\,(q\\neq 1)$。",
          relatedRoute: "/sequence-geometric",
          relatedRouteLabel: "打开等比数列实验室",
        },
        {
          name: "二次方程因式分解与不等式放缩",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "把 $2a_3=a_2+a_1$ 约去 $a_1>0$ 化为对应二次方程 $2q^2-q-1=0$，舍去 $q=1$ 得 $q=-\\frac{1}{2}$。",
          relatedRoute: "/sequence-recurrence",
          relatedRouteLabel: "打开数列递推实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（$q=-\\frac{1}{2}$ → 围绕 $\\frac{2a_1}{3}$ 摆动）：$S_n=\\frac{2a_1}{3}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]$，奇数项偏大、偶数项偏小。",
        "接口 2（再求和 → 等比摆动被拉正）：$\\sum_{k=1}^n\\left[-\\left(-\\frac{1}{2}\\right)^k\\right]=\\frac{1}{3}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]>0$ 对一切正整数 $n$ 恒成立！",
      ],
      disguises: [
        "选项 D 看似吓人，其实拆开常数 $\\frac{2a_1}{3}$ 后，只剩一个首项为 $+\\frac{1}{2}$、公比为 $-\\frac{1}{2}$ 的等比求和，恒大于 $0$！",
      ],
    },
    conditionTable: [
      {
        signal: "$q\\neq 1$，$a_1>0$，$2a_3=a_2+a_1$",
        triggeredModel: "等比通项化二次方程求 $q$",
        hiddenTrap: "解 $(2q+1)(q-1)=0$ 必须用 $q\\neq 1$ 舍去 $1$。",
        firstAction: "得 $q=-\\frac{1}{2}$，写出 $S_n=\\frac{2a_1}{3}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]$。",
      },
      {
        signal: "检验选项 C（$2S_{n+2}=S_{n+1}+S_n$）与 D（$\\sum_{k=1}^n S_k>\\frac{2na_1}{3}$）",
        triggeredModel: "作差核验与等比求和",
        hiddenTrap: "验证 D 时记住 $1-\\left(-\\frac{1}{2}\\right)^n\\ge\\frac{1}{2}>0$。",
        firstAction: "分别计算 $2S_{n+2}-(S_{n+1}+S_n)$ 与 $\\sum_{k=1}^n\\left(S_k-\\frac{2a_1}{3}\\right)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求公比 $q=-\\frac{1}{2}$ 并判定选项 A、B",
        scorePoint: "选项 A/B",
        derivation:
          "由 $2a_3=a_2+a_1$ 得 $2a_1 q^2=a_1 q+a_1$。因 $a_1>0$，得 $2q^2-q-1=0$，即 $(2q+1)(q-1)=0$。又 $q\\neq 1$，故 $q=-\\frac{1}{2}$，**A 正确**。\n前 $n$ 项和为：\n$S_n=\\frac{a_1\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]}{1-\\left(-\\frac{1}{2}\\right)}=\\frac{2a_1}{3}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right].$\n当 $n=2$ 时，$S_2=\\frac{2a_1}{3}\\cdot\\frac{3}{4}=\\frac{a_1}{2}<\\frac{2a_1}{3}$，故 **B 错误**。",
      },
      {
        id: "step-2",
        title: "利用通项作差与等比求和证明 C、D",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "验证 C 用 $S_{n+2}-S_{n+1}=a_{n+2}$ 直接消掉全部前项；验证 D 则分离出常数 $\\frac{2a_1}{3}$，把差值化为正数等比求和。",
        derivation:
          "**选项 C**：$2S_{n+2}-(S_{n+1}+S_n)=2(S_{n+2}-S_{n+1})+(S_{n+1}-S_n)=2a_{n+2}+a_{n+1}=a_{n+1}(2q+1)=0$，故 $2S_{n+2}=S_{n+1}+S_n$，**C 正确**。\n**选项 D**：\n$\\sum_{k=1}^n S_k-\\frac{2na_1}{3}=-\\frac{2a_1}{3}\\sum_{k=1}^n\\left(-\\frac{1}{2}\\right)^k=-\\frac{2a_1}{3}\\cdot\\frac{-\\frac{1}{2}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]}{1-\\left(-\\frac{1}{2}\\right)}=\\frac{2a_1}{9}\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right].$\n因 $a_1>0$ 且 $\\left|-\\frac{1}{2}\\right|^n\\le\\frac{1}{2}<1$，故 $1-\\left(-\\frac{1}{2}\\right)^n>0$，从而 $\\sum_{k=1}^n S_k>\\frac{2na_1}{3}$，**D 正确**。综上选 ACD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-pairing",
        title: "特值 $a_1=3$ 与奇偶配对直观速判法",
        perspective: "特值赋值 · 奇偶配对",
        suitableFor: "objective-fast",
        keyIdea:
          "取 $a_1=3$（消去分数 $3$！），数列瞬间变成 $3,-\\frac{3}{2},\\frac{3}{4},\\dots$，$S_n$ 围绕 $2$ 上下摆动，配对一看便知 D 恒成立！",
        derivation:
          "令 $a_1=3$，目标分界线 $\\frac{2a_1}{3}=2$。依次算出差值 $d_k=S_k-2$：\n$d_1=+1,\\;d_2=-\\frac{1}{2},\\;d_3=+\\frac{1}{4},\\;d_4=-\\frac{1}{8},\\dots$\n相邻两项配对：$d_1+d_2=+\\frac{1}{2}>0$，$d_3+d_4=+\\frac{1}{8}>0$……\n- 若 $n$ 为偶数，前 $n$ 项和可两两配对为全正之和 $>0$；\n- 若 $n$ 为奇数，前 $n-1$ 项和 $\\ge 0$ 再加最后一项 $d_n>0$，仍 $>0$！\n故 **D 正确**；而 $S_2=\\frac{3}{2}<2$ 直接秒排 B！选 ACD。",
        prosAndCons: "零求和公式、直观看到正负抵消后永远多出正余量。",
        visualLinks: [
          {
            label: "等比数列实验室",
            route: "/sequence-geometric",
            usageTip: "直观观察交错等比数列 $S_k-2$ 的正负摆动与累积正偏移。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "交错数列相邻奇偶配对法",
              textbookModule: "选择性必修第二册 · 第四章 数列",
              coreIdea: "对于符号交替、绝对值严格递减且首项为正的数列，其任意前 $n$ 项和必严格大于 $0$。",
              relatedRoute: "/sequence-geometric",
              relatedRouteLabel: "打开等比数列实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（特值 $a_1=3$ → 整洁分界线 $2$）：直接消除分母 $3$，让心算快三倍。",
          ],
          disguises: [
            "不要误以为正负交替的数列累加会出现负值。",
          ],
        },
        conditionTable: [
          {
            signal: "选项 B、D 中均出现分母 $3$",
            triggeredModel: "特值 $a_1=3$ 消分母",
            hiddenTrap: "齐次性保证 $a_1$ 取任何正数均不影响选项真假。",
            firstAction: "令 $a_1=3$，目标值化为 $2$，写出 $S_k-2$ 前四项。",
          },
          {
            signal: "判断 $\\sum_{k=1}^n(S_k-2)$ 符号",
            triggeredModel: "奇偶配对放缩",
            hiddenTrap: "需同时覆盖 $n$ 为偶数与 $n$ 为奇数两种情况。",
            firstAction: "两两配对确认每对均正且奇数末项亦正。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "令 $a_1=3$ 写出偏差序列 $d_k=S_k-2$",
            scorePoint: "特值简算",
            derivation:
              "由 $q=-\\frac{1}{2}$ 得 $S_1=3,S_2=\\frac{3}{2},S_3=\\frac{9}{4}$，即 $d_1=1,d_2=-\\frac{1}{2},d_3=\\frac{1}{4},\\dots$，通项 $d_k=-2(-\\frac{1}{2})^k$。",
          },
          {
            id: "alt-step-2",
            title: "相邻配对秒证 D 正确且 B 错误",
            scorePoint: "核心洞察",
            isDecisiveMove: true,
            motivation: "利用 $|d_k|$ 严格递减且 $d_1>0$，奇偶配对零公式证明累计和恒正。",
            derivation:
              "$d_2<0$ 秒排 B；对任意 $n$，偶 $n$ 时 $\\sum d_k=\\sum(d_{2j-1}+d_{2j})>0$，奇 $n$ 时最后多出 $d_n>0$，仍 $>0$，故 D 正确，选 ACD。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "解公比",
        prompt: "把 $2a_3=a_2+a_1$ 约去 $a_1>0$ 解二次方程，记得用 $q\\neq 1$ 舍去 $1$！",
      },
      {
        level: 2,
        stage: "验算 C 与 D",
        prompt: "验证 C 用 $2(S_{n+2}-S_{n+1})+(S_{n+1}-S_n)=2a_{n+2}+a_{n+1}$；验证 D 不妨先令 $a_1=3$ 看 $S_k-2$ 的正负配对！",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "将选项 D 的和式改为前 2n 项",
      statement: "若在 $a_1=3$ 下比较 $S_n$ 与 $2$。",
      oralRequirement: "只需口述：$S_n>2$ 何时成立？何时不成立？",
      referenceApproach: "因 $S_n=2\\left[1-\\left(-\\frac{1}{2}\\right)^n\\right]$，$n$ 为奇数时 $S_n>2$，$n$ 为偶数时 $S_n<2$。",
    },
  },
  coachScript: {
    openingMessage: "先用 $2a_3=a_2+a_1$ 求出公比 $q$（注意 $q\\neq 1$），并写出前 $n$ 项和 $S_n$。由此判断 A、B 哪对哪错？",
    checkpoints: [
      {
        id: "q10-26b-cp-1",
        title: "求公比 q 并排 B",
        prompt: "写出 $q$ 的值，并举例说明为什么 B 错误。",
        expectedKeywords: ["-1/2", "-0.5", "S_2", "n=2", "A"],
        successFeedback: "很好！$q=-\\frac{1}{2}$，而 $S_2=\\frac{a_1}{2}<\\frac{2a_1}{3}$，所以 A 对 B 错。",
        diagnostics: {
          missed_condition: "别忘了题干限定 $q\\neq 1$，舍去 $1$ 只留 $-\\frac{1}{2}$。",
          wrong_model: "约去 $a_1>0$ 得 $2q^2-q-1=0$，因式分解求解。",
          tool_conversion_stuck: "把 $q=-\\frac{1}{2}$ 代进 $S_2=a_1(1+q)$ 等于 $\\frac{a_1}{2}$，它比 $\\frac{2a_1}{3}$ 大还是小？",
          calculation_slip: "$\\frac{1}{2}=\\frac{3}{6}<\\frac{4}{6}=\\frac{2}{3}$，所以 B 不成立。",
        },
      },
      {
        id: "q10-26b-cp-2",
        title: "验证 C 与 D 正确",
        prompt: "为什么 $2S_{n+2}=S_{n+1}+S_n$ 与 $\\sum_{k=1}^n S_k>\\frac{2na_1}{3}$ 都正确？",
        expectedKeywords: ["ACD", "2q+1=0", "配对", "恒大于0", "2a_1/9"],
        successFeedback: "满分通关！$2a_{n+2}+a_{n+1}=0$ 秒证 C，偏差和为 $\\frac{2a_1}{9}[1-(-\\frac{1}{2})^n]>0$ 秒证 D，选 ACD！",
        diagnostics: {
          missed_condition: "注意 $a_1>0$ 且 $1-(-\\frac{1}{2})^n\\ge\\frac{1}{2}>0$。",
          wrong_model: "检验 C 优先作差 $2(S_{n+2}-S_{n+1})+(S_{n+1}-S_n)$；检验 D 把常数 $\\frac{2a_1}{3}$ 移到左边。",
          tool_conversion_stuck: "也可取 $a_1=3$ 写出 $S_k-2$ 为 $1,-\\frac{1}{2},\\frac{1}{4},-\\frac{1}{8}\\dots$，两两相加是正还是负？",
          calculation_slip: "C 中 $2a_{n+2}+a_{n+1}=a_{n+1}(2\\cdot(-\\frac{1}{2})+1)=0$，恰好成立。",
        },
      },
    ],
    closingSummary: [
      "等比数列递推验证和式关系时，优先用 $S_{k+1}-S_k=a_{k+1}$ 消去前缀。",
      "遇交错等比和与常数比大小，移项后奇偶配对可零公式直观判正负。",
      "多选题含齐次参数 $a_1$ 时，取使分母消失的特值（如 $a_1=3$）极快。",
    ],
    variantQuestion: "若只问 $S_n>\\frac{2a_1}{3}$，请口述它在 $n$ 为奇数还是偶数时成立？",
  },
};
