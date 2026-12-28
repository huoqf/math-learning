/**
 * @file src/data/gaokaoFinale/2026-qg2-math-13.ts
 * @description 2026 年全国二卷数学第 13 题（5 分，填空题 · 指数型函数零点参数范围）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG2_MATH_13: FinaleProblem = {
  id: "2026-qg2-math-13",
  subject: "math",
  year: 2026,
  paper: "全国二卷",
  questionNumber: 13,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "指数型函数的双零点范围：换元二次根与对称不等式",
  topic: "function-derivative",
  topicLabel: "函数与导数 · 函数零点与不等式",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国二卷-数学-真题及答案.pdf",
  sourcePages: "第 5 页",
  stem:
    "若函数 $f(x)=2^x+2^{2-x}-m\\,(m\\in\\mathbb{R})$ 有两个零点，则 $m$ 的取值范围是 $\\underline{\\qquad}$。",
  officialAnswer: "$(4,+\\infty)$。",
  answerAnchorStatus: "pdf_verified",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》第 2-1 页及网传 PDF 第 5 页交叉核对：设 $g(x)=2^x+2^{2-x}$，由基本不等式得 $g(x)\\ge 2\\sqrt{2^2}=4$，且 $x=1$ 唯一取等，故 $m>4$ 时恰有两个零点，答案为 $(4,+\\infty)$。",
  deconstruction: {
    primaryMethodLabel: "换元二次方程法（t=2ˣ>0 两正根判别式）",
    visualLinks: [
      {
        label: "函数零点实验室",
        route: "/function-zero",
        usageTip: "观察水平线 $y=m$ 与 $y=2^x+2^{2-x}$ 的交点个数随 $m$ 的变化。",
        isDedicatedAnimation: false,
      },
      {
        label: "基本不等式实验室",
        route: "/inequality-basic",
        usageTip: "直观验证 $t+\\frac{4}{t}\\ge 4$（对勾函数最小值点 $t=2$）。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "换元法与一元二次方程正根分布",
          textbookModule: "必修第一册 · 第二章 & 第四章",
          coreIdea:
            "令 $t=2^x>0$（严格单调双射），原函数有两个不同实零点等价于 $t^2-mt+4=0$ 有两个不同**正**实根。",
          relatedRoute: "/function-zero",
          relatedRouteLabel: "打开函数零点实验室",
        },
        {
          name: "基本不等式求最小值",
          textbookModule: "必修第一册 · 第二章 基本不等式",
          coreIdea:
            "$2^x+2^{2-x}\\ge 2\\sqrt{2^x\\cdot 2^{2-x}}=4$，当且仅当 $2^x=2^{2-x}$ 即 $x=1$ 时取等。",
          relatedRoute: "/inequality-basic",
          relatedRouteLabel: "打开基本不等式实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（$t=2^x$ 单射 → 根个数等价）：$t_1,t_2>0$ 且 $t_1\\neq t_2$ 与 $x_1\\neq x_2$ 一一对应。",
        "接口 2（韦达符号 → 排除 $m<-4$）：只算 $\\Delta=m^2-16>0$ 会漏掉“正根”约束 $t_1+t_2=m>0$！",
      ],
      disguises: [
        "漏正根陷阱：若忘记 $t=2^x>0$，会错写成 $(-\\infty,-4)\\cup(4,+\\infty)$！",
        "端点陷阱：$m=4$ 时只有一个零点 $x=1$，所以必须是**开区间** $(4,+\\infty)$。",
      ],
    },
    conditionTable: [
      {
        signal: "$2^x+2^{2-x}-m=0$ 有两个零点",
        triggeredModel: "换元 $t=2^x>0$ 化二次方程",
        hiddenTrap: "必须同时满足 $\\Delta>0$、$t_1+t_2=m>0$、$t_1t_2=4>0$。",
        firstAction: "改写为 $t^2-mt+4=0\\,(t>0)$，列出不等式组。",
      },
      {
        signal: "确定端点 $m=4$ 是否可取",
        triggeredModel: "重根零点个数核验",
        hiddenTrap: "$m=4$ 时 $t=2\\implies x=1$ 仅一个零点，故开区间。",
        firstAction: "联立 $m^2-16>0$ 与 $m>0$ 得 $(4,+\\infty)$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "换元化为正半轴一元二次方程",
        scorePoint: "第一步",
        derivation:
          "令 $t=2^x$，因 $y=2^x$ 在 $\\mathbb{R}$ 上严格递增且值域为 $(0,+\\infty)$，方程 $2^x+\\frac{4}{2^x}-m=0$ 有两个不同实根，等价于方程\n$t^2-mt+4=0$\n有两个不同的正实根 $t_1,t_2$。",
      },
      {
        id: "step-2",
        title: "利用判别式与韦达定理锁定 $m>4$",
        scorePoint: "核心一步",
        isDecisiveMove: true,
        motivation:
          "用判别式 $\\Delta>0$ 保证两不等实根，再借韦达定理 $t_1+t_2=m>0$ 剔除双负根的 $(-\\infty,-4)$ 分支！",
        derivation:
          "由两不等正根条件得：\n$\\begin{cases}\\Delta=m^2-16>0,\\\\ t_1+t_2=m>0,\\\\ t_1t_2=4>0.\\end{cases}$\n解得 $m>4$。故 $m$ 的取值范围为 $(4,+\\infty)$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-symmetry-amgm",
        title: "参变分离 + 轴对称 $x=1$ 与基本不等式法",
        perspective: "数形结合 · 对称与极值",
        suitableFor: "objective-fast",
        keyIdea:
          "改写为 $m=2^x+2^{2-x}$。函数 $g(x)=2^x+2^{2-x}$ 关于 $x=1$ 对称，且在 $(1,+\\infty)$ 上随 $t=2^x>2$ 严格递增，值域为 $[4,+\\infty)$！",
        derivation:
          "方程等价于 $m=g(x)=2^x+2^{2-x}$。\n1. **对称性**：$g(2-x)=2^{2-x}+2^x=g(x)$，故图象关于直线 $x=1$ 轴对称。\n2. **最小值**：由基本不等式 $g(x)\\ge 2\\sqrt{2^x\\cdot 2^{2-x}}=4$，当且仅当 $x=1$ 时取等。\n3. **单调性**：当 $x>1$ 时 $t=2^x>2$，由对勾函数 $t+\\frac{4}{t}$ 在 $[2,+\\infty)$ 严格递增且当 $x$ 很大时可无限增大，故水平线 $y=m$ 与 $g(x)$ 有两个交点等价于 $m>4$！\n答案为 $(4,+\\infty)$。",
        prosAndCons: "零二次方程运算，从对称曲线图形一眼看出 $(4,+\\infty)$ 且绝不会漏掉 $m>0$。",
        visualLinks: [
          {
            label: "函数对称性实验室",
            route: "/function-symmetry",
            usageTip: "验证 $g(2-x)=g(x)$ 关于 $x=1$ 轴对称。",
            isDedicatedAnimation: false,
          },
          {
            label: "基本不等式实验室",
            route: "/inequality-basic",
            usageTip: "观察对勾函数在 $[2,+\\infty)$ 上的递增趋势与最小值 $4$。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "函数轴对称判别 $g(a-x)=g(a+x)$",
              textbookModule: "必修第一册 · 第三章 函数的性质",
              coreIdea: "$g(2-x)=g(x)$ 说明曲线关于 $x=1$ 左右对称。",
              relatedRoute: "/function-symmetry",
              relatedRouteLabel: "打开函数对称性实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（对称 + 单侧递增）：只要水平线严格高于顶点 $4$，左右各出一个对称交点。",
          ],
          disguises: [
            "别忘了 $m=4$ 时仅在对称轴 $x=1$ 处有一个交点，必须排除等号。",
          ],
        },
        conditionTable: [
          {
            signal: "参变分离得 $m=2^x+2^{2-x}$",
            triggeredModel: "对称性 + 基本不等式",
            hiddenTrap: "只算最小值 $4$ 不够，还需确认右侧单调递增且无上界，保证 $m>4$ 必有两解。",
            firstAction: "验证 $g(2-x)=g(x)$ 并算最小值 $g(1)=4$。",
          },
          {
            signal: "对比 $m=4$ 与 $m>4$ 交点数",
            triggeredModel: "水平截线扫图",
            hiddenTrap: "开区间 $(4,+\\infty)$ 而非闭区间 $[4,+\\infty)$。",
            firstAction: "锁定开区间 $(4,+\\infty)$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "参变分离并揭示对称轴 $x=1$ 与最小值 $4$",
            scorePoint: "几何观察",
            isDecisiveMove: true,
            motivation: "分离参数后 $g(x)=2^x+2^{2-x}$ 的指数和恰为定值 $2$，对称性与基本不等式同时到位！",
            derivation:
              "由 $g(2-x)=g(x)$ 知图象关于 $x=1$ 对称；由基本不等式知 $g(x)\\ge 4$，仅在 $x=1$ 取等。",
          },
          {
            id: "alt-step-2",
            title: "结合单侧严格递增确定两交点范围",
            scorePoint: "收尾锁定",
            derivation:
              "在 $(1,+\\infty)$ 上 $g(x)$ 从 $4$ 严格递增至任意大，结合对称性知 $y=m$ 与 $y=g(x)$ 恰有两交点 $\\iff m\\in(4,+\\infty)$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "换元防坑",
        prompt: "令 $t=2^x$ 时一定要写上什么范围条件？这会影响二次方程的哪个根符号？",
      },
      {
        level: 2,
        stage: "端点检验",
        prompt: "当 $m=4$ 时方程 $2^x+2^{2-x}=4$ 有几个零点？所以括号是开还是闭？",
      },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "若题目改为“有且只有一个零点”",
      statement: "保持 $f(x)=2^x+2^{2-x}-m$ 不变，改为“有且只有一个零点”。",
      oralRequirement: "只需口述：$m$ 等于多少？",
      referenceApproach: "唯一零点即水平线恰好过最低点 $(1,4)$，故 $m=4$。",
    },
  },
  coachScript: {
    openingMessage: "看到 $2^x+2^{2-x}-m$ 有两个零点，既可以换元 $t=2^x>0$，也可以参变分离用基本不等式。你算出的 $m$ 的范围是多少？",
    checkpoints: [
      {
        id: "q13-26b-cp-1",
        title: "锁定 m 的取值范围",
        prompt: "写出 $m$ 的取值范围（注意开闭区间和正负号）。",
        expectedKeywords: ["(4,+∞)", "m>4", ">4"],
        successFeedback: "完全正确！因为 $t=2^x>0$，必须剔除 $m<-4$，且 $m=4$ 仅一解，故为 $(4,+\\infty)$！",
        diagnostics: {
          missed_condition: "别漏了 $t=2^x>0$，所以 $m=t_1+t_2>0$，负分支 $(-\\infty,-4)$ 要舍去。",
          wrong_model: "令 $m=2^x+2^{2-x}$，直接由基本不等式得最小值 $4$。",
          tool_conversion_stuck: "当 $m=4$ 时只有一个零点 $x=1$，所以是开区间 $(4,+\\infty)$。",
          calculation_slip: "$2\\sqrt{2^x\\cdot 2^{2-x}}=2\\sqrt{4}=4$，下界是 $4$ 不是 $2$。",
        },
      },
    ],
    closingSummary: [
      "指数换元 $t=2^x>0$ 后，二次方程“两不等实根”必须追加“两正根”约束。",
      "$2^x+2^{2-x}$ 指数和为定值 $2$，天然关于 $x=1$ 对称且最小值为 $4$。",
      "问“两个零点”时切记检验临界点 $m=4$（仅一个零点），故取开区间。",
    ],
    variantQuestion: "如果题目改成“有且只有一个零点”，请口述 $m$ 等于多少？",
  },
};
