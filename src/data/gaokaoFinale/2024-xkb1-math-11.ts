/**
 * @file src/data/gaokaoFinale/2024-xkb1-math-11.ts
 * @description 2024 年新课标 I 卷数学第 11 题（6 分，多选小压轴 · 距离积曲线与纵坐标最值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB1_MATH_11: FinaleProblem = {
  id: "2024-xkb1-math-11",
  subject: "math",
  year: 2024,
  paper: "新课标I卷",
  questionNumber: 11,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "平面丝带曲线（距离之积为定值）方程与最值检验",
  topic: "conic-section",
  topicLabel: "解析几何 · 距离积曲线与最值",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2024-新课标I卷-数学-真题及答案.pdf",
  sourcePages: "第 3 页",
  stem: [
    "造型“$\\propto$”可以做成美丽的丝带，将其看作图中曲线 $C$ 的一部分。已知 $C$ 过坐标原点 $O$，且 $C$ 上的点满足横坐标大于 $-2$，到点 $F(2,0)$ 的距离与到定直线 $x=a\\,(a<0)$ 的距离之积为 $4$，则（ ）",
    "A. $a=-2$",
    "B. 点 $(2\\sqrt{2},0)$ 在 $C$ 上",
    "C. $C$ 在第一象限的点的纵坐标的最大值为 $1$",
    "D. 当点 $(x_0,y_0)$ 在 $C$ 上时，$y_0\\le\\frac{4}{x_0+2}$",
  ].join("\n"),
  officialAnswer: "ABD。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算：在第一象限取 $x=\\frac{3}{2}$ 得 $y^2=\\frac{16}{(7/2)^2}-\\frac{1}{4}=\\frac{207}{196}>1$，直接证伪选项 C（纵坐标最大值严格大于 $1$）。",
  deconstruction: {
    primaryMethodLabel: "直接法显式解 y² + 特值 x=3/2 证伪 C",
    visualLinks: [
      {
        label: "专属动画：丝带曲线距离积与峰值反例",
        route: "/gaokao-finale-visual?id=2024-xkb1-math-11",
        usageTip:
          "拖动动点横坐标 $x_0$ 跨过 $1.5$ 与 $1.68$，亲眼看到曲线在第一象限冲破水平线 $y=1$！",
        isDedicatedAnimation: true,
      },
      {
        label: "轨迹方程与不变量实验室",
        route: "/conic-locus-invariants",
        usageTip: "巩固直接法列动点轨迹方程并化简消去根号。",
        isDedicatedAnimation: false,
      },
      {
        label: "圆锥曲线定义实验室",
        route: "/conic-definition",
        usageTip: "对比“距离之和/差/比”与本题“距离之积为定值”的曲线形态差异。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "动点轨迹直接法列方程",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "直接按几何条件列 $(x+2)\\sqrt{(x-2)^2+y^2}=4\\,(x>-2)$，两端平方立刻解出 $y^2=\\frac{16}{(x+2)^2}-(x-2)^2$。",
          relatedRoute: "/conic-locus-invariants",
          relatedRouteLabel: "打开轨迹方程与不变量实验室",
        },
        {
          name: "不等式放缩与特值反例证伪",
          textbookModule: "必修第一册 · 第二章 不等式",
          coreIdea:
            "由 $(x_0-2)^2\\ge 0$ 一步得 $y_0^2\\le\\frac{16}{(x_0+2)^2}\\implies y_0\\le\\frac{4}{x_0+2}$；证伪 C 只需在 $x=2$ 左侧挑一个 $x=\\frac{3}{2}$！",
          relatedRoute: "/conic-definition",
          relatedRouteLabel: "打开圆锥曲线定义实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（过原点 → 定参数 $a=-2$）：代入 $(0,0)$ 得 $2|a|=4$ 且 $a<0$，一秒锁定 $a=-2$。",
        "接口 2（显式解出 $y^2$ → 瞬判 B/C/D）：把方程改写成 $y^2=\\frac{16}{(x+2)^2}-(x-2)^2$ 后，代点、放缩、找反例全部口算完成！",
      ],
      disguises: [
        "极值点错觉（选项 C）：点 $(2,1)$ 确实在曲线 $C$ 上，且很多人看到 $(x-2)^2$ 在 $x=2$ 取最小 $0$ 就误以为 $y$ 在 $x=2$ 取最大 $1$！却忘了分母 $\\frac{16}{(x+2)^2}$ 在 $x<2$ 时正在变大！",
      ],
    },
    conditionTable: [
      {
        signal:
          "过 $(0,0)$，横坐标 $x>-2$，到 $F(2,0)$ 与直线 $x=a\\,(a<0)$ 距离积为 $4$",
        triggeredModel: "直接法写轨迹方程",
        hiddenTrap: "注意 $x>-2$ 保证了 $|x+2|=x+2>0$，开方去绝对值无需分类。",
        firstAction:
          "先代 $(0,0)$ 求 $a=-2$，再写出 $y^2=\\frac{16}{(x+2)^2}-(x-2)^2$。",
      },
      {
        signal: "选项 C：第一象限纵坐标最大值为 $1$",
        triggeredModel: "特值试探 $x=\\frac{3}{2}$ 或看 $x=2$ 处导数",
        hiddenTrap:
          "不要被 $x=2$ 处 $y=1$ 迷惑！往左移一点分母变小增益大于 $(x-2)^2$ 的损失。",
        firstAction:
          "代入 $x=\\frac{3}{2}$ 算 $y^2=\\frac{64}{49}-\\frac{1}{4}$ 是否大于 $1$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "确定参数 $a=-2$ 并写出显式方程检验 A、B、D",
        scorePoint: "选项 A/B/D",
        derivation:
          "**选项 A**：原点 $(0,0)$ 到 $F(2,0)$ 的距离为 $2$，到直线 $x=a$ 的距离为 $|a|$，由 $2|a|=4$ 及 $a<0$ 得 $a=-2$，**A 正确**。\n因 $x>-2$，曲线 $C$ 的方程为 $(x+2)\\sqrt{(x-2)^2+y^2}=4$，平方整理得：\n$y^2=\\frac{16}{(x+2)^2}-(x-2)^2\\quad(x>-2).$\n**选项 B**：将 $(2\\sqrt{2},0)$ 代入左边得 $(2\\sqrt{2}+2)|2\\sqrt{2}-2|=(2\\sqrt{2})^2-2^2=8-4=4$，故点 $(2\\sqrt{2},0)$ 在 $C$ 上，**B 正确**。\n**选项 D**：对曲线 $C$ 上任意点 $(x_0,y_0)$，因 $(x_0-2)^2\\ge 0$ 且 $x_0+2>0$，有 $y_0^2\\le\\frac{16}{(x_0+2)^2}$，故 $y_0\\le|y_0|\\le\\frac{4}{x_0+2}$，**D 正确**。",
      },
      {
        id: "step-2",
        title: "取 $x=\\frac{3}{2}$ 反例瞬间证伪选项 C",
        scorePoint: "选项 C",
        isDecisiveMove: true,
        motivation:
          "虽然 $(2,1)$ 在曲线上，但在 $x=2$ 左侧一点点，$(x-2)^2$ 是二阶小量几乎没涨，而 $\\frac{16}{(x+2)^2}$ 却是一阶上涨！直接代 $x=\\frac{3}{2}$ 算一次就能证伪 C。",
        derivation:
          "在第一象限取 $x=\\frac{3}{2}$ 代入 $y^2=\\frac{16}{(x+2)^2}-(x-2)^2$：\n$y^2=\\frac{16}{(7/2)^2}-\\left(-\\frac{1}{2}\\right)^2=\\frac{64}{49}-\\frac{1}{4}=\\frac{256-49}{196}=\\frac{207}{196}>1.$\n故第一象限内存在点 $\\left(\\frac{3}{2},\\frac{\\sqrt{207}}{14}\\right)$ 满足纵坐标严格大于 $1$！因此 **C 错误**。综上选 ABD。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-derivative-at-2",
        title: "导数局部单调法严格证伪选项 C（无需猜特值）",
        perspective: "导数分析 · 极值必要条件",
        suitableFor: "all",
        keyIdea:
          "不靠运气猜 $x=\\frac{3}{2}$！直接对 $g(x)=y^2=\\frac{16}{(x+2)^2}-(x-2)^2$ 求导，算出 $g(2)=1$ 但 $g'(2)=-\\frac{1}{2}<0$，立刻证明最大值不可能在 $x=2$ 处取到 $1$！",
        derivation:
          "在第一象限内，$y$ 取最大值等价于 $g(x)=y^2=\\frac{16}{(x+2)^2}-(x-2)^2$ 取最大值。\n对 $g(x)$ 求导得：\n$g'(x)=-\\frac{32}{(x+2)^3}-2(x-2).$\n在点 $x=2$ 处，一方面 $g(2)=\\frac{16}{16}-0=1$；另一方面\n$g'(2)=-\\frac{32}{64}-0=-\\frac{1}{2}<0.$\n这说明在 $x=2$ 附近 $g(x)$ 严格单调递减，因此在 $x=2$ 左侧紧邻区间内必有 $g(x)>g(2)=1$，即 $y>1$！故第一象限纵坐标最大值严格大于 $1$，**C 错误**，选 ABD。",
        prosAndCons:
          "零猜数试探，直接用“极值点必满足导数为 $0$”一锤定音证伪 C！",
        visualLinks: [
          {
            label: "专属动画：丝带曲线距离积与峰值反例",
            route: "/gaokao-finale-visual?id=2024-xkb1-math-11",
            usageTip:
              "切到「第一象限峰值」情景，确认最高点落在 $x\\approx 1.68<2$ 处，峰值约 $1.038>1$。",
            isDedicatedAnimation: true,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "可导函数最大值点的必要条件",
              textbookModule: "选择性必修第二册 · 导数与极值",
              coreIdea:
                "若 $g(x_0)=1$ 且 $g'(x_0)\\neq 0$，则 $x_0$ 必不是局部最大值点。",
              relatedRoute: "/conic-locus-invariants",
              relatedRouteLabel: "打开轨迹方程实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$g(2)=1$ 且 $g'(2)=-\\frac{1}{2}<0$）：图像穿过 $(2,1)$ 时仍在往下坡走，左边一定更高！",
          ],
          disguises: [
            "只需验证 $g'(2)\\neq 0$ 就能否定 $x=2$ 为最高点，无需真正解出最高点横坐标。",
          ],
        },
        conditionTable: [
          {
            signal: "要证伪选项 C：第一象限 $y_{\\max}=1$",
            triggeredModel: "对 $g(x)=y^2$ 求导检验 $x=2$",
            hiddenTrap:
              "求导注意负指数：$\\left(\\frac{16}{(x+2)^2}\\right)'=-\\frac{32}{(x+2)^3}$。",
            firstAction: "计算 $g'(2)=-\\frac{32}{64}=-\\frac{1}{2}<0$。",
          },
          {
            signal: "$g(2)=1$ 且 $g'(2)<0$",
            triggeredModel: "局部单调性推存在更大值",
            hiddenTrap: "左边一点点处的函数值严格大于 $g(2)=1$。",
            firstAction: "判定存在 $y>1$，直接排除 C。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "对显式方程 $g(x)=y^2$ 求导",
            scorePoint: "导数武器",
            derivation: "$g'(x)=-\\frac{32}{(x+2)^3}-2(x-2)$。",
          },
          {
            id: "alt-step-2",
            title: "计算 $g'(2)=-\\frac{1}{2}<0$ 否定最大值 $1$",
            scorePoint: "一击证伪",
            isDecisiveMove: true,
            motivation:
              "无需猜 $x=\\frac{3}{2}$，在 $(2,1)$ 处导数非负就说明左侧一定更高。",
            derivation:
              "因 $g(2)=1$ 且 $g'(2)=-\\frac{1}{2}<0$，故在 $x=2$ 左侧紧邻处有 $g(x)>1$ 即 $y>1$，C 错误，选 ABD。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰写方程",
        prompt:
          "先把 $(0,0)$ 代进“距离之积为 $4$”算出 $a$，再把曲线方程写成 $y^2=\\frac{16}{(x+2)^2}-(x-2)^2$。",
      },
      {
        level: 2,
        stage: "瞬判 B 与 D",
        prompt:
          "把 $(2\\sqrt{2},0)$ 代进原条件看看乘积是不是 $4$？再把 $(x_0-2)^2\\ge 0$ 放缩掉，直接看出 $y_0$ 的上界！",
      },
      {
        level: 3,
        stage: "证伪 C 的直觉",
        prompt:
          "点 $(2,1)$ 确实在曲线上，但它是不是最高点？试试往左挪半步取 $x=\\frac{3}{2}$，算算 $y^2$ 有没有超过 $1$！",
      },
    ],
    microVariant: {
      title: "验证曲线 C 在 x=2 处切线斜率不为 0",
      statement: "令 $g(x)=\\frac{16}{(x+2)^2}-(x-2)^2$。",
      oralRequirement:
        "只需口述：计算 $g'(2)$ 是正还是负，据此判断 $y$ 的最大值点在 $x=2$ 的左侧还是右侧？",
      referenceApproach:
        "$g'(x)=-\\frac{32}{(x+2)^3}-2(x-2)$，故 $g'(2)=-\\frac{32}{64}=-\\frac{1}{2}<0$，说明在 $x=2$ 处 $y^2$ 正在下降，最大值点必在 $x=2$ 左侧！",
    },
  },
  coachScript: {
    openingMessage:
      "这道新课标曲线多选小压轴题干很美，但方法超直接！先用过原点 $(0,0)$ 算出参数 $a$，并把方程改写成 $y^2=\\dots$ 的形式？",
    checkpoints: [
      {
        id: "q11-24a-cp-1",
        title: "求 a 并判 A/B/D",
        prompt:
          "请写出参数 $a$ 的值，以及曲线方程 $y^2=?$（据此 A、B、D 对不对？）。",
        expectedKeywords: ["a=-2", "-2", "16/(x+2)^2", "ABD", "都对"],
        successFeedback:
          "完全正确！$a=-2$，$y^2=\\frac{16}{(x+2)^2}-(x-2)^2$，A、B、D 一眼全对！",
        diagnostics: {
          missed_condition:
            "留意条件 $a<0$ 和横坐标 $x>-2$，去绝对值直接写成 $x+2$。",
          wrong_model:
            "直接按两点距离与点到直线距离相乘等于 $4$ 列方程，再两边平方解出 $y^2$。",
          tool_conversion_stuck:
            "$(0,0)$ 到 $F(2,0)$ 距离为 $2$，到 $x=a$ 距离为 $|a|$，得 $a=-2$；方程平方得 $(x+2)^2[(x-2)^2+y^2]=16$。",
          calculation_slip:
            "移项后是 $y^2=\\frac{16}{(x+2)^2}-(x-2)^2$，不是加号。",
        },
      },
      {
        id: "q11-24a-cp-2",
        title: "反例证伪 C 选项",
        prompt:
          "虽然 $(2,1)$ 在曲线上，试试代入 $x=\\frac{3}{2}$，算出的 $y^2$ 大于 $1$ 吗？最终选什么？",
        expectedKeywords: ["207/196", ">1", "大于1", "C错", "ABD"],
        successFeedback:
          "通关！$y^2=\\frac{64}{49}-\\frac{1}{4}=\\frac{207}{196}>1$，证明最高点在 $x=2$ 左侧，C 错，选 ABD！",
        diagnostics: {
          missed_condition:
            "别被 $(2,1)$ 的对称外观骗了，往左挪一点 $\\frac{16}{(x+2)^2}$ 涨得更快！",
          wrong_model:
            "不用求导解高次方程，只需代一个 $x=\\frac{3}{2}$ 算出 $y^2>1$ 即可秒杀证伪。",
          tool_conversion_stuck:
            "$\\frac{16}{(7/2)^2}=\\frac{64}{49}$，减去 $(\\frac{1}{2})^2=\\frac{1}{4}$，通分比较？",
          calculation_slip: "$64\\times 4=256$，$256-49=207>196$，故 $y^2>1$。",
        },
      },
    ],
    closingSummary: [
      "新构型轨迹多选题第一时间写显式方程 $y^2=f(x)$，放缩和代点全都秒算。",
      "判断“最大值为 $1$”时若已找到点 $(2,1)$，务必测一下 $x=2$ 左右邻近值或导数符号 $g'(2)$。",
      "记住 D 选项只需直接舍去非负项 $(x_0-2)^2\\ge 0$。",
    ],
    variantQuestion:
      "令 $g(x)=\\frac{16}{(x+2)^2}-(x-2)^2$，请口述 $g'(2)$ 是正还是负，最大值点在 $x=2$ 的哪一侧？",
  },
};
