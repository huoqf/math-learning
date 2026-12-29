/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-09.ts
 * @description 2024 年新课标 I 卷数学第 9 题（6 分，多选题 · 正态分布）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_09: FinaleProblem = {
  id: "2024-xkb1-math-09",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 9,
  totalScore: 6,
  category: "objective-regular",
  questionFormat: "multi-choice",
  title: "正态分布对称性与 1σ 区间概率大小对比",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 正态分布",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 2 页",
  stem: [
    "为了解推动出口后的亩收入（单位：万元）情况，从该种植区抽取样本，得到推动出口后亩收入的样本均值 $\\bar{x}=2.1$，样本方差 $s^2=0.01$。已知该种植区以往的亩收入 $X$ 服从正态分布 $N(1.8,0.1^2)$，假设推动出口后的亩收入 $Y$ 服从正态分布 $N(\\bar{x},s^2)$，则（ ）（若随机变量 $Z$ 服从正态分布 $N(\\mu,\\sigma^2)$，$P(Z<\\mu+\\sigma)\\approx 0.8413$）",
    "A. $P(X>2)>0.2$",
    "B. $P(X>2)<0.5$",
    "C. $P(Y>2)>0.5$",
    "D. $P(Y>2)<0.8$",
  ].join("\n"),
  officialAnswer: "BC。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》第 6 页双源核对：修正网传 PDF 第 2 页将正态均值 $\\mu$ 误印为 $u$ 的排版笔误；算得 $P(X>2)<0.1587<0.2<0.5$，$P(Y>2)\\approx 0.8413>0.8>0.5$，选 BC。",
  deconstruction: {
    primaryMethodLabel: "μ±σ 标准化与正态对称转化通法",
    visualLinks: [
      {
        label: "正态分布实验室",
        route: "/statistics-normal",
        usageTip:
          "分别设置 $\\mu=1.8,\\,\\sigma=0.1$ 与 $\\mu=2.1,\\,\\sigma=0.1$，对比 $x=2$ 右侧阴影面积。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "正态分布曲线的对称性与方差开方",
          textbookModule: "选择性必修第三册 · 第七章 随机变量及其分布",
          coreIdea:
            "由 $s^2=0.01$ 得标准差 $\\sigma=0.1$（切勿漏开方！）；利用对称性得 $P(Z>\\mu-\\sigma)=P(Z<\\mu+\\sigma)\\approx 0.8413$ 与 $P(Z>\\mu+\\sigma)\\approx 0.1587$。",
          relatedRoute: "/statistics-normal",
          relatedRouteLabel: "打开正态分布实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（样本方差 $s^2=0.01$ → 标准差 $\\sigma=0.1$）：$Y\\sim N(2.1,0.1^2)$ 与 $X\\sim N(1.8,0.1^2)$ 钟形曲线形状完全相同，仅均值右移 $0.3$。",
        "接口 2（节点 $2$ 对齐 $1\\sigma$）：对 $X$ 而言 $2=\\mu_X+2\\sigma$；对 $Y$ 而言 $2=\\mu_Y-\\sigma$。",
      ],
      disguises: [
        "记号陷阱：正态分布记为 $N(\\mu,\\sigma^2)$，第二个位置给的是**方差** $s^2=0.01$ 而不是标准差 $0.1$，一定要先开方！",
      ],
    },
    conditionTable: [
      {
        signal: "$X\\sim N(1.8,0.1^2)$，比较 $P(X>2)$ 与 $0.2,\\,0.5$",
        triggeredModel: "尾概率单调性 + $1\\sigma$ 参照点",
        hiddenTrap:
          "$2=1.8+2\\times 0.1$ 在 $1.9=\\mu_X+\\sigma$ 右侧，故 $P(X>2)<P(X>1.9)$。",
        firstAction: "先算 $P(X>1.9)=1-0.8413=0.1587<0.2$。",
      },
      {
        signal: "$Y\\sim N(2.1,0.01)$，比较 $P(Y>2)$ 与 $0.5,\\,0.8$",
        triggeredModel: "正态对称性转化",
        hiddenTrap:
          "$s^2=0.01\\implies \\sigma_Y=0.1$，故 $2=2.1-0.1=\\mu_Y-\\sigma_Y$。",
        firstAction: "写出 $P(Y>2)=P(Y<2.2)\\approx 0.8413>0.8$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "确定 $X$ 与 $Y$ 的均值与标准差并判断 A、B",
        scorePoint: "选项 A/B",
        isDecisiveMove: true,
        motivation:
          "将共同阈值 $2$ 分别翻译成相对各自均值的 $\\sigma$ 倍数，直接套用题目给出的 $0.8413$。",
        derivation:
          "已知 $X\\sim N(1.8,0.1^2)$，即 $\\mu_X=1.8,\\,\\sigma_X=0.1$。因为 $2>1.9=\\mu_X+\\sigma_X$，所以\n$P(X>2)<P(X>1.9)=1-P(X<1.9)\\approx 1-0.8413=0.1587<0.2<0.5.$\n故 **A 错误**，**B 正确**。",
      },
      {
        id: "step-2",
        title: "利用对称性计算 $P(Y>2)$ 并判断 C、D",
        scorePoint: "选项 C/D",
        derivation:
          "由 $\\bar{x}=2.1,\\,s^2=0.01$ 得 $Y\\sim N(2.1,0.1^2)$，即 $\\mu_Y=2.1,\\,\\sigma_Y=0.1$。因为 $2=\\mu_Y-\\sigma_Y$，由正态分布对称性得：\n$P(Y>2)=P(Y>\\mu_Y-\\sigma_Y)=P(Y<\\mu_Y+\\sigma_Y)\\approx 0.8413>0.8>0.5.$\n故 **C 正确**，**D 错误**。综上选 BC。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-axis-half-first",
        title: "对称轴左右半边面积秒判 B/C + 单调夹逼排 A/D 法",
        perspective: "几何对称 · 零小数计算",
        suitableFor: "objective-fast",
        timeSavingNote: "不用背 $0.8413$ 减法，看均值左右位置 3 秒稳拿 B/C。",
        keyIdea:
          "任意正态分布曲线关于 $x=\\mu$ 对称，左右两侧面积各为 $0.5$：$1.8<2<2.1$ 直接锁定 $P(X>2)<0.5$ 与 $P(Y>2)>0.5$！",
        derivation:
          "第一步（看对称轴判 B/C）：因为 $\\mu_X=1.8<2$，故 $P(X>2)<P(X>1.8)=0.5$（**B 正确**）；因为 $\\mu_Y=2.1>2$，故 $P(Y>2)>P(Y>2.1)=0.5$（**C 正确**）。\n第二步（用 $1\\sigma$ 参照判 A/D）：因 $2>1.8+0.1=1.9$，故 $P(X>2)<1-0.8413<0.2$（**A 错误**）；因 $2=2.1-0.1$，故 $P(Y>2)=0.8413>0.8$（**D 错误**）。综上选 BC。",
        prosAndCons:
          "考场先秒拿对称轴送分的 B、C 两项，再用 $0.8413$ 精细淘汰 A、D，层次极其分明。",
        visualLinks: [
          {
            label: "正态分布实验室",
            route: "/statistics-normal",
            usageTip:
              "直接观察竖线 $x=2$ 分别落在两条钟形曲线对称轴的右侧与左侧。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "正态曲线对称轴分半性质",
              textbookModule: "选择性必修第三册 · 正态分布",
              coreIdea: "$P(Z>\\mu)=P(Z<\\mu)=0.5$。",
              relatedRoute: "/statistics-normal",
              relatedRouteLabel: "打开正态分布实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（比较 $2$ 与均值 $1.8,2.1$）：零算术先拿 B、C。",
          ],
          disguises: ["样本方差 $s^2=0.01$ 开方后才是标准差 $0.1$。"],
        },
        conditionTable: [
          {
            signal: "$\\mu_X=1.8<2<2.1=\\mu_Y$",
            triggeredModel: "对称轴面积分半 $0.5$",
            hiddenTrap: "右尾小于半面积，左扩大于半面积。",
            firstAction: "直接判定 B、C 正确。",
          },
          {
            signal: "精细核查 A（$>0.2$）与 D（$<0.8$）",
            triggeredModel: "代入 $P(Z<\\mu+\\sigma)\\approx 0.8413$",
            hiddenTrap: "$1-0.8413=0.1587<0.2$。",
            firstAction: "排除 A、D，选 BC。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用对称轴位置 $1.8<2<2.1$ 秒定 B、C",
            scorePoint: "对称直判",
            isDecisiveMove: true,
            motivation:
              "不急着做小数减法，先利用左右各半面积 $0.5$ 一秒锁定 B 和 C。",
            derivation:
              "由 $\\mu_X=1.8<2$ 得 $P(X>2)<0.5$（B 对）；由 $\\mu_Y=2.1>2$ 得 $P(Y>2)>0.5$（C 对）。",
          },
          {
            id: "alt-step-2",
            title: "用 $1\\sigma$ 参照值 $0.8413$ 排除 A、D",
            scorePoint: "精度核验",
            derivation:
              "$P(X>2)<P(X>1.9)\\approx 0.1587<0.2$（A 错）；$P(Y>2)=P(Y<2.2)\\approx 0.8413>0.8$（D 错），选 BC。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "算标准差",
        prompt: "样本方差 $s^2=0.01$，那 $Y$ 的标准差 $\\sigma_Y$ 是多少？",
      },
      {
        level: 2,
        stage: "对称轴比较",
        prompt:
          "比较阈值 $2$ 与均值 $\\mu_X=1.8$、$\\mu_Y=2.1$ 的大小，立刻能确定哪两个选项对？",
      },
      {
        level: 3,
        stage: "套用 0.8413",
        prompt:
          "算一下 $1-0.8413=0.1587$，把阈值 $2$ 分别和 $1.8+0.1$、$2.1-0.1$ 对比排掉哪两项？",
      },
    ],
    microVariant: {
      title: "继续求 $P(2<Y<2.2)$",
      statement:
        "沿用本题 $Y\\sim N(2.1,0.1^2)$ 及 $P(Z<\\mu+\\sigma)\\approx 0.8413$。",
      oralRequirement: "只需口述：$P(2<Y<2.2)$ 约等于多少？",
      referenceApproach:
        "$P(\\mu-\\sigma<Y<\\mu+\\sigma)=2\\times 0.8413-1=0.6826$。",
    },
  },
  coachScript: {
    openingMessage:
      "先记住 $s^2=0.01\\implies\\sigma_Y=0.1$！结合均值 $1.8,2.1$ 和 $0.8413$，选出正确选项吧！",
    checkpoints: [
      {
        id: "q09-24a-cp-1",
        title: "判定全部四个正态概率选项",
        prompt: "写出 $P(X>2)$ 的上界、$P(Y>2)$ 的近似值以及最终多选答案。",
        expectedKeywords: ["0.1587", "0.8413", "BC"],
        successFeedback:
          "满分！$P(X>2)<0.1587<0.2<0.5$，$P(Y>2)\\approx 0.8413>0.8>0.5$，选 BC！",
        diagnostics: {
          missed_condition:
            "注意方差 $s^2=0.01$ 开方后才是标准差 $\\sigma_Y=0.1$。",
          wrong_model:
            "正态分布对称性给出 $P(Y>\\mu-\\sigma)=P(Y<\\mu+\\sigma)\\approx 0.8413$。",
          tool_conversion_stuck:
            "对 $X$ 算 $P(X>2)<P(X>1.9)=1-0.8413$，结果比 $0.2$ 大还是小？",
          calculation_slip:
            "$1-0.8413=0.1587<0.2$，所以 A 错、B 对；$0.8413>0.8$，所以 C 对、D 错。",
        },
      },
    ],
    closingSummary: [
      "看到 $N(\\mu,\\sigma^2)$ 先确认给出的是方差还是标准差。",
      "对比阈值与均值大小，零计算先拿对称轴分半概率 $0.5$ 的选项。",
      "牢记 $P(Z>\\mu+\\sigma)=1-0.8413=0.1587$ 与 $P(Z>\\mu-\\sigma)=0.8413$。",
    ],
    variantQuestion:
      "沿用 $Y\\sim N(2.1,0.1^2)$，请口述 $P(2<Y<2.2)$ 约等于多少？",
  },
};
