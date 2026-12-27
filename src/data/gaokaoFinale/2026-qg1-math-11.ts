/**
 * @file src/data/gaokaoFinale/2026-qg1-math-11.ts
 * @description 2026 年全国一卷数学第 11 题（6 分，多选小压轴 · 三圆弦长与最值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_11: FinaleProblem = {
  id: "2026-qg1-math-11",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 11,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "两两外切三圆的共割线计数与弦长和最大值",
  topic: "conic-section",
  topicLabel: "解析几何 · 三圆弦长与最值",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册 & 必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 5–8 页",
  stem: [
    "已知圆 $C_1:(x+1)^2+y^2=1$，圆 $C_2:(x-1)^2+y^2=1$，圆 $C_3:x^2+(y-\\sqrt{3})^2=1$，直线 $l:y=kx+b$ 与 $C_1,C_2,C_3$ 均有两个交点。记 $l$ 被 $C_1,C_2,C_3$ 截得的弦长分别为 $s_1,s_2,s_3$，则（ ）",
    "A. $k$ 可以取任意实数",
    "B. 满足 $s_1=s_2=s_3$ 的直线 $l$ 共有 $3$ 条",
    "C. 满足 $s_1+s_2+s_3=3$ 的直线 $l$ 多于 $3$ 条",
    "D. 当 $b=0$ 时，$s_1+s_2+s_3$ 的最大值为 $\\frac{2\\sqrt{21}}{3}$",
  ].join("\n"),
  officialAnswer: "BCD。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 7 页选项 C 的 1 处排版笔误：原式 $28u^2-24u^2+5=0$ 实为 $28u^2-24u+5=0$（因式分解为 $(2u-1)(14u-5)=0$，解得 $u=\\frac{1}{2}$ 或 $\\frac{5}{14}$）。选项 D 主步骤改为高中课标内的三角换元与辅助角公式证明。已与《参考答案及评分建议》交叉复核确认选 BCD（注：另份重排版《数学一卷》将选项 C 误印为 $s_1+s_2+s_3=1$，由 $s_1+s_2+s_3>2\\sqrt{2\\sqrt{3}-3}>1$ 可证该版为排版笔误，原题为 $3$）。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "直线与圆相交的弦长公式",
          textbookModule: "选择性必修第一册 · 第二章 直线和圆的方程",
          coreIdea:
            "单位圆弦长 $s_i=2\\sqrt{1-d_i^2}$，均有两个交点等价于三个圆心到直线距离均严格小于 $1$。",
          relatedRoute: "/line-circle",
          relatedRouteLabel: "打开直线与圆实验室",
        },
        {
          name: "圆与圆外切及等边三角形对称性",
          textbookModule: "选择性必修第一册 · 第二章 圆与圆的位置关系",
          coreIdea:
            "三圆心 $(-1,0),(1,0),(0,\\sqrt{3})$ 构成边长 $2$ 的等边三角形，故 $s_1=s_2=s_3$ 等价于直线到三顶点等距（即三条中位线）。",
          relatedRoute: "/circle-circle",
          relatedRouteLabel: "打开圆与圆位置关系实验室",
        },
        {
          name: "三角换元与辅助角公式求最值",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "令 $u=\\frac{1}{\\sqrt{1+k^2}}\\in\\left(0,\\frac{1}{\\sqrt{3}}\\right)$ 后，$s_1+s_2+s_3=4u+2\\sqrt{1-3u^2}$，再设 $u=\\frac{1}{\\sqrt{3}}\\sin\\theta$ 一步用辅助角公式求上限。",
          relatedRoute: "/trig-formulas",
          relatedRouteLabel: "打开三角恒等变换实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（弦长相等 → 圆心等距）：三圆半径均为 $1$，所以 $s_1=s_2=s_3\\iff d_1=d_2=d_3$，几何上正是等边三角形的三条中位线。",
        "接口 2（特化 $b=0$ → 单变量换元）：令 $b=0$ 与 $u=\\frac{1}{\\sqrt{1+k^2}}$ 后，$d_1=d_2=|k|u=\\sqrt{1-u^2}$，$d_3=\\sqrt{3}u$，三个根号瞬间合并成 $4u+2\\sqrt{1-3u^2}$。",
      ],
      disguises: [
        "公切线错觉（选项 A）：三个圆两两外切，与直线平行于某条边（如 $k=-\\frac{1}{\\sqrt{3}}$）时，圆心 $C_1,C_3$ 在垂直方向上的跨度恰好是 $2$（等于两倍半径），导致不存在同时与三圆相交的斜直线。",
        "计数陷阱（选项 C）：不用枚举一般 $b\\neq 0$ 的情况，只要在 $b=0$ 这个子族里就已经找到了 $4$ 条满足 $s_1+s_2+s_3=3$ 的直线（$u=\\frac{1}{2},\\frac{5}{14}$ 各对应 $\\pm k$ 两条），就足以说明“多于 $3$ 条”。",
      ],
    },
    conditionTable: [
      {
        signal: "三圆心 $(-1,0),(1,0),(0,\\sqrt{3})$，半径均为 $1$",
        triggeredModel: "距离公式 + 两两外切等边构型",
        hiddenTrap: "斜率 $k$ 取垂直于某一连心线方向的斜率（如 $-\\frac{1}{\\sqrt{3}}$）时，不等式无解。",
        firstAction: "写出 $d_1=\\frac{|b-k|}{\\sqrt{1+k^2}}$，$d_2=\\frac{|b+k|}{\\sqrt{1+k^2}}$，$d_3=\\frac{|b-\\sqrt{3}|}{\\sqrt{1+k^2}}$。",
      },
      {
        signal: "选项 B：满足 $s_1=s_2=s_3$ 的直线条数",
        triggeredModel: "三角形三顶点等距直线 = 三条中位线",
        hiddenTrap: "记得检查三条中位线到各圆心的距离是否严格小于半径 $1$（中位线距顶点为 $\\frac{\\sqrt{3}}{2}<1$，均满足）。",
        firstAction: "由 $|b-k|=|b+k|=|b-\\sqrt{3}|$ 得 $(k,b)=(0,\\frac{\\sqrt{3}}{2})$ 或 $(\\pm\\sqrt{3},0)$，共 $3$ 条。",
      },
      {
        signal: "选项 C/D：令 $b=0$ 研究 $s_1+s_2+s_3$",
        triggeredModel: "换元 $u=\\frac{1}{\\sqrt{1+k^2}}$ + 三角辅助角公式",
        hiddenTrap: "务必先卡定定义域 $d_3<1\\iff \\sqrt{3}u<1\\iff 0<u<\\frac{1}{\\sqrt{3}}$，解出 $u$ 后检验是否在区间内。",
        firstAction: "写出 $s_1+s_2+s_3=4u+2\\sqrt{1-3u^2}$，先代 $3$ 解方程，再设 $u=\\frac{1}{\\sqrt{3}}\\sin\\theta$ 求最大值。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "逐项检验选项 A 与 B（距离不等式与等边对称性）",
        scorePoint: "选项 A/B",
        derivation:
          "三圆心为 $C_1(-1,0),\\,C_2(1,0),\\,C_3(0,\\sqrt{3})$，任意两圆心距均为 $2$，半径均为 $1$，故三圆两两外切。直线 $l:kx-y+b=0$ 到三圆心距离分别为 $d_1=\\frac{|b-k|}{\\sqrt{1+k^2}},\\,d_2=\\frac{|b+k|}{\\sqrt{1+k^2}},\\,d_3=\\frac{|b-\\sqrt{3}|}{\\sqrt{1+k^2}}$，相交条件为 $d_1,d_2,d_3<1$。\n**选项 A**：取 $k=-\\frac{1}{\\sqrt{3}}$（即 $l$ 与 $C_1C_3$ 垂直），则 $\\sqrt{1+k^2}=\\frac{2}{\\sqrt{3}}$。由 $d_1<1$ 得 $|b+\\frac{1}{\\sqrt{3}}|<\\frac{2}{\\sqrt{3}}\\implies b<\\frac{1}{\\sqrt{3}}$；由 $d_3<1$ 得 $|b-\\sqrt{3}|<\\frac{2}{\\sqrt{3}}\\implies b>\\frac{1}{\\sqrt{3}}$，矛盾！故 A 错误。\n**选项 B**：$s_1=s_2=s_3\\iff |b-k|=|b+k|=|b-\\sqrt{3}|$。由 $|b-k|=|b+k|$ 得 $k=0$ 或 $b=0$。当 $k=0$ 时得 $b=\\frac{\\sqrt{3}}{2}$；当 $b=0$ 时得 $k=\\pm\\sqrt{3}$。三条直线均满足 $d_i=\\frac{\\sqrt{3}}{2}<1$，共 $3$ 条，故 B 正确。",
      },
      {
        id: "step-2",
        title: "选项 C/D：取 $b=0$ 换元并用辅助角公式求最大值",
        scorePoint: "选项 C/D",
        isDecisiveMove: true,
        motivation:
          "选项 C 只问“是否多于 $3$ 条”，直接借用选项 D 的提示令 $b=0$ 降维成单变量 $u=\\frac{1}{\\sqrt{1+k^2}}$，一个式子同时攻破 C 和 D！",
        derivation:
          "取 $b=0$，令 $u=\\frac{1}{\\sqrt{1+k^2}}\\in(0,1]$。此时 $d_1=d_2=|k|u=\\sqrt{1-u^2}<1$，$d_3=\\sqrt{3}u<1\\implies 0<u<\\frac{1}{\\sqrt{3}}$。于是\n$s_1=s_2=2\\sqrt{1-d_1^2}=2u,\\qquad s_3=2\\sqrt{1-3u^2},$\n故 $S=s_1+s_2+s_3=4u+2\\sqrt{1-3u^2}$。\n**选项 C**：令 $4u+2\\sqrt{1-3u^2}=3$，移项平方得 $4(1-3u^2)=(3-4u)^2$，整理为 $28u^2-24u+5=0$，即 $(2u-1)(14u-5)=0$，解得 $u=\\frac{1}{2}$ 或 $u=\\frac{5}{14}$。两者均满足 $0<u<\\frac{1}{\\sqrt{3}}\\approx 0.577$ 且 $4u<3$，分别对应 $k=\\pm\\sqrt{3}$ 与 $k=\\pm\\frac{\\sqrt{171}}{5}$，仅 $b=0$ 时就已有 $4>3$ 条直线！故 C 正确。\n**选项 D**：设 $u=\\frac{1}{\\sqrt{3}}\\sin\\theta\\,(\\theta\\in(0,\\frac{\\pi}{2}))$，则 $\\sqrt{1-3u^2}=\\cos\\theta$，于是\n$S=\\frac{4}{\\sqrt{3}}\\sin\\theta+2\\cos\\theta\\le\\sqrt{\\left(\\frac{4}{\\sqrt{3}}\\right)^2+2^2}=\\sqrt{\\frac{28}{3}}=\\frac{2\\sqrt{21}}{3},$\n当且仅当 $\\tan\\theta=\\frac{2}{\\sqrt{3}}$（即 $u=\\frac{2}{\\sqrt{21}}\\in(0,\\frac{1}{\\sqrt{3}})$）时取等号。故 D 正确。综上选 BCD。",
        extensionNote:
          "选填题验证选项 D 最大值时，也可以直接利用柯西不等式：$(4u+2\\sqrt{1-3u^2})^2\\le\\left(\\frac{16}{3}+4\\right)(3u^2+1-3u^2)=\\frac{28}{3}$，立得 $\\frac{2\\sqrt{21}}{3}$。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "画图定位",
        prompt:
          "先算出三个圆心 $C_1(-1,0),C_2(1,0),C_3(0,\\sqrt{3})$ 两两之间的距离：发现它们恰好组成什么图形？选项 A 可以试试让直线和哪条边垂直？",
      },
      {
        level: 2,
        stage: "对称计数",
        prompt:
          "因为半径都是 $1$，所以 $s_1=s_2=s_3$ 就是直线到三圆心距离相等。一个等边三角形的三个顶点到某条直线距离相等，这样的直线有几条？",
      },
      {
        level: 3,
        stage: "一石二鸟",
        prompt:
          "先别碰一般 $b\\neq 0$，直接取 $b=0$ 并设 $u=\\frac{1}{\\sqrt{1+k^2}}$，把 $s_1+s_2+s_3$ 写成 $4u+2\\sqrt{1-3u^2}$。解它等于 $3$ 能找到几个合法的 $u$（每个 $u$ 对应几个 $k$）？",
      },
      {
        level: 4,
        stage: "三角求最值",
        prompt:
          "把 $u=\\frac{1}{\\sqrt{3}}\\sin\\theta$ 代进 $4u+2\\sqrt{1-3u^2}$，用辅助角公式一步算出最大值 $\\sqrt{\\frac{16}{3}+4}$！",
      },
    ],
    microVariant: {
      title: "检查 C 选项中每个合法 u 对应几条直线",
      statement:
        "在 $b=0$ 下解方程 $4u+2\\sqrt{1-3u^2}=3$ 得到 $u=\\frac{1}{2}$ 和 $u=\\frac{5}{14}$。",
      oralRequirement:
        "只需口述：为什么这两个 $u$ 一共对应 $4$ 条直线而不是 $2$ 条？",
      referenceApproach:
        "因为 $u=\\frac{1}{\\sqrt{1+k^2}}$ 只决定 $k^2=\\frac{1}{u^2}-1$，而 $u\\in(0,1)$ 时 $k^2>0$，每个 $u$ 都对应正、负两个不同的斜率 $k$，故共 $2\\times 2=4$ 条直线。",
    },
  },
  coachScript: {
    openingMessage:
      "先看几何全貌：三圆心 $(-1,0),(1,0),(0,\\sqrt{3})$ 构成边长为 $2$ 的等边三角形，半径都是 $1$。据此判断一下选项 A（$k$ 可取任意实数）和 B（$s_1=s_2=s_3$ 有 $3$ 条）谁对谁错？",
    checkpoints: [
      {
        id: "q11-26a-cp-1",
        title: "判断 A 与 B",
        prompt:
          "当直线 $l$ 垂直于 $C_1C_3$（即 $k=-\\frac{1}{\\sqrt{3}}$）时，为什么不可能同时与 $C_1,C_3$ 都相交？",
        expectedKeywords: ["矛盾", "b<", "b>", "外切", "距离", "中位线", "B"],
        successFeedback: "对！两圆外切时，垂直于连心线的直线在两圆之间没有公共割线空间，所以 A 错、B 对（$3$ 条中位线）。",
        diagnostics: {
          missed_condition:
            "记住题干要求与三个圆**均有两个交点**（严格小于半径 $1$）。",
          wrong_model:
            "分别写出 $d_1<1$ 与 $d_3<1$ 在 $k=-\\frac{1}{\\sqrt{3}}$ 时对 $b$ 的范围，看看有没有交集。",
          tool_conversion_stuck:
            "此时 $\\sqrt{1+k^2}=\\frac{2}{\\sqrt{3}}$，$d_1<1$ 给出 $b<\\frac{1}{\\sqrt{3}}$，$d_3<1$ 给出 $b>\\frac{1}{\\sqrt{3}}$，有交集吗？",
          calculation_slip:
            "核对 $C_1C_3$ 的斜率是 $\\sqrt{3}$，所以它的垂线斜率是 $-\\frac{1}{\\sqrt{3}}$，代入后两个边界恰好撞在 $\\frac{1}{\\sqrt{3}}$。",
        },
      },
      {
        id: "q11-26a-cp-2",
        title: "b=0 换元破 C 选项",
        prompt:
          "取 $b=0$ 并令 $u=\\frac{1}{\\sqrt{1+k^2}}$，把 $s_1+s_2+s_3$ 化简出来，再说说为什么满足 $s_1+s_2+s_3=3$ 的直线多于 $3$ 条？",
        expectedKeywords: ["4u", "1-3u^2", "1/2", "5/14", "4条", "4 条", "C"],
        successFeedback: "太稳了！$S=4u+2\\sqrt{1-3u^2}=3$ 解出 $u=\\frac{1}{2}$ 和 $\\frac{5}{14}$，各对应 $\\pm k$ 共 $4$ 条，故 C 对！",
        diagnostics: {
          missed_condition:
            "记得先检查 $d_3=\\sqrt{3}u<1$，即 $0<u<\\frac{1}{\\sqrt{3}}\\approx 0.577$。",
          wrong_model:
            "不要去讨论一般 $b\\neq 0$ 的情况，只要在 $b=0$ 里找到 $4$ 条就足够说明 C 正确。",
          tool_conversion_stuck:
            "$d_1=d_2=|k|u$ 且 $1-k^2u^2=u^2$，所以 $s_1=s_2=2u$；而 $s_3=2\\sqrt{1-3u^2}$。令之和等于 $3$ 平方解方程？",
          calculation_slip:
            "平方化简后是 $28u^2-24u+5=0$，分解为 $(2u-1)(14u-5)=0$，两根均在 $(0,\\frac{1}{\\sqrt{3}})$ 内。",
        },
      },
      {
        id: "q11-26a-cp-3",
        title: "三角换元求最大值",
        prompt:
          "对 $4u+2\\sqrt{1-3u^2}\\,(0<u<\\frac{1}{\\sqrt{3}})$ 作三角换元 $u=\\frac{1}{\\sqrt{3}}\\sin\\theta$，用辅助角公式算出的最大值是多少？",
        expectedKeywords: ["2√21/3", "2根号21/3", "28/3", "D", "BCD"],
        successFeedback: "通关！$\\sqrt{\\frac{16}{3}+4}=\\sqrt{\\frac{28}{3}}=\\frac{2\\sqrt{21}}{3}$，答案是 BCD！",
        diagnostics: {
          missed_condition:
            "记得核对取等点 $\\tan\\theta=\\frac{2}{\\sqrt{3}}$ 落在 $(0,\\frac{\\pi}{2})$ 内，对应 $u=\\frac{2}{\\sqrt{21}}<\\frac{1}{\\sqrt{3}}$ 可达。",
          wrong_model:
            "把 $u=\\frac{1}{\\sqrt{3}}\\sin\\theta$ 代进去，$\\sqrt{1-3u^2}$ 会直接变成 $\\cos\\theta$。",
          tool_conversion_stuck:
            "化为 $\\frac{4}{\\sqrt{3}}\\sin\\theta+2\\cos\\theta$ 后，套用辅助角公式 $\\sqrt{A^2+B^2}$？",
          calculation_slip:
            "检查平方和：$\\left(\\frac{4}{\\sqrt{3}}\\right)^2+2^2=\\frac{16}{3}+4=\\frac{28}{3}$，开根号是 $\\frac{2\\sqrt{21}}{3}$。",
        },
      },
    ],
    closingSummary: [
      "等半径多圆弦长问题，第一时间转化为各圆心到直线的距离关系。",
      "多选小压轴中，选项 C 只需在特殊子族（如 $b=0$）里找出超过 $3$ 个解即可快速确认。",
      "形如 $au+b\\sqrt{1-cu^2}$ 的最值，优先用三角换元配合辅助角公式一步出结果。",
    ],
    variantQuestion:
      "在 $b=0$ 下解方程 $4u+2\\sqrt{1-3u^2}=3$ 得到 $u=\\frac{1}{2}$ 和 $\\frac{5}{14}$，请口述为什么这对应 $4$ 条直线？",
  },
};
