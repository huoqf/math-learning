/**
 * @file src/data/gaokaoFinale/2023-xkb1-math-20.ts
 * @description 2023 年新课标 I 卷数学第 20 题（12 分，数列 · 等差多项式恒等与中项求和）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2023_XKB1_MATH_20: FinaleProblem = {
  id: "2023-xkb1-math-20",
  subject: "math",
  year: 2023,
  paper: "新课标I卷",
  questionNumber: 20,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "等差数列商数列仍为等差的多项式恒等与中项求和",
  topic: "sequence",
  topicLabel: "数列 · 等差多项式恒等与中项求和",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第二册",
  sourcePdf: "高考真题/2023-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 5 页",
  stem: [
    "设等差数列 $\\{a_n\\}$ 的公差为 $d$，且 $d>1$，令 $b_n=\\frac{n^2+n}{a_n}$，记 $S_n,T_n$ 分别为数列 $\\{a_n\\},\\{b_n\\}$ 的前 $n$ 项和。",
    "(1) 若 $3a_2=3a_1+a_3$，$S_3+T_3=21$，求 $\\{a_n\\}$ 的通项公式；",
    "(2) 若 $\\{b_n\\}$ 为等差数列，且 $S_{99}-T_{99}=99$，求 $d$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $a_n=3n$；",
    "(2) $d=\\frac{51}{50}$。",
  ].join("\n"),
  answerAnchorStatus: "official_verified",
  answerAnchorNote:
    "已通过高分辨率原页第 5 页核对并独立验算：第 (1) 问舍去 $d=\\frac{1}{2}<1$ 得 $a_n=3n$；第 (2) 问由 $(dn+p)(kn+q)=n^2+n$ 恒成立得 $pq=0$，分 $p=0$ 得 $d=\\frac{51}{50}$ 与 $q=0$ 得 $d=1$ 或 $-\\frac{50}{51}$（均不满足 $d>1$ 舍去）。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等差数列通项与前 $n$ 项和中项公式",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "奇数项前 $n$ 项和直接用中项转化：$S_{99}-T_{99}=99(a_{50}-b_{50})=99\\implies a_{50}-b_{50}=1$，瞬间化简！",
          relatedRoute: "/sequence-arithmetic",
          relatedRouteLabel: "打开等差数列实验室",
        },
        {
          name: "多项式恒等系数比较法",
          textbookModule: "选择性必修第二册 · 第四章 等差数列的函数特征",
          coreIdea:
            "等差数列通项是关于 $n$ 的一次式 $dn+p$，$\\{b_n\\}$ 也是等差数列意味着两个一次式之积恒等于 $n^2+n$。",
          relatedRoute: "/sequence-recurrence",
          relatedRouteLabel: "打开递推数列实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（等差 $\\times$ 等差 $=$ 二次式 $\\to$ 常数项为零）：设 $a_n=dn+p,\\,b_n=kn+q$，由 $(dn+p)(kn+q)=n^2+n$ 得 $pq=0$，立刻把无穷参数压缩成只有两条分支！",
        "接口 2（下标 $99=2\\times 50-1$ $\\to$ 中项秒化简）：$S_{99}-T_{99}=99$ 等价于 $a_{50}-b_{50}=1$，代入两条分支解二次方程并按 $d>1$ 筛选。",
      ],
      disguises: [
        "条件 $d>1$ 的隐蔽作用：两问都各有一个看似合法但其实不满足 $d>1$ 的干扰根（第 (1) 问 $d=\\frac{1}{2}$，第 (2) 问 $d=1$ 和 $-\\frac{50}{51}$），审题漏看必丢分。",
      ],
    },
    conditionTable: [
      {
        signal: "公差 $d>1$，$3a_2=3a_1+a_3$，$S_3+T_3=21$",
        triggeredModel: "基本量 $(a_1,d)$ 消元 + 域外根舍去",
        hiddenTrap: "解得 $d=3$ 或 $d=\\frac{1}{2}$ 后，必须显式注明“因 $d>1$，舍去 $d=\\frac{1}{2}$”。",
        firstAction: "展开 $3(a_1+d)=3a_1+(a_1+2d)$ 推出 $a_1=d$，写 $a_n=dn$ 与 $b_n=\\frac{n+1}{d}$。",
      },
      {
        signal: "$\\{b_n\\}$ 也为等差数列，且 $S_{99}-T_{99}=99$",
        triggeredModel: "多项式恒等系数比较 + 奇数项中项求和",
        hiddenTrap: "由 $pq=0$ 必须**完整讨论 $p=0$ 和 $q=0$ 两种情形**，不可凭第 (1) 问直觉直接默认 $p=0$！",
        firstAction: "设 $a_n=dn+p,\\,b_n=kn+q$，展开 $(dn+p)(kn+q)=n^2+n$ 列系数方程组，并用 $S_{99}-T_{99}=99(a_{50}-b_{50})$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：化出 $a_1=d$ 并按 $d>1$ 舍根求通项",
        scorePoint: "约 5 分",
        derivation:
          "因为 $\\{a_n\\}$ 是公差为 $d$ 的等差数列，由 $3a_2=3a_1+a_3$ 得\n$3(a_1+d)=3a_1+(a_1+2d)\\implies a_1=d.$\n于是 $a_n=dn$，$b_n=\\frac{n^2+n}{dn}=\\frac{n+1}{d}$。\n因此 $S_3=a_1+a_2+a_3=6d$，$T_3=b_1+b_2+b_3=\\frac{2+3+4}{d}=\\frac{9}{d}$。\n代入 $S_3+T_3=21$ 得 $6d+\\frac{9}{d}=21$，整理为 $2d^2-7d+3=0$，即 $(2d-1)(d-3)=0$。\n解得 $d=3$ 或 $d=\\frac{1}{2}$。因为 $d>1$，舍去 $d=\\frac{1}{2}$，得 $d=3$，故 $a_n=3n$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：多项式恒等拆两支 + 中项求和锁定 $d$",
        scorePoint: "破题胜负手",
        isDecisiveMove: true,
        motivation:
          "不要只代入 $n=1,2,3$ 联立硬消元（可能漏解）。把等差数列写成关于 $n$ 的一次式 $dn+p$ 与 $kn+q$，它们乘积恒等于 $n(n+1)$，常数项 $pq=0$ 瞬间把问题砍成极简的两支！",
        derivation:
          "因 $\\{a_n\\},\\{b_n\\}$ 均为等差数列，设 $a_n=dn+p$，$b_n=kn+q$。由 $a_nb_n=n^2+n$ 对所有 $n\\in\\mathbb{N}^*$ 恒成立，展开得\n$dkn^2+(dq+kp)n+pq=n^2+n.$\n比较系数得：\n$\\begin{cases}dk=1,\\\\dq+kp=1,\\\\pq=0.\\end{cases}$\n又因 $\\{a_n-b_n\\}$ 为等差数列，由等差数列中项求和性质得\n$S_{99}-T_{99}=\\frac{99\\left[(a_1-b_1)+(a_{99}-b_{99})\\right]}{2}=99(a_{50}-b_{50})=99\\implies a_{50}-b_{50}=1.$\n由 $pq=0$ 分两类讨论：\n- **情形 ①：$p=0$**。此时 $k=\\frac{1}{d}$，$dq=1\\implies q=\\frac{1}{d}$，即 $a_n=dn$，$b_n=\\frac{n+1}{d}$。代入 $a_{50}-b_{50}=1$ 得\n  $50d-\\frac{51}{d}=1\\implies 50d^2-d-51=0\\implies (50d-51)(d+1)=0.$\n  因 $d>1$，得 $d=\\frac{51}{50}$。\n- **情形 ②：$q=0$**。此时 $k=\\frac{1}{d}$，$kp=1\\implies p=d$，即 $a_n=d(n+1)$，$b_n=\\frac{n}{d}$。代入 $a_{50}-b_{50}=1$ 得\n  $51d-\\frac{50}{d}=1\\implies 51d^2-d-50=0\\implies (51d+50)(d-1)=0.$\n  解得 $d=1$ 或 $d=-\\frac{50}{51}$，均不满足 $d>1$，舍去。\n综上，$d=\\frac{51}{50}$。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "第 (1) 问消元",
        prompt:
          "把 $a_2,a_3$ 全部用 $a_1,d$ 表示出来，条件 $3a_2=3a_1+a_3$ 会简化成哪个超简单关系？",
      },
      {
        level: 2,
        stage: "函数视角设一次式",
        prompt:
          "设 $a_n=dn+p$，$b_n=kn+q$，把 $(dn+p)(kn+q)=n^2+n$ 展开比较常数项，会得到什么？",
      },
      {
        level: 3,
        stage: "中项求和与筛根",
        prompt:
          "用 $S_{99}-T_{99}=99(a_{50}-b_{50})=99$ 得到 $a_{50}-b_{50}=1$，记得把 $p=0$ 和 $q=0$ 两条分支都解出来，并用 $d>1$ 检验！",
      },
    ],
    microVariant: {
      title: "若条件改为 $d<0$ 且 $d\\in\\mathbb{Z}$",
      statement:
        "保持第 (2) 问其他条件不变，仅将条件 $d>1$ 改为 $d<0$。",
      oralRequirement:
        "只需口述：此时在 $p=0$ 分支里留下的负根 $d$ 是多少？",
      referenceApproach:
        "在 $p=0$ 分支的方程 $(50d-51)(d+1)=0$ 中，负根为 $d=-1$（而 $q=0$ 分支负根为 $-\\frac{50}{51}$ 不是整数），故整数负公差为 $d=-1$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道数列大题用“等差数列通项是 $n$ 的一次函数”视角一击必杀！先热身第 (1) 问：由 $3a_2=3a_1+a_3$ 推出 $a_1$ 和 $d$ 的关系，再结合 $S_3+T_3=21$ 和 $d>1$ 求出 $a_n$。",
    checkpoints: [
      {
        id: "q20-23a-cp-1",
        title: "第 (1) 问求通项 $a_n$",
        prompt:
          "写出 $a_1$ 与 $d$ 的关系，以及筛去不合题意的根后得到的 $a_n$。",
        expectedKeywords: ["a_1=d", "a_n=3n", "3n", "d=3"],
        successFeedback: "精准！$a_1=d$，$6d+\\frac{9}{d}=21$ 解得 $d=3$ 或 $\\frac{1}{2}$，因 $d>1$ 故 $a_n=3n$。",
        diagnostics: {
          missed_condition:
            "注意题干一开始就限定了 $d>1$，解二次方程后务必舍去 $d=\\frac{1}{2}$。",
          wrong_model:
            "把 $a_2,a_3$ 换成 $a_1+d$ 和 $a_1+2d$，先消出 $a_1=d$，就能约掉 $b_n$ 分母里的 $n$。",
          tool_conversion_stuck:
            "化出 $b_n=\\frac{n+1}{d}$ 后，$T_3=b_1+b_2+b_3=\\frac{2+3+4}{d}=\\frac{9}{d}$。",
          calculation_slip:
            "整理 $6d^2-21d+9=0$ 同除以 $3$ 得 $2d^2-7d+3=(2d-1)(d-3)=0$。",
        },
      },
      {
        id: "q20-23a-cp-2",
        title: "恒等比较系数与中项求 $d$",
        prompt:
          "设 $a_n=dn+p,\\,b_n=kn+q$，由 $(dn+p)(kn+q)=n^2+n$ 得 $pq=0$，再配合 $a_{50}-b_{50}=1$ 算出 $d$（记得验 $q=0$ 分支）。",
        expectedKeywords: ["51/50", "1.02", "d=51/50", "p=0"],
        successFeedback: "通关！$p=0$ 得 $d=\\frac{51}{50}$；$q=0$ 得 $d=1$ 或 $-\\frac{50}{51}$ 均舍去！",
        diagnostics: {
          missed_condition:
            "大题解答务必把 $q=0$ 分支也写出来并说明两根均不满足 $d>1$。",
          wrong_model:
            "利用奇数项等差中项性质：$S_{99}-T_{99}=99(a_{50}-b_{50})=99$。",
          tool_conversion_stuck:
            "$p=0$ 时 $a_{50}=50d$，$b_{50}=\\frac{51}{d}$，解方程 $50d-\\frac{51}{d}=1$？",
          calculation_slip:
            "因式分解 $50d^2-d-51=(50d-51)(d+1)=0$，结合 $d>1$ 取 $d=\\frac{51}{50}$。",
        },
      },
    ],
    closingSummary: [
      "两等差数列乘积恒为二次式 $n^2+n$ 时，直接设 $dn+p$ 与 $kn+q$ 比较系数可得 $pq=0$。",
      "遇奇数项前 $99$ 项和差 $S_{99}-T_{99}$，立刻用中项性质化为 $99(a_{50}-b_{50})$。",
      "解二次方程收尾时，永远回头核对题干首行约束（如本题 $d>1$）。",
    ],
    variantQuestion:
      "若把 $d>1$ 改为 $d$ 为负整数，请口述在 $p=0$ 分支中得到的 $d$ 是多少？",
  },
};
