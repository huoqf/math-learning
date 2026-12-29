/**
 * @file src/data/gaokaoFinale/2025-qg2-math-19.ts
 * @description 2025 年全国二卷数学第 19 题（17 分，概率与统计 · 状态转移递推与组合不等式）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG2_MATH_19: FinaleProblem = {
  id: "2025-qg2-math-19",
  subject: "math",
  year: 2025,
  paper: "全国二卷",
  questionNumber: 19,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "乒乓球领先分差概率、奇偶转移与组合恒等式证明",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 递推与不等式",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2025-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 12–13 页",
  stem: [
    "甲、乙两人进行乒乓球练习，每个球胜者得 $1$ 分，负者得 $0$ 分。设每个球甲胜的概率为 $p\\,(\\frac{1}{2}<p<1)$，乙胜的概率为 $q$，$p+q=1$，且各球胜负相互独立。对正整数 $k\\ge 2$，记 $p_k$ 为打完 $k$ 个球后甲比乙至少多得 $2$ 分的概率，$q_k$ 为打完 $k$ 个球后乙比甲至少多得 $2$ 分的概率。",
    "(1) 求 $p_3,p_4$（用 $p$ 表示）；",
    "(2) 若 $\\frac{p_4-p_3}{q_4-q_3}=4$，求 $p$；",
    "(3) 证明：对任意正整数 $m$，$p_{2m+1}-q_{2m+1}<p_{2m}-q_{2m}<p_{2m+2}-q_{2m+2}$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $p_3=p^3$，$p_4=p^4+4p^3(1-p)=4p^3-3p^4$；",
    "(2) $p=\\frac{2}{3}$；",
    "(3) 见解析（利用临界状态一步转移与组合恒等式 $C_{2m+1}^{m+1}-C_{2m}^{m+1}=C_{2m}^m$ 证明）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 12–13 页的 3 处排版错误：① 原 PDF 将解答题顺排误标为“第 16 题”（实际为全国二卷压轴第 19 题，17 分）；② 第 (3) 问左半解析误写“$p<q$，由条件 $q=1-p<\\frac{1}{2}<q$”，实为化简得 $(q-p)C_{2m}^{m+1}p^m q^m<0$（因 $p>\\frac{1}{2}>q$）；③ 第 (3) 问右半解析多处漏写下标 $2$（如 $a_{m+1}$ 实为 $a_{2m+1}$）。",
  deconstruction: {
    primaryMethodLabel: "奇偶临界一步转移 + 组合恒等式分组法",
    visualLinks: [
      {
        label: "离散型分布与期望实验室",
        route: "/probability-distribution",
        usageTip:
          "回顾二项分布 $a_n(r)=C_n^r p^r q^{n-r}$ 的概率质量分布与对称性。",
        isDedicatedAnimation: false,
      },
      {
        label: "排列组合模型实验室",
        route: "/probability-counting",
        usageTip:
          "直观验证组合对称性 $C_{2m}^{m-1}=C_{2m}^{m+1}$ 与帕斯卡恒等式。",
        isDedicatedAnimation: false,
      },
      {
        label: "独立事件实验室",
        route: "/probability-independence",
        usageTip: "理解最后两球独立结果 $(W,W)/(L,L)$ 如何决定状态进出。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "二项分布与独立重复试验",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "打完 $n$ 个球后甲恰好胜 $r$ 球的概率为 $a_n(r)=C_n^r p^r q^{n-r}$，“甲比乙至少多 $2$ 分”等价于甲胜球数 $r\\ge\\frac{n+2}{2}$。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开离散型分布与期望实验室",
        },
        {
          name: "组合数性质与二项式恒等式",
          textbookModule: "选择性必修第三册 · 第六章 计数原理",
          coreIdea:
            "关键合并恒等式 $C_{2m+1}^{m+1}-C_{2m}^{m+1}=C_{2m}^m$ 与对称性 $C_{2m}^{m-1}=C_{2m}^{m+1}$，让看似复杂的阶乘差瞬间化成正项。",
          relatedRoute: "/probability-counting",
          relatedRouteLabel: "打开排列组合模型实验室",
        },
        {
          name: "相互独立事件与临界状态一步转移",
          textbookModule: "必修第二册 · 第十章 概率",
          coreIdea:
            "从 $2m$ 球到 $2m+1$ 球，甲“至少领先 $2$ 分”的事件只会因为恰好领先 $2$ 分且下一球失利而**掉出**，不会有新状态**进入**。",
          relatedRoute: "/probability-independence",
          relatedRouteLabel: "打开独立事件实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（分差翻译 → 胜球数）：甲比乙多 $2$ 分 $\\iff r-(n-r)\\ge 2\\iff 2r-n\\ge 2$，当 $n=2m$ 为偶数时临界点是 $r=m+1$。",
        "接口 2（奇偶一步转移 → 差分消项）：不要硬把 $p_{2m},p_{2m+1},p_{2m+2}$ 全展开成求和式！只看最后 $1$ 球如何让“领先 $2$ 分”和“领先 $1$ 分”互相跨越，直接写出 $p_{2m+1}-p_{2m}$。",
        "接口 3（对称抵消 → 符号判定）：把 $p$ 与 $q$ 的对称结构并在一起，利用 $C_{2m}^{m-1}=C_{2m}^{m+1}$ 提取公共因式 $p^m q^m(p-q)$，正负一眼明了。",
      ],
      disguises: [
        "奇偶障眼法：很多人看到 $p_k$ 就会想“每多打一球胜率大的人应该更有优势”，却没想到从偶数 $2m$ 到奇数 $2m+1$，因为不可能出现“领先 $1$ 分变 $2$ 分”，反而是 $p_{2m+1}-q_{2m+1}$ 变小！",
        "下标干扰：题目同时给出 $p_k,q_k$ 两个数列，其实 $q_k$ 完全是把 $p_k$ 中的 $p,q$ 互换，写完甲的转移式立刻抄出乙的。",
      ],
    },
    conditionTable: [
      {
        signal: "甲比乙至少多得 $2$ 分（$k=3,4$）",
        triggeredModel: "二项分布精确计数（列举胜球数 $r$）",
        hiddenTrap:
          "打 $3$ 球时甲胜 $2$ 球只领先 $1$ 分（$2-1=1<2$），只有全胜 $3$ 球才满足。",
        firstAction:
          "先写不等式 $r-(k-r)\\ge 2\\iff r\\ge\\frac{k+2}{2}$，得到 $k=3$ 时 $r=3$，$k=4$ 时 $r\\in\\{3,4\\}$。",
      },
      {
        signal: "$\\frac{p_4-p_3}{q_4-q_3}=4$ 且 $\\frac{1}{2}<p<1$",
        triggeredModel: "对称性 $q_k(p)=p_k(q)$ + 分式化简",
        hiddenTrap:
          "别把 $p_4-p_3$ 直接展开成四次多项式，先提公因式 $p^3$ 并代入 $1-p=q$。",
        firstAction:
          "写出 $p_4-p_3=3p^3q$ 与 $q_4-q_3=3q^3p$，约掉 $3pq$ 得 $\\frac{p^2}{q^2}=4$。",
      },
      {
        signal: "证明 $p_{2m+1}-q_{2m+1}<p_{2m}-q_{2m}$",
        triggeredModel: "临界状态一步转移（只看第 $2m+1$ 球）",
        hiddenTrap:
          "在 $2m$ 球后甲与乙的分差一定是**偶数**！所以不可能出现领先 $1$ 分，只会有“领先 $2$ 分输球掉出”。",
        firstAction:
          "记 $a_n(r)=C_n^r p^r q^{n-r}$，写下 $p_{2m+1}=p_{2m}-q\\,a_{2m}(m+1)$。",
      },
      {
        signal: "证明 $p_{2m}-q_{2m}<p_{2m+2}-q_{2m+2}$",
        triggeredModel: "从 $2m+1$ 再走一步到 $2m+2$ + 组合恒等式",
        hiddenTrap:
          "在 $2m+1$ 球后分差一定是**奇数**，故此时是“领先 $1$ 分赢球进入”，且与上一步组合合并需用 $C_{2m+1}^{m+1}=C_{2m}^{m+1}+C_{2m}^m$。",
        firstAction:
          "写下 $p_{2m+2}=p_{2m+1}+p\\,a_{2m+1}(m+1)$，代入上一步结论并按 $p-q$ 分组。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1)、(2) 问：精确计数并用对称性求 $p$",
        scorePoint: "约 7 分",
        derivation:
          "打完 $k$ 球甲比乙至少多得 $2$ 分，等价于甲胜球数 $r\\ge\\frac{k+2}{2}$。\n(1) 当 $k=3$ 时需 $r=3$，故 $p_3=p^3$；当 $k=4$ 时需 $r=3$ 或 $4$，故 $p_4=C_4^3 p^3(1-p)+p^4=4p^3-3p^4$。\n(2) 整理得 $p_4-p_3=3p^3-3p^4=3p^3q$。由甲乙对称性，把 $p,q$ 互换得 $q_4-q_3=3q^3p$。因 $p,q>0$，故 $\\frac{p_4-p_3}{q_4-q_3}=\\frac{p^2}{q^2}=4$，即 $\\frac{p}{1-p}=2$，解得 $p=\\frac{2}{3}$（满足 $\\frac{1}{2}<p<1$）。",
      },
      {
        id: "step-2",
        title: "第 (3) 问前半：奇偶分差的一步转移证左半不等式",
        scorePoint: "约 5 分",
        isDecisiveMove: true,
        motivation:
          "若把 $p_{2m}$ 和 $p_{2m+1}$ 硬写成冗长求和式，两个不同上标很难比较；但盯住第 $2m$ 球到第 $2m+1$ 球的瞬间变化，因为 $2m$ 球后分差必为偶数，甲绝不可能从“落后或平局”一步跳到“领先 $\\ge 2$ 分”，唯一变化是“刚好领先 $2$ 分且输掉下一球”，于是差值只剩一项！",
        derivation:
          "记 $a_n(r)=C_n^r p^r q^{n-r}$ 表示前 $n$ 球中甲恰好胜 $r$ 球的概率。前 $2m$ 球后甲乙分差为偶数，因此甲在 $2m+1$ 球后仍满足“至少领先 $2$ 分”，当且仅当：$2m$ 球后已至少领先 $2$ 分，且排除“恰好领先 $2$ 分（即甲胜 $m+1$ 球）并且第 $2m+1$ 球甲负”的情况。故\n$p_{2m+1}=p_{2m}-q\\,a_{2m}(m+1).$\n同理，乙在 $2m$ 球后恰好领先 $2$ 分等价于甲恰好胜 $m-1$ 球，故\n$q_{2m+1}=q_{2m}-p\\,a_{2m}(m-1).$\n两式相减并代入 $C_{2m}^{m-1}=C_{2m}^{m+1}$：\n$(p_{2m+1}-q_{2m+1})-(p_{2m}-q_{2m})=p\\,a_{2m}(m-1)-q\\,a_{2m}(m+1)$\n$=p\\cdot C_{2m}^{m-1}p^{m-1}q^{m+1}-q\\cdot C_{2m}^{m+1}p^{m+1}q^{m-1}=C_{2m}^{m+1}p^m q^m(q-p).$\n因为 $\\frac{1}{2}<p<1$ 且 $q=1-p<\\frac{1}{2}<p$，所以 $q-p<0$，故 $p_{2m+1}-q_{2m+1}<p_{2m}-q_{2m}$。",
      },
      {
        id: "step-3",
        title: "第 (3) 问后半：再转移一步并用组合恒等式证右半不等式",
        scorePoint: "约 5 分",
        isDecisiveMove: true,
        motivation:
          "继续盯住第 $2m+1$ 球到第 $2m+2$ 球：此时分差必为奇数，所以只会发生“刚好领先 $1$ 分且赢下下一球”而**新进入**达标区；把两步转移拼在一起后，$p^2-q^2=(p-q)(p+q)=p-q$ 自动提取公因式 $p-q$，再用帕斯卡（组合数）加法拆开即可。",
        derivation:
          "前 $2m+1$ 球后甲乙分差为奇数，要使第 $2m+2$ 球后甲至少领先 $2$ 分，除了保持原有达标状态，还新增“$2m+1$ 球后甲恰好领先 $1$ 分（即甲胜 $m+1$ 球）且第 $2m+2$ 球甲胜”。故\n$p_{2m+2}=p_{2m+1}+p\\,a_{2m+1}(m+1)=p_{2m}+p\\,a_{2m+1}(m+1)-q\\,a_{2m}(m+1).$\n同理，乙在 $2m+1$ 球后恰好领先 $1$ 分等价于甲胜 $m$ 球，故\n$q_{2m+2}=q_{2m}+q\\,a_{2m+1}(m)-p\\,a_{2m}(m-1).$\n注意到 $C_{2m+1}^m=C_{2m+1}^{m+1}$ 且 $C_{2m}^{m-1}=C_{2m}^{m+1}$，两式相减整理：\n$(p_{2m+2}-q_{2m+2})-(p_{2m}-q_{2m})=p^m q^m\\left[(p^2-q^2)C_{2m+1}^{m+1}-(p-q)C_{2m}^{m+1}\\right].$\n因为 $p+q=1$，所以 $p^2-q^2=p-q$，上式化简为\n$p^m q^m(p-q)\\left(C_{2m+1}^{m+1}-C_{2m}^{m+1}\\right)=p^m q^m(p-q)C_{2m}^m>0.$\n故 $p_{2m}-q_{2m}<p_{2m+2}-q_{2m+2}$，原双边不等式证毕。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-two-step-transition",
        title: "双球两步转移直推 $p_{2m+2}-q_{2m+2}$ 法（零组合拆分！）",
        perspective: "状态转移 · 极简消项",
        suitableFor: "all",
        keyIdea:
          "证右半不等式时跳过第 $2m+1$ 球，直接看第 $2m+1,2m+2$ 两球！只有平局连赢两球才会**新进入**达标区，只有领先 $2$ 分连输两球才会**掉出**；两式相减后 $C_{2m}^{m+1}$ 项竟然奇迹般全部归零！",
        derivation:
          "从第 $2m$ 球直接跃迁到第 $2m+2$ 球，考察甲的“至少领先 $2$ 分”事件变化（$2m$ 球后分差必为偶数）：\n- **新进入**：$2m$ 球后平分（甲胜 $m$ 球），且后两球全胜（概率 $p^2$）；\n- **掉出**：$2m$ 球后恰好领先 $2$ 分（甲胜 $m+1$ 球），且后两球全负（概率 $q^2$）。\n（其他任何分差与后两球组合均不会跨越 $2$ 分线！）故直接写出：\n$p_{2m+2}=p_{2m}+p^2 a_{2m}(m)-q^2 a_{2m}(m+1).$\n由对称性把 $p,q$ 互换并利用 $a_{2m}$ 中甲胜 $m-1$ 球等价于乙胜 $m+1$ 球：\n$q_{2m+2}=q_{2m}+q^2 a_{2m}(m)-p^2 a_{2m}(m-1).$\n两式相减并代入 $C_{2m}^{m-1}=C_{2m}^{m+1}$：\n$(p_{2m+2}-q_{2m+2})-(p_{2m}-q_{2m})=(p^2-q^2)C_{2m}^m p^m q^m+\\left[p^2 C_{2m}^{m-1}p^{m-1}q^{m+1}-q^2 C_{2m}^{m+1}p^{m+1}q^{m-1}\\right].$\n方括号内两项系数完全相等且符号相反，**瞬间抵消为零**！再由 $p+q=1$ 得：\n$(p_{2m+2}-q_{2m+2})-(p_{2m}-q_{2m})=(p-q)C_{2m}^m p^m q^m>0.$\n故 $p_{2m}-q_{2m}<p_{2m+2}-q_{2m+2}$，全题核心论证缩至三行！",
        prosAndCons:
          "不需要使用 $C_{2m+1}^{m+1}=C_{2m}^{m+1}+C_{2m}^m$ 拆项，直接两步转移后对称项全部归零，堪比满分神技！",
        visualLinks: [
          {
            label: "独立事件实验室",
            route: "/probability-independence",
            usageTip:
              "核对后两球全胜概率 $p^2$ 与全负概率 $q^2$ 的独立乘积计算。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "两步（双球）状态跨越转移",
              textbookModule:
                "必修第二册 · 独立事件 + 选择性必修第三册 · 二项分布",
              coreIdea:
                "一次观察两球可将分差变化限定在 $\\{-2,0,+2\\}$，直接锁定跨越 $2$ 分线的两种情形。",
              relatedRoute: "/probability-independence",
              relatedRouteLabel: "打开独立事件实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（跳过 $2m+1$ 球直接看 $2m\\to 2m+2$）：掉出项 $p^{m+1}q^{m+1}C_{2m}^{m+1}$ 正负完全对消！",
          ],
          disguises: [
            "注意核查 $2m$ 球后甲领先 $4$ 分或落后 $2$ 分时，打两球后是否会跨越“至少领先 $2$ 分”边界（都不会！）。",
          ],
        },
        conditionTable: [
          {
            signal: "从 $2m$ 球直跳 $2m+2$ 球（分差变化 $\\in\\{-2,0,+2\\}$）",
            triggeredModel: "边界进出法",
            hiddenTrap:
              "切勿漏检查分差为 $0$ 连赢两球（进入）与分差为 $+2$ 连输两球（掉出）。",
            firstAction: "写 $p_{2m+2}-p_{2m}=p^2 a_{2m}(m)-q^2 a_{2m}(m+1)$。",
          },
          {
            signal: "对称相减 $p_{2m+2}-q_{2m+2}$",
            triggeredModel: "对称抵消 + $p+q=1$",
            hiddenTrap:
              "注意 $p^2\\cdot p^{m-1}q^{m+1}=p^{m+1}q^{m+1}=q^2\\cdot p^{m+1}q^{m-1}$。",
            firstAction:
              "消掉 $C_{2m}^{m+1}$ 项，余下 $(p-q)C_{2m}^m p^m q^m>0$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "写出 $2m\\to 2m+2$ 的两步状态转移式",
            scorePoint: "两步跨越",
            isDecisiveMove: true,
            motivation:
              "一次性看两球使分差保持偶数，只剩平分连赢进入和领先 $2$ 分连输掉出两种跨越路径。",
            derivation:
              "$p_{2m+2}=p_{2m}+p^2 a_{2m}(m)-q^2 a_{2m}(m+1)$，$q_{2m+2}=q_{2m}+q^2 a_{2m}(m)-p^2 a_{2m}(m-1)$。",
          },
          {
            id: "alt-step-2",
            title: "两式相减完成零拆分抵消证毕",
            scorePoint: "神技收尾",
            derivation:
              "相减后 $C_{2m}^{m+1}$ 项完全归零，由 $p+q=1$ 得 $(p_{2m+2}-q_{2m+2})-(p_{2m}-q_{2m})=(p-q)C_{2m}^m p^m q^m>0$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "先把“甲比乙至少多得 $2$ 分”翻译成“打完 $k$ 球甲至少赢了几个球”：当 $k=3$ 和 $k=4$ 时，甲至少要赢几球？",
      },
      {
        level: 2,
        stage: "奇偶洞察",
        prompt:
          "打完 $2m$ 球后，甲乙分差只能是偶数（比如 $0,2,-2,4$）。如果再打第 $2m+1$ 球，甲有可能从“未达标”一步变成“领先 $\\ge 2$ 分”吗？只可能发生哪一种临界变化？",
      },
      {
        level: 3,
        stage: "合并消项",
        prompt:
          "写出 $p_{2m+1}=p_{2m}-q\\,a_{2m}(m+1)$ 与 $q_{2m+1}=q_{2m}-p\\,a_{2m}(m-1)$ 后，利用 $C_{2m}^{m-1}=C_{2m}^{m+1}$ 提取公因式 $p^m q^m$，看看括号里剩下的符号是什么？",
      },
      {
        level: 4,
        stage: "收尾恒等式",
        prompt:
          "再走一步写出 $p_{2m+2}-p_{2m+1}$ 与 $q_{2m+2}-q_{2m+1}$，合并时别忘了两个法宝：$p^2-q^2=(p-q)(p+q)=p-q$ 以及 $C_{2m+1}^{m+1}-C_{2m}^{m+1}=C_{2m}^m$。",
      },
    ],
    microVariant: {
      title: "把领先门槛从 2 分改为 3 分",
      statement:
        "若将条件中的“至少多得 $2$ 分”改为“至少多得 $3$ 分”，其余不变。",
      oralRequirement:
        "只需口述：此时从 $2m$ 球到 $2m+1$ 球，以及从 $2m+1$ 球到 $2m+2$ 球，哪一步只会发生“新进入达标区”、哪一步只会发生“掉出达标区”？",
      referenceApproach:
        "门槛为奇数 $3$ 时情况恰与原题对调：$2m$ 球（偶分差）到 $2m+1$ 球（奇分差）只能由领先 $2$ 分赢球“新进入”，故 $p_{2m+1}=p_{2m}+p\\,a_{2m}(m+1)$；而 $2m+1$ 球到 $2m+2$ 球只能由领先 $3$ 分输球“掉出”，故 $p_{2m+2}=p_{2m+1}-q\\,a_{2m+1}(m+2)$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道概率压轴题看起来有无穷多个变量，其实破题关键是抓住**奇偶分差的一步转移**。先热身：第 (1) 问中，打 $3$ 球和 $4$ 球甲至少比乙多得 $2$ 分，甲分别要赢几球？$p_3,p_4$ 是多少？",
    checkpoints: [
      {
        id: "q19-25b-cp-1",
        title: "精确计数求 p3 与 p4",
        prompt:
          "请写出 $p_3$ 和 $p_4$（用 $p$ 表示），再结合对称性算出 $\\frac{p_4-p_3}{q_4-q_3}=4$ 时 $p$ 的值。",
        expectedKeywords: ["p^3", "4p^3", "2/3", "3p^3q"],
        successFeedback:
          "完全正确！$p_4-p_3=3p^3q$，对称得 $q_4-q_3=3q^3p$，比值 $\\frac{p^2}{q^2}=4$ 立得 $p=\\frac{2}{3}$。",
        diagnostics: {
          missed_condition:
            "注意是“甲比乙至少多 $2$ 分”，$k=3$ 时甲赢 $2$ 球输 $1$ 球只多 $1$ 分，不算达标。",
          wrong_model:
            "第 (1)(2) 问直接用二项分布精确列举赢球数即可，还用不到递推。",
          tool_conversion_stuck:
            "设甲赢 $r$ 球、输 $k-r$ 球，列出 $r-(k-r)\\ge 2$，分别代 $k=3,4$ 看看 $r$ 取哪些整数？",
          calculation_slip:
            "检查 $p_4=4p^3(1-p)+p^4=4p^3-3p^4$，减去 $p_3=p^3$ 是 $3p^3(1-p)=3p^3q$，不是 $4p^3q$。",
        },
      },
      {
        id: "q19-25b-cp-2",
        title: "奇偶一步转移式",
        prompt:
          "设 $a_n(r)=C_n^r p^r q^{n-r}$。从第 $2m$ 球到第 $2m+1$ 球，为什么 $p_{2m+1}$ 比 $p_{2m}$ 小？差额恰好是哪一项？",
        expectedKeywords: ["q", "m+1", "a_{2m}", "偶数", "掉出", "输"],
        successFeedback:
          "非常透彻！偶数分差不可能一步增加到 $\\ge 2$，只可能由领先 $2$ 分输球掉出：$p_{2m+1}=p_{2m}-q\\,a_{2m}(m+1)$。",
        diagnostics: {
          missed_condition:
            "算一算 $2m$ 个球打完后甲乙得分差的奇偶性：若甲赢 $r$ 球，分差是 $2r-2m$，一定是偶数！",
          wrong_model:
            "别去展开 $p_{2m}$ 的整个求和式，只盯住“第 $2m+1$ 球刚打完那一瞬间”谁跨过了 $2$ 分这条线。",
          tool_conversion_stuck:
            "第 $2m$ 球后甲恰好领先 $2$ 分（即赢了 $m+1$ 球），第 $2m+1$ 球甲再输掉（概率 $q$）就会跌到领先 $1$ 分。把这个概率写出来？",
          calculation_slip:
            "注意甲恰好领先 $2$ 分时，甲赢的球数是 $m+1$（乙赢 $m-1$ 球，差为 $2$），所以是 $a_{2m}(m+1)$ 乘 $q$。",
        },
      },
      {
        id: "q19-25b-cp-3",
        title: "对称合并与组合恒等式",
        prompt:
          "用对称性写出 $q_{2m+1}$ 后做差，左边出现 $(q-p)$ 为什么小于 $0$？右边合并时用哪条组合恒等式收尾？",
        expectedKeywords: ["q-p", "p-q", "C_{2m}^{m}", "p+q=1", "组合", "正"],
        successFeedback:
          "完美收官！$p>\\frac{1}{2}>q$ 让左半为负；右半借助 $p^2-q^2=p-q$ 和 $C_{2m+1}^{m+1}-C_{2m}^{m+1}=C_{2m}^m$ 立得为正。",
        diagnostics: {
          missed_condition:
            "回头看题干括号里的范围：$\\frac{1}{2}<p<1$，所以 $q=1-p<\\frac{1}{2}<p$，$q-p<0$！",
          wrong_model:
            "不要拆成阶乘硬通分，利用 $C_{2m}^{m-1}=C_{2m}^{m+1}$ 和 $C_{2m+1}^{m}=C_{2m+1}^{m+1}$ 先合并同类项。",
          tool_conversion_stuck:
            "右半差值提完 $p^m q^m$ 后是 $(p^2-q^2)C_{2m+1}^{m+1}-(p-q)C_{2m}^{m+1}$，把 $p^2-q^2$ 用 $p+q=1$ 化简一下？",
          calculation_slip:
            "检查杨辉三角加法：$C_{2m}^{m+1}+C_{2m}^m=C_{2m+1}^{m+1}$，所以 $C_{2m+1}^{m+1}-C_{2m}^{m+1}=+C_{2m}^m>0$。",
        },
      },
    ],
    closingSummary: [
      "把“至少领先 $k$ 分”立刻翻译成胜球数的不等式，并先留意总球数决定分差的奇偶性。",
      "相邻两项 $p_{2m}$ 与 $p_{2m+1}$ 比较时，绝不展开长求和，只盯住临界状态一步跨越。",
      "对称结构下把 $p$ 与 $q$ 的转移式成对写出，善用 $p+q=1$ 与组合加法公式一步判正负。",
    ],
    variantQuestion:
      "如果把“至少多得 $2$ 分”改成“至少多得 $3$ 分”，请口述：从 $2m$ 球到 $2m+1$ 球，只会发生“新进入”还是“掉出”？",
  },
};
