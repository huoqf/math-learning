/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-21.ts
 * @description 2023 年新课标 I 卷数学第 21 题（12 分，概率与统计 · 全概率递推与期望）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_21: FinaleProblem = {
  id: "2023-xkb1-math-21",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 21,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "交替投篮全概率递推、等比通项与期望求和",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 全概率递推与期望",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册 & 第三册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 5–6 页",
  stem: [
    "甲、乙两人投篮，每次由其中一人投篮，规则如下：若命中则此人继续投篮，若未命中则换为对方投篮。无论之前投篮情况如何，甲每次投篮的命中率均为 $0.6$，乙每次投篮的命中率均为 $0.8$。由抽签决定第一次投篮的人选，第一次投篮的人是甲、乙的概率各为 $0.5$。",
    "(1) 求第 $2$ 次投篮的人是乙的概率；",
    "(2) 求第 $i$ 次投篮的人是甲的概率；",
    "(3) 已知：若随机变量 $X_i$ 服从两点分布，且 $P(X_i=1)=1-P(X_i=0)=q_i\\,(i=1,2,\\dots,n)$，则 $E\\left(\\sum_{i=1}^n X_i\\right)=\\sum_{i=1}^n q_i$。记前 $n$ 次（即从第 $1$ 次到第 $n$ 次投篮）中甲投篮的次数为 $Y$，求 $E(Y)$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $\\frac{3}{5}$（或 $0.6$）；",
    "(2) 第 $i$ 次投篮的人是甲的概率为 $a_i=\\frac{1}{6}\\left(\\frac{2}{5}\\right)^{i-1}+\\frac{1}{3}$；",
    "(3) $E(Y)=\\frac{n}{3}+\\frac{5}{18}-\\frac{1}{9}\\left(\\frac{2}{5}\\right)^{n-1}$。",
  ].join("\n"),
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：当 $n=1$ 时 $E(Y)=\\frac{1}{3}+\\frac{5}{18}-\\frac{1}{9}=\\frac{1}{2}=a_1$；当 $n=2$ 时 $E(Y)=\\frac{2}{3}+\\frac{5}{18}-\\frac{2}{45}=\\frac{9}{10}=a_1+a_2=0.5+0.4$，完全一致。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "全概率公式与状态转移概率",
          textbookModule: "选择性必修第三册 · 第七章 条件概率与全概率公式",
          coreIdea:
            "把“第 $i$ 次由甲投篮”记为事件 $A_i$，按第 $i-1$ 次是甲还是乙做完备划分，得到 $a_i=0.6a_{i-1}+0.2(1-a_{i-1})$。",
          relatedRoute: "/probability-markov",
          relatedRouteLabel: "打开状态转移概率递推实验室",
        },
        {
          name: "待定系数构造等比数列",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "对线性递推 $a_i=\\frac{2}{5}a_{i-1}+\\frac{1}{5}$，通过待定系数法设 $a_i-c=\\frac{2}{5}(a_{i-1}-c)$ 解得 $c=\\frac{1}{3}$，构造等比数列 $\\left\\{a_i-\\frac{1}{3}\\right\\}$。",
          relatedRoute: "/sequence-recurrence",
          relatedRouteLabel: "打开递推数列实验室",
        },
        {
          name: "条件概率完备划分（全概率入门）",
          textbookModule: "选择性必修第三册 · 第七章 条件概率",
          coreIdea:
            "第 (1) 问先在 $i=2$ 时把两分支写全，既拿稳基础分，又自然把第 (2) 问的一般转移关系练出来。",
          relatedRoute: "/probability-bayes",
          relatedRouteLabel: "打开全概率与贝叶斯实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（比赛规则 → 全概率递推）：把“命中续投、未中换人”翻译为转移概率：$P(A_i|A_{i-1})=0.6$，$P(A_i|\\overline{A_{i-1}})=1-0.8=0.2$。",
        "接口 2（概率数列 → 待定系数等比）：用 $a_i=\\frac{2}{5}a_{i-1}+\\frac{1}{5}$ 改写成 $a_i-\\frac{1}{3}=\\frac{2}{5}\\left(a_{i-1}-\\frac{1}{3}\\right)$，求出通项。",
        "接口 3（计数随机变量 → 指示变量求和）：题干第 (3) 问直接给出了期望线性性工具，把甲投篮次数 $Y$ 拆成 $X_1+X_2+\\dots+X_n$，于是 $E(Y)$ 瞬间变成对第 (2) 问通项的等比求和！",
      ],
      disguises: [
        "吓人公式：第 (3) 问突然抛出求和号 $\\sum$ 和“两点分布”，其实是出题人白送的脚手架——直接用 $E(Y)=\\sum_{i=1}^n a_i$ 就行，千万不要去算 $P(Y=k)$ 的分布列！",
        "化简尾巴陷阱：等比求和 $\\frac{1}{6}\\cdot\\frac{1-(2/5)^n}{1-2/5}=\\frac{5}{18}\\left[1-\\left(\\frac{2}{5}\\right)^n\\right]$，展开后 $\\frac{5}{18}\\cdot\\left(\\frac{2}{5}\\right)^n$ 约掉一个 $\\frac{2}{5}$ 正好化简成 $\\frac{1}{9}\\left(\\frac{2}{5}\\right)^{n-1}$。",
      ],
    },
    conditionTable: [
      {
        signal: "命中继续投，未中换人；甲命中率 $0.6$，乙命中率 $0.8$",
        triggeredModel: "全概率公式两分支划分",
        hiddenTrap: "由“乙”换到“甲”的概率是乙**未命中**的概率 $1-0.8=0.2$，不要误写 $0.8$。",
        firstAction: "写下转移表：甲→甲 $0.6$，甲→乙 $0.4$，乙→乙 $0.8$，乙→甲 $0.2$。",
      },
      {
        signal: "求第 $i$ 次投篮的人是甲的概率 $a_i$",
        triggeredModel: "一阶线性递推 $a_i=p a_{i-1}+q$",
        hiddenTrap: "别忘了写清初始值 $a_1=\\frac{1}{2}$ 以及构造后新数列的首项 $a_1-\\frac{1}{3}=\\frac{1}{6}$。",
        firstAction: "写出 $a_i=\\frac{3}{5}a_{i-1}+\\frac{1}{5}(1-a_{i-1})=\\frac{2}{5}a_{i-1}+\\frac{1}{5}\\,(i\\ge 2)$。",
      },
      {
        signal: "前 $n$ 次中甲投篮次数 $Y$，求 $E(Y)$",
        triggeredModel: "指示随机变量分解 + 等比数列求和",
        hiddenTrap: "项数是 $n$ 项（从 $i=1$ 到 $i=n$），不是 $n-1$ 项；注意常数项 $\\frac{1}{3}$ 也要累加 $n$ 次。",
        firstAction: "令 $X_i=1$ 表示第 $i$ 次是甲投篮，写出 $E(Y)=\\sum_{i=1}^n a_i$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：全概率公式求第 2 次是乙的概率",
        scorePoint: "约 3 分",
        derivation:
          "记事件 $B_i$ 表示“第 $i$ 次投篮的人是乙”，$A_i$ 表示“第 $i$ 次投篮的人是甲”。由题意 $P(A_1)=P(B_1)=\\frac{1}{2}$。\n由全概率公式：\n$P(B_2)=P(A_1)P(B_2|A_1)+P(B_1)P(B_2|B_1)=\\frac{1}{2}\\times(1-0.6)+\\frac{1}{2}\\times 0.8=\\frac{1}{2}\\times\\frac{2}{5}+\\frac{1}{2}\\times\\frac{4}{5}=\\frac{3}{5}.$",
      },
      {
        id: "step-2",
        title: "第 (2) 问：建立全概率递推并待定系数求通项",
        scorePoint: "约 5 分",
        isDecisiveMove: true,
        motivation:
          "第 $i$ 次由甲投篮只取决于第 $i-1$ 次谁投篮，且第 $i-1$ 次不是甲就是乙；写出递推后变成最经典的数列题 $a_i=pa_{i-1}+q$，用待定系数凑出等比数列即可一步求解。",
        derivation:
          "记 $a_i=P(A_i)$，则 $a_1=\\frac{1}{2}$ 且 $P(B_{i-1})=1-a_{i-1}$。当 $i\\ge 2$ 时，由全概率公式：\n$a_i=P(A_{i-1})P(A_i|A_{i-1})+P(B_{i-1})P(A_i|B_{i-1})=\\frac{3}{5}a_{i-1}+\\frac{1}{5}(1-a_{i-1})=\\frac{2}{5}a_{i-1}+\\frac{1}{5}.$\n设 $a_i-c=\\frac{2}{5}(a_{i-1}-c)$，解得 $c=\\frac{1}{3}$。于是\n$a_i-\\frac{1}{3}=\\frac{2}{5}\\left(a_{i-1}-\\frac{1}{3}\\right).$\n又首项 $a_1-\\frac{1}{3}=\\frac{1}{2}-\\frac{1}{3}=\\frac{1}{6}\\neq 0$，故 $\\left\\{a_i-\\frac{1}{3}\\right\\}$ 是以 $\\frac{1}{6}$ 为首项、$\\frac{2}{5}$ 为公比的等比数列。因此\n$a_i-\\frac{1}{3}=\\frac{1}{6}\\left(\\frac{2}{5}\\right)^{i-1}\\implies a_i=\\frac{1}{6}\\left(\\frac{2}{5}\\right)^{i-1}+\\frac{1}{3}\\quad(i\\in\\mathbb{N}^*).$",
        extensionNote:
          "长期观察该通项可见随着 $i$ 不断增大，$\\left(\\frac{2}{5}\\right)^{i-1}$ 逐渐趋近于 $0$，$a_i$ 越来越接近 $\\frac{1}{3}$。这种具有“无记忆状态转移”的概率模型在大学随机过程中称为马尔可夫链，$\\frac{1}{3}$ 即为平稳分布中甲的占比，大题解答按高中全概率递推写即可。",
      },
      {
        id: "step-3",
        title: "第 (3) 问：拆为两点分布之和并用等比公式求期望",
        scorePoint: "约 4 分",
        derivation:
          "定义随机变量 $X_i=\\begin{cases}1,&\\text{第 }i\\text{ 次由甲投篮},\\\\0,&\\text{第 }i\\text{ 次由乙投篮},\\end{cases}$ 则 $X_i$ 服从两点分布且 $P(X_i=1)=a_i$，且 $Y=\\sum_{i=1}^n X_i$。\n由题目所给结论得：\n$E(Y)=\\sum_{i=1}^n a_i=\\sum_{i=1}^n\\left[\\frac{1}{6}\\left(\\frac{2}{5}\\right)^{i-1}+\\frac{1}{3}\\right]=\\frac{1}{6}\\cdot\\frac{1-\\left(\\frac{2}{5}\\right)^n}{1-\\frac{2}{5}}+\\frac{n}{3}$\n$=\\frac{5}{18}\\left[1-\\left(\\frac{2}{5}\\right)^n\\right]+\\frac{n}{3}=\\frac{n}{3}+\\frac{5}{18}-\\frac{1}{9}\\left(\\frac{2}{5}\\right)^{n-1}.$",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "把第 $2$ 次投篮是乙分成两种互不相交的路径：① 第 $1$ 次甲投且未中；② 第 $1$ 次乙投且命中。分别写出概率相加？",
      },
      {
        level: 2,
        stage: "建立递推",
        prompt:
          "记第 $i$ 次甲投篮的概率为 $a_i$，那么第 $i-1$ 次乙投篮的概率就是 $1-a_{i-1}$。模仿第 (1) 问写出 $a_i$ 与 $a_{i-1}$ 的关系？",
      },
      {
        level: 3,
        stage: "数列收尾",
        prompt:
          "化简得 $a_i=\\frac{2}{5}a_{i-1}+\\frac{1}{5}$，令 $a_i-c=\\frac{2}{5}(a_{i-1}-c)$ 算出 $c$；第 (3) 问别忘了题目白送的期望求和公式，直接算 $\\sum_{i=1}^n a_i$！",
      },
    ],
    microVariant: {
      title: "改变初始抽签概率观察通项变化",
      statement:
        "如果把抽签规则改为“第一次一定由甲投篮”（即 $a_1=1$），甲乙命中率仍为 $0.6$ 和 $0.8$。",
      oralRequirement:
        "只需口述：第 (2) 问通项里的公比 $\\frac{2}{5}$ 和常数 $\\frac{1}{3}$ 会变吗？只变哪一个数字？",
      referenceApproach:
        "递推关系只由命中率决定，故公比 $\\frac{2}{5}$ 和稳定值 $\\frac{1}{3}$ 都不变；仅首项系数由 $a_1-\\frac{1}{3}=\\frac{1}{6}$ 变为 $1-\\frac{1}{3}=\\frac{2}{3}$，通项变为 $a_i=\\frac{2}{3}\\left(\\frac{2}{5}\\right)^{i-1}+\\frac{1}{3}$。",
    },
  },
  coachScript: {
    openingMessage:
      "这是一道非常经典的“概率 + 数列”跨模块大题。先列转移概率：甲续投 $0.6$、甲换乙 $0.4$、乙续投 $0.8$、乙换甲 $0.2$。第 (1) 问用全概率公式算出第 $2$ 次是乙的概率是多少？",
    checkpoints: [
      {
        id: "q21-23a-cp-1",
        title: "全概率求第 2 次概率",
        prompt:
          "请计算第 $2$ 次投篮的人是乙的概率（两种路径相加）。",
        expectedKeywords: ["3/5", "0.6", "0.2+0.4", "6/10"],
        successFeedback: "对！$\\frac{1}{2}\\times 0.4+\\frac{1}{2}\\times 0.8=0.6=\\frac{3}{5}$，那第 $2$ 次是甲的概率就是 $0.4$。",
        diagnostics: {
          missed_condition:
            "记住第一次抽签甲、乙概率各是 $0.5$，不是固定由甲先投。",
          wrong_model:
            "按第 $1$ 次投篮的人是谁分成两条互斥路径，再用全概率公式相加。",
          tool_conversion_stuck:
            "路径①：甲先投($0.5$)且未中($0.4$)；路径②：乙先投($0.5$)且命中($0.8$)。把两积相加？",
          calculation_slip:
            "检查甲换乙的概率：甲命中率 $0.6$，所以**未命中**是 $1-0.6=0.4$ 不是 $0.6$。",
        },
      },
      {
        id: "q21-23a-cp-2",
        title: "建立递推并求通项",
        prompt:
          "设 $a_i$ 为第 $i$ 次甲投篮的概率，写出递推式 $a_i=?\\,a_{i-1}+?$ 并求出通项公式。",
        expectedKeywords: ["2/5", "1/5", "1/3", "1/6", "0.4a"],
        successFeedback: "非常漂亮！$a_i=\\frac{2}{5}a_{i-1}+\\frac{1}{5}$，待定常数 $c=\\frac{1}{3}$，通项 $a_i=\\frac{1}{6}(\\frac{2}{5})^{i-1}+\\frac{1}{3}$。",
        diagnostics: {
          missed_condition:
            "求完等比数列通项后别忘了首项是 $a_1-\\frac{1}{3}=\\frac{1}{2}-\\frac{1}{3}=\\frac{1}{6}$。",
          wrong_model:
            "这是最标准的一阶线性递推，用待定系数法凑成 $a_i-c=\\frac{2}{5}(a_{i-1}-c)$ 即可。",
          tool_conversion_stuck:
            "写 $a_i=0.6a_{i-1}+0.2(1-a_{i-1})$，合并同类项后令 $c=\\frac{2}{5}c+\\frac{1}{5}$ 解出 $c$？",
          calculation_slip:
            "核对一下：$0.6-0.2=0.4=\\frac{2}{5}$，解 $c-\\frac{2}{5}c=\\frac{1}{5}$ 得 $\\frac{3}{5}c=\\frac{1}{5}$，即 $c=\\frac{1}{3}$。",
        },
      },
      {
        id: "q21-23a-cp-3",
        title: "两点分布求和求 E(Y)",
        prompt:
          "利用题干给出的 $E(\\sum X_i)=\\sum q_i$，求前 $n$ 次中甲投篮次数 $Y$ 的期望 $E(Y)$。",
        expectedKeywords: ["n/3", "5/18", "1/9", "2/5"],
        successFeedback: "通关！$E(Y)=\\frac{n}{3}+\\frac{5}{18}-\\frac{1}{9}(\\frac{2}{5})^{n-1}$，代 $n=1$ 检验刚好等于 $\\frac{1}{2}$！",
        diagnostics: {
          missed_condition:
            "注意求的是前 $n$ 次的和，等比部分共有 $n$ 项，常数 $\\frac{1}{3}$ 也要加 $n$ 次得到 $\\frac{n}{3}$。",
          wrong_model:
            "千万别去求 $Y$ 的分布列，直接定义指示变量 $X_i\\in\\{0,1\\}$ 套用题目给的求和公式！",
          tool_conversion_stuck:
            "等比求和部分是 $\\frac{1}{6}\\cdot\\frac{1-(2/5)^n}{1-2/5}$，先算出分母 $1-\\frac{2}{5}=\\frac{3}{5}$ 再倒乘？",
          calculation_slip:
            "核对系数：$\\frac{1}{6}\\times\\frac{5}{3}=\\frac{5}{18}$，再乘 $(\\frac{2}{5})^n$ 约掉一个 $\\frac{2}{5}$ 得到 $\\frac{1}{9}(\\frac{2}{5})^{n-1}$。",
        },
      },
    ],
    closingSummary: [
      "“命中续投、未中换人”这类状态转移题，第一动作永远是用全概率公式按上一步状态完备划分。",
      "写出一阶线性递推 $a_i=pa_{i-1}+q$ 后，立刻用待定系数凑出等比数列并核对新首项。",
      "遇“前 $n$ 次发生某事件的总次数期望”，用两点分布指示变量拆成 $\\sum_{i=1}^n a_i$，算完代 $n=1,2$ 秒验！",
    ],
    variantQuestion:
      "如果改为“第一次一定由甲投篮”（$a_1=1$），其余规则不变，请口述：通项里哪两个数不变，哪个系数改变？",
  },
};
