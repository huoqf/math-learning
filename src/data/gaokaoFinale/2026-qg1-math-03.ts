/**
 * @file src/data/gaokaoFinale/2026-qg1-math-03.ts
 * @description 2026 年全国一卷数学第 3 题（5 分，单选题 · 诱导公式与集合交集）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_03: FinaleProblem = {
  id: "2026-qg1-math-03",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 3,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "single-choice",
  title: "特殊角三角函数诱导求值与集合交集",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 诱导公式与集合",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 1 页",
  stem: [
    "已知集合 $A=\\left\\{\\sin\\frac{7\\pi}{6},\\cos\\frac{5\\pi}{3},\\tan\\frac{5\\pi}{4}\\right\\}$，$B=\\left\\{-\\frac{\\sqrt{3}}{2},-\\frac{1}{2},1\\right\\}$，则 $A\\cap B=$（ ）",
    "A. $\\left\\{-\\frac{\\sqrt{3}}{2},-\\frac{1}{2}\\right\\}$　　B. $\\left\\{-\\frac{\\sqrt{3}}{2},1\\right\\}$　　C. $\\left\\{-\\frac{1}{2},1\\right\\}$　　D. $\\left\\{-\\frac{\\sqrt{3}}{2},-\\frac{1}{2},1\\right\\}$",
  ].join("\n"),
  officialAnswer: "C. $\\left\\{-\\frac{1}{2},1\\right\\}$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过《核心卷》原页与本地 PDF 交叉核对并独立验算：$A=\\left\\{-\\frac{1}{2},\\frac{1}{2},1\\right\\}$，与 $B$ 取交集得 $\\left\\{-\\frac{1}{2},1\\right\\}$，选 C。",
  deconstruction: {
    primaryMethodLabel: "诱导公式逐项求值法",
    visualLinks: [
      {
        route: "/trig-lines",
        label: "三角函数线与单位圆实验室",
        usageTip: "在单位圆上旋转到 $\\frac{7\\pi}{6},\\frac{5\\pi}{3},\\frac{5\\pi}{4}$，一眼读出有向线段正负与数值。",
      },
      {
        route: "/trig-identity",
        label: "诱导公式实验室",
        usageTip: "对比不同象限角与第一象限参考角的正负对称关系。",
      },
      {
        route: "/set",
        label: "集合与韦恩图实验室",
        usageTip: "直观验证两个集合的交集元素筛选。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "三角函数诱导公式与象限符号",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "利用“奇变偶不变，符号看象限”化为锐角三角函数求值：第三象限正弦负、正切正，第四象限余弦正。",
          relatedRoute: "/trig-identity",
          relatedRouteLabel: "打开诱导公式与三角恒等式实验室",
        },
        {
          name: "集合的交集运算",
          textbookModule: "必修第一册 · 第一章 集合与常用逻辑用语",
          coreIdea:
            "交集 $A\\cap B$ 由同时属于 $A$ 与 $B$ 的所有元素组成。",
          relatedRoute: "/set",
          relatedRouteLabel: "打开集合与韦恩图实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（三角求值 → 列举集合）：先把 $A$ 的三个元素逐一化成精确数值，再与 $B$ 比对公共元素。",
      ],
      disguises: [
        "符号干扰：$\\cos\\frac{5\\pi}{3}=\\frac{1}{2}$ 而非 $-\\frac{1}{2}$；$\\sin\\frac{7\\pi}{6}=-\\frac{1}{2}$ 而非 $-\\frac{\\sqrt{3}}{2}$。",
      ],
    },
    conditionTable: [
      {
        signal: "$\\sin\\frac{7\\pi}{6},\\,\\cos\\frac{5\\pi}{3},\\,\\tan\\frac{5\\pi}{4}$",
        triggeredModel: "诱导公式求值",
        hiddenTrap: "三个角分别在第三、第四、第三象限，切勿把正余弦象限符号记反。",
        firstAction: "写成 $\\sin\\left(\\pi+\\frac{\\pi}{6}\\right),\\,\\cos\\left(2\\pi-\\frac{\\pi}{3}\\right),\\,\\tan\\left(\\pi+\\frac{\\pi}{4}\\right)$ 逐个算出。",
      },
      {
        signal: "求 $A\\cap B$",
        triggeredModel: "公共元素筛选",
        hiddenTrap: "注意 $\\frac{1}{2}\\notin B$，不要误把 $-\\frac{1}{2}$ 和 $\\frac{1}{2}$ 当成同一个数。",
        firstAction: "比对 $A=\\left\\{-\\frac{1}{2},\\frac{1}{2},1\\right\\}$ 与 $B=\\left\\{-\\frac{\\sqrt{3}}{2},-\\frac{1}{2},1\\right\\}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "用诱导公式求出集合 $A$ 的全部元素",
        scorePoint: "三角化简",
        derivation:
          "$\\sin\\frac{7\\pi}{6}=\\sin\\left(\\pi+\\frac{\\pi}{6}\\right)=-\\sin\\frac{\\pi}{6}=-\\frac{1}{2}$；\n$\\cos\\frac{5\\pi}{3}=\\cos\\left(2\\pi-\\frac{\\pi}{3}\\right)=\\cos\\frac{\\pi}{3}=\\frac{1}{2}$；\n$\\tan\\frac{5\\pi}{4}=\\tan\\left(\\pi+\\frac{\\pi}{4}\\right)=\\tan\\frac{\\pi}{4}=1$。\n因此 $A=\\left\\{-\\frac{1}{2},\\frac{1}{2},1\\right\\}$。",
      },
      {
        id: "step-2",
        title: "取 $A$ 与 $B$ 的交集",
        scorePoint: "集合运算",
        isDecisiveMove: true,
        motivation:
          "将三角式显式写成具体有理数后，直接找出同时出现在两个花括号里的元素即可。",
        derivation:
          "因为 $B=\\left\\{-\\frac{\\sqrt{3}}{2},-\\frac{1}{2},1\\right\\}$，所以 $A\\cap B=\\left\\{-\\frac{1}{2},1\\right\\}$。选 C。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "锐角参考角特征排除法",
        perspective: "单位圆与选项排除",
        suitableFor: "objective-fast",
        timeSavingNote: "约 5 秒直接排掉 A、B、D，连象限正负号都不用算。",
        keyIdea: "只看绝对值对应的锐角特征：含 $\\sqrt{3}$ 的数值不可能由这三项生成。",
        derivation:
          "三个角的锐角参考角依次为 $\\frac{\\pi}{6},\\,\\frac{\\pi}{3},\\,\\frac{\\pi}{4}$，对应的正弦、余弦、正切绝对值分别为 $\\frac{1}{2},\\,\\frac{1}{2},\\,1$。因此集合 $A$ 中绝对不可能出现 $-\\frac{\\sqrt{3}}{2}$。扫视选项 A、B、D 均含有 $-\\frac{\\sqrt{3}}{2}$，全部排除，立选 C。",
        prosAndCons:
          "优势是极快且完全避开象限符号失误；边界是仅适用于选项存在显著特征差异的选择题，填空/大题仍需完整写出诱导公式。",
        onion: {
          baseModels: [
            {
              name: "单位圆特殊角参考角对称性",
              textbookModule: "必修第一册 · 第五章 三角函数的概念",
              coreIdea: "角与坐标轴夹成的锐角参考角唯一决定三角函数值的绝对值。",
              relatedRoute: "/trig-lines",
              relatedRouteLabel: "打开单位圆与三角函数线实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（无理特征 $\\sqrt{3}$ → 排除法）：只比对绝对值是否可能含 $\\sqrt{3}$，瞬间砍掉 A、B、D。",
          ],
          disguises: [
            "负号干扰：很多同学把时间花在判断三个象限符号上，其实选项里 $-\\frac{\\sqrt{3}}{2}$ 的绝对值本身就不可能出现。",
          ],
        },
        conditionTable: [
          {
            signal: "选项 A、B、D 均含有 $-\\frac{\\sqrt{3}}{2}$",
            triggeredModel: "特殊角绝对值特征排除",
            hiddenTrap: "切记 $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$ 而 $\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2}$，不要记混。",
            firstAction: "检查集合 $A$ 的三项绝对值中是否含 $\\frac{\\sqrt{3}}{2}$。",
          },
          {
            signal: "$\\sin\\frac{7\\pi}{6},\\,\\cos\\frac{5\\pi}{3},\\,\\tan\\frac{5\\pi}{4}$",
            triggeredModel: "锐角参考角 $\\frac{\\pi}{6},\\frac{\\pi}{3},\\frac{\\pi}{4}$",
            hiddenTrap: "只要确认三项绝对值为 $\\frac{1}{2},\\frac{1}{2},1$，符号甚至不必再算。",
            firstAction: "排除含 $-\\frac{\\sqrt{3}}{2}$ 的三项，直接锁定 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "提取三项三角函数的锐角参考角与绝对值",
            scorePoint: "特征提取",
            isDecisiveMove: true,
            motivation: "观察选项结构发现 A、B、D 都带着同一个无理数 $-\\frac{\\sqrt{3}}{2}$，先查绝对值比逐个判符号快得多。",
            derivation:
              "$\\left|\\sin\\frac{7\\pi}{6}\\right|=\\sin\\frac{\\pi}{6}=\\frac{1}{2}$，$\\left|\\cos\\frac{5\\pi}{3}\\right|=\\cos\\frac{\\pi}{3}=\\frac{1}{2}$，$\\left|\\tan\\frac{5\\pi}{4}\\right|=\\tan\\frac{\\pi}{4}=1$。",
          },
          {
            id: "alt1-step-2",
            title: "一刀排除含无理数干扰的三个选项",
            scorePoint: "秒杀收尾",
            derivation:
              "集合 $A$ 的元素绝不可能为 $-\\frac{\\sqrt{3}}{2}$，因此 $-\\frac{\\sqrt{3}}{2}\\notin A\\cap B$。排除 A、B、D，立选 C。",
          },
        ],
        visualLinks: [
          {
            route: "/trig-lines",
            label: "三角函数线与单位圆实验室",
            usageTip: "拖动单位圆动点比较 $\\frac{\\pi}{6}$ 正弦与 $\\frac{\\pi}{3}$ 余弦的投影长度均为 $\\frac{1}{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "角度拆解",
        prompt: "把 $\\frac{7\\pi}{6},\\frac{5\\pi}{3},\\frac{5\\pi}{4}$ 分别写成 $\\pi+\\alpha$ 或 $2\\pi-\\alpha$ 的形式。",
      },
      {
        level: 2,
        stage: "象限判号",
        prompt: "分别确认第三象限 $\\sin$、第四象限 $\\cos$、第三象限 $\\tan$ 的正负号，算出集合 $A$。",
      },
      {
        level: 3,
        stage: "快速复核",
        prompt: "集合 $A$ 里有可能出现 $-\\frac{\\sqrt{3}}{2}$ 吗？据此核对 $A\\cap B$。",
      },
    ],
    microVariant: {
      title: "将 $\\sin\\frac{7\\pi}{6}$ 改为 $\\cos\\frac{7\\pi}{6}$",
      statement:
        "若把集合 $A$ 中的第一个元素改为 $\\cos\\frac{7\\pi}{6}$，其余不变。",
      oralRequirement: "只需口述：此时 $A\\cap B$ 会变成哪个集合？",
      referenceApproach:
        "$\\cos\\frac{7\\pi}{6}=-\\frac{\\sqrt{3}}{2}$，此时 $A=\\left\\{-\\frac{\\sqrt{3}}{2},\\frac{1}{2},1\\right\\}$，故 $A\\cap B=\\left\\{-\\frac{\\sqrt{3}}{2},1\\right\\}$。",
    },
  },
  coachScript: {
    openingMessage:
      "先偷个懒观察选项：A、B、D 里都有 $-\\frac{\\sqrt{3}}{2}$，它有可能出现在集合 $A$ 里吗？再逐一算出 $A$ 的三个元素验证一下。",
    checkpoints: [
      {
        id: "q03-26a-cp-1",
        title: "计算集合 A",
        prompt: "用诱导公式分别算出 $\\sin\\frac{7\\pi}{6},\\cos\\frac{5\\pi}{3},\\tan\\frac{5\\pi}{4}$ 并写出 $A\\cap B$。",
        expectedKeywords: ["-1/2", "1/2", "1", "C"],
        successFeedback: "通关！$A=\\left\\{-\\frac{1}{2},\\frac{1}{2},1\\right\\}$，$A\\cap B=\\left\\{-\\frac{1}{2},1\\right\\}$，选 C！",
        diagnostics: {
          missed_condition: "注意是求交集 $A\\cap B$（公共元素），不是并集。",
          wrong_model: "使用诱导公式 $\\sin(\\pi+\\alpha)=-\\sin\\alpha$、$\\cos(2\\pi-\\alpha)=\\cos\\alpha$、$\\tan(\\pi+\\alpha)=\\tan\\alpha$。",
          tool_conversion_stuck: "三个锐角参考角是 $\\frac{\\pi}{6},\\frac{\\pi}{3},\\frac{\\pi}{4}$，先写出绝对值再定正负。",
          calculation_slip: "第四象限余弦为正，所以 $\\cos\\frac{5\\pi}{3}=+\\frac{1}{2}$。",
        },
      },
    ],
    closingSummary: [
      "诱导公式牢记“奇变偶不变，符号看象限”，先写 $\\pi\\pm\\alpha$ 或 $2\\pi-\\alpha$ 最稳。",
      "选择题遇到含无理数干扰项，先看绝对值特征常常 5 秒排除三项。",
      "算完集合元素后一定要再对一遍符号，避免把 $\\frac{1}{2}$ 和 $-\\frac{1}{2}$ 看混。",
    ],
    variantQuestion:
      "如果把 $\\sin\\frac{7\\pi}{6}$ 改成 $\\cos\\frac{7\\pi}{6}$，请口述新的交集 $A\\cap B$ 是什么？",
  },
};
