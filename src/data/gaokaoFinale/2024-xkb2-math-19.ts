/**
 * @file src/data/gaokaoFinale/2024-xkb2-math-19.ts
 * @description 2024 年新课标 II 卷数学第 19 题（17 分，数列综合 · 双曲线构造点列与等比面积）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2024_XKB2_MATH_19: FinaleProblem = {
  id: "2024-xkb2-math-19",
  subject: "math",
  year: 2024,
  paper: "新课标II卷",
  questionNumber: 19,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "双曲线反射构造点列、和差等比数列与定面积证明",
  topic: "sequence",
  topicLabel: "数列综合 · 双曲线与等比数列",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册 & 第二册",
  sourcePdf: "高考真题/2024-新课标II卷-数学-真题及答案.pdf",
  sourcePages: "第 10–11 页",
  stem: [
    "已知双曲线 $C:x^2-y^2=m\\,(m>0)$，点 $P_1(5,4)$ 在 $C$ 上，$k$ 为常数，$0<k<1$。按照如下方式依次构造点 $P_n\\,(n=2,3,\\dots)$：过 $P_{n-1}$ 作斜率为 $k$ 的直线与 $C$ 的左支交于点 $Q_{n-1}$，令 $P_n$ 为 $Q_{n-1}$ 关于 $y$ 轴的对称点，记 $P_n$ 的坐标为 $(x_n,y_n)$。",
    "(1) 若 $k=\\frac{1}{2}$，求 $x_2,y_2$；",
    "(2) 证明：数列 $\\{x_n-y_n\\}$ 是公比为 $\\frac{1+k}{1-k}$ 的等比数列；",
    "(3) 设 $S_n$ 为 $\\triangle P_n P_{n+1} P_{n+2}$ 的面积，证明：对任意的正整数 $n$，$S_n=S_{n+1}$。",
  ].join("\n"),
  officialAnswer: [
    "(1) $x_2=3,\\,y_2=0$；",
    "(2) 见解析（利用平方差 $x^2-y^2=9$ 消去 $x_n+x_{n+1}$，得 $x_{n+1}-y_{n+1}=\\frac{1+k}{1-k}(x_n-y_n)$）；",
    "(3) 见解析（利用向量共线证得 $P_n P_{n+3}\\parallel P_{n+1}P_{n+2}$，同底等高即得 $S_n=S_{n+1}$）。",
  ].join("\n"),
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 11 页的 2 处解析错误：① 第 (1) 问解析 OCR 错乱（误写为斜率 $-\\frac{1}{2}$ 及 $\\frac{x_n^2}{a^2}$）；② 第 (3) 问网传解析错误宣称“$(x_n,y_n)$ 等比”且面积公式缺项，已改写为严谨的等底平行线（向量共线）证明。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等轴双曲线的渐近线与平方差分解",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "等轴双曲线 $x^2-y^2=9$ 可直接写成 $(x-y)(x+y)=9$，即两条渐近线方向坐标 $u_n=x_n-y_n$ 与 $v_n=x_n+y_n$ 乘积恒为定值 $9$！",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开双曲线性质实验室",
        },
        {
          name: "等比数列通项与对称结构",
          textbookModule: "选择性必修第二册 · 第四章 数列",
          coreIdea:
            "证出 $u_n=x_n-y_n$ 是公比 $q=\\frac{1+k}{1-k}$ 的等比数列后，立刻免费得到 $v_n=\\frac{9}{u_n}=9q^{1-n}$ 是公比为 $q^{-1}$ 的等比数列。",
          relatedRoute: "/sequence-geometric",
          relatedRouteLabel: "打开等比数列实验室",
        },
        {
          name: "向量共线证平行与同底等高面积相等",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "比较共用同一底边 $P_{n+1}P_{n+2}$ 的两个三角形面积 $S_n$ 与 $S_{n+1}$，只需证 $P_n P_{n+3}\\parallel P_{n+1}P_{n+2}$，即证明 $\\overrightarrow{P_n P_{n+3}}$ 与 $\\overrightarrow{P_{n+1}P_{n+2}}$ 共线！",
          relatedRoute: "/vector-linear",
          relatedRouteLabel: "打开向量共线实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（等轴双曲线 → 坐标换元）：令 $u_n=x_n-y_n,\\,v_n=x_n+y_n$，则曲线方程 $x^2-y^2=9$ 化为反比例形式 $u_n v_n=9$。",
        "接口 2（反射对称 → 斜率方程）：由 $Q_n(-x_{n+1},y_{n+1})$ 得 $y_n-y_{n+1}=k(x_n+x_{n+1})$，与平方差 $(x_n-x_{n+1})(x_n+x_{n+1})=(y_n-y_{n+1})(y_n+y_{n+1})$ 联合约去 $x_n+x_{n+1}>0$。",
        "接口 3（等比对称 → 平行向量）：因为 $u_n\\propto q^n$ 且 $v_n\\propto q^{-n}$，所以比值 $\\frac{u_{n+3}-u_n}{u_{n+2}-u_{n+1}}=q+1+\\frac{1}{q}$ 与 $\\frac{v_{n+3}-v_n}{v_{n+2}-v_{n+1}}=\\frac{1}{q}+1+q$ 竟然完全相等！",
      ],
      disguises: [
        "视觉迷惑：如果直接盯着 $(x_n,y_n)$ 展开算三角形面积公式，会同时出现 $q^n$ 和 $q^{-n}$ 四项交叉；其实只要回到 $S_n=S_{\\triangle P_n P_{n+1} P_{n+2}}$ 与 $S_{n+1}=S_{\\triangle P_{n+3} P_{n+1} P_{n+2}}$，利用**共底平行**一步秒杀！",
        "符号细节：双曲线右支 $x_n>0$ 且左支 $Q_n$ 横坐标为 $-x_{n+1}<0$，故 $x_n+x_{n+1}>0$（放心约分）且 $u_n=x_n-y_n=q^{n-1}>0$。",
      ],
    },
    conditionTable: [
      {
        signal: "点 $P_1(5,4)$ 在 $C:x^2-y^2=m$ 上",
        triggeredModel: "代入求参数",
        hiddenTrap: "等轴双曲线的右支满足 $x>0$，$Q_1$ 在左支必须取负横坐标。",
        firstAction: "算出 $m=5^2-4^2=9$，确定方程为 $x^2-y^2=9$。",
      },
      {
        signal: "过 $P_{n-1}$ 斜率为 $k$ 交左支于 $Q_{n-1}$，$P_n$ 为 $Q_{n-1}$ 关于 $y$ 轴对称点",
        triggeredModel: "对称坐标 + 斜率公式",
        hiddenTrap: "是关于 **$y$ 轴**对称，横坐标变号、纵坐标不变：$Q_n(-x_{n+1},y_{n+1})$。",
        firstAction: "写出 $k=\\frac{y_n-y_{n+1}}{x_n-(-x_{n+1})}=\\frac{y_n-y_{n+1}}{x_n+x_{n+1}}$，并标明 $x_n>0$。",
      },
      {
        signal: "证明 $\\{x_n-y_n\\}$ 是公比为 $\\frac{1+k}{1-k}$ 的等比数列",
        triggeredModel: "双曲线两式相减（平方差）",
        hiddenTrap: "记得验证首项 $x_1-y_1=5-4=1\\neq 0$，以及 $x_n+x_{n+1}>0$ 才允许约去。",
        firstAction: "由 $x_n^2-y_n^2=x_{n+1}^2-y_{n+1}^2$ 移项分解，用 $y_n-y_{n+1}=k(x_n+x_{n+1})$ 消去 $x_n+x_{n+1}$。",
      },
      {
        signal: "证明对任意正整数 $n$，$S_n=S_{n+1}$",
        triggeredModel: "同底等高 $\\iff P_n P_{n+3}\\parallel P_{n+1}P_{n+2}$",
        hiddenTrap: "别去展开复杂的两点式距离公式；用线性组合 $(u_n,v_n)$ 验证两向量成比例即可（注意向量 $(u,v)$ 是 $(x,y)$ 的可逆线性变换）。",
        firstAction: "记 $q=\\frac{1+k}{1-k}$，$u_n=x_n-y_n=q^{n-1}$，$v_n=x_n+y_n=9q^{1-n}$，比较 $u_{n+3}-u_n$ 与 $u_{n+2}-u_{n+1}$ 的比值。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：代入求 $m$ 并求反射点 $P_2$",
        scorePoint: "约 4 分",
        derivation:
          "由 $P_1(5,4)$ 在 $x^2-y^2=m$ 上，得 $m=25-16=9$，故 $C:x^2-y^2=9$。\n当 $k=\\frac{1}{2}$ 时，过 $P_1(5,4)$ 的直线方程为 $y-4=\\frac{1}{2}(x-5)$，即 $y=\\frac{1}{2}x+\\frac{3}{2}$。联立 $x^2-y^2=9$ 得：\n$x^2-\\left(\\frac{1}{2}x+\\frac{3}{2}\\right)^2=9\\implies 3x^2-6x-45=0\\implies x^2-2x-15=0.$\n解得 $x=5$（对应 $P_1$）或 $x=-3$。因 $Q_1$ 在左支，故 $Q_1(-3,0)$。它关于 $y$ 轴的对称点为 $P_2(3,0)$，所以 $x_2=3,\\,y_2=0$。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：平方差消去 $x_n+x_{n+1}$ 证等比数列",
        scorePoint: "约 6 分",
        isDecisiveMove: true,
        motivation:
          "如果把斜率直线方程重新联立求根公式，会陷入噩梦般的二次方程；但既然 $P_n$ 和 $P_{n+1}$ 都在 $x^2-y^2=9$ 上，直接把两个方程相减并用平方差分解，恰好出现斜率分母 $x_n+x_{n+1}$！",
        derivation:
          "由构造知 $P_n(x_n,y_n)$ 都在右支（$x_n>0$），且 $Q_n(-x_{n+1},y_{n+1})$ 在左支。过 $P_n,Q_n$ 的直线斜率为 $k$，故\n$y_n-y_{n+1}=k(x_n+x_{n+1}).$　①\n又 $P_n,P_{n+1}$ 均在 $x^2-y^2=9$ 上，两式相减得 $x_n^2-x_{n+1}^2=y_n^2-y_{n+1}^2$，即\n$(x_n+x_{n+1})(x_n-x_{n+1})=(y_n+y_{n+1})(y_n-y_{n+1}).$　②\n将 ① 代入 ②，因 $x_n+x_{n+1}>0$，两边约去 $x_n+x_{n+1}$ 得：\n$x_n-x_{n+1}=k(y_n+y_{n+1}).$　③\n用 ③−①（消去交叉方向）：\n$(x_n-y_n)-(x_{n+1}-y_{n+1})=k\\left[(y_n-x_n)+(y_{n+1}-x_{n+1})\\right]=-k(x_n-y_n)-k(x_{n+1}-y_{n+1}).$\n移项整理得 $(1-k)(x_{n+1}-y_{n+1})=(1+k)(x_n-y_n)$。因为 $0<k<1$，所以 $1-k>0$，且首项 $x_1-y_1=5-4=1\\neq 0$。故数列 $\\{x_n-y_n\\}$ 是公比为 $q=\\frac{1+k}{1-k}$ 的等比数列。",
      },
      {
        id: "step-3",
        title: "第 (3) 问：利用向量共线证 $P_n P_{n+3}\\parallel P_{n+1}P_{n+2}$",
        scorePoint: "约 7 分",
        isDecisiveMove: true,
        motivation:
          "$\\triangle P_n P_{n+1} P_{n+2}$ 与 $\\triangle P_{n+1} P_{n+2} P_{n+3}$ 天生共用同一条底边 $P_{n+1}P_{n+2}$！只要证明另两个顶点的连线 $P_n P_{n+3}$ 平行于底边 $P_{n+1}P_{n+2}$，它们就一定等高且面积相等。",
        derivation:
          "设 $q=\\frac{1+k}{1-k}>1$，记 $u_n=x_n-y_n$，$v_n=x_n+y_n$。由 (2) 知 $u_n=u_1 q^{n-1}=q^{n-1}$。又因 $u_n v_n=x_n^2-y_n^2=9$，得 $v_n=9q^{1-n}$。\n考察两组差值的比值：\n$\\frac{u_{n+3}-u_n}{u_{n+2}-u_{n+1}}=\\frac{q^{n+2}-q^{n-1}}{q^{n+1}-q^n}=\\frac{q^3-1}{q(q-1)}=\\frac{q^2+q+1}{q}=q+1+\\frac{1}{q};$\n$\\frac{v_{n+3}-v_n}{v_{n+2}-v_{n+1}}=\\frac{9q^{-n-2}-9q^{1-n}}{9q^{-n-1}-9q^{-n}}=\\frac{q^{-3}-1}{q^{-1}(q^{-1}-1)}=\\frac{1}{q}+1+q.$\n记常数 $\\lambda=q+1+\\frac{1}{q}$，则同时有 $u_{n+3}-u_n=\\lambda(u_{n+2}-u_{n+1})$ 且 $v_{n+3}-v_n=\\lambda(v_{n+2}-v_{n+1})$。将两式分别相加、相减并除以 $2$，即得：\n$x_{n+3}-x_n=\\lambda(x_{n+2}-x_{n+1}),\\qquad y_{n+3}-y_n=\\lambda(y_{n+2}-y_{n+1}),$\n即 $\\overrightarrow{P_n P_{n+3}}=\\lambda\\overrightarrow{P_{n+1}P_{n+2}}$。故直线 $P_n P_{n+3}\\parallel P_{n+1}P_{n+2}$。因此点 $P_n$ 与点 $P_{n+3}$ 到直线 $P_{n+1}P_{n+2}$ 的距离相等，同底等高得 $S_n=S_{n+1}$。",
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "第 (2) 问别把直线方程代回双曲线求解！先把 $P_n,P_{n+1}$ 两个点的双曲线方程相减，并用平方差分解，看看能约掉哪一项？",
      },
      {
        level: 2,
        stage: "凑出公比",
        prompt:
          "有了 $y_n-y_{n+1}=k(x_n+x_{n+1})$ 和 $x_n-x_{n+1}=k(y_n+y_{n+1})$ 两条非常对称的等式，怎么加减就能只剩下 $x_n-y_n$ 和 $x_{n+1}-y_{n+1}$？",
      },
      {
        level: 3,
        stage: "几何洞察",
        prompt:
          "第 (3) 问要比较 $S_n=S_{\\triangle P_n P_{n+1} P_{n+2}}$ 和 $S_{n+1}=S_{\\triangle P_{n+1} P_{n+2} P_{n+3}}$，它们共用了哪条边？要面积相等，只需要哪两条线段平行？",
      },
      {
        level: 4,
        stage: "对称秒杀",
        prompt:
          "设 $u_n=x_n-y_n=q^{n-1}$、$v_n=x_n+y_n=9q^{1-n}$，算一下 $\\frac{u_{n+3}-u_n}{u_{n+2}-u_{n+1}}$ 和 $\\frac{v_{n+3}-v_n}{v_{n+2}-v_{n+1}}$，发现它们竟然都是同一个数 $q+1+\\frac{1}{q}$！",
      },
    ],
    microVariant: {
      title: "验证当 $q=2$ 时平行比值 $\\lambda$",
      statement:
        "当 $k=\\frac{1}{3}$ 时，公比 $q=\\frac{1+k}{1-k}=2$。",
      oralRequirement:
        "只需口述：此时点列 $P_n$ 的向量满足 $\\overrightarrow{P_n P_{n+3}}=\\lambda\\overrightarrow{P_{n+1}P_{n+2}}$ 中的比例常数 $\\lambda$ 等于多少？",
      referenceApproach:
        "代入 $\\lambda=q+1+\\frac{1}{q}=2+1+\\frac{1}{2}=\\frac{7}{2}$，且该比例对所有正整数 $n$ 恒成立。",
    },
  },
  coachScript: {
    openingMessage:
      "假设你已完成第 (1) 问求得双曲线常数 $m$ 与 $P_2$ 坐标。现在直击第 (2) 问核心：把 $P_n$ 和 $P_{n+1}$ 满足的方程 $x^2-y^2=m$ 两式相减后平方差分解，配合斜率式 $y_n-y_{n+1}=k(x_n+x_{n+1})$，你能约去什么？",
    checkpoints: [
      {
        id: "q19-24b-cp-1",
        title: "平方差消去 $x_n+x_{n+1}$",
        prompt:
          "将斜率式代入平方差分解式并约去 $x_n+x_{n+1}>0$ 后，得到什么等式？",
        expectedKeywords: ["x_n-x_{n+1}", "k(y_n+y_{n+1})", "y_n+y_{n+1}"],
        successFeedback: "精准！得到 $x_n-x_{n+1}=k(y_n+y_{n+1})$，与原斜率式 $y_n-y_{n+1}=k(x_n+x_{n+1})$ 完美对偶！",
        diagnostics: {
          missed_condition:
            "注意 $Q_n$ 是 $P_{n+1}$ 关于 $y$ 轴的对称点，所以 $Q_n(-x_{n+1},y_{n+1})$，斜率分母是 $x_n+x_{n+1}>0$。",
          wrong_model:
            "不要去把直线方程联立解二次方程，直接把 $x_n^2-y_n^2=9$ 和 $x_{n+1}^2-y_{n+1}^2=9$ 相减！",
          tool_conversion_stuck:
            "把 $x_n^2-x_{n+1}^2=y_n^2-y_{n+1}^2$ 拆成 $(x_n+x_{n+1})(x_n-x_{n+1})=(y_n+y_{n+1})(y_n-y_{n+1})$，再把 $y_n-y_{n+1}$ 换掉？",
          calculation_slip:
            "符号别漏：$x_n-x_{n+1}$ 对应 $+k(y_n+y_{n+1})$，不是减号。",
        },
      },
      {
        id: "q19-24b-cp-2",
        title: "相减凑出等比数列",
        prompt:
          "把这两条式子相减整理出 $(x_{n+1}-y_{n+1})$ 与 $(x_n-y_n)$ 的比值是多少？别忘了验哪一个前提？",
        expectedKeywords: ["(1+k)/(1-k)", "1+k", "1-k", "x_1-y_1", "首项", "不为0"],
        successFeedback: "太稳了！公比是 $\\frac{1+k}{1-k}$，且首项 $x_1-y_1=1\\neq 0$，保证确实是等比数列。",
        diagnostics: {
          missed_condition:
            "证明等比数列必须顺带验证首项不为 $0$：$x_1-y_1=5-4=1\\neq 0$，以及分母 $1-k\\neq 0$（因 $0<k<1$）。",
          wrong_model:
            "不用逐个解出 $x_n$ 和 $y_n$，直接把两式相减，右边会自动合并出 $x_n-y_n$ 和 $x_{n+1}-y_{n+1}$。",
          tool_conversion_stuck:
            "计算 $(x_n-x_{n+1})-(y_n-y_{n+1})=k(y_n+y_{n+1}-x_n-x_{n+1})$，把含 $n+1$ 的全移到一边？",
          calculation_slip:
            "移项后是 $(1-k)(x_{n+1}-y_{n+1})=(1+k)(x_n-y_n)$，所以比值是 $\\frac{1+k}{1-k}$ 不是 $\\frac{1-k}{1+k}$。",
        },
      },
      {
        id: "q19-24b-cp-3",
        title: "向量共线证等面积",
        prompt:
          "第 (3) 问要证 $S_n=S_{n+1}$，利用共底边 $P_{n+1}P_{n+2}$，只需证明哪两条直线平行？对应的比例常数 $\\lambda$ 是多少？",
        expectedKeywords: ["P_nP_{n+3}", "P_{n+1}P_{n+2}", "平行", "q+1+1/q", "共线"],
        successFeedback: "完美通关！$\\frac{u_{n+3}-u_n}{u_{n+2}-u_{n+1}}=\\frac{v_{n+3}-v_n}{v_{n+2}-v_{n+1}}=q+1+\\frac{1}{q}$，向量共线即同底等高！",
        diagnostics: {
          missed_condition:
            "留意 $u_n v_n=x_n^2-y_n^2=9$，所以 $v_n=9q^{1-n}$ 的公比正好是 $q$ 的倒数 $\\frac{1}{q}$。",
          wrong_model:
            "别套复杂的三角形面积公式，把两个三角形看作共用底边 $P_{n+1}P_{n+2}$，转去证平行线！",
          tool_conversion_stuck:
            "用立方差分解 $q^3-1=(q-1)(q^2+q+1)$，算一下 $\\frac{u_{n+3}-u_n}{u_{n+2}-u_{n+1}}$？",
          calculation_slip:
            "核对幂次：$\\frac{q^{n+2}-q^{n-1}}{q^{n+1}-q^n}=\\frac{q^{n-1}(q^3-1)}{q^n(q-1)}=q+1+\\frac{1}{q}$，别漏掉分母里的 $q$。",
        },
      },
    ],
    closingSummary: [
      "等轴双曲线 $x^2-y^2=m$ 的天然坐标是 $u=x-y,\\,v=x+y$，直接把二次方程化为乘积定值 $uv=m$。",
      "遇到反射点列与斜率条件，先做方程平方差分解，常能一口气约掉分母并逼出等比递推。",
      "相邻点列三角形面积相等 $S_n=S_{n+1}$，第一时间看共底边 $P_{n+1}P_{n+2}$ 并验证 $\\overrightarrow{P_n P_{n+3}}\\parallel\\overrightarrow{P_{n+1}P_{n+2}}$。",
    ],
    variantQuestion:
      "当 $k=\\frac{1}{3}$ 时公比 $q=2$，请口述：比例常数 $\\lambda=q+1+\\frac{1}{q}$ 等于多少？",
  },
};
