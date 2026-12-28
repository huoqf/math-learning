/**
 * @file src/data/gaokaoFinale/2025-qg1-math-18.ts
 * @description 2025 年全国一卷数学第 18 题（17 分，椭圆与轨迹最值）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_18: FinaleProblem = {
  id: "2025-qg1-math-18",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 18,
  totalScore: 17,
  category: "free-response",
  questionFormat: "free-response",
  title: "椭圆方程、射线积关系与双动点距离最大值",
  topic: "conic-section",
  topicLabel: "解析几何 · 椭圆",
  difficulty: 5,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第一册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 14 页",
  stem: [
    "已知椭圆 $C:\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1\\,(a>b>0)$ 的离心率为 $\\frac{2\\sqrt{2}}{3}$，下顶点为 $A$，右顶点为 $B$，$|AB|=\\sqrt{10}$。",
    "(1) 求 $C$ 的方程；",
    "(2) 已知动点 $P$ 不在 $y$ 轴上，点 $R$ 在射线 $AP$ 上，且满足 $|AP|\\cdot|AR|=3$。",
    "(i) 设点 $P(m,n)$，求 $R$ 的坐标（用 $m,n$ 表示）；",
    "(ii) 设 $O$ 为坐标原点，$Q$ 是 $C$ 上的动点，直线 $OR$ 的斜率是直线 $OP$ 的斜率的 $3$ 倍，求 $|PQ|$ 的最大值。",
  ].join("\n"),
  officialAnswer: [
    "(1) 椭圆 $C$ 的方程为 $\\frac{x^2}{9}+y^2=1$；",
    "(2)(i) $R\\left(\\frac{3m}{m^2+(n+1)^2},\\,\\frac{3(n+1)}{m^2+(n+1)^2}-1\\right)$；",
    "(2)(ii) $|PQ|_{\\max}=3\\sqrt{3}+3\\sqrt{2}$（当 $Q$ 的纵坐标 $y_1=\\frac{1}{2}$ 时取到，且对应点 $P$ 满足 $m\\neq 0$）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 第 14 页的 3 处排版笔误：① 题干 (2)(ii) 中“$OQ$”实为“$OR$”；② 答案框中 $R$ 的分母“$(m+1)^2$”实为“$(n+1)^2$”；③ 解析末行“$y_1=-\\frac{1}{2}$”实为“$y_1=\\frac{1}{2}$”（因为二次函数 $-8\\left(y_1-\\frac{1}{2}\\right)^2+27$ 的顶点在 $y_1=\\frac{1}{2}$）。",
  deconstruction: {
    primaryMethodLabel: "同向向量比例 + 隐圆轨迹 + 圆心搭桥最值",
    visualLinks: [
      {
        label: "椭圆性质实验室",
        route: "/conic-properties",
        usageTip: "巩固椭圆顶点、离心率与三角代换性质。",
        isDedicatedAnimation: false,
      },
      {
        label: "圆的方程实验室",
        route: "/circle-equation",
        usageTip: "复习点到圆上点距离最大值 $|QN|+r$ 的几何模型。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "椭圆标准方程与几何性质",
          textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
          coreIdea:
            "利用 $a^2=b^2+c^2$、离心率 $e=\\frac{c}{a}$ 与顶点距离 $|AB|=\\sqrt{a^2+b^2}$ 联立求 $a,b$。",
          relatedRoute: "/conic-properties",
          relatedRouteLabel: "打开椭圆性质实验室",
        },
        {
          name: "平面向量共线与数量积坐标运算",
          textbookModule: "必修第二册 · 第六章 平面向量及其应用",
          coreIdea:
            "射线同向条件等价于 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}\\,(\\lambda>0)$，模长乘积直接转化为 $\\lambda|\\overrightarrow{AP}|^2=3$。",
          relatedRoute: "/vector-linear",
          relatedRouteLabel: "打开平面向量线性运算实验室",
        },
        {
          name: "圆的定义与椭圆上点到定点距离最值",
          textbookModule: "选择性必修第一册 · 第二章 圆的方程 + 第三章 椭圆",
          coreIdea:
            "斜率关系化简为圆的方程后，用三角不等式把“双动点 $|PQ|$”拆成“点到圆心距离 + 半径”，再代入椭圆方程化为一元二次函数求最值。",
          relatedRoute: "/circle-equation",
          relatedRouteLabel: "打开圆的方程实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（几何长度 → 向量比例）：把“点 $R$ 在射线 $AP$ 上且 $|AP|\\cdot|AR|=3$”焊接成标量比例 $\\lambda=\\frac{3}{|\\overrightarrow{AP}|^2}$，免去讨论象限与开根号。",
        "接口 2（斜率倍数 → 隐圆轨迹）：把 $R(m,n)$ 的坐标表达式代入 $k_{OR}=3k_{OP}$，分式通分约分后出现 $m^2+(n+4)^2=18$，把原本看不出形状的条件转化为圆。",
        "接口 3（双动点 → 定点到椭圆）：借用圆心 $N(0,-4)$ 搭桥，将 $|PQ|$ 拆成 $|QN|+r$ 的上限，再利用 $x_1^2=9-9y_1^2$ 降维成关于 $y_1\\in[-1,1]$ 的二次函数。",
      ],
      disguises: [
        "外壳伪装：在解析几何大题里先放一个“$|AP|\\cdot|AR|=3$”的乘积关系，诱导学生去设直线方程联立或硬算两点间距离公式。",
        "隐含约束：“动点 $P$ 不在 $y$ 轴上”既保证 $k_{OP}$ 存在、分母 $m\\neq 0$，也意味着最终求出的圆轨迹其实是挖去两点的圆，取最值时必须回头校验 $m\\neq 0$ 是否满足。",
        "设问顺序陷阱：(ii) 表面问 $|PQ|$ 最大值（双动点），但只有先识别出 $P$ 的轨迹是圆，才能把问题转化成教材常规的 $|QN|_{\\max}+r$。",
      ],
    },
    conditionTable: [
      {
        signal: "离心率 $\\frac{2\\sqrt{2}}{3}$，下顶点 $A$、右顶点 $B$，$|AB|=\\sqrt{10}$",
        triggeredModel: "椭圆基本量 $a,b,c$ 关系与勾股定理",
        hiddenTrap: "注意下顶点坐标是 $(0,-b)$，不要与上顶点 $(0,b)$ 混淆；同时检查 $a>b>0$。",
        firstAction: "写下 $a^2+b^2=10$ 与 $1-\\frac{b^2}{a^2}=\\frac{8}{9}$，立刻解出 $a^2=9,\\,b^2=1$。",
      },
      {
        signal: "点 $R$ 在射线 $AP$ 上，且 $|AP|\\cdot|AR|=3$",
        triggeredModel: "同向共线向量 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}\\,(\\lambda>0)$",
        hiddenTrap: "如果写成 $|\\overrightarrow{AR}|=\\frac{3}{|\\overrightarrow{AP}|}$ 再用坐标展开，会陷入绝对值与根号；且漏掉“射线”会把反方向点也算进去。",
        firstAction: "由 $A(0,-1)$ 写 $\\overrightarrow{AP}=(m,n+1)$，设 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}\\,(\\lambda>0)$，得 $\\lambda=\\frac{3}{m^2+(n+1)^2}$。",
      },
      {
        signal: "动点 $P$ 不在 $y$ 轴上，$k_{OR}=3k_{OP}$",
        triggeredModel: "斜率公式 $\\frac{y}{x}$ 与轨迹方程化简",
        hiddenTrap: "分母 $m\\neq 0$ 不能丢，约掉 $m$ 时必须在旁注明“因为 $m\\neq 0$”；同时注意最终圆方程上 $m=0$ 的两点不可取。",
        firstAction: "写出 $k_{OR}=\\frac{y_R}{x_R}$ 与 $k_{OP}=\\frac{n}{m}$，代入 $R$ 坐标并约去公共分母 $m^2+(n+1)^2$。",
      },
      {
        signal: "$P$ 在圆 $N$ 上、$Q$ 在椭圆 $C$ 上，求 $|PQ|$ 最大值",
        triggeredModel: "圆外/内一点到圆上点距离最值 + 二次函数值域",
        hiddenTrap: "不要同时设两个动点坐标硬算；用圆心搭桥后，必须验证 $y_1$ 取极值点时 $Q$ 在椭圆上且对应 $P$ 的横坐标 $m\\neq 0$。",
        firstAction: "利用三角不等式写 $|PQ|\\le|QN|+r$，再把 $|QN|^2=x_1^2+(y_1+4)^2$ 中的 $x_1^2$ 换成 $9-9y_1^2$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：联立基本量求椭圆方程",
        scorePoint: "约 4 分",
        derivation:
          "由题意知 $A(0,-b),\\,B(a,0)$，故 $|AB|^2=a^2+b^2=10$。又 $e=\\frac{c}{a}=\\frac{2\\sqrt{2}}{3}$，两边平方得 $\\frac{a^2-b^2}{a^2}=\\frac{8}{9}$，即 $\\frac{b^2}{a^2}=\\frac{1}{9}$，所以 $a^2=9b^2$。代入 $a^2+b^2=10$ 得 $b^2=1,\\,a^2=9$。因此椭圆 $C$ 的方程为 $\\frac{x^2}{9}+y^2=1$。",
      },
      {
        id: "step-2",
        title: "第 (2)(i) 问：用同向向量比例表达 R 坐标",
        scorePoint: "约 4 分",
        isDecisiveMove: true,
        motivation:
          "如果按常规思路设直线 $AP$ 的斜率去联立距离公式，会出现 $\\sqrt{1+k^2}$ 和正负号讨论，计算量陡增；而题干给了“射线 $AP$”与“$|AP|\\cdot|AR|=3$”两个纯粹的方向和长度条件，直接用同向向量比例 $\\lambda$ 把长度积消掉根号，一步就能拿到坐标。",
        derivation:
          "由 (1) 得 $A(0,-1)$，又 $P(m,n)$ 不在 $y$ 轴上，故 $m\\neq 0$，从而 $\\overrightarrow{AP}=(m,n+1)\\neq\\vec{0}$。因为点 $R$ 在射线 $AP$ 上，所以存在 $\\lambda>0$ 使得 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}$。于是 $|AP|\\cdot|AR|=\\lambda|\\overrightarrow{AP}|^2=3$，解得 $\\lambda=\\frac{3}{m^2+(n+1)^2}$。设 $R(x_R,y_R)$，则 $(x_R,y_R+1)=\\frac{3}{m^2+(n+1)^2}(m,n+1)$，因此\n$R\\left(\\frac{3m}{m^2+(n+1)^2},\\;\\frac{3(n+1)}{m^2+(n+1)^2}-1\\right).$",
      },
      {
        id: "step-3",
        title: "第 (2)(ii) 问前半：翻译斜率条件锁定 P 的隐圆轨迹",
        scorePoint: "约 4 分",
        derivation:
          "设 $D=m^2+(n+1)^2>0$，因为 $m\\neq 0$，所以 $x_R=\\frac{3m}{D}\\neq 0$。计算斜率：\n$k_{OR}=\\frac{y_R}{x_R}=\\frac{3(n+1)-D}{3m}=\\frac{-m^2-n^2+n+2}{3m},\\qquad k_{OP}=\\frac{n}{m}.$\n由 $k_{OR}=3k_{OP}$ 且 $m\\neq 0$，得 $-m^2-n^2+n+2=9n$，整理为 $m^2+n^2+8n-2=0$，配方得\n$m^2+(n+4)^2=18\\quad(m\\neq 0).$\n所以点 $P$ 在以 $N(0,-4)$ 为圆心、半径 $r=3\\sqrt{2}$ 的圆上（挖去与 $y$ 轴的两个交点）。",
        extensionNote:
          "本题 $|AP|\\cdot|AR|=3$ 在高等几何中称为以 $A(0,-1)$ 为中心、半径 $\\sqrt{3}$ 的反演变换。选填题中可用于直觉预判轨迹是圆，但大题规范步骤必须严格按上面的坐标代数化简书写。",
      },
      {
        id: "step-4",
        title: "第 (2)(ii) 问后半：圆心搭桥转化双动点最值并验可达性",
        scorePoint: "约 5 分",
        isDecisiveMove: true,
        motivation:
          "如果直接写 $|PQ|=\\sqrt{(x_1-m)^2+(y_1-n)^2}$，会卡在 4 个变量里动弹不得。但刚算出 $P$ 落在定圆 $N(0,-4)$ 上，固定 $Q$ 时 $P$ 到 $Q$ 的最远距离一定是“$Q$ 到圆心 $N$ 的距离再加半径 $r$”，这样瞬间消去 $(m,n)$，把双动点降维成单动点 $Q$ 的函数最值。",
        derivation:
          "设椭圆上动点 $Q(x_1,y_1)$，则 $x_1^2=9-9y_1^2$，且 $y_1\\in[-1,1]$。由三角形两边之和大于第三边（共线时取等号），有 $|PQ|\\le|QN|+r=|QN|+3\\sqrt{2}$。计算 $|QN|^2$：\n$|QN|^2=x_1^2+(y_1+4)^2=(9-9y_1^2)+(y_1^2+8y_1+16)=-8y_1^2+8y_1+25=-8\\left(y_1-\\frac{1}{2}\\right)^2+27.$\n因为 $y_1=\\frac{1}{2}\\in[-1,1]$，此时 $x_1=\\pm\\frac{3\\sqrt{3}}{2}\\neq 0$，所以 $|QN|_{\\max}=\\sqrt{27}=3\\sqrt{3}$。此时射线 $QN$（由 $Q$ 指向 $N$ 并延长半径 $r=3\\sqrt{2}$）与圆 $N$ 交于点 $P$，且因 $Q$ 不在 $y$ 轴上、$N$ 在 $y$ 轴上，直线 $QN$ 不垂直于 $x$ 轴，故该交点 $P$ 必满足 $m\\neq 0$（可达性成立）。因此 $|PQ|_{\\max}=3\\sqrt{3}+3\\sqrt{2}$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-trig-ellipse-dist",
        title: "三角代换设椭圆动点 $Q(3\\cos\\theta,\\sin\\theta)$ 求最值",
        perspective: "三角最值 · 辅助角/配方",
        suitableFor: "all",
        keyIdea:
          "第 (2)(ii) 问算出圆心 $N(0,-4)$ 与半径 $r=3\\sqrt{2}$ 后，把椭圆动点设成 $Q(3\\cos\\theta,\\sin\\theta)$，直接把 $|QN|^2$ 化成关于 $\\sin\\theta$ 的二次函数！",
        derivation:
          "由椭圆方程 $\\frac{x^2}{9}+y^2=1$，设动点 $Q(3\\cos\\theta,\\sin\\theta)$（$\\theta\\in[0,2\\pi)$）。\n计算 $|QN|^2$：\n$|QN|^2=9\\cos^2\\theta+(\\sin\\theta+4)^2=9(1-\\sin^2\\theta)+\\sin^2\\theta+8\\sin\\theta+16=-8\\sin^2\\theta+8\\sin\\theta+25.$\n配方得：\n$|QN|^2=-8\\left(\\sin\\theta-\\frac{1}{2}\\right)^2+27.$\n因 $\\sin\\theta\\in[-1,1]$，当 $\\sin\\theta=\\frac{1}{2}$（此时 $\\cos\\theta=\\pm\\frac{\\sqrt{3}}{2}\\neq 0$，满足可达性）时 $|QN|_{\\max}=\\sqrt{27}=3\\sqrt{3}$。\n故 $|PQ|_{\\max}=|QN|_{\\max}+r=3\\sqrt{3}+3\\sqrt{2}$！",
        prosAndCons: "三角代换天然锁死 $\\sin\\theta\\in[-1,1]$ 的范围边界，无需担心漏写定义域 $y_1\\in[-1,1]$。",
        visualLinks: [
          {
            label: "椭圆性质实验室",
            route: "/conic-properties",
            usageTip: "直观拖动椭圆动点 $Q$ 观察其到圆心 $N(0,-4)$ 距离的变化。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "椭圆三角代换设点法",
              textbookModule: "选择性必修第一册 · 第三章 圆锥曲线的方程",
              coreIdea: "椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ 上任意一点可设为 $(a\\cos\\theta,b\\sin\\theta)$。",
              relatedRoute: "/conic-properties",
              relatedRouteLabel: "打开椭圆性质实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（$\\cos^2\\theta=1-\\sin^2\\theta$ → 单变量二次函数）：直接把距离平方化成关于 $\\sin\\theta$ 的开口向下抛物线。",
          ],
          disguises: [
            "切记取等时还需验证 $\\cos\\theta\\neq 0$，保证连线 $QN$ 交圆于 $m\\neq 0$ 的点 $P$。",
          ],
        },
        conditionTable: [
          {
            signal: "求椭圆 $\\frac{x^2}{9}+y^2=1$ 上点 $Q$ 到 $N(0,-4)$ 的最大距离",
            triggeredModel: "三角代换 $Q(3\\cos\\theta,\\sin\\theta)$",
            hiddenTrap: "统一化成 $\\sin\\theta$ 而非 $\\cos\\theta$，因为 $N$ 在 $y$ 轴上。",
            firstAction: "写出 $|QN|^2=9\\cos^2\\theta+(\\sin\\theta+4)^2$。",
          },
          {
            signal: "配方求二次函数最大值",
            triggeredModel: "顶点在 $\\sin\\theta=\\frac{1}{2}\\in[-1,1]$",
            hiddenTrap: "务必检验 $\\sin\\theta=\\frac{1}{2}$ 时 $\\cos\\theta\\neq 0$（可达性）。",
            firstAction: "算出 $|QN|_{\\max}=3\\sqrt{3}$，加半径 $3\\sqrt{2}$ 收尾。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "用三角代换表达 $|QN|^2$ 并化为 $\\sin\\theta$ 的二次函数",
            scorePoint: "转化一步",
            derivation:
              "$|QN|^2=9(1-\\sin^2\\theta)+\\sin^2\\theta+8\\sin\\theta+16=-8(\\sin\\theta-\\frac{1}{2})^2+27$。",
          },
          {
            id: "alt-step-2",
            title: "由 $\\sin\\theta=\\frac{1}{2}$ 锁最大值并验可达性",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "利用三角函数天然有界性 $\\sin\\theta\\in[-1,1]$，直接取顶点并验证 $\\cos\\theta\\neq 0$ 保证 $P$ 不在 $y$ 轴上。",
            derivation:
              "当 $\\sin\\theta=\\frac{1}{2}$ 时 $|QN|_{\\max}=3\\sqrt{3}$，此时 $x_Q=\\pm\\frac{3\\sqrt{3}}{2}\\neq 0$，延长 $QN$ 交圆于 $P$ 必满足 $m\\neq 0$。故 $|PQ|_{\\max}=3\\sqrt{3}+3\\sqrt{2}$。",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "破冰读题",
        prompt:
          "先忘掉第 (ii) 问的距离最大值，只盯住“$R$ 在射线 $AP$ 上且 $|AP|\\cdot|AR|=3$”：如果不用距离公式开根号，怎么用向量共线关系 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}$ 把 $\\lambda$ 直接写出来？",
      },
      {
        level: 2,
        stage: "核心转化",
        prompt:
          "拿到 $R$ 的坐标后，把 $k_{OR}=3k_{OP}$ 写出来并约掉公共分母，你会得到一个关于 $m,n$ 的二次方程。配方之后，动点 $P$ 到底被关在了哪条熟悉的曲线上？",
      },
      {
        level: 3,
        stage: "临界与细节防坑",
        prompt:
          "现在 $P$ 在定圆上，$Q$ 在椭圆上，先用圆心 $N$ 消去 $P$，再把 $|QN|^2$ 全化成 $y_1$ 的二次函数。动笔前问自己两件事：$y_1$ 的取值范围是什么？取到最大值时，$P$ 会不会刚好踩到被挖去的 $y$ 轴上？",
      },
      {
        level: 4,
        stage: "收尾自检",
        prompt:
          "用特殊点快速核对合理性：椭圆下顶点 $A(0,-1)$ 到圆心 $N(0,-4)$ 的距离是 $3$，加上半径 $3\\sqrt{2}$ 得 $3+3\\sqrt{2}$。你的答案 $3\\sqrt{3}+3\\sqrt{2}$ 是否合理地大于它（因为 $Q$ 跑到上半椭圆两侧时距 $N$ 更远）？",
      },
    ],
    microVariant: {
      title: "斜率系数微调与圆心位置变化",
      statement:
        "把第 (2)(ii) 问中的“直线 $OR$ 的斜率是直线 $OP$ 的斜率的 $3$ 倍”改为“直线 $OR$ 的斜率与直线 $OP$ 的斜率互为相反数（即 $k_{OR}=-k_{OP}$）”，其余条件不变。",
      oralRequirement:
        "只需口述：第一步化简出来的 $P$ 点轨迹方程（圆心与半径）怎么变？以及最后求 $|QN|^2$ 时，$y_1$ 的二次函数对称轴是否还落在 $[-1,1]$ 内？",
      referenceApproach:
        "代入 $k_{OR}=-k_{OP}$ 得 $-m^2-n^2+n+2=-3n$，整理为 $m^2+(n-2)^2=6\\,(m\\neq 0)$，圆心变为 $N'(0,2)$、半径变为 $\\sqrt{6}$；$|QN'|^2=9-9y_1^2+(y_1-2)^2=-8y_1^2-4y_1+13$，对称轴为 $y_1=-\\frac{1}{4}\\in[-1,1]$，仍可在内部取到最大值。",
    },
  },
  coachScript: {
    openingMessage:
      "我们先不急着算第 (2)(ii) 问。假定你已由第 (1) 问求出了椭圆 $C$ 的标准方程与下顶点 $A$ 的坐标。先走第一步：看到“$R$ 在射线 $AP$ 上且 $|AP|\\cdot|AR|=3$”，你想用什么工具写出 $\\overrightarrow{AR}$ 与 $\\overrightarrow{AP}$ 的关系？",
    checkpoints: [
      {
        id: "q18-cp-1",
        title: "向量比例翻译",
        prompt:
          "请写出 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}$ 中 $\\lambda$ 的表达式（提示：利用 $|AP|\\cdot|AR|=3$）。",
        expectedKeywords: ["λ", "lambda", "3/", "m^2", "(n+1)", "AP", "平方", "模"],
        successFeedback: "很准！用同向向量把长度积化成 $\\lambda=\\frac{3}{m^2+(n+1)^2}$，彻底避开了根号。",
        diagnostics: {
          missed_condition:
            "再看题干四个字：“射线 $AP$”。这意味着 $\\overrightarrow{AR}$ 和 $\\overrightarrow{AP}$ 同向，比例系数 $\\lambda$ 一定大于 $0$。试着写出 $|AR|=\\lambda|AP|$ 后代入乘积式？",
          wrong_model:
            "先别急着设直线斜率联立，这题没给直线方程。回忆一下向量共线定理：同向向量可以写成 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}$，代入 $|AP|\\cdot|AR|=3$ 能消出什么？",
          tool_conversion_stuck:
            "试试把 $|AP|\\cdot|AR|=3$ 两边同时看成 $|\\overrightarrow{AP}|\\cdot(\\lambda|\\overrightarrow{AP}|)=3$，你就能直接解出 $\\lambda$ 了，分母是什么？",
          calculation_slip:
            "注意 $A$ 是下顶点 $(0,-1)$，所以 $\\overrightarrow{AP}=(m,n+1)$ 不是 $(m,n-1)$。再算一下 $|\\overrightarrow{AP}|^2$ 等于什么？",
        },
      },
      {
        id: "q18-cp-2",
        title: "斜率条件化隐圆",
        prompt:
          "把 $R$ 的坐标代入 $k_{OR}=3k_{OP}$ 并整理配方，点 $P(m,n)$ 的轨迹是什么图形？圆心在哪里？",
        expectedKeywords: ["圆", "0,-4", "(0,-4)", "18", "3根号2", "3√2", "n+4"],
        successFeedback: "漂亮！$m^2+(n+4)^2=18$，而且因为 $m\\neq 0$，它是挖去与 $y$ 轴两交点的圆。",
        diagnostics: {
          missed_condition:
            "别忘了题干说“动点 $P$ 不在 $y$ 轴上”，所以 $m\\neq 0$，你可以放心约掉 $m$，但最后要把这个挖点条件留心着。先写出 $k_{OR}=3k_{OP}$ 整理看看？",
          wrong_model:
            "这不是直线也不是椭圆，把 $k_{OR}=\\frac{y_R}{x_R}$ 里的公共分母 $m^2+(n+1)^2$ 约掉后，$m^2$ 和 $n^2$ 的系数是相等的！回忆一下这是什么曲线？",
          tool_conversion_stuck:
            "先把 $R$ 的纵坐标写成 $\\frac{3(n+1)-[m^2+(n+1)^2]}{m^2+(n+1)^2}$，再除以横坐标 $\\frac{3m}{m^2+(n+1)^2}$，分子分母同乘 $m^2+(n+1)^2$ 后再等于 $\\frac{3n}{m}$ 试试？",
          calculation_slip:
            "检查展开 $3(n+1)-m^2-(n+1)^2$ 的符号：常数项是 $3-1=2$，一次项是 $3n-2n=n$。移项后应该是 $m^2+n^2+8n-2=0$，再配方一次？",
        },
      },
      {
        id: "q18-cp-3",
        title: "圆心搭桥降维",
        prompt:
          "现在 $P$ 在圆 $N(0,-4)$（半径 $3\\sqrt{2}$）上，$Q(x_1,y_1)$ 在椭圆上。怎么把双动点 $|PQ|$ 的最大值转化成只和 $Q$ 有关的表达式？",
        expectedKeywords: ["QN", "圆心", "半径", "r", "3√2", "三角不等式", "共线"],
        successFeedback: "抓住要害了！固定 $Q$ 时，$|PQ|_{\\max}=|QN|+3\\sqrt{2}$，直接把动点 $P$ 消掉了。",
        diagnostics: {
          missed_condition:
            "记得 $Q$ 在椭圆上，所以 $x_1^2=9-9y_1^2$，且 $y_1$ 被关在 $[-1,1]$ 里。先别展开 $|PQ|$，想想圆外或圆内一点到圆上最远点的距离怎么表示？",
          wrong_model:
            "如果同时保留 $(m,n)$ 和 $(x_1,y_1)$ 四个未知数，代数很难走通。回到必修的几何直觉：点到圆上任意一点距离的最大值，一定经过哪个定点？",
          tool_conversion_stuck:
            "用三角形三边关系把 $N(0,-4)$ 插进来：$|PQ|\\le |QN|+|NP|$，而 $|NP|$ 正好是常数。下一步把 $|QN|^2$ 全换成谁的函数？",
          calculation_slip:
            "核对一下圆心和半径：$m^2+(n+4)^2=18$ 的圆心是 $(0,-4)$ 而不是 $(0,4)$，半径是 $\\sqrt{18}=3\\sqrt{2}$。再写一遍转化式？",
        },
      },
      {
        id: "q18-cp-4",
        title: "二次函数最值与可达性",
        prompt:
          "把 $|QN|^2=x_1^2+(y_1+4)^2$ 消去 $x_1^2$ 化成 $y_1$ 的二次函数，最大值点 $y_1$ 在 $[-1,1]$ 内吗？最终 $|PQ|_{\\max}$ 是多少？",
        expectedKeywords: ["3√3", "3根号3", "27", "1/2", "0.5", "3√3+3√2"],
        successFeedback: "全部打通！$y_1=\\frac{1}{2}\\in[-1,1]$ 且 $x_1\\neq 0$，所以 $P$ 不会落到 $y$ 轴上，答案是 $3\\sqrt{3}+3\\sqrt{2}$。",
        diagnostics: {
          missed_condition:
            "拿到最大值点 $y_1=\\frac{1}{2}$ 后，别忘了检验两件事：它在 $[-1,1]$ 内吗？此时 $Q$ 在 $y$ 轴外，延长 $QN$ 交圆得到的 $P$ 是否满足 $m\\neq 0$？",
          wrong_model:
            "这里不需要求导，消去 $x_1^2=9-9y_1^2$ 后它就是一个开口向下的二次函数，直接配方找顶点即可。你配出来顶点是多少？",
          tool_conversion_stuck:
            "把椭圆方程 $\\frac{x_1^2}{9}+y_1^2=1$ 改写成 $x_1^2=9-9y_1^2$，代入 $x_1^2+(y_1+4)^2$ 合并同类项，就能看出对称轴了。",
          calculation_slip:
            "注意 $(9-9y_1^2)+(y_1^2+8y_1+16)=-8y_1^2+8y_1+25$，配方时 $-8(y_1-\\frac{1}{2})^2$ 多减了一个 $2$，所以常数项要加 $2$ 变成 $27$，开根号是 $3\\sqrt{3}$。",
        },
      },
    ],
    closingSummary: [
      "遇到射线上的长度乘积 $|AP|\\cdot|AR|=k$，优先用同向向量 $\\overrightarrow{AR}=\\lambda\\overrightarrow{AP}$ 把乘积变成无根号的标量比例。",
      "斜率倍数关系化简后出现 $m^2+n^2$ 等系数项时，要立刻配方识别“隐圆”，同时盯住题目挖去的坐标轴边界点。",
      "面对“圆上动点 + 曲线动点”的距离最值，永远先用圆心搭桥消去圆上的点，再把另一条曲线方程代入降维成单变量函数并检验可达性。",
    ],
    variantQuestion:
      "如果把 $k_{OR}=3k_{OP}$ 改为 $k_{OR}=-k_{OP}$，其余条件不变，请口述：$P$ 点的圆心和半径会怎么变？$|QN|^2$ 的二次函数对称轴还在不在 $[-1,1]$ 里？",
  },
};
