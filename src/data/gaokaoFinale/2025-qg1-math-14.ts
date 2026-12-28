/**
 * @file src/data/gaokaoFinale/2025-qg1-math-14.ts
 * @description 2025 年全国一卷数学第 14 题（5 分，填空小压轴 · 指示变量期望线性性）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_14: FinaleProblem = {
  id: "2025-qg1-math-14",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 14,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "fill-blank",
  title: "有放回摸球被取到球种数的数学期望（分布列与指示变量）",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 指示变量期望",
  difficulty: 4,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 8 页",
  stem:
    "一个箱子里有 $5$ 个球，分别以 $1\\sim 5$ 标号，若有放回取三次，记至少取出一次的球的个数为 $X$，则 $E(X)=\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{61}{25}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并用两种独立方法验算：分布列法得 $\\frac{1+24+36}{25}=\\frac{61}{25}$；指示变量法得 $5\\left[1-(\\frac{4}{5})^3\\right]=\\frac{61}{25}$，完全一致。",
  deconstruction: {
    primaryMethodLabel: "指示变量期望线性性与分布列双法",
    visualLinks: [
      {
        label: "离散型分布与期望实验室",
        route: "/probability-distribution",
        usageTip: "验证分布列 $P(X=1,2,3)=\\frac{1}{25},\\frac{12}{25},\\frac{12}{25}$ 与期望 $\\frac{61}{25}$。",
        isDedicatedAnimation: false,
      },
      {
        label: "组合计数模型实验室",
        route: "/combinatorics-models",
        usageTip: "演练有放回摸球分类计数，防止漏乘因子 $2$。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "离散型随机变量分布列与期望",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "$X$ 可取 $1,2,3$，总有序结果数 $5^3=125$，数清每种取值的方案数并按 $E(X)=\\sum x_i P(X=x_i)$ 求解。",
          relatedRoute: "/probability-distribution",
          relatedRouteLabel: "打开离散型分布与期望实验室",
        },
        {
          name: "古典概型计数与排列组合模型",
          textbookModule: "选择性必修第三册 · 第六章 计数原理",
          coreIdea:
            "注意“有放回取三次”区分顺序：$X=2$ 时需“选 $2$ 种球 + 选哪种取两次 + 排位置”，共 $C_5^2\\cdot 2\\cdot C_3^2=60$ 种。",
          relatedRoute: "/combinatorics-models",
          relatedRouteLabel: "打开组合计数模型实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（整体计数 → 分布列校验）：算完 $P(X=1),P(X=2),P(X=3)$ 立刻检查分子之和 $5+60+60=125=5^3$。",
        "接口 2（球号拆分 → 期望线性性秒杀）：记指示变量 $X_i=1$（第 $i$ 号球至少被取一次，否则 $0$），则 $X=\\sum_{i=1}^5 X_i$，每个球 $3$ 次均未被取出的概率为 $\\left(\\frac{4}{5}\\right)^3=\\frac{64}{125}$，故 $E(X)=5\\left(1-\\frac{64}{125}\\right)=\\frac{61}{25}$！",
      ],
      disguises: [
        "计数易漏（分布列法）：算 $P(X=2)$ 时很多同学会漏掉“选哪一种球出现两次”的因子 $2$，算完记得把概率加起来验 $1$。",
      ],
    },
    conditionTable: [
      {
        signal: "有放回取 $3$ 次，至少取出一次的球的个数 $X$",
        triggeredModel: "指示变量法（首选）或分布列法",
        hiddenTrap: "有放回意味着各次独立且总数 $5^3=125$；算 $X=2$ 时千万别漏掉“哪号球出现 $2$ 次”的 $2$ 种选择。",
        firstAction: "先写单个球至少取到一次的概率 $1-\\left(\\frac{4}{5}\\right)^3=\\frac{61}{125}$，乘 $5$ 秒得答案，再用分布列复核。",
      },
      {
        signal: "求至少取出一次的球的个数 $X$ 的期望 $E(X)$",
        triggeredModel: "两点分布指示变量 + 期望线性性",
        hiddenTrap: "期望线性性 $E(\\sum X_i)=\\sum E(X_i)$ 无需各 $X_i$ 相互独立，不要因此犹豫。",
        firstAction: "对 $1\\sim 5$ 号球各设指示变量 $X_i$，先算单球至少取到一次的概率 $1-(\\frac{4}{5})^3$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "通法一：分布列精确计数法（带归一性核验）",
        scorePoint: "稳健通法",
        derivation:
          "$X$ 的可能取值为 $1,2,3$，总有序结果数为 $5^3=125$：\n- $X=1$（三次取同一球）：$P(X=1)=\\frac{5}{125}=\\frac{1}{25}$；\n- $X=2$（恰取到两种球）：选 $2$ 种球 $C_5^2=10$，选一种出现两次有 $2$ 种，安排位置 $C_3^2=3$，故 $P(X=2)=\\frac{10\\times 2\\times 3}{125}=\\frac{60}{125}=\\frac{12}{25}$；\n- $X=3$（三次取不同球）：$P(X=3)=\\frac{A_5^3}{125}=\\frac{60}{125}=\\frac{12}{25}$。\n校验：$\\frac{1+12+12}{25}=1$。故\n$E(X)=1\\times\\frac{1}{25}+2\\times\\frac{12}{25}+3\\times\\frac{12}{25}=\\frac{61}{25}.$",
      },
      {
        id: "step-2",
        title: "通法二：两点分布指示变量期望线性性秒杀",
        scorePoint: "胜负手妙解",
        isDecisiveMove: true,
        motivation:
          "哪怕把“取 $3$ 次”改成“取 $10$ 次”，分布列法会瞬间爆炸；但把 $X$ 按球号拆成 $5$ 个“$0$-$1$”变量 $X_i$（取到记 $1$），每个球没被取到的概率就是 $\\left(\\frac{4}{5}\\right)^k$，一行直接秒杀！",
        derivation:
          "对 $i=1,2,3,4,5$，定义指示变量 $X_i=\\begin{cases}1,&\\text{第 }i\\text{ 号球至少被取出一次},\\\\0,&\\text{第 }i\\text{ 号球三次均未被取出}.\\end{cases}$\n则 $X=X_1+X_2+X_3+X_4+X_5$。每次未取到第 $i$ 号球的概率为 $\\frac{4}{5}$，故\n$E(X_i)=P(X_i=1)=1-\\left(\\frac{4}{5}\\right)^3=1-\\frac{64}{125}=\\frac{61}{125}.$\n由期望的线性性（无需各 $X_i$ 独立）得：\n$E(X)=\\sum_{i=1}^5 E(X_i)=5\\times\\frac{61}{125}=\\frac{61}{25}.$",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-complement-check",
        title: "对立事件互补校验分布列法",
        perspective: "正难则反 · 零漏计计数",
        suitableFor: "all",
        keyIdea:
          "分布列中 $X=2$ 最容易漏算因子 $2$！改用先算极简单的 $P(X=1)=\\frac{5}{125}$ 与 $P(X=3)=\\frac{A_5^3}{125}$，再用 $1-P(X=1)-P(X=3)$ 反向锁定 $P(X=2)$！",
        derivation:
          "$X$ 仅可能取 $1,2,3$，总有序结果数为 $5^3=125$。\n- $X=1$（全同）：$P(X=1)=\\frac{5}{125}=\\frac{1}{25}$；\n- $X=3$（全异）：$P(X=3)=\\frac{5\\times 4\\times 3}{125}=\\frac{12}{25}$；\n- 由归一性直接得 $P(X=2)=1-\\frac{1}{25}-\\frac{12}{25}=\\frac{12}{25}$！\n于是：\n$E(X)=1\\times\\frac{1}{25}+2\\times\\frac{12}{25}+3\\times\\frac{12}{25}=\\frac{1+24+36}{25}=\\frac{61}{25}.$",
        prosAndCons: "彻底避开“选哪号球出现两次”的计数陷阱，最适合作为考场双保险复核。",
        visualLinks: [
          {
            label: "离散型分布与期望实验室",
            route: "/probability-distribution",
            usageTip: "直观确认概率之和为 $1$ 并读出期望重心 $\\frac{61}{25}=2.44$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "分布列归一性 $P(X=1)+P(X=2)+P(X=3)=1$",
              textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
              coreIdea: "算出两头最简单取值后，中间最复杂取值直接用 $1$ 减出。",
              relatedRoute: "/probability-distribution",
              relatedRouteLabel: "打开分布列与期望实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（归一减法 → 防漏乘 2）：免除 $C_5^2\\cdot 2\\cdot C_3^2$ 容易漏因子 $2$ 的风险。",
          ],
          disguises: [
            "注意分母必须是 $5^3=125$（有放回且区分顺序），不是 $C_5^3$。",
          ],
        },
        conditionTable: [
          {
            signal: "有放回取 $3$ 次，总情况数 $5^3=125$",
            triggeredModel: "古典概型先算两端 $X=1,3$",
            hiddenTrap: "$X=3$ 是排列 $A_5^3=60$ 而非组合 $C_5^3=10$。",
            firstAction: "算出 $P(X=1)=\\frac{1}{25}$ 与 $P(X=3)=\\frac{12}{25}$。",
          },
          {
            signal: "避免直接硬数 $X=2$",
            triggeredModel: "互补法 $1-P(X=1)-P(X=3)$",
            hiddenTrap: "检查三者之和是否严格为 $1$。",
            firstAction: "得 $P(X=2)=\\frac{12}{25}$ 并求加权平均 $\\frac{61}{25}$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "先算最简单的两端概率 $P(X=1)$ 与 $P(X=3)$",
            scorePoint: "稳健计数",
            derivation:
              "$P(X=1)=\\frac{5}{125}=\\frac{1}{25}$，$P(X=3)=\\frac{A_5^3}{125}=\\frac{60}{125}=\\frac{12}{25}$。",
          },
          {
            id: "alt-step-2",
            title: "利用归一性反求 $P(X=2)$ 并计算期望",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "避开最易出错的 $X=2$ 分类计数，直接用 $1$ 减去两端概率防漏计！",
            derivation:
              "$P(X=2)=1-\\frac{1}{25}-\\frac{12}{25}=\\frac{12}{25}$，故 $E(X)=\\frac{1+24+36}{25}=\\frac{61}{25}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "方法一（分布列）",
        prompt:
          "$X$ 只能取 $1,2,3$，总情况数 $5^3=125$。算完 $P(X=1)$ 和 $P(X=3)$ 后，直接用 $1$ 减去两者就能防坑得到 $P(X=2)$！",
      },
      {
        level: 2,
        stage: "方法二（秒杀视角）",
        prompt:
          "换个角度只盯住 $1$ 号球：有放回取 $3$ 次，它**一次也没被抽中**的概率是多少？所以它被至少抽中一次的概率是多少？",
      },
      {
        level: 3,
        stage: "收尾合并",
        prompt:
          "把 $5$ 个球的期望相加，为什么不需要考虑它们之间是否相互独立？",
      },
    ],
    microVariant: {
      title: "推广为有放回取 4 次",
      statement:
        "仍为 $5$ 个标号球，把“有放回取三次”改为“有放回取四次”。",
      oralRequirement:
        "只需口述：用指示变量法写出的 $E(X)$ 表达式是什么？（不必硬算小数）",
      referenceApproach:
        "每个球 $4$ 次均未被取出的概率为 $\\left(\\frac{4}{5}\\right)^4$，故 $E(X)=5\\left[1-\\left(\\frac{4}{5}\\right)^4\\right]$。",
    },
  },
  coachScript: {
    openingMessage:
      "这道填空小压轴有两种解法：分布列法稳健，指示变量法 $5$ 秒秒杀！我们先玩秒杀视角：只盯住 $1$ 号球，有放回取 $3$ 次，它**至少被取出一次**的概率是多少？",
    checkpoints: [
      {
        id: "q14-25a-cp-1",
        title: "单个球被取到概率",
        prompt:
          "只看 $1$ 号球，三次有放回抽取中它至少被取到一次的概率是多少？",
        expectedKeywords: ["61/125", "1-(4/5)^3", "64/125"],
        successFeedback: "秒对！一次都没被取到是 $\\left(\\frac{4}{5}\\right)^3=\\frac{64}{125}$，所以至少取到一次是 $\\frac{61}{125}$！",
        diagnostics: {
          missed_condition:
            "注意是**有放回**抽取，所以每次不取到 $1$ 号球的概率都是 $\\frac{4}{5}$。",
          wrong_model:
            "正难则反：用 $1$ 减去“$3$ 次都没取到 $1$ 号球”的概率。",
          tool_conversion_stuck:
            "每次没取到概率 $\\frac{4}{5}$，连续 $3$ 次都没取到是 $\\left(\\frac{4}{5}\\right)^3$。再用 $1$ 减？",
          calculation_slip:
            "$4^3=64$，$5^3=125$，$1-\\frac{64}{125}=\\frac{61}{125}$。",
        },
      },
      {
        id: "q14-25a-cp-2",
        title: "期望线性性秒得答案",
        prompt:
          "把 $5$ 个球的指示变量期望相加，最终 $E(X)$ 是多少？",
        expectedKeywords: ["61/25", "5*61/125"],
        successFeedback: "通关！$5\\times\\frac{61}{125}=\\frac{61}{25}$，而且分布列法也算得完全一致！",
        diagnostics: {
          missed_condition:
            "箱子里一共有 $5$ 个对称的球，所以 $X=X_1+X_2+X_3+X_4+X_5$。",
          wrong_model:
            "期望的可加性不需要各变量相互独立，直接把 $5$ 个相同期望相加！",
          tool_conversion_stuck:
            "计算 $5\\times\\frac{61}{125}$，约掉公因数 $5$ 得到什么？",
          calculation_slip:
            "$125\\div 5=25$，答案是 $\\frac{61}{25}$。",
        },
      },
    ],
    closingSummary: [
      "遇“至少被取到一次的不同球数”期望，首选指示变量法 $E(X)=n\\left[1-\\left(\\frac{n-1}{n}\\right)^k\\right]$。",
      "期望线性性 $E(\\sum X_i)=\\sum E(X_i)$ 永远成立，不要求各指示变量独立。",
      "若用分布列法复核，算完立刻检查所有概率之和是否等于 $1$。",
    ],
    variantQuestion:
      "如果改成有放回取 $4$ 次，请口述 $E(X)$ 的表达式是什么？",
  },
};
