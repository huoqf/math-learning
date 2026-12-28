/**
 * @file src/data/gaokaoFinale/2026-qg2-math-01.ts
 * @description 2026 年全国二卷数学第 1 题（5 分，单选题 · 复数平方运算）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_01: FinaleProblem = {
  id: "2026-qg2-math-01",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 1,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "复数的完全平方展开与几何模长辐角核验",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 复数运算",
  difficulty: 1,
  textbookVersion: "2019 版人教 A 版 · 必修第二册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "$(1-3i)^2=$（ ）",
    "A. $-8+6i$　　B. $-8-6i$　　C. $8+6i$　　D. $8-6i$",
  ].join("\n"),
  officialAnswer: "B. $-8-6i$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 1 页交叉核对：$(1-3i)^2=1-6i+9i^2=-8-6i$，选 B。",
  deconstruction: {
    primaryMethodLabel: "代数展开法（完全平方公式）",
    visualLinks: [
      {
        label: "复数几何意义实验室",
        route: "/complex-geometric",
        usageTip: "在复平面上观察 $1-3i$ 平方后的模长平方与象限旋转位置。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "复数乘法与虚数单位性质",
          textbookModule: "必修第二册 · 第七章 复数",
          coreIdea:
            "套用完全平方公式 $(a-b)^2=a^2-2ab+b^2$，并牢记 $i^2=-1$ 合并实部与虚部。",
          relatedRoute: "/complex-geometric",
          relatedRouteLabel: "打开复数几何意义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（展开 → 合并）：$(1-3i)^2=1-6i+9i^2$，用 $i^2=-1$ 把 $9i^2$ 转化为实数 $-9$，再与 $1$ 合并。",
      ],
      disguises: [
        "符号易错：部分同学把 $(3i)^2$ 写成 $+9$ 而漏掉 $i^2=-1$，导致实部误算为 $10$ 或 $8$。",
      ],
    },
    conditionTable: [
      {
        signal: "计算 $(1-3i)^2$",
        triggeredModel: "完全平方公式 + $i^2=-1$",
        hiddenTrap: "中间项 $-2\\cdot 1\\cdot 3i=-6i$ 带负号，平方项 $9i^2=-9$ 也是负数。",
        firstAction: "先展开三项 $1-6i+9i^2$，再把 $9i^2$ 替换为 $-9$。",
      },
      {
        signal: "四个选项实部与虚部仅正负号不同",
        triggeredModel: "实部、虚部符号双校验",
        hiddenTrap: "实部 $1-9=-8<0$、虚部 $-6<0$，均在第三象限。",
        firstAction: "直接锁死实部为负且虚部为负的选项 B。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "套用完全平方公式展开",
        scorePoint: "基础计算",
        derivation:
          "$(1-3i)^2=1^2-2\\cdot 1\\cdot 3i+(3i)^2=1-6i+9i^2.$",
      },
      {
        id: "step-2",
        title: "代入 $i^2=-1$ 合并实部与虚部",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "复数化简的收尾永远是把所有 $i^2$ 降成 $-1$，让实部与虚部彻底分离并对比选项符号。",
        derivation:
          "$1-6i+9(-1)=1-9-6i=-8-6i.$\n对照选项，实部 $-8$、虚部 $-6$，选 B。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-geom",
        title: "复平面象限旋转与模长核验法",
        perspective: "数形结合 · 几何旋转",
        suitableFor: "objective-fast",
        keyIdea:
          "$1-3i$ 位于第四象限且实部绝对值小于虚部绝对值，辐角在 $\\left(-\\frac{\\pi}{2},-\\frac{\\pi}{4}\\right)$，平方后辐角加倍落入第三象限 $\\left(-\\pi,-\\frac{\\pi}{2}\\right)$！",
        derivation:
          "点 $Z(1,-3)$ 位于第四象限，因 $|-3|>1$，其辐角 $\\theta\\in\\left(-\\frac{\\pi}{2},-\\frac{\\pi}{4}\\right)$。平方相当于模长平方（$|Z^2|=10$）且辐角翻倍为 $2\\theta\\in\\left(-\\pi,-\\frac{\\pi}{2}\\right)$，必落入第三象限（实部 $<0$，虚部 $<0$）。选项中仅 B（$-8-6i$）在第三象限，直接锁定 B！",
        prosAndCons: "零计算防符号失误，适合作为考场 3 秒交叉验算。",
        visualLinks: [
          {
            label: "复数几何意义实验室",
            route: "/complex-geometric",
            usageTip: "直观旋转复向量验证平方后的象限位置。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "复数乘法的旋转伸缩几何意义",
              textbookModule: "必修第二册 · 第七章 复数",
              coreIdea: "两个复数相乘，模长相乘、辐角相加；平方即模长平方、辐角加倍。",
              relatedRoute: "/complex-geometric",
              relatedRouteLabel: "打开复数几何意义实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（第四象限陡峭角 → 翻倍落第三象限）：比较实虚部绝对值判断角与 $-\\frac{\\pi}{4}$ 的大小。",
          ],
          disguises: [
            "若只看第四象限而未对比 $1$ 与 $3$，无法区分第二与第三象限。",
          ],
        },
        conditionTable: [
          {
            signal: "四个选项分别为 $(\\pm 8,\\pm 6)$，恰分布于四个象限",
            triggeredModel: "辐角翻倍定象限",
            hiddenTrap: "必须比较 $|a|=1$ 与 $|b|=3$，确认角在 $\\left(-\\frac{\\pi}{2},-\\frac{\\pi}{4}\\right)$。",
            firstAction: "在脑中标出 $(1,-3)$，将它与 $x$ 轴正方向的夹角翻倍。",
          },
          {
            signal: "模长校验 $|(1-3i)^2|=1^2+(-3)^2=10$",
            triggeredModel: "勾股数 $6,8,10$ 验算",
            hiddenTrap: "四选项模长均为 $10$，所以定象限才是区分关键。",
            firstAction: "锁定第三象限（实部负、虚部负），选 B。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "定位 $1-3i$ 的辐角区间",
            scorePoint: "几何观察",
            isDecisiveMove: true,
            motivation:
              "看到四个选项恰好落在四个不同象限，只需确定平方后落在哪一象限，无需算出具体系数！",
            derivation:
              "复数 $1-3i$ 对应点 $(1,-3)$，在第四象限且 $3>1$，故主辐角 $\\theta\\in\\left(-\\frac{\\pi}{2},-\\frac{\\pi}{4}\\right)$。",
          },
          {
            id: "alt-step-2",
            title: "辐角翻倍锁定第三象限选项 B",
            scorePoint: "秒杀判断",
            derivation:
              "平方后辐角变为 $2\\theta\\in\\left(-\\pi,-\\frac{\\pi}{2}\\right)$，位于第三象限，实部与虚部均为负。唯一满足的选项为 B（$-8-6i$）。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "展开公式",
        prompt: "按 $(a-b)^2=a^2-2ab+b^2$ 展开 $(1-3i)^2$，注意 $i^2$ 等于多少？",
      },
      {
        level: 2,
        stage: "象限复核",
        prompt: "复数 $1-3i$ 位于第四象限且靠近负虚轴，它的平方会转到第几象限？",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "改为计算 $(3-i)^2$",
      statement: "将题干改为 $(3-i)^2$。",
      oralRequirement: "只需口述：它的实部和虚部正负号是什么？落在第几象限？",
      referenceApproach:
        "$(3-i)^2=9-6i-1=8-6i$，实正虚负，仍在第四象限（因为 $3>1$，辐角翻倍后未越过 $-\\frac{\\pi}{2}$）。",
    },
  },
  coachScript: {
    openingMessage: "送分题稳拿！先用完全平方公式展开 $(1-3i)^2$，记住 $i^2=-1$，合并后等于多少？",
    checkpoints: [
      {
        id: "q01-26b-cp-1",
        title: "完全平方展开并化简",
        prompt: "写出 $(1-3i)^2$ 的最终结果及对应选项。",
        expectedKeywords: ["-8-6i", "B"],
        successFeedback: "稳稳拿下！实部 $1-9=-8$，虚部 $-6$，选 B！",
        diagnostics: {
          missed_condition: "别漏了 $i^2=-1$，$(3i)^2=9i^2=-9$。",
          wrong_model: "套用 $(a-b)^2=a^2-2ab+b^2$ 展开三项。",
          tool_conversion_stuck: "先写出 $1-6i+9i^2$，再把 $9i^2$ 改成 $-9$。",
          calculation_slip: "实部是 $1-9=-8$，虚部是 $-2\\cdot 1\\cdot 3=-6$。",
        },
      },
    ],
    closingSummary: [
      "复数平方永远记住 $(a+bi)^2=(a^2-b^2)+2abi$。",
      "若选项刚好分布在四个象限，可用辐角翻倍快速复核正负号。",
      "注意检查虚部系数是否带负号，避免低级笔误。",
    ],
    variantQuestion: "如果是 $(3-i)^2$，请口述它落在第几象限？",
  },
};
